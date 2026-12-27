import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { judgeEcho } from "../lib/beats.ts";
import { CARDS, SAY, VOWEL_NOTES } from "../lib/bridges.ts";
import { devanagari } from "../lib/devanagari.ts";
import { earRounds, HEROES, lengthName, PAIRS, twinRounds, VOWEL_RULE, VOWELS } from "../lib/grammar/vowels.ts";
import { judgeVowel } from "../lib/heardVowel.ts";
import { HINDI, toHindi } from "../lib/hindi.ts";
import { createInitialProgress, migrateProgress } from "../lib/progress.ts";
import { SCENES } from "../lib/scenes.ts";
import { PROLOGUE } from "../lib/story.ts";
import { TALKS, TALK_WORDS } from "../lib/talks.ts";

const visit = TALKS.find((t) => t.id === "visit")!;
/** Tamil letters and digits may stay; English words may not. Sarvam, Chrome and Safari are names. */
const isHindi = (s: string) => /[\u0900-\u097F]/.test(s) && !/[A-Za-z]{2,}/.test(s.replace(/Sarvam|Chrome|Safari/g, ""));
const has = (en: string) => assert.ok(isHindi(toHindi(en)), `not in Hindi: ${en} → ${toHindi(en)}`);

test("Tamil sounds come out in letters a Hindi speaker reads the right way", () => {
  const cases: Record<string, string> = { பாட்டி: "पाट्टि", வாங்க: "वांगा", தண்ணி: "तण्णि", நல்லா: "नल्ला", இலை: "इलइ", ஆடு: "आड़ु", பழம்: "पऴम", நன்றி: "नन्द्रि", வெற்றி: "वॆट्रि", சென்னை: "सॆन्नइ", ஊஞ்சல்: "ऊंजल", காபி: "कापि", அக்கா: "अक्का", மகன்: "मगन" };
  for (const [ta, hi] of Object.entries(cases)) assert.equal(devanagari(ta), hi, ta);
  assert.equal(devanagari("வா கண்ணு, வா!"), "वा कण्णु, वा!");
  assert.equal(devanagari("பயம்", "Bayam"), "बयम"); // The script cannot show a soft start; the hand-made spelling can.
  assert.notEqual(devanagari("கொடு"), devanagari("கோடு"));
  assert.notEqual(devanagari("வழி"), devanagari("வலி"));
});
test("every Tamil line in the app can be written in Hindi letters, word for word", () => {
  for (const l of TALKS.flatMap((t) => t.turns.flatMap((x) => [x.them, x.me]))) {
    const out = devanagari(l.ta, l.roman);
    assert.ok(!/[\u0B80-\u0BFF]|undefined/u.test(out), `${l.ta} → ${out}`);
    assert.equal(out.split(/\s+/).length, l.ta.trim().split(/\s+/).length);
  }
});
test("the vowel lessons are fully in Hindi", () => {
  VOWELS.forEach((v) => { has(lengthName(v)); has(lengthName(v).toLowerCase()); v.words.forEach((w) => has(w.en)); });
  [...PAIRS, ...HEROES].forEach((x) => has(x.hook));
  has(VOWEL_RULE);
  [...earRounds(), ...twinRounds()].forEach((r) => has(r.hint));
  twinRounds().forEach((r) => has(r.ask));
  for (const [heard, ms] of [[null, null], ["", 300], ["ஈ", 300], ["ஈ", null], ["ஆ", 300], ["ஆ", 900], [null, 300], ["ஆ", null]] as const) has(judgeVowel("அ", heard, ms).say);
  has(judgeVowel("ஆ", "ஆ", 200).say); has(judgeVowel("உ", "ஊ", 200).say);
  for (const l of [[], [200], [200, 600], [600, 200]]) has(judgeEcho(l).say);
});
test("Grandma's scene is fully in Hindi", () => {
  const scene = SCENES.visit;
  [visit.title, visit.can, visit.who, TALK_WORDS.visit.en, scene.open, scene.close, ...scene.acts.map((a) => a.note), ...visit.swap.map((l) => l.en), ...visit.turns.flatMap((t) => [t.them.en, t.me.en])].forEach(has);
  PROLOGUE.forEach(has);
  assert.equal(toHindi(`In Tamil, you can now ${visit.can}.`), `अब आपको तमिल में यह आता है: ${HINDI[visit.can]}।`);
  assert.equal(toHindi("✕ This means “Please give me milk”"), "✕ इसका मतलब है “दूध दीजिए”");
});
test("fixed words on the pilot screens have Hindi", () => {
  for (const f of ["components/TalkRunner.tsx", "components/WritePad.tsx", "components/Welcome.tsx", "components/grammar/VowelPath.tsx", "components/grammar/VowelCards.tsx", "components/grammar/VowelGames.tsx", "components/grammar/Speak.tsx", "components/grammar/PickRounds.tsx"])
    for (const [, en] of readFileSync(new URL(`../${f}`, import.meta.url), "utf8").matchAll(/\bt\("([^"]+)"\)/g)) has(en);
});
test("text without a translation is left alone", () => {
  assert.equal(toHindi("Dinner at home"), "Dinner at home");
  assert.equal(toHindi("அம்மா"), "அம்மா");
});
test("every bridge and trap can be answered", () => {
  assert.equal(CARDS.filter((c) => c.kind === "bridge").length, CARDS.filter((c) => c.kind === "trap").length);
  for (const c of CARDS) {
    assert.ok(c.options.includes(c.answer) && new Set(c.options).size === c.options.length, c.id);
    assert.ok(!/[\u0B80-\u0BFF]/u.test(c.tell), `${c.id}: Kili's Hindi voice cannot read Tamil letters`);
    [c.title, c.tell, c.ask, c.why].forEach((x) => assert.ok(isHindi(x) , `${c.id}: ${x}`));
  }
  SAY.forEach((x) => assert.ok(isHindi(x.en)));
  assert.deepEqual(Object.keys(VOWEL_NOTES), [...PAIRS.map((x) => x.short.letter), HEROES[0].vowel.letter]);
});
test("the language is saved, and old saves stay in English", () => {
  assert.equal(migrateProgress({ xp: 5 }).prefs.home, "en");
  const p = createInitialProgress();
  assert.equal(migrateProgress({ ...p, prefs: { ...p.prefs, home: "hi" }, bridges: 2 }).prefs.home, "hi");
  assert.equal(migrateProgress({ ...p, bridges: 2 }).bridges, 2);
  assert.equal(migrateProgress({ ...p, prefs: { ...p.prefs, home: "xx" } }).prefs.home, "en");
});
test("Kili speaks Hindi and everyone else still speaks Tamil", async () => {
  const url = "../../firebase/functions/teacherVoice.js";
  const { teacherPayload } = await import(url);
  assert.equal(teacherPayload({ teacher: "kili", text: "नमस्ते", pace: 0.95 }).language_code, "hi-IN");
  for (const teacher of ["avvai", "friend", "kid", "anna"]) assert.equal(teacherPayload({ teacher, text: "அ", pace: 1 }).language_code, "ta-IN");
});
