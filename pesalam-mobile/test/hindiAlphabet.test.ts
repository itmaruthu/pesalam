import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { missions, recipe } from "../lib/activities.ts";
import { fuse, guardians, vowels, worlds } from "../lib/adventure.ts";
import { alphabet } from "../lib/alphabet.ts";
import { devanagari } from "../lib/devanagari.ts";
import { MODULES } from "../lib/grammar/lessons.ts";
import { practiceOf } from "../lib/grammar/practice.ts";
import { quizPool } from "../lib/grammar/quiz.ts";
import { toHindi } from "../lib/hindi.ts";
import { KILI_RETRY_LINES, KILI_WIN_LINES } from "../lib/kiliQuips.ts";
import { route } from "../lib/move.ts";
import { EZHUTHU } from "../lib/mystery.ts";
import { coach, teacherReply } from "../lib/practice.ts";
import { levels } from "../lib/progress.ts";

/** No English word may be left. Sarvam and XP are names; ___ is a gap. */
const has = (en: string) => {
  const hi = toHindi(en);
  assert.ok(!/[A-Za-z]{2,}/.test(hi.replace(/Sarvam|XP/g, "")), `not in Hindi: ${en} → ${hi}`);
  assert.ok(!/\{\d\}|undefined/.test(hi), hi);
  // Every Tamil letter or word in the English must still be there in the Hindi.
  for (const ta of en.match(/[\u0B80-\u0BFF]+/gu) ?? []) assert.ok(hi.includes(ta) || /Pazham/.test(en), `${ta} was lost: ${en} → ${hi}`);
};

