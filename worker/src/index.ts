// Pesalam Sarvam proxy on Cloudflare Workers (free tier).
// Secret: wrangler secret put SARVAM_API_KEY  (never in GitHub, never in the app)
// SARVAM_TTS_MODEL / SARVAM_TTS_SPEAKER are set as Worker secrets/vars at deploy
// time (Beta Testers early-access model name must not be committed to the repo).
export interface Env { SARVAM_API_KEY: string; ALLOWED_ORIGIN?: string; SARVAM_TTS_MODEL?: string; SARVAM_TTS_SPEAKER?: string }

const MAX_TEXT_CHARS = 480;
const MAX_AUDIO_BYTES = 2 * 1024 * 1024;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 30;
const ALLOWED_EMOTIONS = new Set(["happy", "sad", "confused", "whisper"]);
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function cors(req: Request, env: Env): Record<string, string> {
  const configured = env.ALLOWED_ORIGIN;
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
  if (!configured || configured === "*") {
    headers["Access-Control-Allow-Origin"] = "*";
  } else {
    const allowed = configured.split(",").map((o) => o.trim()).filter(Boolean);
    const origin = req.headers.get("Origin");
    if (origin && allowed.includes(origin)) {
      headers["Access-Control-Allow-Origin"] = origin;
      headers["Vary"] = "Origin";
    }
  }
  return headers;
}

function isRateLimited(req: Request): { limited: boolean; retryAfter: number } {
  const now = Date.now();
  const ip = req.headers.get("CF-Connecting-IP") || req.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() || "unknown";
  if (rateBuckets.size > 1000) {
    for (const [k, v] of rateBuckets) {
      if (v.resetAt <= now) rateBuckets.delete(k);
    }
  }
  const entry = rateBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { limited: false, retryAfter: 0 };
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX) {
    return { limited: true, retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
  }
  return { limited: false, retryAfter: 0 };
}

async function hash(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const json = (req: Request, env: Env, body: unknown, status = 200, extraHeaders?: Record<string, string>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...cors(req, env), ...extraHeaders },
  });

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req, env) });
    const url = new URL(req.url);
    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return json(req, env, { ok: true, service: "pesalam-api" });
    }
    if (!env.SARVAM_API_KEY) return json(req, env, { error: "SARVAM_API_KEY not set" }, 501);

    const { limited, retryAfter } = isRateLimited(req);
    if (limited) {
      return json(req, env, { error: "rate limit exceeded", retry_after: retryAfter }, 429, {
        "Retry-After": String(retryAfter),
      });
    }

    if (url.pathname === "/api/tts" && req.method === "POST") {
      let payload: { text?: unknown; emotion?: unknown; pace?: unknown };
      try {
        payload = (await req.json()) as { text?: unknown; emotion?: unknown; pace?: unknown };
      } catch {
        return json(req, env, { error: "invalid JSON body" }, 400);
      }
      if (typeof payload.text !== "string") return json(req, env, { error: "text is required" }, 400);
      const text = payload.text.trim();
      if (!text) return json(req, env, { error: "text is required" }, 400);
      if (text.length > MAX_TEXT_CHARS) {
        return json(req, env, { error: `text too long (max ${MAX_TEXT_CHARS} chars)` }, 400);
      }
      const safePace = typeof payload.pace === "number" && payload.pace >= 0.5 && payload.pace <= 1.25
        ? Number(payload.pace.toFixed(2))
        : 0.85;
      const emotion = typeof payload.emotion === "string" ? payload.emotion : "";
      const model = env.SARVAM_TTS_MODEL ?? "bulbul:v3";
      const isBeta = model !== "bulbul:v3";
      // Beta model needs its own Tamil speaker (set via secret); without it,
      // use the standard voice rather than an English default voice.
      const useBeta = isBeta && !!env.SARVAM_TTS_SPEAKER;
      const tag = useBeta && ALLOWED_EMOTIONS.has(emotion) ? `<${emotion}>` : "";
      const spoken = tag + text;
      const cacheKey = new Request(`https://pesalam-cache/tts/${await hash(`${spoken}|${safePace}|${useBeta ? "b" : "s"}`)}`);
      const cache = (caches as unknown as { default: Cache }).default;
      const hit = await cache.match(cacheKey);
      if (hit) {
        const body = (await hit.json()) as Record<string, unknown>;
        return json(req, env, { ...body, cached: true });
      }
      const call = (m: string, speaker: string, txt: string) => fetch("https://api.sarvam.ai/text-to-speech", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-subscription-key": env.SARVAM_API_KEY },
        body: JSON.stringify({
          text: txt,
          language_code: "ta-IN",
          model: m,
          speaker,
          pace: safePace,
          output_audio_codec: "wav",
        }),
        signal: AbortSignal.timeout(90_000),
      });
      let r = useBeta
        ? await call(model, env.SARVAM_TTS_SPEAKER as string, spoken)
        : await call("bulbul:v3", "shubh", text);
      let engine = useBeta ? "latest" : "standard";
      if (!r.ok && useBeta) {
        // Beta model not enabled/expired/error: never break the demo.
        console.log("beta tts failed", r.status, await r.clone().text().catch(() => ""));
        r = await call("bulbul:v3", "shubh", text);
        engine = "standard-fallback";
      }
      const body = (await r.json()) as Record<string, unknown>;
      if (Array.isArray(body.warnings) && body.warnings.length) console.log("tts warnings", body.request_id, body.warnings);
      const out = { ...body, voice_engine: engine };
      if (r.ok) await cache.put(cacheKey, json(req, env, out));
      return json(req, env, out, r.status);
    }

    if (url.pathname === "/api/stt" && req.method === "POST") {
      let incoming: FormData;
      try {
        incoming = await req.formData();
      } catch {
        return json(req, env, { error: "multipart/form-data upload is required" }, 400);
      }
      const file = incoming.get("file");
      if (!file || !(file instanceof Blob)) return json(req, env, { error: "file is required" }, 400);
      if (file.size === 0) return json(req, env, { error: "empty audio file" }, 400);
      if (file.size > MAX_AUDIO_BYTES) {
        return json(req, env, { error: `audio too large (max ${MAX_AUDIO_BYTES} bytes)` }, 413);
      }
      const fd = new FormData();
      // Keep the real extension: web sends webm, native sends m4a.
      const name = (file as File).name || "speech.webm";
      fd.append("file", file, name);
      fd.append("model", "saaras:v4");
      fd.append("mode", "codemix");
      fd.append("language_code", "ta-IN");
      const r = await fetch("https://api.sarvam.ai/speech-to-text", {
        method: "POST",
        headers: { "api-subscription-key": env.SARVAM_API_KEY },
        body: fd,
        signal: AbortSignal.timeout(45_000),
      });
      return json(req, env, await r.json(), r.status);
    }

    return json(req, env, { error: "not found" }, 404);
  },
};
