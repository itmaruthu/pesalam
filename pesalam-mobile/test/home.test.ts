import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { judgeEcho } from "../lib/beats.ts";
import { devanagari } from "../lib/devanagari.ts";
import { earRounds, HEROES, lengthName, PAIRS, twinRounds, VOWEL_RULE, VOWELS } from "../lib/grammar/vowels.ts";
import { judgeVowel } from "../lib/heardVowel.ts";
import { HEROES as FIGURES } from "../lib/heroes.ts";
import { toHindi } from "../lib/hindi.ts";
import { HOMES, homeOf } from "../lib/home.ts";
import { createInitialProgress, HOME_LANGUAGES, migrateProgress } from "../lib/progress.ts";
import { SCENES } from "../lib/scenes.ts";
import { CHAPTERS, PROLOGUE } from "../lib/story.ts";
import { TALKS, TALK_WORDS } from "../lib/talks.ts";

const visit = TALKS.find((t) => t.id === "visit")!;
/** Each language’s own letters. */
const LETTERS = { hi: /[\u0900-\u097F]/, te: /[\u0C00-\u0C7F]/, kn: /[\u0C80-\u0CFF]/, ml: /[\u0D00-\u0D7F]/ };
test("Tamil sounds come out in letters a Hindi speaker reads the right way", () => {
  const cases: Record<string, string> = { பாட்டி: "पाट्टि", வாங்க: "वांगा", தண்ணி: "तण्णि", நல்லா: "नल्ला", இலை: "इलइ", ஆடு: "आड़ु", பழம்: "पऴम", நன்றி: "नन्द्रि", வெற்றி: "वॆट्रि", சென்னை: "सॆन्नइ", ஊஞ்சல்: "ऊंजल", காபி: "कापि", அக்கா: "अक्का", மகன்: "मगन" };
  for (const [ta, hi] of Object.entries(cases)) assert.equal(devanagari(ta), hi, ta);
  assert.equal(devanagari("வா கண்ணு, வா!"), "वा कण्णु, वा!");
  assert.equal(devanagari("பயம்", "Bayam"), "बयम"); // The script cannot show a soft start; the hand-made spelling can.
  assert.notEqual(devanagari("கொடு"), devanagari("கோடு"));
  assert.notEqual(devanagari("வழி"), devanagari("வலி"));
});
for (const home of Object.values(HOMES)) {
  /** Tamil letters and digits may stay; English words may not. Sarvam, Chrome and Safari are names. */
  const mine = (s: string) => LETTERS[home.id].test(s) && !/[A-Za-z]{2,}/.test(s.replace(/Sarvam|Chrome|Safari/g, ""));
  const has = (en: string) => assert.ok(mine(home.t(en)), `${home.id} not translated: ${en} → ${home.t(en)}`);
  test(`${home.id}: every Tamil line in the app can be written in its letters, word for word`, () => {
    for (const l of TALKS.flatMap((t) => t.turns.flatMap((x) => [x.them, x.me]))) {
      const out = home.sound(l.ta, l.roman);
      assert.ok(!/[\u0B80-\u0BFF]|undefined/u.test(out), `${l.ta} → ${out}`);
      assert.equal(out.split(/\s+/).length, l.ta.trim().split(/\s+/).length);
    }
  });
  test(`${home.id}: the vowel lessons are fully translated`, () => {
    VOWELS.forEach((v) => { has(lengthName(v)); has(lengthName(v).toLowerCase()); v.words.forEach((w) => has(w.en)); });
    [...PAIRS, ...HEROES].forEach((x) => has(x.hook));
    has(VOWEL_RULE);
    [...earRounds(), ...twinRounds()].forEach((r) => has(r.hint));
    twinRounds().forEach((r) => has(r.ask));
    for (const [heard, ms] of [[null, null], ["", 300], ["ஈ", 300], ["ஈ", null], ["ஆ", 300], ["ஆ", 900], [null, 300], ["ஆ", null]] as const) has(judgeVowel("அ", heard, ms).say);
    has(judgeVowel("ஆ", "ஆ", 200).say); has(judgeVowel("உ", "ஊ", 200).say);
    for (const l of [[], [200], [200, 600], [600, 200]]) has(judgeEcho(l).say);
  });
  test(`${home.id}: Grandma's scene is fully translated`, () => {
    const scene = SCENES.visit;
    [visit.title, visit.can, visit.who, TALK_WORDS.visit.en, scene.open, scene.close, ...scene.acts.map((a) => a.note), ...visit.swap.map((l) => l.en), ...visit.turns.flatMap((t) => [t.them.en, t.me.en])].forEach(has);
    PROLOGUE.forEach(has);
    assert.ok(home.t(`In Tamil, you can now ${visit.can}.`).includes(home.t(visit.can)));
    assert.ok(home.t("✕ This means “Please give me milk”").includes(`“${home.t("Please give me milk")}”`));
  });
  test(`${home.id}: fixed words on the pilot screens have Hindi`, () => {
    for (const f of ["components/TalkRunner.tsx", "components/WritePad.tsx", "components/Welcome.tsx", "components/grammar/VowelPath.tsx", "components/grammar/VowelCards.tsx", "components/grammar/VowelGames.tsx", "components/grammar/Speak.tsx", "components/grammar/PickRounds.tsx"])
      for (const [, en] of readFileSync(new URL(`../${f}`, import.meta.url), "utf8").matchAll(/\bt\("([^"]+)"\)/g)) has(en);
  });
  test(`${home.id}: the figures to travel as are translated`, () => FIGURES.forEach((h) => { has(h.name); assert.doesNotMatch(home.t(h.name), /[A-Za-z\u0B80-\u0BFF]/, h.name); has(h.who); if (h.from) has(`Meet them in ${CHAPTERS.find((c) => c.id === h.from)!.name}`); }));
  test(`${home.id}: the avatar card on Profile is translated`, () => ["Close", "🎭 Change avatar · 1 left", "Complete a land to change your avatar."].forEach((en) => assert.doesNotMatch(home.t(en), /[A-Za-z]/)));
  test(`${home.id}: text without a translation is left alone`, () => {
    assert.equal(home.t("Dinner at home"), "Dinner at home");
    assert.equal(home.t("அம்மா"), "அம்மா");
  });
  test(`${home.id}: every bridge and trap can be answered`, () => {
    assert.equal(home.cards.filter((c) => c.kind === "bridge").length, home.cards.filter((c) => c.kind === "trap").length);
    for (const c of home.cards) {
      assert.ok(c.options.includes(c.answer) && new Set(c.options).size === c.options.length, c.id);
      assert.ok(!/[\u0B80-\u0BFF]/u.test(c.tell), `${c.id}: Kili's voice cannot read Tamil letters`);
      [c.title, c.tell, c.ask, c.why].forEach((x) => assert.ok(mine(x) , `${c.id}: ${x}`));
    }
    Object.values(home.notes).forEach((n) => { assert.ok(mine(n.say)); assert.ok(mine(n.aloud) && !/[\u0B80-\u0BFF]/u.test(n.aloud), n.aloud); });
    home.say.forEach((x) => assert.ok(mine(x.en)));
    assert.deepEqual(Object.keys(home.notes), [...PAIRS.map((x) => x.short.letter), HEROES[0].vowel.letter]);
  });
}

test("the fixed words are complete in every language", () => {
  const want = Object.keys(HOMES.hi.ui).sort();
  for (const { id, ui } of Object.values(HOMES)) {
    assert.deepEqual(Object.keys(ui).sort(), want);
    for (const [key, x] of Object.entries(ui)) assert.ok([x].flat().every((y) => LETTERS[id as "hi"].test(y)), `${id}: ${key}`);
    assert.ok(ui.step.includes("{0}") && ui.step.includes("{1}") && ui.listen.includes("{0}") && ui.pick.includes("{0}"));
  }
});
test("Tamil sounds come out right in Telugu, Kannada and Malayalam letters", () => {
  const cases: [string, string, string, string][] = [
    ["பாட்டி", "పాట్టి", "ಪಾಟ್ಟಿ", "പാട്ടി"], ["தண்ணி", "తణ్ణి", "ತಣ್ಣಿ", "തണ്ണി"], ["வழி", "వళి*", "ವಳಿ*", "വഴി"], ["வலி", "వలి", "ವಲಿ", "വലി"],
    ["பழம்", "పళం*", "ಪಳಂ*", "പഴം"], ["மகன்", "మగన్", "ಮಗನ್", "മഗൻ"], ["பால்", "పాల్", "ಪಾಲ್", "പാൽ"], ["எலி", "ఎలి", "ಎಲಿ", "എലി"], ["ஏணி", "ఏణి", "ಏಣಿ", "ഏണി"], ["மலை", "మలై", "ಮಲೈ", "മലൈ"],
  ];
  for (const [ta, te, kn, ml] of cases) assert.deepEqual([HOMES.te.sound(ta), HOMES.kn.sound(ta), HOMES.ml.sound(ta)], [te, kn, ml], ta);
});
test("the language is saved, and old saves stay in English", () => {
  assert.equal(migrateProgress({ xp: 5 }).prefs.home, "en");
  const p = createInitialProgress();
  assert.equal(migrateProgress({ ...p, prefs: { ...p.prefs, home: "hi" }, bridges: 2 }).prefs.home, "hi");
  for (const home of HOME_LANGUAGES) assert.equal(migrateProgress({ ...p, prefs: { ...p.prefs, home } }).prefs.home, home);
  assert.equal(homeOf("en"), undefined);
  assert.equal(migrateProgress({ ...p, bridges: 2 }).bridges, 2);
  assert.equal(migrateProgress({ ...p, prefs: { ...p.prefs, home: "xx" } }).prefs.home, "en");
});
test("Kili speaks the learner’s language and everyone else still speaks Tamil", async () => {
  const url = "../../firebase/functions/teacherVoice.js";
  const { teacherPayload } = await import(url);
  assert.equal(teacherPayload({ teacher: "kili", text: "नमस्ते", pace: 0.95 }).language_code, "hi-IN");
  for (const id of ["te", "kn", "ml"] as const) assert.equal(teacherPayload({ teacher: `kili-${id}`, text: "அ", pace: 1 }).language_code, HOMES[id].voice);
  for (const teacher of ["avvai", "friend", "kid", "anna"]) assert.equal(teacherPayload({ teacher, text: "அ", pace: 1 }).language_code, "ta-IN");
});
