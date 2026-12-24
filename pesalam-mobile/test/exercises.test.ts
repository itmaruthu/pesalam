import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/lessons.ts";
import { buildNodeExercises, buildReviewExercises } from "../lib/exercises.ts";

describe("Exercise builder", () => {
  it("builds targeted per-node exercises including sentence tile builder and speak", () => {
    const exs = buildNodeExercises(UNITS[0], 1, UNITS);
    assert.ok(exs.length >= 4);
    assert.equal(exs[0].ph.ta, UNITS[0].phrases[1].ta);
    assert.equal(exs[0].type, "learn");
    assert.equal(exs[exs.length - 1].type, "speak");

    const multiWord = buildNodeExercises(UNITS[1], 0, UNITS);
    const buildEx = multiWord.find((e) => e.type === "build");
    assert.ok(buildEx);
    assert.ok((buildEx.tiles?.length ?? 0) >= 2);
  });

  it("builds SRS review exercises capped to maxItems", () => {
    const pool = UNITS.flatMap((u) => u.phrases);
    const rev = buildReviewExercises(pool.slice(0, 6), pool, 3);
    assert.equal(rev.length, 6); // 2 exercises (listen/meaning + speak) per phrase
  });
});
