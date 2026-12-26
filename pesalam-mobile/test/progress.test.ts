import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  completeFamilyMission,
  completeNode,
  createInitialProgress,
  earnSkill,
  getDuePhrases,
  migrateProgress,
  recordActivity,
  updateSrs,
} from "../lib/progress.ts";

describe("Progress, streaks, and SRS persistence", () => {
  it("migrates legacy v1 progress safely", () => {
    const migrated = migrateProgress({ xp: 40, hearts: 3, done: ["call-paatti"] });
    assert.equal(migrated.version, 2);
    assert.equal(migrated.xp, 40);
    assert.deepEqual(migrated.doneUnits, ["call-paatti"]);
    assert.equal(migrated.confidence, 80);
    assert.equal(migrated.prefs.showRoman, true);
  });

  it("increments consecutive daily streaks and uses streak freeze across a 1-day miss", () => {
    let p = createInitialProgress();
    p = recordActivity(p, 10, "2026-12-20");
    assert.equal(p.streak, 1);
    assert.equal(p.dailyXp, 10);

    // Same day adds dailyXp without bumping streak
    p = recordActivity(p, 15, "2026-12-20");
    assert.equal(p.streak, 1);
    assert.equal(p.dailyXp, 25);

    // Next day resets dailyXp and increments streak
    p = recordActivity(p, 10, "2026-12-21");
    assert.equal(p.streak, 2);
    assert.equal(p.dailyXp, 10);

    // Skip 2026-12-22, return 2026-12-23 -> consumes 1 streak freeze and keeps streak climbing
    p = recordActivity(p, 10, "2026-12-23");
    assert.equal(p.streak, 3);
    assert.equal(p.streakFreezes, 0);

    // Skip 2026-12-24 without freezes left -> resets streak on 2026-12-26
    p = recordActivity(p, 10, "2026-12-26");
    assert.equal(p.streak, 1);
    assert.equal(p.bestStreak, 3);
  });

  it("schedules SRS intervals and prioritizes overdue/lapsed phrases", () => {
    let p = createInitialProgress();
    p = updateSrs(p, "வணக்கம் பாட்டி", "pass", "2026-12-25");
    assert.equal(p.srs["வணக்கம் பாட்டி"].intervalDays, 1);
    assert.equal(p.srs["வணக்கம் பாட்டி"].nextReviewDate, "2026-12-26");

    p = updateSrs(p, "தண்ணி குடுங்க", "miss", "2026-12-25");
    assert.equal(p.srs["தண்ணி குடுங்க"].nextReviewDate, "2026-12-25");
    assert.equal(p.srs["தண்ணி குடுங்க"].lapses, 1);

    const due = getDuePhrases(
      p,
      [{ ta: "வணக்கம் பாட்டி" }, { ta: "தண்ணி குடுங்க" }],
      "2026-12-25"
    );
    assert.deepEqual(due.map((d) => d.ta), ["தண்ணி குடுங்க"]);
  });

  it("counts one lesson as one review, however many exercises it has", () => {
    let p = createInitialProgress();
    for (let i = 0; i < 5; i++) p = updateSrs(p, "அம்மா", "pass", "2026-12-25");
    assert.equal(p.srs["அம்மா"].nextReviewDate, "2026-12-26");
    p = updateSrs(p, "அம்மா", "pass", "2026-12-26");
    assert.equal(p.srs["அம்மா"].nextReviewDate, "2026-12-29");
    p = updateSrs(p, "அம்மா", "miss", "2026-12-26");
    assert.equal(p.srs["அம்மா"].nextReviewDate, "2026-12-26");
  });

  it("remembers speaking and writing once per phrase and loads older saves", () => {
    let p = migrateProgress({ version: 2, xp: 10 });
    assert.deepEqual(p.skills, { speak: [], write: [] });
    p = earnSkill(earnSkill(p, "write", "அம்மா"), "write", "அம்மா");
    assert.deepEqual(migrateProgress(JSON.parse(JSON.stringify(p))).skills, { speak: [], write: ["அம்மா"] });
  });

  it("completes individual nodes before marking a unit complete and awards family mission once per day", () => {
    let p = createInitialProgress();
    p = completeNode(p, "call-paatti", "call-paatti:0", 2, 20, "2026-12-25");
    assert.deepEqual(p.doneNodes, ["call-paatti:0"]);
    assert.deepEqual(p.doneUnits, []);

    p = completeNode(p, "call-paatti", "call-paatti:1", 2, 20, "2026-12-25");
    assert.deepEqual(p.doneUnits, ["call-paatti"]);
    assert.equal(p.streakFreezes, 2);

    const afterMission1 = completeFamilyMission(p, "Called Paatti and asked Saaptingala!", "2026-12-25");
    const afterMission2 = completeFamilyMission(afterMission1, "Second log same day", "2026-12-25");
    assert.equal(afterMission1.xp, p.xp + 25);
    assert.equal(afterMission2.xp, afterMission1.xp);
    assert.equal(afterMission2.familyMissions.notes.length, 2);
  });
});
