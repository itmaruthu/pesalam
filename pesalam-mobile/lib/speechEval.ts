export type SpeechTier = "exact" | "close" | "retry";

export type SpeechEvaluation = {
  tier: SpeechTier;
  passed: boolean;
  score: number; // 0..100
  heard: string;
  matchedWords: string[];
  missedWords: string[];
  feedback: string;
  /** The word was understood, but the recogniser wrote a sister letter (ன for ண). Worth one more listen. */
  listenFor?: string;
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

type Sounds = string[];

const LONG_TO_SHORT: Record<string, string> = { aa: "a", ii: "i", uu: "u", ee: "e", oo: "o" };
// ண/ன and ர/ற share a sound: recognition often writes one for the other (தன்னி for தண்ணி).
const TAMIL_SOUNDS: Record<string, string> = {
  க: "k", ங: "ng", ச: "s", ஞ: "nj", ட: "T", ண: "n", த: "t", ந: "n", ன: "n", ப: "p",
  ம: "m", ய: "y", ர: "r", ற: "r", ல: "l", ள: "L", ழ: "zh", வ: "v",
  ஶ: "s", ஷ: "s", ஸ: "s", ஹ: "h", ஜ: "s",
};
// Longest spelling first. Latin spelling cannot separate t/d or the l/n variants reliably.
const LATIN_SOUNDS: [string, Sounds][] = [
  ["ndr", ["n", "r"]], ["ngk", ["ng", "k"]], ["nch", ["nj", "s"]],
  ["ng", ["ng", "k"]], ["nk", ["ng", "k"]], ["nj", ["nj", "s"]],
  ["ā", ["aa"]], ["ī", ["ii"]], ["ū", ["uu"]], ["ē", ["ee"]], ["ō", ["oo"]], ["tr", ["t", "t", "r"]],
  ["aa", ["aa"]], ["ii", ["ii"]], ["ee", ["ii"]], ["uu", ["uu"]], ["oo", ["uu"]],
  ["ai", ["ai"]], ["au", ["au"]], ["ae", ["ee"]],
  ["zh", ["zh"]], ["lh", ["L"]], ["th", ["t"]], ["dh", ["t"]], ["sh", ["s"]], ["ch", ["s"]],
  ["bh", ["p"]], ["ph", ["p"]], ["kh", ["k"]], ["gh", ["k"]],
  ["d", ["t"]], ["b", ["p"]], ["f", ["p"]], ["g", ["k"]], ["q", ["k"]], ["c", ["k"]],
  ["j", ["s"]], ["z", ["s"]], ["w", ["v"]], ["x", ["k", "s"]],
];

const isTamil = (word: string) => /[\u0B80-\u0BFF]/u.test(word);

function tamilSounds(word: string): Sounds {
  // A joining stop at the end (எனக்குத் தமிழ்) belongs to the next word.
  const chars = Array.from(word.replace(/[கசதப]்$/u, ""));
  const out: Sounds = [];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (TAMIL_VOWELS[ch]) {
      out.push(TAMIL_VOWELS[ch]);
    } else if (TAMIL_SOUNDS[ch]) {
      const next = chars[i + 1];
      const hardR = ch === "ற" && next === PULLI && chars[i + 2] === "ற";
      out.push(hardR ? "t" : TAMIL_SOUNDS[ch]);
      if (next === PULLI) i++;
      else if (next && TAMIL_MATRAS[next]) { out.push(TAMIL_MATRAS[next]); i++; }
      else out.push("a");
    } else {
      out.push(ch);
    }
  }
  return out;
}

function latinSounds(word: string): Sounds {
  const out: Sounds = [];
  for (let i = 0; i < word.length; ) {
    const hit = LATIN_SOUNDS.find(([spelling]) => word.startsWith(spelling, i));
    out.push(...(hit ? hit[1] : [word[i]]));
    i += hit ? hit[0].length : 1;
  }
  return out;
}

const sounds = (word: string) => (isTamil(word) ? tamilSounds(word) : latinSounds(word));
const foldForLatin = (list: Sounds) =>
  list.map((x) => (x === "T" ? "t" : x === "L" ? "l" : x === "nj" ? "n" : x));

const SOFT = 0.5;
const SOFT_SWAPS = new Set(["l|L", "l|zh", "L|zh", "u|o", "i|e", "ai|a"]);

function swapCost(heard: string, target: string, casual: boolean, hard: number): number {
  if (heard === target) return 0;
  // Casual Tanglish often writes a long vowel short, but not the reverse.
  if (casual && LONG_TO_SHORT[target] === heard) return 0;
  const h = LONG_TO_SHORT[heard] ?? heard;
  const t = LONG_TO_SHORT[target] ?? target;
  return h === t || SOFT_SWAPS.has(`${h}|${t}`) || SOFT_SWAPS.has(`${t}|${h}`) ? SOFT : hard;
}

