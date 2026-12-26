import { it } from "node:test";
import assert from "node:assert/strict";
import { nextTalk, replyChoices, TALK_GROUPS, TALK_PHRASES, TALK_WORDS, talkLines, TALKS } from "../lib/talks.ts";
import { evaluateSpeech } from "../lib/speechEval.ts";
import { createInitialProgress, finishTalk, migrateProgress } from "../lib/progress.ts";
import { buildReviewExercises } from "../lib/exercises.ts";
import { penPath } from "../lib/strokes.ts";

it("has complete, short conversations", () => {
  assert.equal(TALK_GROUPS.length, 7);
  assert.equal(TALKS.length, 21);
  assert.equal(new Set(TALKS.map((t) => t.id)).size, 21);
  for (const t of TALKS) {
    assert.equal(t.turns.length, 4, t.id);
    assert.equal(t.swap.length, 3, t.id);
    assert.equal(new Set(t.turns.map((x) => x.me.ta)).size, 4, t.id);
    for (const l of [...t.turns.flatMap((x) => [x.them, x.me]), ...t.swap]) {
      assert.ok(l.ta && l.roman && l.en, t.id);
      assert.match(l.ta, /^[\u0B80-\u0BFF\s,.!?…]+$/u, l.ta);
      assert.equal(l.ta.split(/\s+/).length, l.roman.split(/\s+/).length, `${l.ta} | ${l.roman}`);
    }
    for (const { me } of t.turns) assert.ok(me.ta.split(/\s+/).length <= 5, me.ta);
  }
});

it("offers one right reply, in different places", () => {
  const places = new Set<number>();
  for (const t of TALKS) t.turns.forEach((turn, i) => {
    const options = replyChoices(t, i);
    assert.equal(new Set(options.map((o) => o.en)).size, 3, `${t.id} ${i}`);
    places.add(options.indexOf(turn.me));
  });
  assert.deepEqual([...places].sort(), [0, 1, 2]);
});

it("accepts each reply when spoken, any name, and rejects another reply", () => {
  for (const t of TALKS) t.turns.forEach(({ me }, i) => {
    assert.equal(evaluateSpeech(me.ta, me).tier, "exact", me.ta);
    const other = t.turns[(i + 1) % 4].me;
    assert.equal(evaluateSpeech(other.ta, me).passed, false, `${other.ta} for ${me.ta}`);
  });
  const name = TALKS.find((t) => t.id === "hello")!.turns[0].me;
  for (const said of ["என் பேர் கவின்", "en per Maya", "என் பேரு ராஜா"]) assert.ok(evaluateSpeech(said, name).passed, said);
});

it("saves finished conversations once", () => {
  let p = finishTalk(createInitialProgress(), "visit", "2026-12-26");
  p = finishTalk(p, "visit", "2026-12-26");
  assert.deepEqual(p.talks, ["visit"]);
  assert.equal(p.xp, 50);
  assert.deepEqual(migrateProgress({ ...p, talks: ["visit", "nope"] }).talks, ["visit"]);
  assert.ok(buildReviewExercises(TALK_PHRASES.slice(0, 5), TALK_PHRASES).length >= 11);
});

it("understands digits and book spellings that recognition writes for spoken words", () => {
  const mine = (id: string, i: number) => TALKS.find((t) => t.id === id)!.turns[i].me;
  for (const [id, i, heard] of [
    ["grocery", 0, "2 kg அரிசி குடுங்க."], ["grocery", 0, "2kg அரிசி கொடுங்க"], ["phone", 2, "அடுத்த மாதம் வரேன்."],
    ["plan", 1, "போலாம். எத்தனை மணிக்கு?"], ["myday", 2, "6:00 மணிக்கு எந்திரிக்கணும்"], ["clothes", 3, "சரி, இதை எடுத்துக்கிறேன்."],
    ["pharmacy", 1, "10 மாத்திரை குடுங்க"],
  ] as const) assert.equal(evaluateSpeech(heard, mine(id, i)).tier, "exact", heard);
  assert.equal(evaluateSpeech("3 மாத்திரை", mine("pharmacy", 1)).passed, false);
});

it("has one word to write in each conversation, taken from the learner's replies", () => {
  for (const t of TALKS) {
    const word = TALK_WORDS[t.id];
    assert.ok(t.turns.some(({ me }) => me.ta.includes(word.ta)), t.id);
    assert.ok(penPath(word.ta, 300, 300), word.ta);
  }
});

it("has 10 to 15 different sentences in each conversation, and suggests the next one", () => {
  for (const t of TALKS) assert.ok(talkLines(t).length >= 10 && talkLines(t).length <= 15, t.id);
  assert.equal(nextTalk(["visit"])?.id, "dinner");
  assert.equal(nextTalk(["festival"], "festival")?.id, "visit");
  assert.equal(nextTalk(TALKS.map((t) => t.id)), null);
});
