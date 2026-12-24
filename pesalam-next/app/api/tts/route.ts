import { NextResponse } from "next/server";

// Sarvam TTS proxy. The API key stays on the server.
// SARVAM_TTS_MODEL (Beta Testers early-access model) is read from env only —
// its name is never committed to the repo. Falls back to bulbul:v3.
export async function POST(req: Request) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return NextResponse.json({ error: "SARVAM_API_KEY not set" }, { status: 501 });
  const { text } = await req.json();
  if (!text || typeof text !== "string") {
    return NextResponse.json({ error: "text is required" }, { status: 400 });
  }
  const call = (model: string, speaker: string) => fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-subscription-key": key },
    body: JSON.stringify({
      text, language_code: "ta-IN", model, speaker, pace: 0.85, output_audio_codec: "wav",
    }),
  });
  const model = process.env.SARVAM_TTS_MODEL ?? "bulbul:v3";
  let r = await call(model, process.env.SARVAM_TTS_SPEAKER ?? "shubh");
  let engine = model === "bulbul:v3" ? "standard" : "latest";
  if (!r.ok && model !== "bulbul:v3") {
    r = await call("bulbul:v3", "shubh");
    engine = "standard-fallback";
  }
  const body = await r.json();
  return NextResponse.json({ ...body, voice_engine: engine }, { status: r.status });
}
