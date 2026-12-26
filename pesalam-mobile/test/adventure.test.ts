import { it } from "node:test";
import assert from "node:assert/strict";
import { guardians, vowels, fuse, puzzle, worlds } from "../lib/adventure.ts";
import { createInitialProgress, finishQuest, migrateProgress } from "../lib/progress.ts";

it("retains all distinct Tamil combinations through save migration", () => {
  const cards = guardians.flatMap(c => vowels.map(v => fuse(c,v)));
  assert.deepEqual(cards.slice(0,12), "க கா கி கீ கு கூ கெ கே கை கொ கோ கௌ".split(" "));
  assert.equal(new Set(cards).size, 216);
  assert.deepEqual(migrateProgress({adventure:{cards:[...cards,"",null,"க"]}}).adventure.cards, cards);
  assert.equal(fuse("க","அ"), "");
});

it("every quest has a solvable fusion, unique tiles and one matching answer", () => {
  worlds.forEach((w,i) => {
    const {base,choices,replies} = puzzle(i);
    assert.ok(vowels.some(v => fuse(base,v) === w.tiles[0]));
    assert.equal(new Set(choices).size, choices.length);
    assert.ok(w.tiles.every(t => choices.includes(t)));
    assert.deepEqual(replies.filter(r => r.includes(w.tiles.join(""))), [w.reply]);
  });
});

it("preserves legacy progress, blocks skips and replays, and resets", () => {
  let state = migrateProgress({xp:25, done:["old"]});
  assert.deepEqual(state.adventure, {cards:[],pieces:0});
  const today = "2026-12-25";
  for (let i=0; i<worlds.length; i++) {
    assert.equal(finishQuest(state,i+1,today),state);
    state = migrateProgress(JSON.parse(JSON.stringify(finishQuest(state,i,today))));
    assert.equal(finishQuest(state,i,today),state);
    assert.equal(state.adventure.pieces,i+1);
  }
  assert.equal(finishQuest(state,8,today),state);
  assert.deepEqual(state.doneUnits,["old"]);
  assert.equal(state.xp,825);
  assert.equal(state.dailyXp,800);
  assert.equal(createInitialProgress().adventure.pieces,0);
});
