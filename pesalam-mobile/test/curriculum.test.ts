import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { resolvePhraseRegister, UNITS } from "../lib/lessons.ts";
import { EZHUTHU, MYSTERY } from "../lib/mystery.ts";
import { evaluateSpeech } from "../lib/speechEval.ts";

describe("Expanded Tamil curriculum, alphabets, dialect bridge, and Ezhuthu", () => {
  it("starts with alphabet units and contains 10 units / 50 unique phrases", () => {
    assert.equal(UNITS.length, 10);
    assert.equal(UNITS[0].id, "uyir-letters");
    assert.equal(UNITS[1].id, "word-builder-letters");
    assert.equal(UNITS[2].id, "first-combos");

    const allPhrases = UNITS.flatMap((u) => u.phrases);
    assert.equal(allPhrases.length, 50);
    const uniqueTa = new Set(allPhrases.map((p) => p.ta));
    assert.equal(uniqueTa.size, allPhrases.length);

    for (const p of allPhrases) {
      assert.ok(p.ta.trim().length > 0);
      assert.ok(p.roman.trim().length > 0);
      assert.ok(p.en.trim().length > 0);
      assert.ok(p.note && p.note.trim().length > 0);
      if (p.wordTiles) {
        assert.equal(p.wordTiles.join(""), p.ta);
      }
    }
  });

  it("resolves spoken vs formal register cleanly", () => {
    const callPaatti = UNITS.find((u) => u.id === "call-paatti")!;
    const ph = callPaatti.phrases[1]; // சாப்பிட்டீங்களா?
    const spoken = resolvePhraseRegister(ph, "spoken");
    const formal = resolvePhraseRegister(ph, "formal");
    assert.equal(spoken.ta, "சாப்பிட்டீங்களா?");
    assert.equal(formal.ta, "சாப்பிட்டீர்களா?");
    assert.equal(formal.altTa, "சாப்பிட்டீங்களா?");
  });

  it("evaluates spoken variants cleanly", () => {
    const market = UNITS.find((u) => u.id === "market-numbers")!;
    const ph = market.phrases[0]; // இது எவ்வளவு?
    const res = evaluateSpeech("இது எவ்ளோ", ph);
    assert.equal(res.passed, true);
  });

  it("provides valid Ezhuthu questions with matching answer inside options and 6 Mystery stops", () => {
    assert.equal(MYSTERY.length, 6);
    assert.equal(EZHUTHU.length, 12);
    for (const q of EZHUTHU) {
      assert.ok(q.options.includes(q.answer), `Answer missing from options in ${q.id}`);
      assert.ok(q.why.trim().length > 0);
    }
  });
});
