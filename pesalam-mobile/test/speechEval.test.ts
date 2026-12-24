import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { evaluateSpeech, phoneticNormalize, transliterateTamil } from "../lib/speechEval.ts";

describe("Tamil & Tanglish speech evaluator", () => {
  it("transliterates Tamil script accurately enough for phonetic comparison", () => {
    assert.equal(transliterateTamil("வணக்கம்"), "vanakkam");
    assert.equal(phoneticNormalize("வணக்கம் பாட்டி"), phoneticNormalize("Vanakkam Paatti"));
  });

  it("scores exact Tamil script matches as exact pass", () => {
    const res = evaluateSpeech("வணக்கம் பாட்டி", {
      ta: "வணக்கம் பாட்டி",
      roman: "Vanakkam Paatti",
    });
    assert.equal(res.tier, "exact");
    assert.equal(res.passed, true);
    assert.ok(res.score >= 90);
  });

  it("scores Tanglish / codemix STT transcripts as valid matches", () => {
    const res = evaluateSpeech("ungala romba miss panninen", {
      ta: "உங்களை ரொம்ப மிஸ் பண்ணினேன்",
      roman: "Ungalai romba miss panninen",
    });
    assert.equal(res.passed, true);
    assert.ok(res.score >= 70);

    const mixed = evaluateSpeech("சாப்பாடு romba nalla irukku", {
      ta: "சாப்பாடு ரொம்ப நல்லா இருக்கு",
      roman: "Saapadu romba nalla irukku",
    });
    assert.equal(mixed.tier, "exact");
    assert.equal(mixed.passed, true);
  });

  it("accepts colloquial fused pronunciations like saaptingala / nallarukku", () => {
    const res = evaluateSpeech("சாப்டீங்களா", {
      ta: "சாப்பிட்டீங்களா?",
      roman: "Saaptingala?",
    });
    assert.equal(res.passed, true);
    assert.ok(res.score >= 75);
  });

  it("identifies partial matches as close with missed words", () => {
    const res = evaluateSpeech("Naan irukken", {
      ta: "நான் நல்லா இருக்கேன்",
      roman: "Naan nalla irukken",
    });
    assert.equal(res.tier, "close");
    assert.equal(res.passed, true);
    assert.ok(res.missedWords.includes("nalla"));
  });

  it("rejects unrelated speech or empty transcript with retry", () => {
    const unrelated = evaluateSpeech("hello how is the weather today", {
      ta: "தண்ணி குடுங்க",
      roman: "Thanni kudunga",
    });
    assert.equal(unrelated.tier, "retry");
    assert.equal(unrelated.passed, false);

    const empty = evaluateSpeech("   ", {
      ta: "தண்ணி குடுங்க",
      roman: "Thanni kudunga",
    });
    assert.equal(empty.tier, "retry");
    assert.equal(empty.passed, false);
  });
});
