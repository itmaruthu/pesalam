import { it } from "node:test";
import assert from "node:assert/strict";
import { advance, route, localEngine } from "../lib/move.ts";

it("advances only on the current Tamil command", () => {
  assert.equal(advance(0,"ஓடு"),0);
  assert.equal(route.reduce((step,[cmd]) => advance(step,cmd+"."),0),6);
});
it("fails closed without offline Tamil and never starts a microphone", async () => {
  assert.equal(await localEngine(),undefined);
  for (const status of ["downloadable","downloading","unavailable","denied","available"]) {
    class Fake {
      get processLocally() { return false; }
      static async available(options: unknown) {
        assert.deepEqual(options,{ langs:["ta-IN"],processLocally:true });
        if (status === "denied") throw Error();
        return status;
      }
    }
    assert.equal(await localEngine(Fake as never),status === "available" ? Fake : undefined);
  }
});
