import { it } from "node:test";
import assert from "node:assert/strict";
import { balance, changeCart, ready, recipe, cook } from "../lib/activities.ts";

it("keeps the market budget separate, allows corrections and checks exact quantities", () => {
  const cart = [2,1,3];
  assert.equal(balance(cart),35);
  assert.ok(ready(cart));
  assert.ok(!ready(changeCart(cart,1,1)));
  assert.deepEqual(changeCart([0,5,0],0,1),[0,5,0]);
  assert.deepEqual(changeCart([0,0,0],0,-1),[0,0,0]);
});
it("requires each Pongal step in order", () => {
  assert.equal(cook(0,"🥄"),0);
  assert.equal(recipe.reduce((step,[,icon]) => cook(step,icon),0),5);
});

import { challenges, coins, companion, createInitialProgress, decorate, finishQuest, migrateProgress, win } from "../lib/progress.ts";
it("credits existing pieces and pays family confirmations once", () => {
  const old = migrateProgress({ adventure:{pieces:2}, familyMissions:{completedDates:["2026-01-01"]} });
  assert.equal(coins(old),20);
  const next = win(old,"Family 1","2026-02-01");
  assert.equal(next.xp,75);
  assert.equal(win(next,"Family 1","2026-02-02"),next);
  assert.deepEqual(next.familyMissions,old.familyMissions);
  assert.equal(coins(next),30);
});
it("prevents overspending and moves owned items for free across saves", () => {
  const empty = createInitialProgress();
  assert.equal(decorate(empty,"🌺",0),empty);
  const bought = decorate(win(empty,"Move","2026-01-01"),"🌺",0);
  assert.equal(coins(bought),0);
  assert.equal(decorate(bought,"🌴",1),bought);
  const moved = decorate(migrateProgress(bought),"🌺",2);
  assert.deepEqual(moved.village.plots,["","","🌺",""]);
  assert.deepEqual(decorate(moved,"",2).village.owned,["🌺"]);
});
it("reaches legendary without repeated rewards and retains chosen difficulty", () => {
  let state = migrateProgress({village:{level:"Challenge"}});
  for (let i=0;i<8;i++) state = finishQuest(state,i,"2026-01-01");
  for (const id of challenges) state = win(state,id,"2026-01-01");
  assert.equal(companion(state),"✨ Legendary");
  assert.equal(migrateProgress(state).village.level,"Challenge");
});
