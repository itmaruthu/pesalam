import { webAudio } from "./webAudio.ts";

// Small game sounds, drawn as notes. Browsers play them directly; phones get them as short clips from audio.ts.
export type SfxKind = "tap" | "catch" | "win" | "wrong" | "fanfare";

let muted = false;
export function setSfxMuted(next: boolean) {
  muted = next;
}

export function isSfxMuted(): boolean {
  return muted;
}

let phonePlayer: ((kind: SfxKind, combo: number) => void) | null = null;
export function setPhoneSfx(play: (kind: SfxKind, combo: number) => void) {
  phonePlayer = play;
}

type Note = [freq: number, end: number, length: number, type: OscillatorType, at: number, volume: number];

export function sfxNotes(kind: SfxKind, combo = 1): Note[] {
  const up = Math.min(5, Math.max(0, combo - 1));
  if (kind === "tap") return [[480, 660, 0.06, "triangle", 0, 0.09]];
  if (kind === "catch") return [[560 + up * 45, 880 + up * 45, 0.12, "sine", 0, 0.14], [880 + up * 45, 1120 + up * 45, 0.11, "triangle", 0.07, 0.11]];
  if (kind === "win") return [
    [523 + up * 35, 523 + up * 35, 0.09, "triangle", 0, 0.13], [659 + up * 35, 659 + up * 35, 0.09, "triangle", 0.08, 0.13],
    [784 + up * 35, 988 + up * 35, 0.16, "sine", 0.16, 0.14]];
  if (kind === "wrong") return [[310, 150, 0.22, "sawtooth", 0, 0.09], [210, 120, 0.22, "triangle", 0.12, 0.09]];
  return [[523, 523, 0.1, "triangle", 0, 0.14], [659, 659, 0.1, "triangle", 0.09, 0.14], [784, 784, 0.1, "triangle", 0.18, 0.14], [1046, 1046, 0.28, "sine", 0.27, 0.16]];
}

export function playSfx(kind: SfxKind, combo: number = 1) {
  if (muted) return;
  if (phonePlayer) return phonePlayer(kind, combo);
  const ctx = webAudio();
  if (!ctx) return;
  try {
    if (ctx.state === "suspended") void ctx.resume().catch(() => {});
    for (const [freq, end, length, type, at, volume] of sfxNotes(kind, combo)) {
      const now = ctx.currentTime + at;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (end !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, end), now + length);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + length);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + length + 0.02);
    }
  } catch {
    // A browser may refuse sound before the first tap.
  }
}
