// Pesalam Sarvam proxy on Cloudflare Workers (free tier).
// Secret: wrangler secret put SARVAM_API_KEY  (never in GitHub, never in the app)
// SARVAM_TTS_MODEL / SARVAM_TTS_SPEAKER are set as Worker secrets/vars at deploy
// time (Beta Testers early-access model name must not be committed to the repo).
export interface Env { SARVAM_API_KEY: string; ALLOWED_ORIGIN?: string; SARVAM_TTS_MODEL?: string; SARVAM_TTS_SPEAKER?: string }

const cors = (env: Env) => ({
  "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN ?? "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
});
async function hash(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const json = (env: Env, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors(env) } });

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(env) });
    const url = new URL(req.url);
    if (!env.SARVAM_API_KEY) return json(env, { error: "SARVAM_API_KEY not set" }, 501);

    if (url.pathname === "/api/tts" && req.method === "POST") {
      const { text, emotion } = (await req.json()) as { text?: string; emotion?: string };
      if (!text) return json(env, { error: "text is required" }, 400);
      if (text.length > 480) return json(env, { error: "text too long (max 480 chars)" }, 400);
      const model = env.SARVAM_TTS_MODEL ?? "bulbul:v3";
      const isBeta = model !== "bulbul:v3";
      // Beta model needs its own Tamil speaker (set via secret); without it,
      // use the standard voice rather than an English default voice.
      const useBeta = isBeta && !!env.SARVAM_TTS_SPEAKER;
      const emotions = ["happy", "sad", "confused", "whisper"];
      const tag = useBeta && emotion && emotions.includes(emotion) ? `<${emotion}>` : "";
      const spoken = tag + text;
      // Cache fixed lesson phrases: beta generation is slow, phrases repeat.
      const cacheKey = new Request(`https://pesalam-cache/tts/${await hash(spoken + (useBeta ? "b" : "s"))}`);
      const cache = (caches as unknown as { default: Cache }).default;
      const hit = await cache.match(cacheKey);
      if (hit) {
        const body = (await hit.json()) as Record<string, unknown>;
        return json(env, { ...body, cached: true });
      }
      const call = (m: string, speaker: string, txt: string) => fetch("https://api.sarvam.ai/text-to-speech", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-subscription-key": env.SARVAM_API_KEY },
        body: JSON.stringify({ text: txt, language_code: "ta-IN", model: m, speaker, pace: 0.85, output_audio_codec: "wav" }),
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
      if (r.ok) await cache.put(cacheKey, json(env, out));
      return json(env, out, r.status);
    }

    if (url.pathname === "/api/stt" && req.method === "POST") {
      const incoming = await req.formData();
      const file = incoming.get("file");
      if (!file) return json(env, { error: "file is required" }, 400);
      const fd = new FormData();
      // Keep the real extension: web sends webm, native sends m4a.
      const name = (file as File).name || "speech.webm";
      fd.append("file", file as Blob, name);
      fd.append("model", "saaras:v4");
      fd.append("mode", "codemix");
      fd.append("language_code", "ta-IN");
      const r = await fetch("https://api.sarvam.ai/speech-to-text", {
        method: "POST",
        headers: { "api-subscription-key": env.SARVAM_API_KEY },
        body: fd,
      });
      return json(env, await r.json(), r.status);
    }

    return json(env, { ok: true, service: "pesalam-api" });
  },
};
