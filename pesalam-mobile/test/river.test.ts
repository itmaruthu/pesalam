import { it } from "node:test";
import assert from "node:assert/strict";
import { voyages, wave } from "../lib/river.ts";
import { coins, crossRiver, migrateProgress } from "../lib/progress.ts";

it("builds each phrase and presents one correct lane on all 32 crossings", () => {
  voyages.forEach((trip,i) => {
    const words = trip.line.split(" ");
    assert.equal(words.length,3);
    for (let j=0;j<4;j++) {
      const w = wave(i,j);
      assert.equal(new Set(w.choices).size,3);
      if (j===3 && i<6) {
        assert.equal(w.choices[w.lane], ["⛵","🐟","🦌","🌧️","🌾","🪔"][i]);
        assert.equal(w.answer,words[1]);
      } else assert.equal(w.choices[w.lane],w.answer);
      assert.equal(trip.words[words.indexOf(w.answer)],w.clue);
      if (j<3) assert.equal(w.answer,words[j]);
    }
  });
});

it("keeps earlier unlocks, blocks skips and awards each voyage once", () => {
  let state = migrateProgress({xp:7, adventure:{pieces:2}, village:{wins:["Cook"],owned:["🌺"]}});
  const day = "2026-12-25";
  assert.equal(state.crossings,0);
  assert.equal(coins(state),20);
  for (let i=0;i<voyages.length;i++) {
    assert.equal(crossRiver(state,i+1,day),state);
    state = migrateProgress(JSON.parse(JSON.stringify(crossRiver(state,i,day))));
    assert.equal(crossRiver(state,i,day),state);
  }
  assert.equal(state.xp,327);
  assert.equal(coins(state),100);
  assert.equal(state.adventure.pieces,2);
  assert.equal(crossRiver(state,8,day),state);
});
