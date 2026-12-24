import { NextResponse } from "next/server";

const MAX_TEXT_CHARS = 480;
const ALLOWED_EMOTIONS = new Set(["happy", "sad", "confused", "whisper"]);

// Sarvam TTS proxy. The API key stays on the server.
// SARVAM_TTS_MODEL (Beta Testers early-access model) is read from env only —
// its name is never committed to the repo. Falls back to bulbul:v3.
export async function POST(req: Request) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return NextResponse.json({ error: "SARVAM_API_KEY not set" }, { status: 501 });

  let payload: { text?: unknown; emotion?: unknown; pace?: unknown };
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  if (typeof payload.text !== "string") {
    return NextResponse.json({ error: "text is required" }, { status: 400 });
  }
  const text = payload.text.trim();
  if (!text) return NextResponse.json({ error: "text is required" }, { status: 400 });
  if (text.length > MAX_TEXT_CHARS) {
    return NextResponse.json({ error: `text too long (max ${MAX_TEXT_CHARS} chars)` }, { status: 400 });
  }
  const safePace = typeof payload.pace === "number" && payload.pace >= 0.5 && payload.pace <= 1.25
    ? Number(payload.pace.toFixed(2))
    : 0.85;
  const emotion = typeof payload.emotion === "string" ? payload.emotion : "";
  const model = process.env.SARVAM_TTS_MODEL ?? "bulbul:v3";
  const speaker = process.env.SARVAM_TTS_SPEAKER;
  const useBeta = model !== "bulbul:v3" && Boolean(speaker);
  const spoken = (useBeta && ALLOWED_EMOTIONS.has(emotion) ? `<${emotion}>` : "") + text;

  const call = (m: string, sp: string, txt: string) => fetch("https://api.sarvam.ai/text-to-speech", {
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

  let r = useBeta ? await call(model, speaker as string, spoken) : await call("bulbul:v3", "shubh", text);
  let engine = useBeta ? "latest" : "standard";
  if (!r.ok && useBeta) {
    r = await call("bulbul:v3", "shubh", text);
    engine = "standard-fallback";
  }
  const body = await r.json();
  return NextResponse.json({ ...body, voice_engine: engine }, { status: r.status });
}
