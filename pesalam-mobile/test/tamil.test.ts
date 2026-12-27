import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { alphabet } from "../lib/alphabet.ts";
import { MODULES } from "../lib/grammar/lessons.ts";
import { MODULES2 } from "../lib/grammar/level2.ts";
import { MODULES3 } from "../lib/grammar/level3.ts";
import { quizPool } from "../lib/grammar/quiz.ts";
import { BOOK_ONLY, SPOKEN, spokenOf } from "../lib/grammar/spoken.ts";
import { UNITS } from "../lib/lessons.ts";
import { romanise } from "../lib/roman.ts";
import { evaluateSpeech } from "../lib/speechEval.ts";

const ALL = [...MODULES, ...MODULES2, ...MODULES3];

test("English spellings follow one key", () => {
  for (const [ta, roman] of [["தண்ணீர்", "thaNNīr"], ["பழம்", "pazham"], ["காற்று", "kātru"], ["நன்றி", "nandri"], ["இங்கே", "ingē"], ["வாங்க", "vānga"], ["சொல்லுங்கள்", "sollungaL"], ["பச்சை", "pacchai"], ["பாட்டி", "pāTTi"], ["வாழ்த்துகள்", "vāzhtthugaL"]])
    assert.equal(romanise(ta), roman, ta);
  for (const a of alphabet) for (const [, ta, roman] of a.words) assert.equal(roman, romanise(ta));
  for (const m of ALL) for (const c of m.cards) for (const g of c.groups) for (const e of g.examples) assert.doesNotMatch(romanise(e.ta), /[\u0B80-\u0BFF]/u, e.ta);
});

test("spoken forms belong to words that are shown, and old Tamil never gets one", () => {
  const shown = new Set<string>(), old = new Set<string>();
  for (const m of ALL) for (const c of m.cards) for (const g of c.groups) for (const e of g.examples) { shown.add(e.ta); if (c.old || g.old) old.add(e.ta); }
  for (const ta of [...Object.keys(SPOKEN), ...BOOK_ONLY]) assert.ok(shown.has(ta), ta);
  for (const ta of [...old, ...BOOK_ONLY]) assert.equal(spokenOf(ta), undefined, ta);
  for (const m of ALL) for (const q of quizPool(m.id)) for (const ta of [q.answer, q.blank]) for (const x of old) assert.notEqual(ta, x, "old Tamil is for reading, not for quizzes");
});

test("mistakes from the audit stay fixed", () => {
  const read = (dir: string): string => readdirSync(new URL(dir, import.meta.url), { withFileTypes: true })
    .map((f) => (f.isDirectory() ? read(`${dir}${f.name}/`) : /\.tsx?$/.test(f.name) ? readFileSync(new URL(dir + f.name, import.meta.url), "utf8") : "")).join("\n");
  const app = read("../lib/") + read("../components/");
  for (const gone of ["பொன்னாற்", "பாடசாலை", "தந்தசுத்தி", "விடைபெற்றுச்", "உடல் நோ", "வலியற்ற", "சோறுபோட்டான்", "கன்மலை", "பொற்றகடு", "விளக்கெண்ணெய்", "யாரைப் பார்த்தார்", "யார் வழி தவறியது", "தேவிமார்", "இனிய இரவு"])
    assert.ok(!app.includes(gone), gone);
  assert.doesNotMatch(readFileSync(new URL("../lib/story.ts", import.meta.url), "utf8"), /ஒரு [அ-ஔ]/u);
});

test("a sister letter is understood but pointed out, and a short word needs its length", () => {
  const say = (heard: string, ta: string) => evaluateSpeech(heard, UNITS.flatMap((u) => u.phrases).find((p) => p.ta === ta) ?? { ta, roman: romanise(ta) });
  const water = say("தன்னி", "தண்ணி");
  assert.ok(water.passed);
  assert.equal(water.listenFor, "ண");
  assert.match(water.feedback, /Listen once more for ண/);
  assert.equal(say("தண்ணி", "தண்ணி").listenFor, undefined);
  assert.equal(say("மறம்", "மரம்").listenFor, "ர");
  for (const [heard, ta] of [["pal", "பால்"], ["vali", "வழி"], ["பல்", "பால்"], ["வலி", "வழி"]]) assert.notEqual(say(heard, ta).tier, "exact", `${heard} for ${ta}`);
});

test("every group on every card has a colour", () => {
  for (const m of ALL) for (const c of m.cards) for (const g of c.groups) assert.ok(["red", "blue", "green", "gold", "plum"].includes(g.tone), `${m.id} ${c.title}`);
});