test("all 31 letters, their tips and 93 words are in Hindi", () => {
  const meaning = new Map<string, string>();
  for (const a of alphabet) {
    has(a.tip);
    assert.ok(/[\u0900-\u097F]/.test(devanagari(a.letter)), a.letter);
    for (const [, ta, , en] of a.words) {
      has(en);
      assert.ok(meaning.get(ta) === undefined || meaning.get(ta) === en, `${ta} has two meanings`);
      meaning.set(ta, en);
      assert.ok(!/[\u0B80-\u0BFFA-Za-z]/u.test(devanagari(ta)), ta);
    }
    const hi = a.words.map((w) => toHindi(w[3]));
    assert.equal(new Set(hi).size, 3, `${a.letter}: the picture game needs three different meanings`);
  }
});
test("letters that share a game page sound different on paper", () => {
  for (const page of [0, 1, 2, 3, 4]) {
    const trail = alphabet.slice(page * 6, page === 4 ? 31 : page * 6 + 6);
    assert.equal(new Set(trail.map((a) => devanagari(a.letter))).size, trail.length);
  }
});
test("what the teachers say about each attempt is in Hindi", () => {
  for (const a of alphabet) for (const target of [a.letter, ...a.words.map((w) => w[1])])
    for (const heard of ["", target, "hello", "அ", "ஆ", "இ", "கா", "மரம்", "பாடம்", target + " " + target]) has(coach(target, heard, a.tip, a.words[0][1]));
  for (const who of ["avvai", "valluvar"] as const) {
    has(teacherReply(who, "retry", "அ", 0, true).english);
    for (const mood of ["exact", "partial", "retry"] as const) for (const turn of [0, 1, 2, 3]) has(teacherReply(who, mood, "அ", turn).english);
  }
});
test("the letters lesson, its games and its quiz are in Hindi", () => {
  const m = MODULES[0], g = practiceOf(m.id);
  [m.en, m.overview, m.rule, m.tip, ...m.cards.flatMap((c) => [c.title, c.rule, ...c.groups.map((x) => x.en)])].forEach((x) => x && has(x));
  [...g.say.map((x) => x.en), ...g.sort.map((x) => x.en), ...g.odd.map((x) => x.why), ...[...g.fill, ...g.fix].flatMap((x) => [x.en, x.why])].forEach(has);
  for (const q of quizPool(m.id)) {
    [q.ask, q.show ?? "", q.blank ?? "", q.answer, q.why, `The answer is ${q.answer}`, ...q.others].forEach(has);
    if (q.blank) assert.equal(toHindi(q.blank).split("___").length, 2, q.blank);
    assert.equal(new Set([q.answer, ...q.others].map(toHindi)).size, new Set([q.answer, ...q.others]).size);
  }
});
test("the letter quiz and Kili’s adventure are in Hindi", () => {
  EZHUTHU.forEach((q) => { [q.kind, q.prompt, q.why, ...q.options].forEach(has); assert.ok(q.options.includes(q.answer)); });
  [...KILI_WIN_LINES, ...KILI_RETRY_LINES, ...levels].forEach(has);
  worlds.forEach((w) => {
    [w.name, w.goal, w.clue, w.meaning, `${w.icon} ${w.name} · ${w.goal}`, `🔒 ${w.name} · ${w.goal}`, `${w.icon} ${w.name} · Replay`].forEach(has);
    assert.ok(w.reply.includes(w.tiles.join("").replace(/்$/u, "")), w.name);
  });
  [...recipe.map((r) => r[2]), ...route.map((r) => r[1]), ...missions.flatMap((r) => [r[0], r[2]])].forEach(has);
  ["🥚 Egg", "🐣 Baby", "🦜 Talking", "🧭 Explorer", "📚 Scholar", "👑 Royal", "✨ Legendary", "Speak to Move ✓", "Family 1/3", "+75 XP · +10 coins", "₹40 left", "🌺 Move", "🌺 Buy · 10", "Choose a pair · 3/216 cards", "க் + ஆ = கா · New card!", "+100 XP · Palm leaf found! 🏡", "Try a reply with மான்", "1 of 2 · Listen", "2 of 2 · Speak · Word 2/3", "2 of 3 tries · We’ll move on after three tries.", "Paatti · Praise", "Audio unavailable · Try another tile.", "🔊 Listen", "🔥 3x Combo!"].forEach(has);
});
test("every fixed line on the letter screens is in Hindi", () => {
  const files = ["Alphabet", "Pronounce", "TeacherFeedback", "EzhuthuGame", "Adventure", "Activities", "grammar/GrammarGames", "grammar/QuizRunner"];
  for (const f of files) {
    const code = readFileSync(new URL(`../components/${f}.tsx`, import.meta.url), "utf8");
    for (const line of code.split("\n").filter((l) => /\bt\(|label=|\bsay\(|\btell\(|setSpoken\(|name: |hint=|ask=/.test(l)))
      for (const [, en] of line.matchAll(/"([^"]*)"/g)) {
        // Sentences and labels start with a capital; code words (“button”, “word”) and glued pieces do not.
        if (!/^[^A-Za-z]*[A-Z][^A-Z]*[a-z]/.test(en) || /^(Guided|Challenge|Explorer|Move|Market|Cook|Family|Village)$/.test(en)) continue;
        has(en.replace(/^ · /, "").replace(/Word $/, "Word 1/3").replace(/^Family $/, "Family 1/3").replace(/^Try a reply with $/, "Try a reply with மான்").replace(/Palm leaf found! $/, "Palm leaf found! 🏡").replace(/ · $/, "").trim());
      }
  }
});
test("all 216 compound letters are right and can be read in Hindi letters", () => {
  const all = guardians.flatMap((c) => vowels.map((v) => fuse(c, v)));
  assert.equal(new Set(all).size, 216);
  for (const x of all) assert.ok(/^[\u0900-\u097F]+$/.test(devanagari(x)), x);
  assert.deepEqual(vowels.map((v) => devanagari(fuse("ம்", v))), ["म", "मा", "मि", "मी", "मु", "मू", "मॆ", "मे", "मइ", "मॊ", "मो", "मउ"]);
});
test("no line is translated twice in different ways", () => {
  const text = readFileSync(new URL("../lib/hindi.ts", import.meta.url), "utf8").split("const TEXT = `")[1].split("`;")[0];
  const keys = text.split("\n").filter((l) => l.includes("|")).map((l) => l.split("|")[0]);
  assert.deepEqual(keys.filter((k, i) => keys.indexOf(k) !== i), []);
});
test("“say n” can never be read as “do not say”", () => {
  const text = readFileSync(new URL("../lib/hindi.ts", import.meta.url), "utf8");
  assert.deepEqual(text.split("\n").filter((l) => /(^|[^“])न बोलें/.test(l)), []);
});
