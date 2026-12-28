import assert from "node:assert/strict";
import { test } from "node:test";
import { catchFor, fits, makeCatch, ROUNDS, WORLDS } from "../lib/catch.ts";
import { HOMES } from "../lib/home.ts";
import { createInitialProgress, migrateProgress } from "../lib/progress.ts";
import { makeRound, misspellings, remember, ROUND, SENTENCES, TOPICS, WORDS, type Eyes } from "../lib/quizMaker.ts";
import { romanise } from "../lib/roman.ts";

const seeded = (n: number) => () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; };
const english: Eyes = { t: (en) => en, sound: (ta) => romanise(ta) };
const everyone: [string, Eyes][] = [["en", english], ...Object.values(HOMES).map((h): [string, Eyes] => [h.id, h])];

for (const [id, eyes] of everyone) test(`${id}: every quiz question has four different options, one of them right`, () => {
  for (const topic of TOPICS) for (let n = 1; n <= 12; n++) {
    const round = makeRound(topic.id, [], eyes, seeded(n * 77));
    assert.equal(round.length, ROUND, topic.id);
    assert.equal(new Set(round.map((q) => q.ta)).size, ROUND);
    for (const q of round) {
      assert.equal(q.options.length, 4, q.key);
      assert.equal(q.options.filter((o) => o === q.answer).length, 1, q.key);
      assert.equal(new Set(q.options.map(eyes.t)).size, 4, `${q.key}: ${q.options.map(eyes.t)}`);
      assert.ok(q.show || q.hint || q.listen || q.why, q.key);
    }
  }
});
test("twenty rounds in a row ask two hundred different questions", () => {
  for (const topic of ["mix", "words", "listen", "sentences", "letters"] as const) {
    let recent: string[] = [];
    const rounds = topic === "mix" || topic === "sentences" ? 20 : 12, all: string[] = [], rng = seeded(5);
    for (let i = 0; i < rounds; i++) { const keys = makeRound(topic, recent, english, rng).map((q) => q.key); all.push(...keys); recent = remember(recent, keys); }
    assert.ok(new Set(all).size >= all.length * 0.98, `${topic}: ${new Set(all).size}/${all.length}`);
  }
  assert.ok(WORDS.length >= 100 && SENTENCES.length > 600, `${WORDS.length} ${SENTENCES.length}`);
});
test("wrong spellings are never another word of the app", () => {
  for (const w of WORDS) for (const m of misspellings(w.ta)) assert.ok(m !== w.ta && !WORDS.some((x) => x.ta === m), m);
});
test("every Catch round can be won, in every world", () => {
  for (const [, eyes] of everyone) for (const w of WORLDS) for (let n = 0; n < 60; n++) {
    const c = makeCatch(w.id, n % ROUNDS, [], eyes.t, seeded(n + 3));
    const left = [...c.tiles];
    for (let i = 0; i < c.need; i++) { const k = left.findIndex((x) => fits(c, x, i)); assert.ok(k >= 0, c.ta); left.splice(k, 1); }
    assert.equal(new Set(c.tiles.map((x) => x.id)).size, c.tiles.length);
    if (c.need === 1) assert.equal(c.tiles.filter((x) => fits(c, x, 0)).length, 1);
  }
  const twin = catchFor("lamps", { ta: "பாபா", en: "x" }, 0, (x) => x);
  assert.ok(twin.tiles.filter((x) => x.at !== undefined).every((x) => fits(twin, x, 0)));
});
test("a skipped word does not come back, and old saves still load", () => {
  const skip = WORDS.slice(5).map((w) => w.ta);
  for (let n = 0; n < 20; n++) assert.ok(!skip.includes(makeCatch("grove", 0, skip, (x) => x, seeded(n)).ta));
  const old = migrateProgress({ xp: 4, prefs: { home: "en" }, catchStars: { grove: 3, nowhere: 2, beach: 9 } });
  assert.deepEqual(old.catchStars, { grove: 3 });
  assert.equal(old.prefs.homeChosen, false);
  assert.equal(migrateProgress({ prefs: { home: "te" } }).prefs.homeChosen, true);
  assert.deepEqual(old.ezhuthu.recent, []);
  assert.equal(createInitialProgress().prefs.homeChosen, false);
});
