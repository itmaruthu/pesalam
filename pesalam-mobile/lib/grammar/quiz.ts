import { POOLS2 } from "./quiz2.ts";
import { POOLS3 } from "./quiz3.ts";
import { builderRounds, HEROES, PAIRS, VOWELS } from "./vowels.ts";
import { GLOSS, JOINS, joinWith, raw, SUBJECTS } from "./lessons.ts";

/** One question. With `blank`, the picked option fills the ___ in that line. */
export type Question = { ask: string; show?: string; blank?: string; options: string[]; answer: string; why: string };
type Rng = () => number;

function shuffle<T>(list: readonly T[], rng: Rng): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export type Draft = Omit<Question, "options"> & { others: string[] };
const name = (ta: string, en: string) => `${ta} · ${en}`;

/** Each inner list is one kind of question. A quiz takes from as many kinds as it can. */
const POOLS: Record<string, () => Draft[][]> = {
  mod_1_letters() {
    const groups = raw.letters.flatMap((x) => (x.groups ?? []).map((g) => ({ ...g, label: name(g.name_ta, g.name_en.replace(/ \(\d+\)/, "")), set: x.subtitle_en })));
    const kinds = ["Vowels (12)", "Consonants (18)"].map((set) => {
      const mine = groups.filter((g) => g.set === set);
      return mine.flatMap((g) => g.letters.map((l): Draft => ({ ask: "Which group does this letter belong to?", show: l, answer: g.label, others: mine.filter((x) => x !== g).map((x) => x.label), why: `${g.name_ta}: ${g.letters.join(" ")}` })));
    });
    const mouth = raw.sounds.flatMap((t) => t.letters.map((l): Draft => ({ ask: `Which letter is this? ${t.tip_en}`, answer: l, others: raw.sounds.filter((x) => x !== t).flatMap((x) => x.letters), why: `${t.letters.join(", ")}: ${t.tip_en}` })));
    const longs = VOWELS.filter((x) => x.beats === 2).map((x) => x.letter);
    const twins = [
      ...PAIRS.map((x): Draft => ({ ask: "Which one is its long twin?", show: x.short.letter, answer: x.long.letter, others: longs.filter((l) => l !== x.long.letter), why: x.hook })),
      ...HEROES.map((h): Draft => ({ ask: `Which vowel has no short twin?`, answer: h.vowel.letter, others: PAIRS.map((x) => x.long.letter), why: `${h.vowel.letter}: ${h.hook}` })),
    ];
    const words = [0, 1, 2, 3].flatMap((run) => builderRounds(run, () => 0.5)).map((r): Draft => ({ ask: `Which vowel is missing? ${r.word.icon} ${r.word.en}`, blank: `___${r.word.ta.slice(1)}`, answer: r.answer, others: r.options.filter((o) => o !== r.answer), why: `${r.word.ta}: ${r.word.en}. ${r.answer} lasts ${r.vowel.beats === 1 ? "1 beat" : "2 beats"}.` }));
    return [...kinds, mouth, twins, words, [
      { ask: "Fill in the blank.", blank: "18 consonants × 12 vowels = ___ compound letters", answer: "216", others: ["30", "18", "12"], why: raw.letters[2].rule_en! },
      { ask: "Fill in the letter that makes 247.", blank: "12 + 18 + 216 + ___ = 247 letters", answer: "ஃ", others: ["ழ்", "ஔ"], why: raw.letters[3].rule_en! },
      { ask: "How long is a consonant with a dot on top?", answer: "Half a beat (அரை மாத்திரை)", others: ["One beat", "Two beats"], why: raw.letters[1].rule_en! },
    ]];
  },
  mod_2_demonstratives() {
    const [inside, outside] = raw.pointers;
    const far = inside.examples.filter((e) => e.ta.startsWith("அ")), near = inside.examples.filter((e) => e.ta.startsWith("இ"));
    const marks = [["அ", "far"], ["இ", "near"], ["உ", "in between (old Tamil)"]];
    return [
      near.map((e) => ({ ask: "Which word points to someone or something near?", answer: e.ta, others: far.map((x) => x.ta), why: `இ means near: ${e.ta}, ${e.en}` })),
      far.map((e) => ({ ask: "Which word points to someone or something far?", answer: e.ta, others: near.map((x) => x.ta), why: `அ means far: ${e.ta}, ${e.en}` })),
      outside.examples.map((e) => ({ ask: "What does this word mean?", show: e.ta, answer: e.en, others: outside.examples.filter((x) => x !== e).map((x) => x.en), why: `${e.ta} = ${e.en}` })),
      marks.map(([ta, en]) => ({ ask: "Fill in the blank.", blank: `___ points to something ${en}`, answer: ta, others: marks.filter((x) => x[0] !== ta).map((x) => x[0]), why: raw.pointersRule })),
    ];
  },
  mod_3_class_gender_number() {
    const all = raw.classes.flatMap((c) => c.genders.map((g) => ({ ...g, cls: name(c.class_ta, c.class_en), label: name(g.gender_ta, g.gender_en) })));
    const classes = raw.classes.map((c) => name(c.class_ta, c.class_en));
    const words = [["மனிதர்", 0], ["தேவர்", 0], ["வீரன்", 0], ["மகள்", 0], ["விலங்கு", 1], ["பறவை", 1], ["கல்", 1], ["மரம்", 1]] as const;
    return [
      all.flatMap((g) => g.examples.map((w): Draft => ({ ask: "Which gender (பால்) is this word?", show: `${w} · ${GLOSS[w]}`, answer: g.label, others: all.filter((x) => x !== g).map((x) => x.label), why: `${g.gender_ta} endings: ${g.endings.join(", ")}` }))),
      words.map(([w, c]) => ({ ask: "Which class (திணை) is this word?", show: `${w} · ${GLOSS[w]}`, answer: classes[c], others: [classes[1 - c]], why: c ? "Animals, birds, stones and trees are அஃறிணை." : "People and divine beings are உயர்திணை." })),
      all.map((g) => ({ ask: "Fill in the blank.", blank: `${g.gender_ta} (${g.gender_en}) is ___`, answer: g.number, others: [g.number === "plural" ? "singular" : "plural"], why: `For example: ${g.examples[0]} (${GLOSS[g.examples[0]]})` })),
    ];
  },
  mod_4_persons() {
    const label = (x: (typeof raw.persons)[number]) => name(x.person_ta, x.person_en);
    return [
      raw.persons.flatMap((x) => [...x.singular, ...x.plural].map((w): Draft => ({ ask: "Which person is this word?", show: `${w} · ${GLOSS[w]}`, answer: label(x), others: raw.persons.filter((y) => y !== x).map(label), why: `${x.person_ta}: ${[...x.singular, ...x.plural].join(", ")}` }))),
      raw.persons.filter((x) => x.person_ta !== "முன்னிலை").flatMap((x) => x.singular.map((w): Draft => ({ ask: `Which one is singular? (${x.person_en})`, answer: w, others: x.plural.filter((o) => o !== "அவர்"), why: `${w} means “${GLOSS[w]}”.` }))),
      [{ ask: "Who is speaking: a boy or a girl?", show: "நான் புத்தகம் கொடுத்தேன்", answer: "It could be either", others: ["A boy", "A girl"], why: raw.personTips[0] }],
      ([["நாம்", "us"], ["நீங்கள்", "you"], ["அவர்கள்", "them"]] as const).map(([w, en]) => ({ ask: `Fill in the blank to say “all of ${en}”.`, blank: `${w} ___`, answer: "எல்லோரும்", others: ["யார்", "இல்லை"], why: raw.personTips[1] })),
    ];
  },
  mod_5_tenses() {
    const label = (t: (typeof raw.tenses)[number]) => name(t.tense_ta, t.tense_en);
    return [
      raw.tenses.flatMap((t) => t.examples.map((e): Draft => ({ ask: "Which tense is this?", show: `${e.ta} (${e.en})`, answer: label(t), others: raw.tenses.filter((x) => x !== t).map(label), why: `${t.tense_ta} markers: ${t.markers.join(", ")}` }))),
      raw.tenses.flatMap((t) => t.markers.map((m): Draft => ({ ask: `Which one is a ${t.tense_en.toLowerCase()} marker?`, answer: m, others: raw.tenses.filter((x) => x !== t).flatMap((x) => x.markers), why: `${t.tense_ta}: ${t.markers.join(", ")}` }))),
      raw.fixed.map((w) => ({ ask: "What does this unchanging word mean?", show: w.ta, answer: w.en, others: raw.fixed.filter((x) => x !== w).map((x) => x.en), why: `${w.ta}: ${w.rule}` })),
      [["அவன்", "Who is he?"], ["அவள்", "Who is she?"]].map(([w, en]) => ({ ask: `Fill in the blank to ask “${en}”`, blank: `${w} ___?`, answer: "யார்", others: ["வேறு", "உண்டு", "இல்லை"], why: "யார் is used for people only." })),
    ];
  },
  mod_6_agreement() {
    return [
      SUBJECTS.map((x) => ({ ask: `Fill in the blank: ${x.en}`, blank: `${x.ta} ___`, answer: x.verb.ta, others: SUBJECTS.filter((y) => y !== x).map((y) => y.verb.ta), why: `${x.ta} takes ${x.ending}: ${x.sentence}` })),
      SUBJECTS.map((x) => ({ ask: "Which ending matches this subject?", show: `${x.ta} · ${x.gloss}`, answer: x.ending, others: SUBJECTS.filter((y) => y !== x).map((y) => y.ending), why: x.sentence })),
      SUBJECTS.map((x) => ({ ask: `Who is the subject? ${x.en}`, blank: `___ ${x.verb.ta}`, answer: x.ta, others: SUBJECTS.filter((y) => y !== x).map((y) => y.ta), why: `${x.ending} belongs to ${x.ta}.` })),
    ];
  },
  mod_7_sentence_structure() {
    const kinds = [["கந்தன் வந்தான்", "Verb (வினைப் பயனிலை)"], ["முருகன் படித்தான்", "Verb (வினைப் பயனிலை)"], ["இவன் முருகன்", "Noun (பெயர்ப் பயனிலை)"], ["அவர் யார்?", "Question (வினாப் பயனிலை)"]];
    const names = [...new Set(kinds.map((k) => k[1]))];
    return [
      [{ ask: "Which one is in the usual, calm order? Velan cut the tree", answer: "வேலன் மரத்தை வெட்டினான்", others: ["வேலன் வெட்டினான் மரத்தை", "வெட்டினான் வேலன் மரத்தை"], why: "Usually: subject, then object, then verb. (Feelings can move the words. You will see that in Level 3.)" }],
      kinds.map(([ta, k]) => ({ ask: "What kind of predicate ends this sentence?", show: ta, answer: k, others: names.filter((n) => n !== k), why: raw.sentences[1].explanation_en })),
      [
        { ask: "Fill in the blank with the object: Velan cut the tree", blank: "வேலன் ___ வெட்டினான்", answer: "மரத்தை", others: ["வந்தான்", "நல்ல"], why: "The object (செயப்படுபொருள்) goes in the middle." },
        { ask: "Fill in the blank: good girl", blank: "___ பெண்", answer: "நல்ல", others: ["போ", "மரத்தை"], why: "நல்ல stays the same: நல்ல பையன், நல்ல பெண்." },
      ],
      [{ ask: "Who is told to go?", show: "போ", answer: "நீ (you)", others: ["நான் (I)", "அவன் (he)"], why: raw.sentences[2].explanation_en + " போ = [நீ] போ." }],
      [{ ask: "Which word is the main verb?", show: "சாப்பிட்டு விட்டான்", answer: "சாப்பிட்டு", others: ["விட்டான்"], why: "சாப்பிட்டு (eat) is the main verb. The helper விட்டான் comes after it and says it is finished." }],
    ];
  },
  mod_8_word_joining() {
    const both = ["ய்", "வ்"];
    const why = (c: string) => (c === "ய்" ? "After இ, ஈ, ஐ add ய்." : "After அ, ஆ, ஊ, ஓ, or a short word like தெரு, add வ்.");
    return [
      JOINS.map((j) => ({ ask: "Which letter joins them?", show: `${j.first} + ${j.second}`, answer: j.connector, others: both.filter((c) => c !== j.connector), why: `${why(j.connector)} ${j.result}` })),
      JOINS.map((j) => ({ ask: "Fill in the joined word.", blank: `${j.first} + ${j.second} = ___`, answer: j.result, others: both.filter((c) => c !== j.connector).map((c) => joinWith(j.first, j.second, c)), why: why(j.connector) })),
      [["இ", 0], ["ஐ", 0], ["ஆ", 1], ["ஊ", 1]].map(([v, c]) => ({ ask: `The first word ends in ${v}. What do you add before a vowel?`, answer: both[c as number], others: [both[1 - (c as number)]], why: why(both[c as number]) })),
    ];
  },
};

const poolsOf = (id: string) => (POOLS[id] ?? POOLS2[id] ?? POOLS3[id])();
/** Five fresh questions, mixing the kinds. Every answer appears once, and never beside another right answer. */
export function makeQuiz(moduleId: string, rng: Rng = Math.random, count = 5): Question[] {
  const kinds = shuffle(poolsOf(moduleId).map((k) => shuffle(k, rng)), rng);
  const picked: Draft[] = [];
  for (let round = 0; picked.length < count && kinds.some((k) => k.length > round); round++)
    for (const k of kinds) if (k[round] && picked.length < count) picked.push(k[round]);
  return picked.map(({ others, ...q }) => ({ ...q, options: shuffle([q.answer, ...shuffle([...new Set(others)].filter((o) => o !== q.answer), rng).slice(0, 2)], rng) }));
}
export const quizPool = (moduleId: string) => poolsOf(moduleId).flat();
