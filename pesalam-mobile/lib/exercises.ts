import type { Phrase, Unit } from "./lessons";
import { penPath } from "./strokes.ts";
import { writingWord } from "./writing.ts";
import { EXAMPLES } from "./examples.ts";

export type ExerciseType = "letter" | "letter-quiz" | "learn" | "examples" | "meaning" | "listen" | "build" | "speak" | "write" | "blank" | "match";

export type Exercise = {
  id: string;
  type: ExerciseType;
  ph: Phrase;
  options?: Phrase[];
  examples?: Phrase[];
  again?: boolean; // a question answered wrongly, asked once more before the end
  letterChoices?: string[];
  tiles?: string[];
  targetTokens?: string[];
  buildMode?: "word" | "sentence";
  writeMode?: "letter" | "word";
  blank?: { before: string; answer: string; after: string; choices: string[] };
  pairs?: Phrase[]; // match: the phrases, in Tamil order
  meanings?: Phrase[]; // match: the same phrases, shuffled
  call?: boolean; // speak from memory, prompted by Paatti
};

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const tokens = (ta: string) => ta.replace(/[?.,!]/g, "").split(/\s+/).filter(Boolean);

/** Hides the longest word of a sentence. The other choices come from different sentences. */
function buildBlank(id: string, target: Phrase, pool: Phrase[]): Exercise {
  const words = tokens(target.ta);
  let at = 0;
  words.forEach((w, i) => { if (w.length > words[at].length) at = i; });
  const wrong = [...new Set(pool.flatMap((p) => tokens(p.ta)))].filter((t) => !words.includes(t));
  return {
    id, type: "blank", ph: target,
    blank: {
      before: words.slice(0, at).join(" "),
      answer: words[at],
      after: words.slice(at + 1).join(" "),
      choices: deterministicShuffle([words[at], ...deterministicShuffle(wrong, id).slice(0, 2)], `blank:${id}`),
    },
  };
}

function buildMatch(id: string, ph: Phrase, group: Phrase[]): Exercise {
  const pairs = deterministicShuffle(group, `match:${id}`);
  let meanings = deterministicShuffle(pairs, `meanings:${id}`);
  if (meanings.every((m, i) => m === pairs[i])) meanings = [...meanings.slice(1), meanings[0]];
  return { id, type: "match", ph, pairs, meanings };
}

function buildTiles(id: string, ph: Phrase, buildMode: "word" | "sentence", targetTokens: string[]): Exercise {
  let tiles = deterministicShuffle(targetTokens, `tiles:${ph.ta}`);
  if (tiles.join(" ") === targetTokens.join(" ")) tiles = [...tiles.slice(1), tiles[0]];
  return { id, type: "build", buildMode, ph, tiles, targetTokens };
}

/**
 * One lesson: a word or sentence pattern, then ten different sentences that use it.
 * 1. Meet it. Letter lessons start with the letter, then write it and build the word.
 * 2. Read and hear the ten examples.
 * 3. Practise the examples, a new sentence in almost every exercise: meaning, build, match (four), blank, listen, speak.
 * 4. Hear, say and write the lesson's own phrase, then use it from memory on a call from Paatti.
 * `round` shifts the examples, so a repeated lesson asks about each sentence in another way.
 */
export function buildNodeExercises(unit: Unit, phraseIndex: number, allUnits: Unit[] = [unit], round = 0): Exercise[] {
  const target = unit.phrases[phraseIndex] ?? unit.phrases[0];
  if (!target) return [];
  const base = `${unit.id}-${phraseIndex}`;
  const list = EXAMPLES[unit.id][phraseIndex];
  const ex = list.map((_, i) => list[(i + round) % list.length]);
  const pick = (ph: Phrase, others: Phrase[]) => {
    const wrong = others.filter((p) => p.ta !== ph.ta && p.en !== ph.en).slice(0, 2);
    return deterministicShuffle([ph, ...wrong], `${base}:${ph.ta}`);
  };
  const near = (i: number) => pick(ex[i], [ex[(i + 3) % ex.length], ex[(i + 7) % ex.length]]);
  const lessonOptions = pick(target, [...unit.phrases, ...allUnits.flatMap((u) => u.phrases)]);

  const meet: Exercise[] = target.letter
    ? [
        { id: `${base}-letter`, type: "letter", ph: target },
        { id: `${base}-letter-quiz`, type: "letter-quiz", ph: target, letterChoices: letterOptions(unit, phraseIndex) },
        { id: `${base}-write-letter`, type: "write", writeMode: "letter", ph: target },
        { id: `${base}-learn`, type: "learn", ph: target },
        ...(target.wordTiles ? [buildTiles(`${base}-build-word`, target, "word", target.wordTiles)] : []),
      ]
    : [{ id: `${base}-learn`, type: "learn", ph: target }];

  const practise: Exercise[] = [
    { id: `${base}-examples`, type: "examples", ph: target, examples: list },
    { id: `${base}-meaning`, type: "meaning", ph: ex[0], options: near(0) },
    buildTiles(`${base}-build`, ex[1], "sentence", tokens(ex[1].ta)),
    buildMatch(`${base}-match`, target, ex.slice(2, 6)),
    buildBlank(`${base}-blank`, ex[6], ex),
    { id: `${base}-listen-example`, type: "listen", ph: ex[7], options: near(7) },
    { id: `${base}-speak-example`, type: "speak", ph: ex[7] },
    // Letter lessons are longer at the start, so these two wait for a repeat.
    ...(target.letter ? [] : [
      { id: `${base}-listen-more`, type: "listen", ph: ex[8], options: near(8) } as Exercise,
      buildTiles(`${base}-build-more`, ex[9], "sentence", tokens(ex[9].ta)),
    ]),
  ];

  return [
    ...meet,
    ...practise,
    { id: `${base}-listen`, type: "listen", ph: target, options: lessonOptions },
    { id: `${base}-speak`, type: "speak", ph: target },
    { id: `${base}-write`, type: "write", writeMode: "word", ph: target },
    { id: `${base}-call`, type: "speak", call: true, ph: target },
  ];
}

function letterOptions(unit: Unit, phraseIndex: number): string[] {
  const own = unit.phrases[phraseIndex].letter!.char;
  const others = [...unit.phrases.flatMap((p) => p.letter?.char ?? []), "அ", "ஆ", "இ", "எ", "வ", "த", "ந", "ழ"].filter((c) => c !== own);
  return deterministicShuffle([own, ...new Set(others)].slice(0, 4), `lq:${unit.id}:${phraseIndex}`);
}

/** Builds an SRS review session from due phrases (up to maxItems). */
export function buildReviewExercises(
  duePhrases: Phrase[],
  pool: Phrase[],
  maxItems: number = 5
): Exercise[] {
  const selected = duePhrases.slice(0, maxItems);
  const exercises: Exercise[] = [];

  selected.forEach((ph, idx) => {
    const distractors = pool.filter((p) => p.ta !== ph.ta).slice(0, 2);
    const options = deterministicShuffle([ph, ...distractors], `srs:${ph.ta}:${idx}`);
    exercises.push({
      id: `srs-${idx}-listen`,
      type: "listen",
      ph,
      options,
    });
    exercises.push({
      id: `srs-${idx}-speak`,
      type: "speak",
      ph,
    });
    // Some words from the conversations use letters that have no guided strokes yet.
    if (penPath(writingWord(ph.ta), 300, 300)) exercises.push({ id: `srs-${idx}-write`, type: "write", writeMode: "word", ph });
  });
  const last = selected.at(-1);
  if (last) exercises.push({ id: "srs-call", type: "speak", call: true, ph: last });

  return exercises;
}
