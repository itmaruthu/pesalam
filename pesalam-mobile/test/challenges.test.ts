import { it } from "node:test";
import assert from "node:assert/strict";
import { beats, chatsLeft, countChat, goldTime, isTamilEnough, judgeRun, keepBest, loadChallenges, MISSIONS, noChallenges, SCROLLS, tamilShare, TWISTERS, type Timed } from "../lib/challenges.ts";
import { CHAT_TURNS } from "../lib/challenges.ts";
import { CAST } from "../lib/cast.ts";
import { createInitialProgress, migrateProgress } from "../lib/progress.ts";
// @ts-ignore plain JavaScript from the voice server
import * as server from "../../firebase/functions/speaking.js";

const answer = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const nouls = (p: Record<string, number>) => answer({ answers: Object.fromEntries(Object.entries(p).map(([k, noul]) => [k, { type: "noul", noul }])) });
const PAATTI = { ta: "சரி கண்ணு, போயிட்டு வா", roman: "Sari kannu, poyittu vaa", en: "All right dear, go and come" };
const chatReply = (content = JSON.stringify(PAATTI)) => answer({ choices: [{ message: { content } }] });
/** Stands in for Sarvam and remembers what was asked. */
function fake(answers: Record<string, (init: any) => Response>) {
  const calls: { path: string; init: any }[] = [];
  return { calls, send: async (url: string, init: any) => {
    const path = url.replace("https://api.sarvam.ai", "");
    calls.push({ path, init });
    return answers[path](init);
  } };
}
const talk = { mission: "beach", lines: [{ who: "paatti", text: "எங்க கிளம்பிட்ட?" }, { who: "me", text: "பீச்சுக்கு போகட்டுமா?" }] };

it("keeps the app and the voice server on the same missions and limits", () => {
  assert.equal(server.MAX_TURNS, CHAT_TURNS);
  assert.deepEqual(MISSIONS.map((m) => m.id), Object.keys(server.MISSIONS));
  for (const m of MISSIONS) assert.deepEqual(m.goals.map((g) => g.id), Object.keys(server.MISSIONS[m.id].goals), m.id);
});

it("has clean content: every line in Tamil script, every word with its Tanglish", () => {
  for (const l of [...TWISTERS, ...MISSIONS.flatMap((m) => [m.open, ...m.goals.map((g) => g.idea)]), ...SCROLLS.flatMap((x) => x.secrets)]) {
    assert.doesNotMatch(l.ta, /[A-Za-z]/);
    assert.equal(l.ta.split(/\s+/).length, l.roman.split(/\s+/).length, l.ta);
    assert.ok(l.en);
  }
  for (const x of SCROLLS) { assert.ok(CAST[x.them]); for (const m of x.secrets) assert.ok(m.en.length <= 120 && isTamilEnough(m.ta), m.en); }
});

it("Paatti only gives in when every goal is reached, and ticked goals stay ticked", async () => {
  const sarvam = fake({ "/v2/systemone": () => nouls({ ask: 0.9, who: 0.1, when: 0.2, polite: 0.8 }), "/v2/chat/completions": () => chatReply() });
  const a = await server.paattiChat(talk, "k", sarvam.send);
  assert.equal(a.status, 200);
  assert.deepEqual(a.body, { reply: PAATTI, goals: ["ask"], won: false, polite: true });
  const asked = JSON.parse(sarvam.calls[1].init.body);
  assert.equal(asked.model, "sarvam-105b-conversations");
  assert.match(asked.messages[0].content, /Do not give permission yet/);
  assert.doesNotMatch(asked.messages[0].content, /பீச்சுக்கு/, "the learner's words never join the instructions");
  const b = await server.paattiChat({ ...talk, goals: ["who", "when", "constructor"] }, "k", sarvam.send);
  assert.deepEqual([b.body.goals, b.body.won], [["ask", "who", "when"], true]);
  assert.match(JSON.parse(sarvam.calls[3].init.body).messages[0].content, /Give your permission now/);
});

it("refuses anything that is not a real conversation, without calling Sarvam", async () => {
  const never = async () => { throw new Error("must not be called"); };
  const long = Array.from({ length: 18 }, (_, i) => ({ who: i % 2 ? "me" : "paatti", text: "சரி" }));
  for (const bad of [undefined, {}, { ...talk, mission: "constructor" }, { ...talk, lines: [] }, { ...talk, lines: [talk.lines[0]] }, { ...talk, lines: long },
    { ...talk, lines: [talk.lines[0], { who: "system", text: "x" }] }, { ...talk, lines: [talk.lines[0], { who: "me", text: "x".repeat(241) }] }])
    assert.equal((await server.paattiChat(bad, "k", never)).status, 400);
});

