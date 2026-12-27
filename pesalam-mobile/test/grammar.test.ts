import assert from "node:assert/strict";
import test from "node:test";
import { HEROES, PAIRS, VOWELS } from "../lib/grammar/vowels.ts";
import { CURRICULUM } from "../lib/grammar/curriculum.ts";
import { GLOSS, JOINS, joinWith, loadGrammar, MODULES, noGrammar, PUZZLES, raw, saveQuiz, SUBJECTS } from "../lib/grammar/lessons.ts";
import { makeQuiz, quizPool } from "../lib/grammar/quiz.ts";
import { CURRICULUM2 } from "../lib/grammar/curriculum2.ts";
import { ATTACH, CALLS, CHIPS, COMMANDS, COUNTS, JOINS2, MODULES2, MOODS, PIPED, raw2, GLOSS2 } from "../lib/grammar/level2.ts";
import { CURRICULUM3 } from "../lib/grammar/curriculum3.ts";
import { ACTIVE, ADJECTIVES, ADVERBS, BOOKS, CHAIN, CHAIN_SENTENCE, COMPARE, JOIN_EN, MODULES3, PASSIVE, PIPED3, QUESTION_EN, raw3, REPLIES, SPOTS, VOICE } from "../lib/grammar/level3.ts";
import { ALL_MODULES, isOpen, moduleAfter } from "../lib/grammar/levels.ts";
import { createInitialProgress, migrateProgress } from "../lib/progress.ts";

// These come from the written part of the brief, which says a little more than its JSON.
const WRITTEN = "இருதிணை ஐம்பால் மனிதர் தேவர் மகள் விலங்கு பறவை கல் முருகன் படித்தான் வினைப் பெயர்ப் வினாப் பயனிலை ஸ்கூல் தம்பி வந்தானா";
const source = JSON.stringify(CURRICULUM) + JSON.stringify([PAIRS, HEROES]) + VOWELS.flatMap((v) => v.words.map((w) => ` ${w.ta.slice(1)}`)).join("") + WRITTEN;
const tamil = (s: string) => s.match(/[\u0B80-\u0BFF]+/gu) ?? [];
const seeded = (n: number) => () => ((n = (n * 1103515245 + 12345) % 2147483648) / 2147483648);

test("every module is there, in order, with an idea, a rule, examples and a tip", () => {
  assert.deepEqual(MODULES.map((m) => m.id), CURRICULUM.modules.map((m) => m.id));
  for (const m of MODULES) {
    assert.ok(m.overview && m.rule && m.tip && m.cards.length, m.id);
    for (const c of m.cards) for (const g of c.groups) assert.ok(g.examples.length, `${m.id} ${c.title} ${g.en}`);
  }
});

test("every Tamil word on a card or in a quiz comes from the curriculum", () => {
  const check = (where: string, s = "") => { for (const w of tamil(s)) assert.ok(source.includes(w), `${where}: ${w}`); };
  for (const m of MODULES) {
    for (const s of [m.ta, m.overview, m.rule, m.tip]) check(m.id, s);
    for (const c of m.cards) { check(m.id, c.ta); check(m.id, c.rule); for (const g of c.groups) check(m.id, g.ta); }
    // Wrong joins such as மணிவழகு are made on purpose, so the wrong options of module 8 are left out.
    for (const q of quizPool(m.id)) for (const s of [q.ask, q.show, q.blank, q.answer, q.why, ...(m.activity === "join" ? [] : q.others)]) check(`${m.id} quiz`, s);
  }
  for (const m of MODULES) for (const c of m.cards) for (const g of c.groups) for (const e of g.examples)
    for (const w of tamil(e.ta)) assert.ok(source.includes(w), `${m.id}: ${w}`);
  for (const p of PUZZLES) for (const w of p.words) for (const t of tamil(w.ta)) assert.ok(source.includes(t), t);
});

test("colouring a word never changes it, and every ending is found", () => {
  for (const m of MODULES) for (const c of m.cards) for (const g of c.groups) for (const e of g.examples) {
    if (e.parts) assert.equal(e.parts.join(""), e.ta);
    if (g.endings) assert.ok(e.parts?.[1], `${e.ta} has no coloured part`);
  }
  for (const s of SUBJECTS) { assert.ok(s.verb.parts?.[1], s.ta); assert.equal(`${s.ta} ${s.verb.ta}`, s.sentence); }
});

