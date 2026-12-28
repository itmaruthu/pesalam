import { MODULES, type Grammar, type Module } from "./lessons.ts";
import { MODULES2 } from "./level2.ts";
import { MODULES3 } from "./level3.ts";

/** The tiers, in order. Each opens when every module of the one before it is passed. */
export const LEVELS: { title: string; note: string; modules: Module[] }[] = [
  { title: "Level 1 · First steps", note: "Eight short lessons for beginners.", modules: MODULES },
  { title: "Level 2 · Everyday Tamil", note: "Class 1–5 essentials.", modules: MODULES2 },
  { title: "Level 3 · Everyday fluency", note: "From short sentences to natural Tamil.", modules: MODULES3 },
];
export const ALL_MODULES = LEVELS.flatMap((l) => l.modules);
export const doneIn = (g: Grammar, level: number) => LEVELS[level].modules.filter((m) => g.done.includes(m.id)).length;
export const isOpen = (g: Grammar, level: number): boolean => level === 0 || (doneIn(g, level - 1) === LEVELS[level - 1].modules.length && isOpen(g, level - 1));
/** The module to offer after this one: the next in line, if its level is open. */
export function moduleAfter(g: Grammar, id: string): Module | null {
  const next = ALL_MODULES[ALL_MODULES.findIndex((m) => m.id === id) + 1];
  return next && isOpen(g, LEVELS.findIndex((l) => l.modules.includes(next))) ? next : null;
}
/** Lessons whose every word is in all the learners’ languages. The others stay in English, so no screen mixes two. */
export const translatedLesson = (id: string) => id === "vowels" || id === "cards" || MODULES.some((m) => m.id === id);
