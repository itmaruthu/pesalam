export type SpeechTier = "exact" | "close" | "retry";

export type SpeechEvaluation = {
  tier: SpeechTier;
  passed: boolean;
  score: number; // 0..100
  heard: string;
  matchedWords: string[];
  missedWords: string[];
  feedback: string;
};

const TAMIL_VOWELS: Record<string, string> = {
  "\u0B85": "a",  // அ
  "\u0B86": "aa", // ஆ
  "\u0B87": "i",  // இ
  "\u0B88": "ii", // ஈ
  "\u0B89": "u",  // உ
  "\u0B8A": "uu", // ஊ
  "\u0B8E": "e",  // எ
  "\u0B8F": "ee", // ஏ
  "\u0B90": "ai", // ஐ
  "\u0B92": "o",  // ஒ
  "\u0B93": "oo", // ஓ
  "\u0B94": "au", // ஔ
  "\u0B83": "h",  // ஃ
};

const TAMIL_CONSONANTS: Record<string, string> = {
  "\u0B95": "k",  // க
  "\u0B99": "ng", // ங
  "\u0B9A": "s",  // ச
  "\u0B9E": "nj", // ஞ
  "\u0B9F": "t",  // ட
  "\u0BA3": "n",  // ண
  "\u0BA4": "th", // த
  "\u0BA8": "n",  // ந
  "\u0BA9": "n",  // ன
  "\u0BAA": "p",  // ப
  "\u0BAE": "m",  // ம
  "\u0BAF": "y",  // ய
  "\u0BB0": "r",  // ர
  "\u0BB1": "r",  // ற
  "\u0BB2": "l",  // ல
  "\u0BB3": "l",  // ள
  "\u0BB4": "zh", // ழ
  "\u0BB5": "v",  // வ
  "\u0BB6": "sh", // ஶ
  "\u0BB7": "sh", // ஷ
  "\u0BB8": "s",  // ஸ
  "\u0BB9": "h",  // ஹ
  "\u0B9C": "j",  // ஜ
};

const TAMIL_MATRAS: Record<string, string> = {
  "\u0BBE": "aa", // ா
  "\u0BBF": "i",  // ி
  "\u0BC0": "ii", // ீ
  "\u0BC1": "u",  // ு
  "\u0BC2": "uu", // ூ
  "\u0BC6": "e",  // ெ
  "\u0BC7": "ee", // ே
  "\u0BC8": "ai", // ை
  "\u0BCA": "o",  // ொ
  "\u0BCB": "oo", // ோ
  "\u0BCC": "au", // ௌ
};

const PULLI = "\u0BCD";

/** Transliterates Tamil script tokens into approximate Latin phonetics while keeping Latin text intact. */
export function transliterateTamil(input: string): string {
  let out = "";
  const chars = Array.from(input);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (TAMIL_VOWELS[ch]) {
      out += TAMIL_VOWELS[ch];
      continue;
    }
    const cons = TAMIL_CONSONANTS[ch];
    if (cons) {
      const next = chars[i + 1];
      if (next === PULLI) {
        out += cons;
        i += 1;
      } else if (next && TAMIL_MATRAS[next]) {
        out += cons + TAMIL_MATRAS[next];
        i += 1;
      } else {
        out += cons + "a";
      }
      continue;
    }
    out += ch;
  }
  return out;
}

/** Normalizes both Tamil-transliterated and Tanglish spellings into a comparable phonetic key. */
export function phoneticNormalize(text: string): string {
  let s = transliterateTamil(text)
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Tamil post-nasal voicing and common Tanglish spelling variants.
  s = s
    .replace(/ngk/g, "ng")
    .replace(/nk/g, "ng")
    .replace(/mp/g, "mb")
    .replace(/nth/g, "nd")
    .replace(/nr/g, "ndr")
    .replace(/zh/g, "l")
    .replace(/lh/g, "l")
    .replace(/th/g, "t")
    .replace(/dh/g, "d")
    .replace(/bh/g, "b")
    .replace(/ph/g, "p")
    .replace(/sh/g, "s")
    .replace(/ch/g, "s")
    .replace(/aa/g, "a")
    .replace(/ee/g, "i")
    .replace(/ii/g, "i")
    .replace(/oo/g, "u")
    .replace(/uu/g, "u")
    .replace(/ae/g, "e")
    .replace(/([a-z])\1+/g, "$1");

  return s.trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[b.length];
}

