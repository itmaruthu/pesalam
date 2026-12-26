import { it } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/lessons.ts";
import { alphabet } from "../lib/alphabet.ts";
import { hasWriting, letters, writingParts, writingWord, type Stroke } from "../lib/writing.ts";
import { finished, follow, penPath } from "../lib/strokes.ts";

const line: Stroke[] = [[{ x: 90, y: 40 }, { x: 90, y: 150 }, { x: 190, y: 150 }]];

it("offers a short, clean Tamil word to write for every lesson in both registers", () => {
  for (const p of UNITS.flatMap((u) => u.phrases)) for (const text of [p.ta, p.formalTa ?? p.ta]) {
    const word = writingWord(text);
    assert.match(word, /^[\u0B80-\u0BFF]+$/, text);
    assert.ok(text.includes(word));
    const parts = writingParts(word);
    assert.equal(parts.join(""), word);
    assert.ok(parts.every((x) => letters(x).length <= 4));
  }
  for (const { letter } of alphabet) assert.deepEqual(writingParts(letter), [letter]);
});

it("ignores stray taps", () => {
  assert.equal(hasWriting([[{ x: 5, y: 5 }], [{ x: 9, y: 9 }, { x: 12, y: 12 }]]), false);
  assert.equal(hasWriting(line), true);
});

const taught = [...new Set([
  ...alphabet.map((a) => a.letter),
  ...UNITS.flatMap((u) => u.phrases).flatMap((p) => [p.ta, p.formalTa ?? p.ta]).flatMap((t) => letters(writingWord(t))),
])];
const strokesOf = (letter: string) => {
  const { strokes, reach } = penPath(letter, 340, 420)!;
  return strokes.map((path) => ({ path, reach }));
};
/** Runs a finger through some points and says how far along the stroke it got. */
function trace(path: Stroke, finger: Stroke, reach: number) {
  let at = 0;
  for (let i = 1; i < finger.length; i++) at = follow(path, at, finger[i - 1], finger[i], reach).at;
  return at;
}

it("has pen strokes for every letter taught, inside the writing area", () => {
  for (const letter of taught) {
    const pen = penPath(letter, 340, 420);
    assert.ok(pen, letter);
    for (const p of pen.strokes.flat()) assert.ok(p.x > 20 && p.x < 320 && p.y > 20 && p.y < 400, letter);
  }
});

it("lets a shaky or fast finger finish every stroke in the right direction", () => {
  for (const letter of taught) for (const { path, reach } of strokesOf(letter)) {
    if (path.length < 2) continue;
    const shaky = path.map((p, i) => ({ x: p.x + Math.sin(i) * reach * 0.3, y: p.y + Math.cos(i * 1.7) * reach * 0.3 }));
    assert.ok(finished(path, trace(path, shaky, reach), reach), `${letter} shaky`);
    const fast = path.filter((_, i) => i % 5 === 0 || i === path.length - 1);
    assert.ok(finished(path, trace(path, fast, reach), reach), `${letter} fast`);
  }
});

it("does not accept a stroke drawn backwards", () => {
  for (const letter of taught) for (const { path, reach } of strokesOf(letter)) {
    if (path.length < 12) continue;
    assert.ok(!finished(path, trace(path, [...path].reverse(), reach), reach), letter);
  }
});
