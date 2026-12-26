import { useEffect, useRef, useState } from "react";
import { playClip, speakTamil, stopSpeaking, type Voice } from "../../lib/api";
import { MouthLine } from "./Actor";

const FLAP = [1, 3, 1, 2, 0, 1, 3, 2]; // Lips for sound we cannot measure: a phone voice, or the learner's own clip.

/** Speech that moves a character: lips, the word being said, and what happens when the line ends. */
export function useVoice() {
  const mouth = useRef(new MouthLine()).current;
  const [speaking, setSpeaking] = useState<"me" | "them" | null>(null);
  const [word, setWord] = useState(-1);
  const line = useRef(0);
  const flap = useRef<ReturnType<typeof setInterval> | null>(null);

  function rest() {
    if (flap.current) clearInterval(flap.current);
    flap.current = null;
    mouth.set(null);
  }
  function hush() {
    line.current++;
    rest();
    setSpeaking(null);
    setWord(-1);
    void stopSpeaking();
  }
  useEffect(() => () => { line.current++; rest(); void stopSpeaking(); }, []);

  function mime() {
    if (flap.current) return;
    let i = 0;
    flap.current = setInterval(() => mouth.set(FLAP[i++ % FLAP.length]), 110);
  }

  async function say(text: string, who: "me" | "them", voice: Voice, { slow = false, emotion, after }: { slow?: boolean; emotion?: string; after?: () => void } = {}) {
    const mine = ++line.current;
    const live = () => mine === line.current;
    rest();
    const spoken = text.replace("…", "");
    const words = spoken.split(/\s+/).map((w) => [...w].length + 1);
    const total = words.reduce((a, b) => a + b, 0);
    const wordAt = (p: number) => {
      let sum = 0;
      return Math.max(0, words.findIndex((n) => (sum += n) >= p * total));
    };
    setSpeaking(who);
    setWord(0);
    const end = () => {
      if (!live()) return;
      rest();
      setSpeaking(null);
      setWord(-1);
      after?.();
    };
    const result = await speakTamil(spoken, {
      teacher: voice, slow, emotion, onEnd: end,
      onMouth: (shape, progress) => {
        if (!live()) return;
        mouth.set(shape);
        if (shape !== null && progress !== undefined) setWord(wordAt(progress));
      },
    }).catch(() => ({ engine: "silent" as const }));
    if (!live() || (result.engine !== "silent" && result.engine !== "device-fallback")) return;
    // No measured sound: the scene still plays, so the words can be read.
    mime();
    if (result.engine === "silent") {
      const ms = 700 + total * (slow ? 120 : 85), start = Date.now();
      const tick = setInterval(() => {
        if (!live()) return clearInterval(tick);
        const p = (Date.now() - start) / ms;
        if (p < 1) return setWord(wordAt(p));
        clearInterval(tick);
        end();
      }, 90);
    }
  }

  /** The learner's own recording, spoken by their character. */
  async function own(uri: string, after?: () => void) {
    const mine = ++line.current;
    const done = () => {
      if (mine !== line.current) return;
      rest();
      setSpeaking(null);
      after?.();
    };
    setSpeaking("me");
    mime();
    const limit = setTimeout(done, 9000);
    try { await playClip(uri, () => { clearTimeout(limit); done(); }); } catch { clearTimeout(limit); done(); }
  }

  return { mouth, speaking, word, say, own, hush };
}