function similarity(a: string, b: string): number {
  if (!a && !b) return 1;
  if (!a || !b) return 0;
  const dist = levenshtein(a, b);
  return Math.max(0, 1 - dist / Math.max(a.length, b.length));
}

function scoreAgainstReference(
  heardNorm: string,
  heardTokens: string[],
  refDisplayWords: string[],
  refNorm: string
): { score: number; matchedWords: string[]; missedWords: string[] } {
  const refNormTokens = refNorm.split(" ").filter(Boolean);
  if (!refNormTokens.length) return { score: 0, matchedWords: [], missedWords: [] };

  const matchedWords: string[] = [];
  const missedWords: string[] = [];
  let tokenScoreSum = 0;

  refNormTokens.forEach((targetTok, idx) => {
    const displayWord = refDisplayWords[idx] ?? targetTok;
    let best = 0;
    for (const hTok of heardTokens) {
      best = Math.max(best, similarity(hTok, targetTok));
    }
    // Also check fused spoken contractions (e.g. "nalla irukku" -> "nallaruku").
    if (best < 0.72 && heardNorm.replace(/\s+/g, "").includes(targetTok)) {
      best = 0.85;
    }
    if (best >= 0.68) {
      matchedWords.push(displayWord);
      tokenScoreSum += best;
    } else {
      missedWords.push(displayWord);
    }
  });

  const wordRatio = tokenScoreSum / refNormTokens.length;
  const wholeSim = similarity(heardNorm.replace(/\s+/g, ""), refNorm.replace(/\s+/g, ""));
  const score = Math.round((wordRatio * 0.65 + wholeSim * 0.35) * 100);
  return { score, matchedWords, missedWords };
}

/**
 * Evaluates a user's STT transcript against a target Tamil phrase (script, romanization,
 * and optional colloquial variants) and returns 3-tier non-shaming feedback.
 */
export function evaluateSpeech(
  heardRaw: string,
  target: { ta: string; roman: string; variants?: string[] }
): SpeechEvaluation {
  const heard = heardRaw.trim();
  if (!heard) {
    return {
      tier: "retry",
      passed: false,
      score: 0,
      heard: "",
      matchedWords: [],
      missedWords: target.roman.split(/\s+/).filter(Boolean),
      feedback: "No speech detected — tap the mic and speak clearly.",
    };
  }

  const heardNorm = phoneticNormalize(heard);
  const heardTokens = heardNorm.split(" ").filter(Boolean);
  const displayWords = target.roman.split(/\s+/).filter(Boolean);

  const candidates = [target.ta, target.roman, ...(target.variants ?? [])];
  let best = { score: 0, matchedWords: [] as string[], missedWords: displayWords };

  for (const ref of candidates) {
    const res = scoreAgainstReference(heardNorm, heardTokens, displayWords, phoneticNormalize(ref));
    if (res.score > best.score) best = res;
  }

  if (best.score >= 78) {
    return {
      tier: "exact",
      passed: true,
      score: best.score,
      heard,
      matchedWords: best.matchedWords,
      missedWords: best.missedWords,
      feedback: "Spot on! Kili heard you loud and clear.",
    };
  }
  if (best.score >= 52) {
    const tip = best.missedWords.length
      ? ` Try emphasizing: ${best.missedWords.join(", ")}.`
      : "";
    return {
      tier: "close",
      passed: true,
      score: best.score,
      heard,
      matchedWords: best.matchedWords,
      missedWords: best.missedWords,
      feedback: `Understood! Good Tamil effort.${tip}`,
    };
  }
  return {
    tier: "retry",
    passed: false,
    score: best.score,
    heard,
    matchedWords: best.matchedWords,
    missedWords: best.missedWords,
    feedback: "Almost there — tap Listen slowly, then try saying it once more.",
  };
}
