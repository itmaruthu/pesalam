import { teacherPayload, teacherSpeech } from "./teacherVoice.js";
import { hear, paattiChat, secretMessage } from "./speaking.js";
// Pesalam Sarvam proxy on Firebase Functions (2nd gen).
// Secrets (never in GitHub/app): firebase functions:secrets:set SARVAM_API_KEY
// Optional Beta Testers secrets: SARVAM_TTS_MODEL, SARVAM_TTS_SPEAKER
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import Busboy from "busboy";

const SARVAM_API_KEY = defineSecret("SARVAM_API_KEY");
const SARVAM_TTS_MODEL = defineSecret("SARVAM_TTS_MODEL");
const SARVAM_TTS_SPEAKER = defineSecret("SARVAM_TTS_SPEAKER");

const MAX_TEXT_CHARS = 480;
const MAX_AUDIO_BYTES = 2 * 1024 * 1024; // 2 MB (~15-20s compressed speech)
const MAX_CACHE_ENTRIES = 250;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 30;
const ALLOWED_EMOTIONS = new Set(["happy", "sad", "confused", "whisper"]);

const cache = new Map(); // Bounded LRU cache (phrase+engine+pace -> response body)
const rateBuckets = new Map(); // ip -> { count, resetAt }

function getCache(key) {
  if (!cache.has(key)) return undefined;
  const val = cache.get(key);
  cache.delete(key);
  cache.set(key, val);
  return val;
}

function setCache(key, val) {
  if (cache.has(key)) cache.delete(key);
  else if (cache.size >= MAX_CACHE_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(key, val);
}

function isRateLimited(req) {
  const now = Date.now();
  const fwd = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(",")[0]?.trim() || req.ip || "unknown";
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

function cors(req, res) {
  const configured = process.env.ALLOWED_ORIGIN;
  if (!configured || configured === "*") {
    res.set("Access-Control-Allow-Origin", "*");
  } else {
    const allowed = configured.split(",").map((o) => o.trim()).filter(Boolean);
    const origin = req.headers.origin;
    const allowLocal = allowed.some((o) => /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(o));
    const isLocalOrigin = origin && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
    if (origin && (allowed.includes(origin) || (allowLocal && isLocalOrigin))) {
      res.set("Access-Control-Allow-Origin", origin);
      res.set("Vary", "Origin");
    }
  }
  res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  res.set("Access-Control-Max-Age", "86400");
}

async function tts(req, res) {
  const { text: rawText, emotion, pace } = req.body || {};
  if (typeof rawText !== "string") return res.status(400).json({ error: "text is required" });
  const text = rawText.trim();
  if (!text) return res.status(400).json({ error: "text is required" });
  if (text.length > MAX_TEXT_CHARS) {
    return res.status(400).json({ error: `text too long (max ${MAX_TEXT_CHARS} chars)` });
  }
  const safePace = typeof pace === "number" && pace >= 0.5 && pace <= 1.25 ? Number(pace.toFixed(2)) : 0.85;
  const key = SARVAM_API_KEY.value().trim();
  const voice = teacherPayload({teacher:req.body.teacher, emotion, text, pace:safePace});
  if (voice) {
    const cacheKey = JSON.stringify(voice);
    const hit = getCache(cacheKey);
    if (hit) return res.json({...hit,cached:true});
    const {status,body} = await teacherSpeech(voice,key);
    if (status===200) setCache(cacheKey,body);
    return res.status(status).json(body);
  }
  let model = "", speaker = "";
  try { model = SARVAM_TTS_MODEL.value(); speaker = SARVAM_TTS_SPEAKER.value(); } catch {}
  const useBeta = Boolean(model && model !== "bulbul:v3" && speaker);
  const spoken = (useBeta && ALLOWED_EMOTIONS.has(emotion) ? `<${emotion}>` : "") + text;
  const ck = `${spoken}|${safePace}|${useBeta ? "b" : "s"}`;
  const cached = getCache(ck);
  if (cached) return res.json({ ...cached, cached: true });

  const call = (m, sp, txt) => fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-subscription-key": key },
    body: JSON.stringify({
      text: txt,
      language_code: "ta-IN",
      model: m,
      speaker: sp,
      pace: safePace,
      output_audio_codec: "wav",
    }),
    signal: AbortSignal.timeout(90_000),
  });
  let r = useBeta ? await call(model, speaker, spoken) : await call("bulbul:v3", "shubh", text);
  let engine = useBeta ? "latest" : "standard";
  if (!r.ok && useBeta) {
    r = await call("bulbul:v3", "shubh", text);
    engine = "standard-fallback";
  }
  const body = await r.json();
  const out = { ...body, voice_engine: engine };
  if (r.ok) setCache(ck, out);
  return res.status(r.status).json(out);
}

