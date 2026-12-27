import assert from "node:assert/strict";
import test from "node:test";
import { ALL_MODULES } from "../lib/grammar/levels.ts";
import { fillRounds, fixRounds, listenRounds, oddRounds, practiceOf, sayLines, solved, sortWords } from "../lib/grammar/practice.ts";
import { SETS } from "../lib/grammar/practiceSets.ts";

test("every grammar lesson has a full set of practice", () => {
  assert.deepEqual(Object.keys(SETS), ALL_MODULES.map((m) => m.id));
  for (const { id } of ALL_MODULES) {
    const p = practiceOf(id);
    assert.equal(p.say.length, 6, id); assert.equal(p.odd.length, 3, id); assert.equal(p.fill.length, 4, id); assert.equal(p.fix.length, 3, id);
    assert.ok(p.sort.length >= 2 && p.sort.length <= 4, id);
    assert.equal(new Set(p.say.map((x) => x.en)).size, 6, `${id}: two lines mean the same`);
    for (const x of p.say) assert.ok(x.ta && x.en && x.icon, `${id} ${x.ta}`);
  }
});

test("each word belongs in one bucket only", () => {
  for (const { id } of ALL_MODULES) {
    const words = sortWords(id).map((x) => x.ta);
    assert.equal(new Set(words).size, words.length, id);
    assert.ok(words.length >= 6 && words.length <= 12, `${id} ${words.length}`);
  }
});

test("each question has different options, one of them right, and says why", () => {
  for (const { id } of ALL_MODULES) {
    for (const q of [...fillRounds(id), ...fixRounds(id), ...listenRounds(id)]) {
      assert.equal(q.options.length, 3, `${id} ${q.key}`); assert.equal(new Set(q.options).size, 3, `${id} ${q.key}`); assert.ok(q.options.includes(q.answer) && q.hint, `${id} ${q.key}`);
    }
    for (const q of oddRounds(id)) { assert.equal(new Set(q.options).size, 4, `${id} ${q.key}`); assert.ok(q.why.includes(q.answer.replace(/\?$/, "")), `${id} ${q.key}: ${q.why}`); }
    for (const q of fixRounds(id)) { assert.ok(q.wrong && q.wrong !== q.answer && !q.options.includes(q.wrong), `${id} ${q.key}`); }
    for (const q of fillRounds(id)) assert.equal(q.wrong, undefined);
    assert.equal(sayLines(id).length, 3);
  }
});

test("a hard letter at the end of a word matches the word after it", () => {
  for (const { id } of ALL_MODULES) for (const line of [...practiceOf(id).say.map((x) => x.ta), ...practiceOf(id).fill.map(solved), ...practiceOf(id).fix.map(solved)]) {
    const words = line.replace(/['?!,]/g, "").split(/\s+/);
    words.forEach((w, i) => { const hard = /([கசதப])்$/u.exec(w)?.[1]; if (hard && w.length > 2) assert.ok(words[i + 1]?.startsWith(hard), `${id}: ${line}`); });
  }
});