/** Cost of a sound that only one side has. Doubling, i/u elision and a final nasal are soft. */
function gapCost(list: Sounds, i: number, hard: number): number {
  const x = list[i];
  const doubled = x === list[i - 1];
  const finalNasal = i === list.length - 1 && (x === "m" || x === "n");
  return doubled || finalNasal || x === "i" || x === "u" ? SOFT : hard;
}

function soundDistance(heard: Sounds, target: Sounds, latin: boolean, hard: number): number {
  const missing = (j: number) =>
    latin && target[j] === target[j - 1] ? 0 : gapCost(target, j, hard);
  let prev = [0];
  for (let j = 0; j < target.length; j++) prev.push(prev[j] + missing(j));
  for (let i = 0; i < heard.length; i++) {
    const extra = gapCost(heard, i, hard);
    const curr = [prev[0] + extra];
    for (let j = 0; j < target.length; j++) {
      curr.push(Math.min(
        prev[j] + // In a very short word the length is the word: pal (tooth), paal (milk).
        swapCost(heard[i], target[j], latin && target.length > 3, hard),
        prev[j + 1] + extra,
        curr[j] + missing(j)
      ));
    }
    prev = curr;
  }
  return prev[target.length];
}

const MATCHED = 0.85;

/**
 * 1 = same word, 0.85 = same long word with a small spoken variation,
 * 0.5 = near miss (often a different word, like பலம் for பழம்), 0 = unrelated.
 */
function wordCredit(heardWord: string, targetWord: string): number {
  if (heardWord === targetWord) return 1;
  const latin = !isTamil(heardWord);
  // Romanised targets are too ambiguous to judge a Tamil-script transcript.
  if (!latin && !isTamil(targetWord)) return 0;
  const heard = latin ? foldForLatin(sounds(heardWord)) : sounds(heardWord);
  const target = latin ? foldForLatin(sounds(targetWord)) : sounds(targetWord);
  const size = Math.max(heard.length, target.length);
  if (!size) return 0;
  const soft = soundDistance(heard, target, latin, Infinity);
  if (soft === 0) return 1;
  if (size >= 7 && soft / size <= 0.2) return MATCHED;
  return soundDistance(heard, target, latin, 1) / size <= 0.3 ? 0.5 : 0;
}

// Recognition often writes numbers as digits and spoken words in their book spelling
// ("2 kg" for ரெண்டு கிலோ, மாதம் for மாசம்). These are the same word, so both sides use one form.
const SAME_WORD: Record<string, string> = {
  "1": "ஒரு", "2": "ரெண்டு", "3": "மூணு", "4": "நாலு", "5": "அஞ்சு", "6": "ஆறு", "7": "ஏழு", "8": "எட்டு", "9": "ஒம்பது", "10": "பத்து",
  "½": "அரை", kg: "கிலோ", kilo: "கிலோ",
  இரண்டு: "ரெண்டு", மூன்று: "மூணு", நான்கு: "நாலு", ஐந்து: "அஞ்சு",
  மாதம்: "மாசம்", எத்தனை: "எத்தன", இதை: "இத", அதை: "அத", பெயர்: "பேர்", நாளை: "நாளைக்கு",
  வேண்டும்: "வேணும்", இருக்கிறது: "இருக்கு", கொடுங்க: "குடுங்க", கொடுங்கள்: "குடுங்க", குடுங்கள்: "குடுங்க",
  சர்க்கரை: "சக்கரை", காலையில: "காலைல", காலையில்: "காலைல", தெரியலை: "தெரியல",
};