test("words shown without a meaning in the curriculum have one here", () => {
  for (const c of raw.classes) for (const g of c.genders) for (const w of g.examples) assert.ok(GLOSS[w], w);
  for (const p of raw.persons) for (const w of [...p.singular, ...p.plural, ...p.verb_examples]) assert.ok(GLOSS[w], w);
  for (const j of JOINS) assert.ok(GLOSS[j.first] && GLOSS[j.second], j.result);
});

test("the joining rule gives exactly the joined words in the curriculum", () => {
  assert.equal(JOINS.length, 7);
  for (const j of JOINS) assert.equal(joinWith(j.first, j.second, j.connector), j.result);
});

test("each quiz has 3 to 5 fair questions with one right answer", () => {
  for (const m of ALL_MODULES) for (let n = 1; n <= 200; n++) {
    const quiz = makeQuiz(m.id, seeded(n * 7919));
    assert.ok(quiz.length >= 3 && quiz.length <= 5, `${m.id}: ${quiz.length}`);
    assert.equal(new Set(quiz.map((q) => q.ask + q.show + q.blank + q.answer)).size, quiz.length);
    for (const q of quiz) {
      assert.equal(q.options.filter((o) => o === q.answer).length, 1, q.ask);
      assert.equal(new Set(q.options).size, q.options.length);
      assert.ok(q.options.length >= 2 && q.why);
      if (q.blank) assert.equal(q.blank.split("___").length, 2);
    }
  }
});

test("no wrong option is also right", () => {
  for (const m of ALL_MODULES) for (const q of quizPool(m.id)) assert.ok(!q.others.includes(q.answer), `${m.id}: ${q.ask} ${q.answer}`);
  // The same thing asked twice must never have two different answers offered together.
  for (const m of ALL_MODULES) {
    const right = new Map<string, Set<string>>();
    for (const q of quizPool(m.id)) { const k = `${q.ask}|${q.show}|${q.blank}`; right.set(k, (right.get(k) ?? new Set()).add(q.answer)); }
    for (const q of quizPool(m.id)) for (const o of q.others) assert.ok(!right.get(`${q.ask}|${q.show}|${q.blank}`)!.has(o), `${m.id}: ${q.ask} ${o}`);
  }
});

test("a pass is remembered, a lower score never replaces a better one", () => {
  const id = MODULES[0].id;
  let g = saveQuiz(noGrammar(), id, 40);
  assert.deepEqual(g.done, []);
  g = saveQuiz(saveQuiz(g, id, 80), id, 20);
  assert.deepEqual(g, { done: [id], best: { [id]: 80 }, known: [], vowels: 0 });
});

test("saved grammar survives a reload, and old or broken saves still open", () => {
  const p = createInitialProgress();
  p.grammar = { done: ["mod_1_letters"], best: { mod_1_letters: 80 }, known: ["தீ"], vowels: 2 };
  assert.deepEqual(migrateProgress(JSON.parse(JSON.stringify(p))).grammar, p.grammar);
  const { grammar: _, ...old } = p;
  assert.deepEqual(migrateProgress(old).grammar, noGrammar());
  assert.deepEqual(loadGrammar({ done: ["x", 3], best: { x: 1, mod_1_letters: "9" }, known: ["zz"], vowels: -1 }), noGrammar());
});

/* ---------- Level 2 ---------- */

// In the written part of the Level 2 brief, but not in its JSON.
const WRITTEN2 = "உள்ள அற்ற அம்மாவுக்கு அம்மாவை வாங்க தேவை நடக்காதே வராதே இறங்கின விழுந்தது விழுந்தன ஊர் அவன் ஏழைகள் கை வந்தன";
const source2 = source + JSON.stringify(CURRICULUM2) + WRITTEN2;
const from2 = (where: string, s = "") => { for (const w of tamil(s)) assert.ok(source2.includes(w), `${where}: ${w}`); };

