import assert from "node:assert/strict";
import test from "node:test";
import { judgeEcho, levelsOf, soundLengths } from "../lib/beats.ts";
import { judgeVowel } from "../lib/heardVowel.ts";
import { raw } from "../lib/grammar/lessons.ts";
import { VOWEL_CLIPS } from "../lib/grammar/vowelClips.ts";
import { bucketLetters, builderRounds, earRounds, ECHO, HEROES, lengthName, PAIRS, pairOf, practiceWord, twinRounds, VOWELS } from "../lib/grammar/vowels.ts";

const seeded = (n: number) => () => ((n = (n * 1103515245 + 12345) % 2147483648) / 2147483648);
const [short, long] = raw.letters[0].groups!.map((g) => g.letters);

test("five twin pairs and two heroes make the 12 vowels of the curriculum", () => {
  assert.equal(PAIRS.length, 5); assert.equal(HEROES.length, 2);
  assert.deepEqual(VOWELS.filter((v) => v.beats === 1).map((v) => v.letter).sort(), [...short].sort());
  assert.deepEqual(VOWELS.filter((v) => v.beats === 2).map((v) => v.letter).sort(), [...long].sort());
});

test("every vowel has five different words that begin with it", () => {
  const all = VOWELS.flatMap((v) => v.words.map((w) => w.ta));
  assert.equal(new Set(all).size, 60);
  for (const v of VOWELS) { assert.equal(v.words.length, 5); for (const w of v.words) assert.ok(w.ta.startsWith(v.letter) && !/^[\u0BBE-\u0BCD\u0BD7]/u.test(w.ta.slice(1)) && w.en && w.icon, w.ta); }
});

/** The samples inside a clip that ships with the app. */
function samples(letter: string) {
  const bytes = Buffer.from(VOWEL_CLIPS[letter], "base64");
  assert.equal(bytes.toString("latin1", 0, 4), "RIFF");
  return { rate: bytes.readUInt32LE(24), data: Float32Array.from({ length: (bytes.length - 44) / 2 }, (_, i) => bytes.readInt16LE(44 + i * 2) / 32768) };
}
const heard = (data: Float32Array, rate: number) => soundLengths(levelsOf(data, rate), 20);

test("every long clip lasts about twice as long as every short one", () => {
  const length = (l: string) => { const s = samples(l), found = heard(s.data, s.rate); assert.equal(found.length, 1, `${l} has a gap in it`); return found[0]; };
  for (const v of VOWELS) { const ms = length(v.letter); assert.ok(v.beats === 1 ? ms > 250 && ms < 400 : ms > 650 && ms < 900, `${v.letter} lasts ${ms} ms`); }
});

test("the echo check hears short then long, and nothing else", () => {
  const rate = samples("அ").rate, gap = new Float32Array(rate * 0.4);
  const say = (...letters: string[]) => judgeEcho(heard(Float32Array.from([...gap, ...letters.flatMap((l) => [...samples(l).data, ...gap])].map((x, i) => x + Math.sin(i * 12.9898) * 0.002)), rate));
  for (const x of ECHO) {
    assert.equal(say(x.short.letter, x.long.letter).ok, true, x.long.letter);
    assert.equal(say(x.long.letter, x.short.letter).ok, false);
    assert.equal(say(x.short.letter, x.short.letter).ok, false);
    assert.match(say(x.long.letter).say, /one sound/);
  }
  assert.match(judgeEcho(soundLengths(Array(100).fill(-70), 50)).say, /did not hear/);
  assert.deepEqual(soundLengths(Array(100).fill(-30), 50), [], "steady noise is not a voice");
  assert.deepEqual(soundLengths([], 50), []);
});

test("the ear duel has every pair, a hero, and both lengths", () => {
  for (let n = 1; n < 200; n++) {
    const rounds = earRounds(seeded(n * 7919));
    assert.equal(rounds.length, 6);
    assert.equal(new Set(rounds.map((r) => pairOf(r.key)?.hook ?? "hero")).size, 6);
    assert.ok(rounds.filter((r) => r.vowel.beats === 1).length >= 2);
    for (const r of rounds) assert.equal(r.answer, lengthName(r.vowel));
  }
});

test("the word builder asks all 12 vowels, and four visits use every practice word", () => {
  const used = new Set<string>();
  for (let run = 1; run <= 4; run++) for (const r of builderRounds(run, seeded(run))) used.add(r.word.ta);
  assert.deepEqual([...used].sort(), VOWELS.flatMap((v) => v.words.slice(1).map((w) => w.ta)).sort());
  for (const run of [0, 1, 5, 1000]) {
    const rounds = builderRounds(run, seeded(run + 3));
    assert.equal(new Set(rounds.map((r) => r.answer)).size, 12);
    for (const r of rounds) { assert.equal(new Set(r.options).size, 3); assert.ok(r.options.includes(r.answer)); const x = pairOf(r.answer); if (x) assert.ok(r.options.includes(x.short.letter) && r.options.includes(x.long.letter)); }
  }
  assert.deepEqual(["அ", "ஆ", "இ", "ஏ", "ஓ"].map((l) => practiceWord(VOWELS.find((v) => v.letter === l)!, 0, 0).ta), ["அம்மா", "ஆடு", "இலை", "ஏணி", "ஓடம்"]);
});

test("the tail spotter ends with a curveball that has one right answer", () => {
  for (let n = 1; n < 200; n++) {
    const rounds = twinRounds(seeded(n * 104729)), last = rounds[5];
    assert.equal(rounds.length, 6);
    for (const r of rounds) { assert.equal(new Set(r.options).size, 3); assert.ok(r.options.includes(r.answer)); }
    for (const r of rounds.slice(0, 5)) assert.equal(pairOf(r.key)!.long.letter, r.answer);
    assert.equal(last.options.filter((o) => !pairOf(o)).length, 1);
  }
  assert.equal(new Set(bucketLetters().map((v) => v.letter)).size, 12);
});

test("what the speech service writes for a vowel leads to the right letter", () => {
  // These are its real answers for our own twelve clips.
  const real: [string, string][] = [["அ", "ஆ."], ["ஆ", "ஆ."], ["இ", "ஈ."], ["ஈ", "ஈ"], ["உ", "ஓ"], ["ஊ", "O."], ["எ", "ஏ"], ["ஏ", "ஏ"], ["ஒ", "ஓ"], ["ஓ", "ஓ"], ["ஐ", "ஐ."], ["ஔ", "ஆவு."]];
  for (const [letter, heard] of real) {
    const beats = VOWELS.find((v) => v.letter === letter)!.beats;
    assert.equal(judgeVowel(letter, heard, beats === 1 ? 350 : 800).ok, true, letter);
    const wrongLength = judgeVowel(letter, heard, beats === 1 ? 800 : 300);
    assert.equal(wrongLength.ok, false, `${letter} with the wrong length`);
    assert.match(wrongLength.say, beats === 1 ? /too long/ : /too short/);
  }
  assert.deepEqual([judgeVowel("அ", "ஈ", 300).ok, judgeVowel("அ", "ஈ", 300).letter], [false, "இ"]);
  assert.equal(judgeVowel("ஆ", "வணக்கம்", 800).ok, false);
  assert.equal(judgeVowel("ஆ", null, 800).ok, true, "offline still checks the beat");
  assert.equal(judgeVowel("ஆ", null, null).ok, false);
});