function words(text: string): string[] {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ") // Source notes such as (குறள் 391) are not spoken.
    .replace(/['’`\u200B-\u200D\uFEFF]/g, "")
    .replace(/(\d+):00/g, "$1") // 6:00 மணிக்கு
    .replace(/(\d)(?=\p{L})/gu, "$1 ") // 2kg
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (Object.hasOwn(SAME_WORD, w) ? SAME_WORD[w] : w));
}

type Match = { score: number; matchedWords: string[]; missedWords: string[]; near: boolean };

/** Aligns words in order, each used once. One word may match two fused ones (நல்லாருக்கு). */
function scoreAgainstReference(heard: string[], ref: string[], alternates: string[], labels: string[]): Match {
  type Cell = { total: number; credits: number[]; used: number[] };
  const credit = (h: string, j: number) =>
    Math.max(wordCredit(h, ref[j]), alternates[j] ? wordCredit(h, alternates[j]) : 0);
  const grid: Cell[][] = [];
  for (let i = 0; i <= heard.length; i++) {
    grid.push([]);
    for (let j = 0; j <= ref.length; j++) {
      let best: Cell = { total: 0, credits: Array(ref.length).fill(0), used: [] };
      const consider = (from: Cell, value: number, refs: number[], hs: number[]) => {
        const total = from.total + value * refs.length;
        if (total <= best.total) return;
        const credits = [...from.credits];
        for (const r of refs) credits[r] = value;
        best = { total, credits, used: value ? [...from.used, ...hs] : from.used };
      };
      if (i) consider(grid[i - 1][j], 0, [], []);
      if (j) consider(grid[i][j - 1], 0, [], []);
      if (i && j) consider(grid[i - 1][j - 1], credit(heard[i - 1], j - 1), [j - 1], [i - 1]);
      if (i && j > 1) {
        const fused = wordCredit(heard[i - 1], ref[j - 2] + ref[j - 1]);
        if (fused >= MATCHED) consider(grid[i - 1][j - 2], fused, [j - 2, j - 1], [i - 1]);
      }
      if (i > 1 && j) {
        const split = wordCredit(heard[i - 2] + heard[i - 1], ref[j - 1]);
        if (split >= MATCHED) consider(grid[i - 2][j - 1], split, [j - 1], [i - 2, i - 1]);
      }
      grid[i].push(best);
    }
  }
  const { total, credits, used } = grid[heard.length][ref.length];
  // Repeating the target is good practice. Other extra words lower the score.
  const extras = heard.filter(
    (h, i) => !used.includes(i) && !ref.some((_, j) => credit(h, j) >= MATCHED)
  ).length;
  const recall = total / ref.length;
  const score = Math.round(recall * (1 - 0.3 * (extras / heard.length)) * 100);
  return {
    score,
    matchedWords: labels.filter((_, j) => credits[j] >= MATCHED),
    missedWords: labels.filter((_, j) => credits[j] < MATCHED),
    near: credits.some((c) => c === 0.5),
  };
}

const SISTERS = [new Set("ணனந"), new Set("ரற")];
/** The first letter that came back as its sister (தன்னி for தண்ணி). Null when any accepted spelling matches fully. */
function sisterLetter(heard: string, accepted: string[]): { heard: string; want: string } | null {
  const h = words(heard).join(" ");
  let found: { heard: string; want: string } | null = null;
  for (const text of accepted) {
    const w = words(text).join(" ");
    if (h === w) return null;
    if (found || h.length !== w.length) continue;
    const at = [...w].map((c, i) => i).filter((i) => h[i] !== w[i]);
    if (at.every((i) => SISTERS.some((s) => s.has(h[i]) && s.has(w[i])))) found = { heard: h[at[0]], want: w[at[0]] };
  }
  return found;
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

  const heardWords = words(heard);
  const displayWords = target.roman.replace(/\([^)]*\)/g, " ").split(/\s+/).filter(Boolean);
  const romanWords = words(target.roman);

  const listenFor = sisterLetter(heard, [target.ta, ...(target.variants ?? [])]);
  let best: Match = { score: 0, matchedWords: [], missedWords: displayWords, near: false };
  for (const text of [target.ta, target.roman, ...(target.variants ?? [])]) {
    const ref = words(text);
    if (!ref.length || !heardWords.length) continue;
    const labels = ref.length === displayWords.length ? displayWords : ref.map(transliterateTamil);
    // Lets loanwords heard in Latin script (super, miss) match the main Tamil line.
    const alternates = text === target.ta && romanWords.length === ref.length ? romanWords : [];
    const res = scoreAgainstReference(heardWords, ref, alternates, labels);
    if (res.score > best.score) best = res;
  }

  if (best.score >= 90 && !best.missedWords.length) {
    return {
      tier: "exact",
      passed: true,
      score: best.score,
      heard,
      matchedWords: best.matchedWords,
      missedWords: best.missedWords,
      feedback: listenFor
        ? `Word understood! Kili wrote it with ${listenFor.heard}. Listen once more for ${listenFor.want}.`
        : "Spot on! Kili heard you loud and clear.",
      ...(listenFor ? { listenFor: listenFor.want } : {}),
    };
  }
  // Above 60 so that dropping one word of three passes, but replacing it does not.
  if (best.score >= 65) {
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
    feedback: best.near
      ? `So close! Kili heard “${heard}”. Listen slowly for ${best.missedWords.join(", ")}, then try again.`
      : "Almost there — tap Listen slowly, then try saying it once more.",
  };
}
