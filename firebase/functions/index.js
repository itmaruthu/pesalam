// Pesalam Sarvam proxy on Firebase Functions (2nd gen).
// Secrets (never in GitHub/app): firebase functions:secrets:set SARVAM_API_KEY
// Optional Beta Testers secrets: SARVAM_TTS_MODEL, SARVAM_TTS_SPEAKER
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import Busboy from "busboy";

const SARVAM_API_KEY = defineSecret("SARVAM_API_KEY");
const SARVAM_TTS_MODEL = defineSecret("SARVAM_TTS_MODEL");
const SARVAM_TTS_SPEAKER = defineSecret("SARVAM_TTS_SPEAKER");
const cache = new Map(); // phrase -> response body (warm instance cache)

function cors(res) {
  res.set("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
}

async function tts(req, res) {
  const { text, emotion } = req.body || {};
  if (!text) return res.status(400).json({ error: "text is required" });
  if (text.length > 480) return res.status(400).json({ error: "text too long (max 480 chars)" });
  const key = SARVAM_API_KEY.value();
  let model = "", speaker = "";
  try { model = SARVAM_TTS_MODEL.value(); speaker = SARVAM_TTS_SPEAKER.value(); } catch {}
  const useBeta = model && model !== "bulbul:v3" && speaker;
  const emotions = ["happy", "sad", "confused", "whisper"];
  const spoken = (useBeta && emotions.includes(emotion) ? `<${emotion}>` : "") + text;
  const ck = spoken + (useBeta ? "|b" : "|s");
  if (cache.has(ck)) return res.json({ ...cache.get(ck), cached: true });
  const call = (m, sp, txt) => fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-subscription-key": key },
    body: JSON.stringify({ text: txt, language_code: "ta-IN", model: m, speaker: sp, pace: 0.85, output_audio_codec: "wav" }),
    signal: AbortSignal.timeout(90_000),
  });
  let r = useBeta ? await call(model, speaker, spoken) : await call("bulbul:v3", "shubh", text);
  let engine = useBeta ? "latest" : "standard";
  if (!r.ok && useBeta) { r = await call("bulbul:v3", "shubh", text); engine = "standard-fallback"; }
  const body = await r.json();
  const out = { ...body, voice_engine: engine };
  if (r.ok) cache.set(ck, out);
  return res.status(r.status).json(out);
}

function stt(req, res) {
  const bb = Busboy({ headers: req.headers });
  const chunks = []; let filename = "speech.webm"; let mime = "audio/webm";
  bb.on("file", (_name, file, info) => { filename = info.filename || filename; mime = info.mimeType || mime;
    file.on("data", (d) => chunks.push(d)); });
  bb.on("finish", async () => {
    if (!chunks.length) return res.status(400).json({ error: "file is required" });
    const fd = new FormData();
    fd.append("file", new Blob([Buffer.concat(chunks)], { type: mime }), filename);
    fd.append("model", "saaras:v4"); fd.append("mode", "codemix"); fd.append("language_code", "ta-IN");
    const r = await fetch("https://api.sarvam.ai/speech-to-text", {
      method: "POST", headers: { "api-subscription-key": SARVAM_API_KEY.value() }, body: fd });
    return res.status(r.status).json(await r.json());
  });
  bb.end(req.rawBody);
}

export const api = onRequest(
  { secrets: [SARVAM_API_KEY, SARVAM_TTS_MODEL, SARVAM_TTS_SPEAKER], timeoutSeconds: 120, memory: "512MiB", region: "asia-south1" },
  async (req, res) => {
    cors(res);
    if (req.method === "OPTIONS") return res.status(204).send("");
    try {
      if (req.path.endsWith("/api/tts") && req.method === "POST") return await tts(req, res);
      if (req.path.endsWith("/api/stt") && req.method === "POST") return stt(req, res);
      return res.json({ ok: true, service: "pesalam-api-firebase" });
    } catch (e) { console.error(e); return res.status(500).json({ error: "proxy error" }); }
  });
