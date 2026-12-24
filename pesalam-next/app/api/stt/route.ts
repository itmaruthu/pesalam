import { NextResponse } from "next/server";

const MAX_AUDIO_BYTES = 2 * 1024 * 1024;

// Sarvam Saaras STT proxy (codemix mode for Tanglish learners).
export async function POST(req: Request) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return NextResponse.json({ error: "SARVAM_API_KEY not set" }, { status: 501 });

  let incoming: FormData;
  try {
    incoming = await req.formData();
  } catch {
    return NextResponse.json({ error: "multipart/form-data upload is required" }, { status: 400 });
  }
  const file = incoming.get("file");
  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "file is required" }, { status: 400 });
  }
  if (file.size === 0) return NextResponse.json({ error: "empty audio file" }, { status: 400 });
  if (file.size > MAX_AUDIO_BYTES) {
    return NextResponse.json({ error: `audio too large (max ${MAX_AUDIO_BYTES} bytes)` }, { status: 413 });
  }

  const fd = new FormData();
  const name = (file as File).name || "speech.webm";
  fd.append("file", file, name);
  fd.append("model", "saaras:v4");
  fd.append("mode", "codemix");
  fd.append("language_code", "ta-IN");
  const r = await fetch("https://api.sarvam.ai/speech-to-text", {
    method: "POST",
    headers: { "api-subscription-key": key },
    body: fd,
    signal: AbortSignal.timeout(45_000),
  });
  return NextResponse.json(await r.json(), { status: r.status });
}
