import * as Speech from "expo-speech";
import { Audio } from "expo-av";

const API = (process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000").replace(/\/+$/, "");

let activeSound: Audio.Sound | null = null;
const ttsMemoryCache = new Map<string, string>(); // `${text}|${pace}|${emotion}` -> base64 wav

async function unloadActiveSound() {
  if (!activeSound) return;
  const prev = activeSound;
  activeSound = null;
  try {
    await prev.stopAsync();
  } catch {
    // ignore if already stopped
  }
  try {
    await prev.unloadAsync();
  } catch {
    // ignore if already unloaded
  }
}

export type SpeakResult = { engine: "sarvam-latest" | "sarvam-standard" | "device-fallback" };

/** Listen: Sarvam Bulbul TTS via backend (with local in-session cache), device voice as fallback. */
export async function speakTamil(
  text: string,
  options: { emotion?: string; slow?: boolean } = {}
): Promise<SpeakResult> {
  const emotion = options.emotion ?? "happy";
  const pace = options.slow ? 0.65 : 0.85;
  const cacheKey = `${text}|${pace}|${emotion}`;

  await unloadActiveSound();

  try {
    // Reset iOS audio routing back to loudspeaker after any prior mic recording.
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
    });

    let audioBase64 = ttsMemoryCache.get(cacheKey);
    let engine: SpeakResult["engine"] = "sarvam-standard";

    if (!audioBase64) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20_000);
      try {
        const r = await fetch(`${API}/api/tts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, emotion, pace }),
          signal: controller.signal,
        });
        if (!r.ok) throw new Error(`tts_http_${r.status}`);
        const j = (await r.json()) as { audios?: string[]; voice_engine?: string };
        audioBase64 = j.audios?.[0];
        if (!audioBase64) throw new Error("tts_empty_audio");
        if (j.voice_engine === "latest") engine = "sarvam-latest";
        // Cap in-session cache to 80 phrases to keep memory bounded.
        if (ttsMemoryCache.size >= 80) {
          const first = ttsMemoryCache.keys().next().value;
          if (first) ttsMemoryCache.delete(first);
        }
        ttsMemoryCache.set(cacheKey, audioBase64);
      } finally {
        clearTimeout(timer);
      }
    }

    const { sound } = await Audio.Sound.createAsync(
      { uri: `data:audio/wav;base64,${audioBase64}` },
      { shouldPlay: true }
    );
    activeSound = sound;
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        if (activeSound === sound) activeSound = null;
        sound.unloadAsync().catch(() => {});
      }
    });
    return { engine };
  } catch {
    Speech.stop();
    Speech.speak(text, { language: "ta-IN", rate: options.slow ? 0.62 : 0.82 });
    return { engine: "device-fallback" };
  }
}

export type TranscribeResult =
  | { ok: true; transcript: string }
  | { ok: false; reason: "offline" | "rate_limited" | "empty" | "error"; message: string };

/** Speak: upload recording to backend, Sarvam Saaras STT transcribes it. */
export async function transcribeDetailed(uri: string): Promise<TranscribeResult> {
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

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30_000);
  try {
    const r = await fetch(`${API}/api/stt`, { method: "POST", body: fd, signal: controller.signal });
    if (r.status === 429) {
      return { ok: false, reason: "rate_limited", message: "Too many voice requests. Wait a moment and try again." };
    }
    if (!r.ok) {
      return { ok: false, reason: "error", message: "Voice service unavailable right now." };
    }
    const j = (await r.json()) as { transcript?: string };
    const transcript = (j.transcript ?? "").trim();
    if (!transcript) {
      return { ok: false, reason: "empty", message: "Did not catch any speech. Try speaking closer to the mic." };
    }
    return { ok: true, transcript };
  } catch {
    return {
      ok: false,
      reason: "offline",
      message: "Voice backend unreachable — check your connection or API URL.",
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Legacy helper kept for simple callers. */
export async function transcribe(uri: string): Promise<string> {
  const res = await transcribeDetailed(uri);
  if (!res.ok) throw new Error(res.message);
  return res.transcript;
}
