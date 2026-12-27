import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/lessons.ts";
import { evaluateSpeech, transliterateTamil } from "../lib/speechEval.ts";

describe("Tamil & Tanglish speech evaluator", () => {
  it("transliterates Tamil script accurately enough for phonetic comparison", () => {
    assert.equal(transliterateTamil("வணக்கம்"), "vanakkam");
    const res = evaluateSpeech("Vanakkam Paatti", { ta: "வணக்கம் பாட்டி", roman: "" });
    assert.equal(res.tier, "exact");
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

  const phrases = UNITS.flatMap((u) => u.phrases);
  const phrase = (ta: string) => phrases.find((p) => p.ta === ta)!;

  it("does not accept Amma for Aamaam, in either script or direction", () => {
    for (const heard of ["அம்மா", "Amma"]) {
      assert.equal(evaluateSpeech(heard, phrase("ஆமாம்")).passed, false, heard);
    }
    for (const heard of ["ஆமாம்", "ஆமா", "Aamaam", "aama"]) {
      assert.equal(evaluateSpeech(heard, phrase("அம்மா")).passed, false, heard);
      assert.equal(evaluateSpeech(heard, phrase("ஆமாம்")).tier, "exact", heard);
    }
  });

  it("asks for a retry on words that differ by one Tamil sound", () => {
    for (const [heard, ta, roman] of [
      ["பலம்", "பழம்", "Pazham"],
      ["palam", "பழம்", "Pazham"],
      ["பள்ளி", "பல்லி", "Palli"],
      ["படம்", "பாடம்", "Paadam"],
      ["பாடு", "பாட்டு", "Paattu"],
    ]) {
      const res = evaluateSpeech(heard, { ta, roman });
      assert.equal(res.tier, "retry", `${heard} for ${ta}`);
      assert.match(res.feedback, /So close/);
    }
  });

  it("keeps a slip inside a sentence as close, never exact", () => {
    const res = evaluateSpeech("வீடு ரொம்ப அளகா இருக்கு", phrase("வீடு ரொம்ப அழகா இருக்கு"));
    assert.equal(res.tier, "close");
    assert.deepEqual(res.missedWords, ["azhagā"]);
  });

  it("accepts every lesson phrase, its romanisation and its variants", () => {
    for (const p of phrases) {
      for (const heard of [p.ta, p.roman, ...(p.variants ?? [])]) {
        assert.equal(evaluateSpeech(heard, p).tier, "exact", `${heard} for ${p.ta}`);
      }
    }
  });

  it("only passes another lesson phrase when it contains every target word", () => {
    const split = (s: string) => s.replace(/[?.,!]/g, "").split(/\s+/);
    for (const target of phrases) {
      for (const other of phrases) {
        if (other === target || !evaluateSpeech(other.ta, target).passed) continue;
        const need = split(target.ta);
        assert.ok(need.every((w) => split(other.ta).includes(w)), `${other.ta} passed for ${target.ta}`);
      }
    }
  });

  it("allows fused words, repeats, joining consonants and English loanwords", () => {
    for (const [heard, ta] of [
      ["சாப்பாடு ரொம்ப நல்லாருக்கு", "சாப்பாடு ரொம்ப நல்லா இருக்கு"],
      ["அம்மா அம்மா", "அம்மா"],
      ["தன்னி", "தண்ணி"], // Actual Sarvam transcript of a correct தண்ணி.
      ["எனக்குத் தமிழ் கொஞ்சம் தெரியும்", "எனக்கு தமிழ் கொஞ்சம் தெரியும்"],
      ["சாப்பாடு super அம்மா", "சாப்பாடு சூப்பர் அம்மா"],
    ]) {
      assert.equal(evaluateSpeech(heard, phrase(ta)).tier, "exact", heard);
    }
  });

  it("does not require source notes to be spoken", () => {
    const res = evaluateSpeech("இனிய உளவாக இன்னாத கூறல்", {
      ta: "இனிய உளவாக இன்னாத கூறல் (குறள் 100)", roman: "Iniya ulavaaga innaadha kooral (Kural 100)",
    });
    assert.equal(res.tier, "exact");
  });
});
