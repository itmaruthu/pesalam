import { it } from "node:test";
import assert from "node:assert/strict";
import { SCENES } from "../lib/scenes.ts";
import { CAST, POSES } from "../lib/cast.ts";
import { TALKS } from "../lib/talks.ts";
import { raiseVoice, toBase64, toBytes, tonesToWav } from "../lib/wav.ts";

it("has a full stage script for every conversation", () => {
  assert.deepEqual(Object.keys(SCENES).sort(), TALKS.map((t) => t.id).sort());
  for (const t of TALKS) {
    const s = SCENES[t.id];
    assert.equal(s.acts.length, t.turns.length * 2, t.id);
    assert.ok(CAST[s.them] && s.open && s.close, t.id);
    for (const a of s.acts) assert.ok(POSES[a.gesture] && a.note, `${t.id}: ${a.gesture}`);
    const woman = ["saree", "kurti"].includes(CAST[s.them].wear) || s.them === "doctor";
    assert.equal(woman, t.voice !== "anna", `${t.id}: the voice must match the person on stage`);
  }
});

it("makes playable clips and raises a voice without damaging it", () => {
  const wav = tonesToWav([{ from: 440, to: 880, at: 0, length: 0.1, loud: 0.3 }]);
  const base64 = toBase64(wav);
  assert.deepEqual(toBytes(base64), wav);
  const raised = toBytes(raiseVoice(base64, 1.25));
  const rate = (b: Uint8Array) => new DataView(b.buffer).getUint32(24, true);
  // Shorter and so higher, but at the same common sample rate and loudness.
  assert.equal(rate(raised), rate(wav));
  assert.ok(Math.abs((raised.length - 44) * 1.25 - (wav.length - 44)) < 8);
  const peak = (b: Uint8Array) => new Int16Array(b.slice(44).buffer).reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  assert.ok(peak(raised) > peak(wav) * 0.9);
  assert.equal(raiseVoice(toBase64(new Uint8Array(10)), 2), toBase64(new Uint8Array(10)));
});
