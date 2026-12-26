export type Point = { x: number; y: number };
export type Stroke = Point[];
/** Splits Tamil text into written letters, keeping vowel signs with their consonant. */
export const letters = (text: string) => text.normalize("NFC").match(/\P{M}\p{M}*/gu) ?? [];

/** Picks one word worth writing from a phrase: the longest that still fits a phone comfortably. */
export function writingWord(phrase: string): string {
  const words = phrase
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^\p{L}\p{M}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => /[\u0B80-\u0BFF]/u.test(w));
  const bySize = [...words].sort((a, b) => letters(b).length - letters(a).length);
  return bySize.find((w) => letters(w).length <= 4) ?? bySize.at(-1) ?? "";
}

/** Long words are written in even parts of at most four letters. */
export function writingParts(word: string): string[] {
  const all = letters(word);
  const count = Math.max(1, Math.ceil(all.length / 4));
  const size = Math.ceil(all.length / count);
  return Array.from({ length: count }, (_, i) => all.slice(i * size, (i + 1) * size).join(""));
}

const inkLength = (strokes: Stroke[]) =>
  strokes.reduce((sum, s) => sum + s.reduce((d, p, i) => (i ? d + Math.hypot(p.x - s[i - 1].x, p.y - s[i - 1].y) : 0), 0), 0);

/** True once there is enough ink on the pad to be worth comparing. */
export const hasWriting = (strokes: Stroke[]) => inkLength(strokes) >= 40;
