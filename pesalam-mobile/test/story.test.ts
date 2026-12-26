import { it } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/lessons.ts";
import { BEATS, CHAPTERS, beatsSeen, chapterOpen, nextStep } from "../lib/story.ts";
import { HEROES, heroOpen } from "../lib/heroes.ts";
import {
  avatarChanges, buy, canStart, DAILY_PADI, finishLand, LESSON_FEE, loadBank, openPurse, payForLesson,
  rewardLesson, REWARD, SHOP, wearAvatar,
} from "../lib/bank.ts";
import { coins, completeNode, createInitialProgress, migrateProgress, win, decorate } from "../lib/progress.ts";

const DAY = "2026-12-26";
const start = () => openPurse(createInitialProgress(), DAY);

it("puts every lesson in exactly one land and gives each one a story moment", () => {
  assert.deepEqual(CHAPTERS.flatMap((c) => c.units), UNITS.map((u) => u.id));
  for (const u of UNITS) {
    assert.equal(BEATS[u.id].length, u.phrases.length, u.id);
    assert.equal(u.tinai, CHAPTERS.find((c) => c.units.includes(u.id))!.tinai);
  }
  assert.equal(new Set(Object.values(BEATS).flat()).size, 75);
});

it("asks reading questions with one marked answer among three different choices", () => {
  for (const c of CHAPTERS) {
    assert.ok(c.scroll.source && c.scroll.lines.length >= 4);
    for (const q of c.scroll.questions) {
      assert.equal(new Set(q.options.map((o) => o.ta)).size, 3);
      assert.ok(q.options[q.answer]);
    }
    assert.ok(new Set(c.scroll.questions.map((q) => q.answer)).size > 1, "answers should not all sit in one place");
  }
});

it("walks the whole story in order, opening each land only when the last is complete", () => {
  let p = start();
  const order: string[] = [];
  for (let step = nextStep(p); step; step = nextStep(p)) {
    assert.ok(chapterOpen(p, step.chapter));
    const later = CHAPTERS[CHAPTERS.indexOf(step.chapter) + 1];
    if (later) assert.equal(chapterOpen(p, later), false);
    if (step.kind === "scroll") {
      order.push(step.chapter.id);
      assert.equal(beatsSeen(p, step.chapter).length, step.chapter.units.length * 5);
      p = finishLand(p, step.chapter.id, step.chapter.name, DAY);
    } else p = completeNode(p, step.unit.id, `${step.unit.id}:${step.index}`, 5, 20, DAY);
  }
  assert.deepEqual(order, CHAPTERS.map((c) => c.id));
  assert.ok(HEROES.every((h) => heroOpen(h, p.scrolls)));
});

it("gives a daily purse once, stops lessons when it is empty and refills it the next day", () => {
  let p = start();
  assert.equal(p.bank.purse, DAILY_PADI);
  for (let i = 0; i < DAILY_PADI / LESSON_FEE; i++) p = payForLesson(p, `u:${i}`, DAY);
  assert.equal(p.bank.purse, 0);
  assert.equal(canStart(p, "u:9"), false);
  assert.equal(payForLesson(p, "u:9", DAY), p);
  assert.equal(canStart(p, "u:0"), true, "a paid, unfinished lesson reopens free");
  assert.equal(openPurse(p, DAY), p);
  assert.equal(openPurse(p, "2026-12-25"), p, "turning the clock back pays nothing");
  assert.equal(openPurse(p, "2026-12-27").bank.purse, DAILY_PADI);
  const wrongClock = openPurse(p, "2030-01-01");
  assert.equal(openPurse(wrongClock, "2026-12-27").bank.purseDate, "2026-12-27");
});

it("pays for finished lessons and lets savings buy treasures, once, never into debt", () => {
  let p = payForLesson(start(), "u:0", DAY);
  p = rewardLesson(p, "u:0", true, DAY);
  assert.equal(coins(p), REWARD.lesson);
  assert.equal(canStart({ ...p, bank: { ...p.bank, purse: 0 } }, "u:0"), false);
  assert.equal(buy(p, "pot", DAY), p, "not enough yet");
  p = rewardLesson(p, "u:1", true, DAY);
  p = buy(p, "pot", DAY);
  assert.deepEqual([coins(p), p.bank.owned], [0, ["pot"]]);
  p = finishLand(p, "keezhadi", "Keezhadi", DAY);
  assert.equal(finishLand(p, "keezhadi", "Keezhadi", DAY), p);
  assert.equal(buy(p, "pot", DAY), p, "already owned");
  const fed = buy({ ...p, bank: { ...p.bank, purse: 0 } }, "meal", DAY);
  assert.equal(canStart(fed, "u:7"), true);
  assert.equal(coins(fed), REWARD.land - SHOP.find((i) => i.id === "meal")!.price);
});

it("shares one balance with the older village coins", () => {
  let p = win(rewardLesson(start(), "u:0", true, DAY), "Move", DAY);
  assert.equal(coins(p), REWARD.lesson + 10);
  p = decorate(p, "🌺", 0);
  assert.equal(coins(p), REWARD.lesson);
});

it("lets the first figure be chosen freely and one change for each finished land", () => {
  let p = wearAvatar(start(), "kundavai");
  assert.equal(p.avatar.id, "kundavai");
  assert.equal(wearAvatar(p, "velu"), p);
  p = wearAvatar(finishLand(p, "keezhadi", "Keezhadi", DAY), "velu");
  assert.deepEqual([p.avatar.id, avatarChanges(p)], ["velu", 0]);
});

it("keeps bank, avatar and story through a save, and cleans bad data", () => {
  const p = wearAvatar(finishLand(start(), "keezhadi", "Keezhadi", DAY), "velu");
  assert.deepEqual(migrateProgress(JSON.parse(JSON.stringify(p))), p);
  const bad = migrateProgress({ bank: { purse: -5, earned: "x", owned: ["moon", "pot"] }, avatar: { id: "nobody" }, scrolls: ["x"] });
  assert.deepEqual([bad.bank, bad.avatar.id, bad.scrolls], [{ ...loadBank({}), owned: ["pot"] }, "", []]);
  const old = migrateProgress({ skills: { speak: ["விமானம் தாமதம்"] } });
  assert.ok(UNITS.some((u) => u.phrases.some((x) => x.ta === old.skills.speak[0])));
});

it("opens lessons in story order but keeps finished ones open", async () => {
  const { lessonOpen } = await import("../lib/story.ts");
  const p = { doneNodes: ["uyir-letters:0"], doneUnits: [], scrolls: [] } as unknown as Parameters<typeof lessonOpen>[0];
  assert.ok(lessonOpen(p, "uyir-letters", 0));
  assert.ok(lessonOpen(p, "uyir-letters", 1));
  assert.ok(!lessonOpen(p, "uyir-letters", 2));
  assert.ok(!lessonOpen(p, "kurinji-land", 0));
});