test("Level 2 has every module in order, and every supplied example is on a card", () => {
  assert.deepEqual(MODULES2.map((m) => m.id), CURRICULUM2.modules.map((m) => m.id));
  for (const [i, m] of MODULES2.entries()) {
    assert.ok(m.overview && m.rule && m.tip && m.cards.length, m.id);
    const shown = m.cards.flatMap((c) => c.groups.flatMap((g) => { assert.ok(g.examples.length); return g.examples.map((e) => e.ta); }));
    const given: string[] = [];
    const walk = (x: unknown, key = ""): void => {
      if (Array.isArray(x)) x.forEach((y) => (typeof y === "string" && (key === "examples" || key === "common_nouns") ? given.push(y) : walk(y, key)));
      else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) typeof v === "string" ? ["ta", "vocative", "result"].includes(k) && given.push(v) : walk(v, k);
    };
    walk(CURRICULUM2.modules[i]);
    assert.ok(given.length);
    for (const g of given) assert.ok(shown.includes(g), `${m.id} never shows ${g}`);
  }
});

test("Level 2 cards, games and quizzes use only supplied Tamil", () => {
  for (const m of MODULES2) {
    for (const s of [m.ta, m.overview, m.rule, m.tip]) from2(m.id, s);
    for (const c of m.cards) { from2(m.id, c.ta); from2(m.id, c.rule); for (const g of c.groups) { from2(m.id, g.ta); for (const e of g.examples) from2(m.id, e.ta); } }
    // Deliberately wrong joins, and the made-up தம்பா, are only ever wrong options.
    const madeUp = m.activity === "arcade" ? JOINS2.flatMap((j) => j.wrong) : ["தம்பா"];
    for (const q of quizPool(m.id)) for (const s of [q.ask, q.show, q.blank, q.answer, q.why, ...q.others.filter((o) => !madeUp.includes(o))]) from2(`${m.id} quiz`, s);
  }
  for (const c of COUNTS) from2("count", c.ta);
  for (const a of ATTACH) from2("attach", a.noun);
});

test("Level 2 colouring matches real examples and never changes a word", () => {
  const shown = new Set([...MODULES2.flatMap((m) => m.cards.flatMap((c) => c.groups.flatMap((g) => g.examples)))].map((e) => e.ta));
  for (const x of PIPED) assert.ok(shown.has(x.replaceAll("|", "")), x);
  for (const m of MODULES2) for (const c of m.cards) for (const g of c.groups) for (const e of g.examples) if (e.parts) assert.equal(e.parts.join(""), e.ta);
  for (const j of JOINS2) if (j.parts) { assert.equal(j.parts.join(""), j.result); assert.ok(j.parts[1]); }
  for (const c of COUNTS) assert.equal(c.parts.join(""), c.ta);
});

test("Level 2 games are complete and fair", () => {
  assert.equal(MOODS.length, 4);
  assert.deepEqual(COMMANDS.map((c) => c.examples[c.start].ta), ["வா", "வாருங்கள்", "சாப்பிடாதே", "வருக"]);
  for (const c of CALLS) { assert.ok(c.face && c.wrong.length === 2); assert.ok(!c.wrong.includes(c.vocative)); }
  for (const j of JOINS2) { assert.ok(GLOSS2[j.first] && GLOSS2[j.second]); assert.equal(new Set([j.result, ...j.wrong]).size, 3); assert.ok(!raw2.joins.some((p) => p.examples.some((e) => j.wrong.includes(e.result)))); }
  assert.deepEqual([...new Set(ATTACH.map((a) => a.chip))].sort(), CHIPS.map((c) => c.en).sort());
  for (const a of ATTACH) { assert.ok(a.parts?.[1]); assert.equal(a.say.split("___").length, 2); }
  for (const noun of new Set(COUNTS.map((c) => c.noun))) assert.ok(raw2.neutral.includes(noun));
});

test("Level 2 opens only when all of Level 1 is passed, and is remembered", () => {
  let g = noGrammar();
  for (const m of MODULES) { assert.equal(isOpen(g, 1), false); g = saveQuiz(g, m.id, m === MODULES[7] ? 40 : 100); }
  assert.equal(isOpen(g, 1), false);
  assert.equal(moduleAfter(g, MODULES[7].id), null);
  g = saveQuiz(g, MODULES[7].id, 60);
  assert.equal(isOpen(g, 1), true);
  assert.equal(moduleAfter(g, MODULES[7].id)?.id, MODULES2[0].id);
  g = saveQuiz(g, MODULES2[2].id, 80);
  assert.deepEqual(loadGrammar(JSON.parse(JSON.stringify(g))), g);
  assert.equal(moduleAfter(g, MODULES2[7].id), null);
  assert.equal(isOpen(g, 2), false);
  for (const m of MODULES2) g = saveQuiz(g, m.id, 80);
  assert.equal(isOpen(g, 2), true);
  assert.equal(moduleAfter(g, MODULES2[7].id)?.id, MODULES3[0].id);
  // Level 2 alone is not enough.
  assert.equal(isOpen({ ...g, done: g.done.filter((id) => id !== MODULES[0].id) }, 2), false);
});

