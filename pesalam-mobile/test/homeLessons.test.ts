import assert from "node:assert/strict";
import test from "node:test";
import { ROUNDS, WORLDS } from "../lib/catch.ts";
import { GLOSS, JOINS, PUZZLES, raw, SUBJECTS } from "../lib/grammar/lessons.ts";
import { LEVELS } from "../lib/grammar/levels.ts";
import { practiceOf } from "../lib/grammar/practice.ts";
import { quizPool } from "../lib/grammar/quiz.ts";
import { HOMES } from "../lib/home.ts";
import { MORE_TEXT } from "../lib/moreText.ts";
import { TOPICS } from "../lib/quizMaker.ts";
import { CHAPTERS } from "../lib/story.ts";

/** Each column has to be in its own script, or a row has slipped sideways. */
const SCRIPTS = [/[\u0900-\u097F]/, /[\u0C00-\u0C7F]/, /[\u0C80-\u0CFF]/, /[\u0D00-\u0D7F]/];
const shapes = (s: string) => (s.match(/\{\d\}/g) ?? []).sort().join(), tamil = (s: string) => (s.match(/[\u0B80-\u0BFF]+/g) ?? []).sort().join();

test("the shared table has five columns, each in its own script, with the same Tamil in every one", () => {
  for (const line of MORE_TEXT.trim().split("\n")) {
    const [en, ...homes] = line.split("|");
    assert.equal(homes.length, 4, line.slice(0, 60));
    homes.forEach((x, i) => {
      if (/[a-z]{2}/i.test(en.replace("is ___", ""))) assert.match(x, SCRIPTS[i], `${en} → ${x}`);
      SCRIPTS.forEach((s, j) => { if (j !== i) assert.doesNotMatch(x.replace(/।/g, ""), s, `${en} → ${x}`); });
      assert.equal(shapes(x), shapes(en), `${en} → ${x}`);
      assert.equal(x.split("___").length, en.split("___").length, `${en} → ${x}`);
      assert.equal(tamil(x), tamil(en), `${en} → ${x}`);
    });
  }
});
for (const { id, t } of Object.values(HOMES)) {
  const has = (en?: string) => { if (en) assert.doesNotMatch(t(en).replace(/XP/g, ""), /[A-Za-z]{2}/, `${id}: ${en} → ${t(en)}`); };
  test(`${id}: every scroll in the Story is translated`, () => {
    for (const { ending, found, scroll: s } of CHAPTERS) [ending, s.title, s.kind, s.source, found.en, ...s.lines.map((l) => l.en), ...s.questions.flatMap((q) => [q.en, ...q.options.map((o) => o.en)])].forEach(has);
  });
  test(`${id}: Level 1 grammar is translated, and every question still has one right answer`, () => {
    for (const m of LEVELS[0].modules) {
      [m.en, m.overview, m.rule, m.tip, ...m.cards.flatMap((c) => [c.title, c.rule, ...c.groups.flatMap((g) => [g.en, ...g.examples.map((e) => e.en)])])].forEach(has);
      const g = practiceOf(m.id);
      [...g.say.map((x) => x.en), ...g.sort.map((x) => x.en), ...g.odd.map((x) => x.why), ...[...g.fill, ...g.fix].flatMap((x) => [x.en, x.why])].forEach(has);
      for (const q of quizPool(m.id)) {
        [q.ask, q.show, q.blank, q.answer, q.why, ...q.others].forEach(has);
        const options = [q.answer, ...q.others].map(t);
        assert.equal(new Set(options).size, options.length, `${id}: ${q.ask} ${options}`);
      }
    }
    [...raw.flash.map((c) => c.en), ...PUZZLES.map((p) => p.en), ...SUBJECTS.flatMap((x) => [x.gloss, x.en, x.category]), ...JOINS.flatMap((j) => [GLOSS[j.first], GLOSS[j.second]])].forEach(has);
  });
  test(`${id}: the new menus and games are translated`, () => {
    [...WORLDS.flatMap((w) => [w.name, w.how, w.goal]), ...TOPICS.map((x) => x.name), ...LEVELS.flatMap((l) => [l.title, l.note, ...l.modules.map((m) => m.en)]),
      "🔁 Memory Boost: 3 due phrases", "Today 5/30", "3 of 8 done", `Finish all 8 lessons of Level 1 to open it.`, `${ROUNDS} rounds. You have 3 hearts, and each one you keep is a star.`].forEach(has);
  });
}
