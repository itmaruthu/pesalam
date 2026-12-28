import { letters } from "./grammar/lessons.ts";
import { mixUp, pick, PICTURES, SENTENCES, WORDS } from "./quizMaker.ts";

/** Four places to catch Tamil, each with a different thing to do. */
export type WorldId = "grove" | "beach" | "lamps" | "kites";
export type World = { id: WorldId; icon: string; name: string; how: string; goal: string; seconds: [slow: number, fast: number] };
export const WORLDS: World[] = [
  { id: "grove", icon: "🥭", name: "Mango grove", how: "Read the meaning. Catch the right word before it lands.", goal: "Catch the word for", seconds: [11, 7] },
  { id: "beach", icon: "🐟", name: "Marina beach", how: "Listen. Tap the fish that carries the word you hear.", goal: "Listen and catch the word", seconds: [16, 10] },
  { id: "lamps", icon: "🪔", name: "Night of lamps", how: "Lamps rise with letters. Tap them in order to spell the word.", goal: "Spell the word for", seconds: [24, 16] },
  { id: "kites", icon: "🪁", name: "Kite festival", how: "Each kite holds one word. Tap them in order to build the sentence.", goal: "Build the sentence", seconds: [26, 18] },
];
export const ROUNDS = 8, LIVES = 3;
/** `at` is the place in the answer; decoys have none. `en` says what a wrong word means. */
export type Tile = { id: string; label: string; at?: number; en?: string };
export type Catch = { key: string; ta: string; en: string; icon?: string; tiles: Tile[]; need: number };
type Rng = () => number;

const spellable = PICTURES.filter((w) => { const n = letters(w.ta).length; return n >= 2 && n <= 4; });
const buildable = SENTENCES.filter((s) => { const w = s.ta.split(/\s+/); return w.length >= 3 && w.length <= 4 && new Set(w).size === w.length; });
const allLetters = [...new Set(spellable.flatMap((w) => letters(w.ta)))];
const POOL: Record<WorldId, { ta: string; en: string; icon?: string }[]> = { grove: WORDS, beach: WORDS, lamps: spellable, kites: buildable };

/** One thing to catch. `skip` holds what came up already, in this game and the ones before. */
export function makeCatch(world: WorldId, round: number, skip: string[], t: (en: string) => string, rng: Rng = Math.random): Catch {
  const all = POOL[world], fresh = all.filter((w) => !skip.includes(w.ta));
  return catchFor(world, pick(fresh.length ? fresh : all, rng), round, t, rng);
}
export function catchFor(world: WorldId, w: { ta: string; en: string; icon?: string }, round: number, t: (en: string) => string, rng: Rng = Math.random): Catch {
  const base = { key: w.ta, ta: w.ta, en: w.en, icon: w.icon };
  if (world === "lamps") {
    const l: string[] = letters(w.ta), wrong = mixUp(allLetters.filter((x) => !l.includes(x)), rng).slice(0, round < 3 ? 1 : 2);
    return { ...base, need: l.length, tiles: mixUp([...l.map((label, at) => ({ id: `${at}`, label, at })), ...wrong.map((label) => ({ id: `x${label}`, label }))], rng) };
  }
  if (world === "kites") {
    const words = w.ta.split(/\s+/);
    return { ...base, need: words.length, tiles: mixUp(words.map((label, at) => ({ id: `${at}`, label, at })), rng) };
  }
  const wrong: Tile[] = [];
  for (const x of mixUp(WORDS, rng)) {
    if (x.ta === w.ta || t(x.en) === t(w.en)) continue;
    wrong.push({ id: `x${x.ta}`, label: x.ta, en: x.en });
    if (wrong.length === (world === "beach" ? 3 : 2)) break;
  }
  return { ...base, need: 1, tiles: mixUp([{ id: "0", label: w.ta, at: 0 }, ...wrong], rng) };
}
/** The same letter twice in a word can be tapped in either order. */
export const fits = (c: Catch, tile: Tile, caught: number) => tile.at !== undefined && c.tiles.find((x) => x.at === caught)?.label === tile.label;
export const roundSeconds = (w: World, round: number) => w.seconds[0] + ((w.seconds[1] - w.seconds[0]) * Math.min(round, ROUNDS - 1)) / (ROUNDS - 1);
export const starsFor = (lives: number) => Math.max(0, Math.min(3, lives));
