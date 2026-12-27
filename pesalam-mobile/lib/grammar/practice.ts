import { SETS } from "./practiceSets.ts";

export type Line = { ta: string; en: string; icon: string };
export type Bucket = { ta: string; en: string; words: string[] };
export type Ask = { key: string; answer: string; options: string[]; hint: string };
export type Gap = Ask & { before: string; after: string; en: string; why: string; /** The wrong word that has to go. */ wrong?: string };
export type Practice = { say: Line[]; sort: Bucket[]; odd: { words: string[]; answer: string; why: string }[]; fill: Omit<Gap, "options">[]; fix: Omit<Gap, "options">[]; wrongs: Record<string, string[]> };

const list = (s: string) => s.split(" ; ").map((x) => x.trim());
export function readSet(text: string): Practice {
  const out: Practice = { say: [], sort: [], odd: [], fill: [], fix: [], wrongs: {} };
  for (const row of text.trim().split("\n")) {
    const [, kind, rest] = /^(\w+) (.*)$/u.exec(row.trim())!;
    if (kind === "sort") {
      const [name, words] = rest.split(" = "), [ta, en] = name.split(" · ");
      out.sort.push({ ta, en, words: list(words) });
      continue;
    }
    const f = rest.split(" | ").map((x) => x.trim());
    if (kind === "say") out.say.push({ ta: f[0], en: f[1], icon: f[2] });
    else if (kind === "odd") { const words = list(f[0]); out.odd.push({ words, answer: words[3], why: f[1] }); }
    else if (kind === "fill" || kind === "fix") {
      const [, before, wrong, after] = /^(.*?)(?:___|\[(.+?)\])(.*)$/u.exec(f[0])!;
      out.wrongs[rest] = list(f[2]);
      out[kind].push({ key: rest, before, after, wrong, answer: f[1], en: f[3], why: f[4], hint: f[4] });
    } else throw new Error(`Unknown practice line: ${row}`);
  }
  return out;
}
const sets = new Map<string, Practice>();
export function practiceOf(id: string): Practice {
  if (!sets.has(id)) sets.set(id, readSet(SETS[id]));
  return sets.get(id)!;
}

type Rng = () => number;
export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** Hear a line, pick what it means. */
export function listenRounds(id: string, rng: Rng = Math.random): (Ask & { line: Line })[] {
  const all = practiceOf(id).say;
  return shuffle(all, rng).slice(0, 4).map((line) => ({
    line, key: line.ta, answer: line.en, hint: "Listen once more, slowly.",
    options: shuffle([line.en, ...shuffle(all.filter((x) => x !== line), rng).slice(0, 2).map((x) => x.en)], rng),
  }));
}
export const oddRounds = (id: string, rng: Rng = Math.random) =>
  practiceOf(id).odd.map((o) => ({ key: o.answer + o.words[0], answer: o.answer, options: shuffle(o.words, rng), hint: "Three of them share something. Which one does not?", why: o.why }));
const gaps = (p: Practice, rows: Practice["fill"], rng: Rng): Gap[] => shuffle(rows, rng).map((g) => ({ ...g, options: shuffle([g.answer, ...p.wrongs[g.key]], rng) }));
export const fillRounds = (id: string, rng: Rng = Math.random) => gaps(practiceOf(id), practiceOf(id).fill, rng);
export const fixRounds = (id: string, rng: Rng = Math.random) => gaps(practiceOf(id), practiceOf(id).fix, rng);
export const sortWords = (id: string, rng: Rng = Math.random) => shuffle(practiceOf(id).sort.flatMap((x, bucket) => x.words.map((ta) => ({ ta, bucket }))), rng);
/** What to play once a gap is filled. A sum such as கடை + இல் plays only its result. */
export const solved = (g: Pick<Gap, "before" | "after" | "answer">) => (g.before.includes("+") ? g.answer : `${g.before}${g.answer}${g.after}`.trim());
export const sayLines = (id: string, rng: Rng = Math.random) => shuffle(practiceOf(id).say, rng).slice(0, 3);
