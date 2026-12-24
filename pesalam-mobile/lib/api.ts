import * as Speech from "expo-speech";
import { Audio } from "expo-av";

const API = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

/** Listen: Sarvam Bulbul TTS via backend, device voice as fallback. */
export async function speakTamil(text: string, emotion: string = "happy") {
  try {
    const r = await fetch(`${API}/api/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, emotion }),
    });
    if (!r.ok) throw new Error("tts");
    const j = await r.json();
    const { sound } = await Audio.Sound.createAsync({
      uri: `data:audio/wav;base64,${j.audios[0]}`,
    });
    await sound.playAsync();
  } catch {
    Speech.speak(text, { language: "ta-IN", rate: 0.82 });
  }
}

/** Speak: upload recording to backend, Sarvam Saaras STT transcribes it. */
export async function transcribe(uri: string): Promise<string> {
  const fd = new FormData();
  if (uri.startsWith("blob:") || uri.startsWith("data:")) {
    // Web: expo-av hands back a blob: URI; FormData needs the actual Blob.
    const blob = await (await fetch(uri)).blob();
    const ext = blob.type.includes("mp4") || blob.type.includes("m4a") ? "m4a" : "webm";
    fd.append("file", blob, `speech.${ext}`);
  } else {
    // Native (iOS/Android): React Native FormData accepts a {uri,name,type} part.
    fd.append("file", { uri, name: "speech.m4a", type: "audio/m4a" } as unknown as Blob);
  }
  const r = await fetch(`${API}/api/stt`, { method: "POST", body: fd });
  if (!r.ok) throw new Error("stt");
  const j = await r.json();
  return j.transcript ?? "";
}
