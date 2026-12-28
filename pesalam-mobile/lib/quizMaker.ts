import { fuse, guardians, vowels } from "./adventure.ts";
import { alphabet } from "./alphabet.ts";
import { EXAMPLE_LIST } from "./examples.ts";
import { letters } from "./grammar/lessons.ts";
import { UNITS } from "./lessons.ts";
import { EZHUTHU } from "./mystery.ts";

/**
 * Makes quiz questions from everything the app teaches, so no two rounds are alike.
 * `ask` and any English option are the app’s English: the screen shows them in the learner’s language.
 */
export type QuizQ = {
  /** What is asked, for not asking it again soon. */ key: string;
  topic: Exclude<Topic, "mix">; ask: string;
  /** Large, as it is: Tamil, a picture, or a sound in the learner’s letters. */ show?: string;
  /** English that says what the Tamil means. */ hint?: string;
  /** Played aloud, and not written. */ listen?: string;
  options: string[]; answer: string;
  /** Shown once answered. */ ta: string; en?: string; why?: string;
};
export type Topic = "mix" | "letters" | "words" | "listen" | "sentences";
export const TOPICS: { id: Topic; icon: string; name: string }[] = [
  { id: "mix", icon: "🎲", name: "Surprise me" }, { id: "letters", icon: "🔤", name: "Letters" }, { id: "words", icon: "🥭", name: "Words" },
  { id: "listen", icon: "🎧", name: "Listening" }, { id: "sentences", icon: "💬", name: "Sentences" },
];
export const ROUND = 10;
/** How many past questions are remembered. */ export const REMEMBER = 200;

type Rng = () => number;
type Word = { ta: string; en: string; icon?: string };
/** How the learner sees things: meanings in their language, sounds in their letters. */
export type Eyes = { t: (en: string) => string; sound: (ta: string) => string };

export const pick = <T>(list: readonly T[], rng: Rng) => list[Math.floor(rng() * list.length)];
export function mixUp<T>(list: readonly T[], rng: Rng): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const once = <T extends Word>(list: T[]) => [...new Map(list.map((w) => [w.ta, w])).values()];
/** Rare or old words, and signs whose picture says too little. */
const HARD = new Set(["ஔவியம்", "ஔடதம்", "ஔவையார்", "எஃகு", "அஃது", "இஃது", "செவ்வாய்", "ஈரம்", "ஐயா", "ஈ"]);
const pictured: Word[] = once(alphabet.flatMap((a) => a.words.map(([icon, ta, , en]) => ({ ta, en, icon })))).filter((w) => !HARD.has(w.ta));
const twice = new Set(pictured.map((w) => w.icon!).filter((icon, i, all) => all.indexOf(icon) !== i));
/** Words with a picture that no other word shares. */
export const PICTURES = pictured.filter((w) => !twice.has(w.icon!));
export const WORDS: Word[] = once([...UNITS.flatMap((u) => u.phrases).filter((p) => !/[\s…]/.test(p.ta)).map((p) => ({ ta: p.ta.replace(/[?!.]/g, ""), en: p.en })), ...pictured]);
export const SENTENCES: Word[] = once(EXAMPLE_LIST.filter((p) => { const n = p.ta.split(/\s+/).length; return n >= 2 && n <= 5 && !p.ta.includes("…"); }).map((p) => ({ ta: p.ta, en: p.en })));

/** Three others that do not look the same as the answer, or as each other, once shown. */
function others<T>(list: readonly T[], shown: (x: T) => string, taken: string[], rng: Rng, n = 3): string[] | null {
  const used = new Set(taken), out: string[] = [];
  for (const x of mixUp(list, rng)) {
    const s = shown(x);
    if (used.has(s)) continue;
    used.add(s); out.push(s);
    if (out.length === n) return out;
  }
  return null;
}