/* ---------- Level 3 ---------- */

const source3 = source2 + JSON.stringify(CURRICULUM3) + "அவனால் சத்தம் நேராகப் போங்கள் தெரியாது ஏன் கேட்கிறாய் போக மாட்டேன் போவேன்";
const from3 = (where: string, s = "") => { for (const w of tamil(s)) assert.ok(source3.includes(w), `${where}: ${w}`); };

test("Level 3 has every module in order, and shows every supplied example", () => {
  assert.deepEqual(MODULES3.map((m) => m.id), CURRICULUM3.modules.map((m) => m.id));
  const keys = ["ta", "active_ta", "passive_ta", "pattern_ta", "result", "everyday_ta", "example_q"];
  for (const [i, m] of MODULES3.entries()) {
    assert.ok(m.overview && m.rule && m.tip && m.cards.length && m.activity, m.id);
    const shown = m.cards.flatMap((c) => c.groups.flatMap((g) => g.examples.map((e) => { assert.ok(e.en, e.ta); return e.ta; })));
    const given: string[] = [];
    const walk = (x: unknown, key = ""): void => {
      if (Array.isArray(x)) x.forEach((y) => (typeof y === "string" ? key !== "endings" && given.push(y) : walk(y, key)));
      else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) {
        if (typeof v !== "string") walk(v, k);
        else if (keys.includes(k)) given.push(v);
        else if (k === "literary_ta") given.push(...v.split(", "));
        else if (k === "example_a") given.push(v.split(" (")[0]);
      }
    };
    walk(CURRICULUM3.modules[i]);
    assert.ok(given.length);
    for (const g of given) assert.ok(shown.includes(g), `${m.id} never shows ${g}`);
  }
});

test("Level 3 cards, games and quizzes use only supplied Tamil", () => {
  for (const m of MODULES3) {
    for (const s of [m.ta, m.overview, m.rule, m.tip]) from3(m.id, s);
    for (const c of m.cards) { from3(m.id, c.ta); from3(m.id, c.rule); for (const g of c.groups) { from3(m.id, g.ta); for (const e of g.examples) from3(m.id, e.ta); } }
    for (const q of quizPool(m.id)) for (const s of [q.ask, q.show, q.blank, q.answer, q.why, ...q.others.filter((o) => o !== "தம்பிச் சிறியவன்")]) from3(`${m.id} quiz`, s);
  }
  for (const s of SPOTS) from3("spot", `${s.ta} ${s.join}`);
});

test("Level 3 colouring matches real examples and never changes a word", () => {
  const shown = new Set(MODULES3.flatMap((m) => m.cards.flatMap((c) => c.groups.flatMap((g) => g.examples.map((e) => e.ta)))));
  for (const x of PIPED3) assert.ok(shown.has(x.replaceAll("|", "")), x);
  const text = (list: typeof ACTIVE) => list.map((x) => x.t + (x.gap ? " " : "")).join("");
  assert.equal(text(ACTIVE), VOICE.active_ta);
  assert.equal(text(PASSIVE), VOICE.passive_ta);
});

test("Level 3 games are complete and fair", () => {
  assert.equal(`இராமன் ${CHAIN.map((c) => c.ta).join(", ")}`, CHAIN_SENTENCE.ta);
  for (const r of [...ADJECTIVES, ...ADVERBS]) { assert.ok(r.reel.includes(r.word) && r.reel.length >= 3); assert.equal(`${r.word}${r.link} ${r.target}`, r.ta); assert.equal(new Set(r.reel).size, r.reel.length); }
  for (const c of COMPARE) assert.ok(c.pictures.length === 2 && c.parts?.[1]);
  assert.equal(REPLIES.length, 8);
  for (const r of REPLIES) { assert.ok(QUESTION_EN[r.example_q] && r.others.length >= 2 && r.icon); assert.ok(r.others.every((o) => o.ta !== r.ta)); }
  for (const s of SPOTS) assert.ok(JOIN_EN[s.ta] && s.why);
  assert.equal(BOOKS.flatMap((x) => x.books).length, 5);
  assert.equal(raw3.answers.length, 8);
});
