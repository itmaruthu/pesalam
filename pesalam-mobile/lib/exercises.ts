import type { Phrase, Unit } from "./lessons";

export type ExerciseType = "letter" | "letter-quiz" | "learn" | "meaning" | "listen" | "build" | "speak";

export type Exercise = {
  id: string;
  type: ExerciseType;
  ph: Phrase;
  options?: Phrase[];
  letterChoices?: string[];
  tiles?: string[];
  targetTokens?: string[];
  buildMode?: "word" | "sentence";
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

/**
 * Builds a focused exercise sequence for a specific node:
 * - Alphabet nodes (with `ph.letter` & `ph.wordTiles`):
 *   letter -> letter-quiz -> learn (single word + meaning) -> build (form word from letters) -> speak
 * - Phrase nodes:
 *   learn -> meaning -> listen -> build (form phrase from words) -> speak
 */
export function buildNodeExercises(unit: Unit, phraseIndex: number, allUnits: Unit[] = [unit]): Exercise[] {
  const target = unit.phrases[phraseIndex] ?? unit.phrases[0];
  if (!target) return [];

  if (target.letter) {
    const unitLetters = unit.phrases
      .map((p) => p.letter?.char)
      .filter((c): c is string => Boolean(c) && c !== target.letter?.char);
    const fallbackLetters = ["அ", "ஆ", "இ", "எ", "வ", "த", "ந", "ழ"].filter(
      (c) => c !== target.letter?.char && !unitLetters.includes(c)
    );
    const letterPool = [...unitLetters, ...fallbackLetters].slice(0, 3);
    const letterChoices = deterministicShuffle(
      [target.letter.char, ...letterPool],
      `lq:${unit.id}:${phraseIndex}`
    );

    const exercises: Exercise[] = [
      { id: `${unit.id}-${phraseIndex}-letter`, type: "letter", ph: target },
      {
        id: `${unit.id}-${phraseIndex}-letter-quiz`,
        type: "letter-quiz",
        ph: target,
        letterChoices,
      },
      { id: `${unit.id}-${phraseIndex}-learn`, type: "learn", ph: target },
    ];

    if (target.wordTiles && target.wordTiles.length >= 2) {
      let tiles = deterministicShuffle(target.wordTiles, `wtiles:${target.ta}`);
      if (tiles.join("") === target.wordTiles.join("")) {
        tiles = [...tiles.slice(1), tiles[0]];
      }
      exercises.push({
        id: `${unit.id}-${phraseIndex}-build-word`,
        type: "build",
        buildMode: "word",
        ph: target,
        tiles,
        targetTokens: target.wordTiles,
      });
    }

    exercises.push({ id: `${unit.id}-${phraseIndex}-speak`, type: "speak", ph: target });
    return exercises;
  }

  const sameUnitOthers = unit.phrases.filter((p) => p.ta !== target.ta);
  const crossUnitOthers = allUnits
    .filter((u) => u.id !== unit.id)
    .flatMap((u) => u.phrases);
  const distractors = [...sameUnitOthers, ...crossUnitOthers].slice(0, 2);
  const choices = deterministicShuffle([target, ...distractors], `${unit.id}:${phraseIndex}`);

  const targetTokens = target.ta.replace(/[?.,!]/g, "").split(/\s+/).filter(Boolean);
  let tiles = deterministicShuffle(targetTokens, `tiles:${target.ta}`);
  if (targetTokens.length > 1 && tiles.join(" ") === targetTokens.join(" ")) {
    tiles = [...tiles.slice(1), tiles[0]];
  }

  const exercises: Exercise[] = [
    { id: `${unit.id}-${phraseIndex}-learn`, type: "learn", ph: target },
    { id: `${unit.id}-${phraseIndex}-meaning`, type: "meaning", ph: target, options: choices },
    { id: `${unit.id}-${phraseIndex}-listen`, type: "listen", ph: target, options: choices },
  ];

  if (targetTokens.length >= 2) {
    exercises.push({
      id: `${unit.id}-${phraseIndex}-build`,
      type: "build",
      buildMode: "sentence",
      ph: target,
      tiles,
      targetTokens,
    });
  }

  exercises.push({ id: `${unit.id}-${phraseIndex}-speak`, type: "speak", ph: target });
  return exercises;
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
      type: idx % 2 === 0 ? "listen" : "meaning",
      ph,
      options,
    });
    exercises.push({
      id: `srs-${idx}-speak`,
      type: "speak",
      ph,
    });
  });

  return exercises;
}