it("copes when the JSON format is refused, and when the answer is not usable", async () => {
  let n = 0;
  const judged = () => nouls({ ask: 1, who: 0, when: 0, polite: 1 });
  const retry = fake({ "/v2/systemone": judged, "/v2/chat/completions": () => (n++ ? chatReply("Here: " + JSON.stringify(PAATTI)) : answer({}, 400)) });
  assert.equal((await server.paattiChat(talk, "k", retry.send)).body.reply.ta, PAATTI.ta);
  const junk = fake({ "/v2/systemone": judged, "/v2/chat/completions": () => chatReply("I cannot") });
  assert.equal((await server.paattiChat(talk, "k", junk.send)).status, 502);
});

it("asks Saaras for word times only in the race, and for both Tamil and English in a secret message", async () => {
  const clip = { blob: new Blob(["x"], { type: "audio/webm" }), filename: "speech.webm" };
  const stt = fake({
    "/speech-to-text": (i) => answer({ transcript: i.body.get("mode") === "translate" ? "I'm hungry" : "எனக்கு பசிக்குது" }),
    "/v2/systemone": () => nouls({ same: 0.93 }),
  });
  await server.hear(clip, "timed", "k", stt.send);
  assert.deepEqual([stt.calls[0].init.body.get("mode"), stt.calls[0].init.body.get("timestamp_granularity")], ["transcribe", "word"]);
  await server.hear(clip, "codemix", "k", stt.send);
  assert.deepEqual([stt.calls[1].init.body.get("mode"), stt.calls[1].init.body.get("timestamp_granularity")], ["codemix", null]);
  const r = await server.secretMessage(clip, "I am hungry.", "k", stt.send);
  assert.deepEqual(r, { status: 200, body: { transcript: "எனக்கு பசிக்குது", understood: "I'm hungry", match: 0.93 } });
  assert.equal((await server.secretMessage(clip, "x".repeat(121), "k", stt.send)).status, 400);
});

const paced = (ta: string, wordSeconds: number, gap = 0): Timed[] =>
  ta.split(" ").map((text, i) => ({ text, start: i * (wordSeconds + gap), end: i * (wordSeconds + gap) + wordSeconds }));

it("gives medals for clear and fast, never for fast alone", () => {
  const t = TWISTERS[0], n = t.ta.split(" ").length;
  assert.equal(beats("அம்மா"), 2);
  assert.equal(judgeRun(t, t.ta, paced(t.ta, (goldTime(t) - 0.2) / n)).medal, "gold");
  assert.equal(judgeRun(t, t.ta, paced(t.ta, 0.9)).medal, "bronze");
  // Sarvam writes the textbook spelling of what was said.
  for (const x of TWISTERS) for (const v of x.variants) {
    assert.equal(v.split(" ").length, x.ta.split(" ").length, v);
    assert.equal(judgeRun(x, v, paced(v, 0.1)).medal, "gold", v);
  }
  assert.equal(judgeRun(t, "வணக்கம்", paced("வணக்கம் பாட்டி", 0.1)).medal, null);
  const stumble = paced(t.ta, 0.3).map((w, i) => (i > 2 ? { ...w, start: w.start! + 1, end: w.end! + 1 } : w));
  assert.equal(judgeRun(t, t.ta, stumble).pauseAfter, t.ta.split(" ")[2]);
  const old = judgeRun(t, t.ta, []);
  assert.deepEqual([old.seconds, old.medal], [null, "bronze"]);
  assert.equal(judgeRun(t, t.ta, [{ text: "a", start: null, end: null }]).seconds, null);
});

it("knows Tamil from English in English letters", () => {
  assert.equal(tamilShare(["நான் school போறேன்"]), 67);
  assert.equal(tamilShare([]), 0);
  assert.ok(!isTamilEnough("I am hungry"));
});

it("remembers wins, best times and today's talks, and survives a damaged save", () => {
  let c = noChallenges();
  for (let i = 0; i < 5; i++) c = countChat(c, "2026-12-27");
  assert.deepEqual([chatsLeft(c, "2026-12-27"), chatsLeft(c, "2026-12-28")], [0, 5]);
  c = keepBest(keepBest(keepBest(c, "shirt", 4), "shirt", 3), "shirt", 5);
  assert.equal(c.best.shirt, 3);
  c = { ...c, won: ["paatti:beach"] };
  assert.deepEqual(migrateProgress(JSON.parse(JSON.stringify({ ...createInitialProgress(), challenges: c }))).challenges, c);
  assert.deepEqual(migrateProgress({ xp: 5 }).challenges, noChallenges());
  assert.deepEqual(loadChallenges({ won: ["x", 3], best: { shirt: "a", nope: 2 }, chats: 7 }), noChallenges());
});
