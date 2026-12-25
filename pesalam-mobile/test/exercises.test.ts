import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/lessons.ts";
import { buildNodeExercises, buildReviewExercises } from "../lib/exercises.ts";

describe("Exercise builder", () => {
  it("runs alphabet -> letter quiz -> single word & meaning -> form word -> speak for alphabet nodes", () => {
    const exs = buildNodeExercises(UNITS[0], 0, UNITS); // அ -> அம்மா
    assert.deepEqual(
      exs.map((e) => e.type),
      ["letter", "letter-quiz", "learn", "build", "speak"]
    );
    assert.equal(exs[0].ph.letter?.char, "அ");
    assert.equal(exs[2].ph.ta, "அம்மா");
    assert.equal(exs[3].buildMode, "word");
    assert.deepEqual(exs[3].targetTokens, ["அ", "ம்", "மா"]);
    assert.ok(exs[1].letterChoices?.includes("அ"));
  });

  it("builds targeted per-node exercises including sentence tile builder for phrase units", () => {
    const dining = UNITS.find((u) => u.id === "dining-table")!;
    const exs = buildNodeExercises(dining, 0, UNITS);
    assert.deepEqual(
      exs.map((e) => e.type),
      ["learn", "meaning", "listen", "build", "speak"]
    );
    assert.equal(exs[3].buildMode, "sentence");
    assert.ok((exs[3].tiles?.length ?? 0) >= 2);
  });

  it("builds SRS review exercises capped to maxItems", () => {
    const pool = UNITS.flatMap((u) => u.phrases);
    const rev = buildReviewExercises(pool.slice(0, 6), pool, 3);
    assert.equal(rev.length, 6);
  });
});