/** Answers with the uploaded recording once it has been checked. `use` gets the clip and the form's text fields. */
function withClip(req, res, use) {
  const ct = String(req.headers["content-type"] || "");
  if (!ct.includes("multipart/form-data") || !req.rawBody) {
    return res.status(400).json({ error: "multipart/form-data audio upload is required" });
  }
  let settled = false;
  const finishWith = (status, payload) => {
    if (settled) return;
    settled = true;
    res.status(status).json(payload);
  };

  const bb = Busboy({
    headers: req.headers,
    limits: { files: 1, fileSize: MAX_AUDIO_BYTES, fields: 4, fieldSize: 500 },
  });
  const chunks = [];
  const fields = {};
  let filename = "speech.webm";
  let mime = "audio/webm";
  let tooLarge = false;

  bb.on("field", (name, value) => { fields[name] = value; });
  bb.on("file", (_name, file, info) => {
    filename = info.filename || filename;
    mime = info.mimeType || mime;
    file.on("limit", () => { tooLarge = true; });
    file.on("data", (d) => chunks.push(d));
  });
  bb.on("error", () => finishWith(400, { error: "malformed multipart upload" }));
  bb.on("finish", async () => {
    if (settled) return;
    if (tooLarge) return finishWith(413, { error: `audio too large (max ${MAX_AUDIO_BYTES} bytes)` });
    if (!chunks.length) return finishWith(400, { error: "file is required" });
    try {
      const baseMime = String(mime || "").split(";")[0].trim().toLowerCase();
      const safeMime =
        !baseMime || baseMime === "application/octet-stream"
          ? filename.endsWith(".m4a") || filename.endsWith(".mp4")
            ? "audio/mp4"
            : "audio/webm"
          : baseMime === "video/webm"
            ? "audio/webm"
            : baseMime === "audio/x-m4a"
              ? "audio/mp4"
              : baseMime;
      const clip = { blob: new Blob([Buffer.concat(chunks)], { type: safeMime }), filename };
      const { status, body } = await use(clip, fields, SARVAM_API_KEY.value().trim());
      return finishWith(status, body);
    } catch (e) {
      console.error("speech error", e);
      return finishWith(502, { error: "speech recognition upstream error" });
    }
  });
  bb.end(req.rawBody);
}

export const api = onRequest(
  { secrets: [SARVAM_API_KEY, SARVAM_TTS_MODEL, SARVAM_TTS_SPEAKER], timeoutSeconds: 120, memory: "512MiB", region: "asia-south1" },
  async (req, res) => {
    cors(req, res);
    if (req.method === "OPTIONS") return res.status(204).send("");
    if (req.method === "GET" && (req.path === "/" || req.path === "/health")) {
      return res.json({ ok: true, service: "pesalam-api-firebase" });
    }
    const { limited, retryAfter } = isRateLimited(req);
    if (limited) {
      res.set("Retry-After", String(retryAfter));
      return res.status(429).json({ error: "rate limit exceeded", retry_after: retryAfter });
    }
    try {
      if (req.path.endsWith("/api/tts") && req.method === "POST") return await tts(req, res);
      if (req.path.endsWith("/api/stt") && req.method === "POST") return withClip(req, res, (clip, f, key) => hear(clip, f.mode === "timed" ? "timed" : "codemix", key));
      if (req.path.endsWith("/api/secret") && req.method === "POST") return withClip(req, res, (clip, f, key) => secretMessage(clip, f.message, key));
      if (req.path.endsWith("/api/chat") && req.method === "POST") {
        const { status, body } = await paattiChat(req.body, SARVAM_API_KEY.value().trim());
        return res.status(status).json(body);
      }
      return res.status(404).json({ error: "not found" });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: "proxy error" });
    }
  });