const SWAPS: [string, string][] = [["ல", "ள"], ["ள", "ழ"], ["ழ", "ல"], ["ண", "ன"], ["ன", "ண"], ["ர", "ற"], ["ற", "ர"], ["ி", "ீ"], ["ீ", "ி"], ["ு", "ூ"], ["ூ", "ு"], ["ெ", "ே"], ["ே", "ெ"], ["ொ", "ோ"], ["ோ", "ொ"]];
/** Spellings a learner might mix up: a sister letter, a short or long vowel, one letter of a double left out. */
export function misspellings(ta: string): string[] {
  const out = new Set<string>();
  const chars = [...ta];
  chars.forEach((c, i) => SWAPS.forEach(([a, b]) => { if (c === a) out.add([...chars.slice(0, i), b, ...chars.slice(i + 1)].join("")); }));
  const l = letters(ta);
  l.forEach((x, i) => { if (i && x.endsWith("்") && l[i + 1]?.[0] === x[0]) out.add([...l.slice(0, i), ...l.slice(i + 1)].join("")); });
  out.delete(ta);
  WORDS.forEach((w) => out.delete(w.ta)); // Another real word would be a fair answer to nobody.
  return [...out];
}

type Maker = (rng: Rng, eyes: Eyes) => QuizQ | null;
const meaningOf = (list: Word[], topic: QuizQ["topic"], listen: boolean): Maker => (rng, { t }) => {
  const w = pick(list, rng), wrong = others(list, (x) => x.en, [w.en], rng, 12)?.filter((en, i, all) => t(en) !== t(w.en) && all.findIndex((x) => t(x) === t(en)) === i).slice(0, 3);
  return wrong?.length === 3 ? { key: `mean:${w.ta}`, topic, ask: listen ? "Listen. What does it mean?" : "What does this mean?", ...(listen ? { listen: w.ta } : { show: w.ta }), options: mixUp([w.en, ...wrong], rng), answer: w.en, ta: w.ta, en: w.en } : null;
};
const tamilOf = (list: Word[], topic: QuizQ["topic"], listen: boolean): Maker => (rng, { t }) => {
  const w = pick(list, rng), wrong = others(list.filter((x) => t(x.en) !== t(w.en)), (x) => x.ta, [w.ta], rng);
  return wrong && { key: `ta:${w.ta}`, topic, ask: listen ? "Tap what you hear." : "How do you say this in Tamil?", ...(listen ? { listen: w.ta } : { hint: w.en }), options: mixUp([w.ta, ...wrong], rng), answer: w.ta, ta: w.ta, en: w.en };
};
const BASIC = [...vowels, ...guardians];
const MAKERS: Record<Exclude<Topic, "mix">, Maker[]> = {
  letters: [
    // A letter from its sound.
    (rng, { sound }) => {
      const all = rng() < 0.5 ? vowels : guardians, a = pick(all, rng);
      if (all.some((x) => x !== a && sound(x) === sound(a))) return null; // Two letters with one sound cannot be told apart.
      const wrong = others(all, (x) => x, [a], rng);
      return wrong && { key: `sound:${a}`, topic: "letters", ask: "Which letter makes this sound?", show: sound(a), options: mixUp([a, ...wrong], rng), answer: a, ta: a };
    },
    // Two letters become one.
    (rng) => {
      const c = pick(guardians, rng), v = pick(vowels, rng), a = fuse(c, v);
      const wrong = others([...vowels.map((x) => fuse(c, x)), ...guardians.slice(0, 6).map((x) => fuse(x, v))], (x) => x, [a], rng);
      return wrong && { key: `join:${a}`, topic: "letters", ask: "Join the two letters.", show: `${c} + ${v}`, options: mixUp([a, ...wrong], rng), answer: a, ta: a };
    },
    // A hole in a word.
    (rng) => {
      const w = pick(WORDS, rng), l = letters(w.ta);
      if (l.length < 3) return null;
      const i = Math.floor(rng() * l.length), wrong = others(pick([BASIC, WORDS.flatMap((x) => letters(x.ta))], rng).filter((x) => x.endsWith("்") === l[i].endsWith("்")), (x) => x, [l[i]], rng);
      const made = (x: string) => l.map((y, k) => (k === i ? x : y)).join("");
      if (!wrong || wrong.some((x) => WORDS.some((o) => o.ta === made(x)))) return null;
      return { key: `gap:${w.ta}`, topic: "letters", ask: "Which letter is missing?", show: made(" _ "), hint: w.en, options: mixUp([l[i], ...wrong], rng), answer: l[i], ta: w.ta, en: w.en };
    },
    (rng) => {
      const w = pick(WORDS, rng), wrong = mixUp(misspellings(w.ta), rng).slice(0, 3);
      return wrong.length === 3 ? { key: `spell:${w.ta}`, topic: "letters", ask: "Pick the right spelling.", hint: w.en, options: mixUp([w.ta, ...wrong], rng), answer: w.ta, ta: w.ta, en: w.en } : null;
    },
    (rng) => { const q = pick(EZHUTHU, rng); return { key: `set:${q.id}`, topic: "letters", ask: q.prompt, options: mixUp(q.options, rng), answer: q.answer, ta: q.answer, why: q.why }; },
  ],
  words: [
    meaningOf(WORDS, "words", false), tamilOf(WORDS, "words", false),
    (rng) => {
      const w = pick(PICTURES, rng), wrong = others(PICTURES, (x) => x.ta, [w.ta], rng);
      return wrong && { key: `pic:${w.ta}`, topic: "words", ask: "Which word matches the picture?", show: w.icon, options: mixUp([w.ta, ...wrong], rng), answer: w.ta, ta: w.ta, en: w.en };
    },
    (rng) => {
      const w = pick(PICTURES, rng), wrong = others(PICTURES, (x) => x.icon!, [w.icon!], rng);
      return wrong && { key: `see:${w.ta}`, topic: "words", ask: "Which picture matches the word?", show: w.ta, options: mixUp([w.icon!, ...wrong], rng), answer: w.icon!, ta: w.ta, en: w.en };
    },
  ],
  listen: [tamilOf(WORDS, "listen", true), meaningOf(WORDS, "listen", true), tamilOf(SENTENCES, "listen", true)],
  sentences: [
    meaningOf(SENTENCES, "sentences", false), tamilOf(SENTENCES, "sentences", false),
    // A word left out of a sentence. The meaning is shown, so only one word fits.
    (rng) => {
      const w = pick(SENTENCES, rng), words = w.ta.split(/\s+/), i = Math.floor(rng() * words.length), a = words[i].replace(/[?!.,]/g, "");
      const start = (x: string) => letters(x).slice(0, 2).join("");
      const pool = SENTENCES.flatMap((x) => { const all = x.ta.split(/\s+/); return i === words.length - 1 ? all.slice(-1) : i ? all.slice(1, -1) : all.slice(0, 1); }).map((x) => x.replace(/[?!.,]/g, ""));
      const wrong = others(pool.filter((x) => start(x) !== start(a) && !w.ta.includes(x)), (x) => x, [a], rng);
      return wrong && letters(a).length > 1 ? { key: `fill:${w.ta}`, topic: "sentences", ask: "Which word completes the sentence?", show: words.map((x, k) => (k === i ? x.replace(a, "____") : x)).join(" "), hint: w.en, options: mixUp([a, ...wrong], rng), answer: a, ta: w.ta, en: w.en } : null;
    },
  ],
};

/** A new round. Nothing in `recent` comes back while there is something else to ask. */
export function makeRound(topic: Topic, recent: string[], eyes: Eyes, rng: Rng = Math.random, size = ROUND): QuizQ[] {
  const seen = new Set(recent), out: QuizQ[] = [], used = new Set<string>();
  // Every kind takes its turn, so a round is never ten of the same.
  const wheel = topic === "mix" ? (["words", "letters", "listen", "words", "sentences"] as const) : [topic];
  const turn: Record<string, Maker[]> = {};
  for (let i = 0, tries = 0; out.length < size && tries < 900; tries++) {
    const kind = wheel[i % wheel.length];
    if (!turn[kind]?.length) turn[kind] = mixUp(MAKERS[kind], rng);
    const q = turn[kind][0](rng, eyes);
    // After many tries, an old question is better than none.
    if (!q || used.has(q.ta) || (seen.has(q.key) && tries < 500)) { if (tries % 12 === 11) turn[kind].shift(); continue; }
    used.add(q.ta); out.push(q); turn[kind].shift(); i++;
  }
  return out;
}
export const remember = (recent: string[], keys: string[]) => [...recent.filter((k) => !keys.includes(k)), ...keys].slice(-REMEMBER);
