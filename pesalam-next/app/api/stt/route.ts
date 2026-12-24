import { NextResponse } from "next/server";

// Sarvam Saaras STT proxy (codemix mode for Tanglish learners).
export async function POST(req: Request) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return NextResponse.json({ error: "SARVAM_API_KEY not set" }, { status: 501 });
  const incoming = await req.formData();
  const file = incoming.get("file");
  if (!file) return NextResponse.json({ error: "file is required" }, { status: 400 });
  const fd = new FormData();
  fd.append("file", file as Blob, "speech.webm");
  fd.append("model", "saaras:v4");
  fd.append("mode", "codemix");
  fd.append("language_code", "ta-IN");
  const r = await fetch("https://api.sarvam.ai/speech-to-text", {
    method: "POST",
    headers: { "api-subscription-key": key },
    body: fd,
  });
  return NextResponse.json(await r.json(), { status: r.status });
}
