import { useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import { stopSpeaking } from "./api";
import { micAllowed, setMic, startRecorder, type Recorder } from "./audio";

export type MicState = "idle" | "starting" | "recording" | "checking";
const MAX_MS = 8000;
export const METER_MS = 50;

function blockedMessage() {
  if (Platform.OS !== "web")
    return "The mic is off. Allow the microphone for this app in your phone's Settings, then tap the mic again.";
  if (typeof window !== "undefined" && window.isSecureContext === false)
    return "Browsers only allow the mic on a secure page. Open the https:// address instead.";
  return "The mic is blocked here. Allow the microphone for this page, or open it in Chrome or Safari, then tap the mic again.";
}

/** One tap records, a second tap (or the time limit) stops and hands over the clip. */
export function useMic(onClip: (uri: string, /** Loudness every 50 ms, on phones and only when asked for. */ levels: number[]) => Promise<void>, onError: (message: string) => void, maxMs = MAX_MS, metering = false) {
  const [state, setState] = useState<MicState>("idle");
  const [clip, setClip] = useState<string | null>(null);
  const recording = useRef<Recorder | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clipRef = useRef<string | null>(null);
  const levels = useRef<number[]>([]);
  const meter = useRef<ReturnType<typeof setInterval> | null>(null);
  const generation = useRef(0); // Anything older than this belongs to a turn the learner has left.
  const handlers = useRef({ onClip, onError });
  handlers.current = { onClip, onError };

  function keep(uri: string | null) {
    if (clipRef.current?.startsWith("blob:")) URL.revokeObjectURL(clipRef.current);
    clipRef.current = uri;
    setClip(uri);
  }

  async function close(rec: Recorder) {
    if (meter.current) clearInterval(meter.current);
    try {
      return await rec.stop();
    } catch {
      return null;
    } finally {
      await setMic(false).catch(() => {});
    }
  }

  /** Drops the current recording, for example when moving to another exercise. */
  function reset() {
    generation.current++;
    if (timer.current) clearTimeout(timer.current);
    const rec = recording.current;
    recording.current = null;
    if (rec) void close(rec);
    keep(null);
    setState("idle");
  }
  useEffect(() => reset, []);

  async function stop() {
    if (timer.current) clearTimeout(timer.current);
    const rec = recording.current;
    if (!rec) return;
    recording.current = null;
    const turn = generation.current;
    setState("checking");
    const uri = await close(rec);
    if (turn !== generation.current) return;
    if (uri) {
      keep(uri);
      await handlers.current.onClip(uri, levels.current);
    } else handlers.current.onError("No audio captured. Tap the mic and try again.");
    if (turn === generation.current) setState("idle");
  }

  async function toggle() {
    if (state === "recording") return stop();
    if (state !== "idle") return;
    const turn = ++generation.current;
    setState("starting");
    try {
      // Otherwise the mic hears the model answer and marks it as the learner's.
      await stopSpeaking();
      if (!(await micAllowed())) throw new Error("blocked");
      await setMic(true);
      const rec = await startRecorder(metering);
      if (turn !== generation.current) {
        await close(rec);
        return;
      }
      recording.current = rec;
      levels.current = [];
      if (metering) meter.current = setInterval(() => { const db = rec.status().metering; if (typeof db === "number") levels.current.push(db); }, METER_MS);
      setState("recording");
      timer.current = setTimeout(() => void stop(), maxMs);
    } catch {
      if (turn !== generation.current) return;
      setState("idle");
      handlers.current.onError(blockedMessage());
    }
  }

  /** True while the learner is still on the turn that started this work. */
  const currentTurn = () => {
    const turn = generation.current;
    return () => turn === generation.current;
  };

  return { state, clip, toggle, reset, currentTurn };
}
