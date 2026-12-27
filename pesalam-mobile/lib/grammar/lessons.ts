import { CURRICULUM } from "./curriculum.ts";
import { CURRICULUM2 } from "./curriculum2.ts";
import { CURRICULUM3 } from "./curriculum3.ts";
import { VOWEL_RULE } from "./vowels.ts";

/** Lesson cards built from the curriculum. Nothing here adds a rule; GLOSS only says in English what a listed word means. */
export type Tone = "red" | "blue" | "green" | "gold" | "plum";
/** `parts` splits the Tamil as before, coloured, after. The coloured part is what the rule is about. */
export type Example = { ta: string; en?: string; parts?: [string, string, string] };
export type Group = { ta: string; en: string; tone: Tone; endings?: string[]; old?: boolean; examples: Example[] };
export type Card = { title: string; ta: string; rule: string; look: "letters" | "words"; /** Old Tamil, for reading only. */ old?: boolean; /** Shown as the Beat & Stretch map. */ path?: "vowels"; groups: Group[] };
export type Activity = "verbs" | "sentence" | "join" | "mood" | "command" | "call" | "ending" | "count" | "arcade"
  | "chain" | "transform" | "slots" | "compare" | "flip" | "speech" | "reply" | "spot";
export type Module = { id: string; order: number; icon: string; en: string; ta: string; overview: string; rule: string; cards: Card[]; tip: string; activity?: Activity };

const [M1, M2, M3, M4, M5, M6, M7, M8] = CURRICULUM.modules;
export const raw = {
  letters: M1.sections!, sounds: M1.pronunciation_tips!, pointers: M2.types!, pointersRule: M2.rule_en!, classes: M3.classes!, persons: M4.persons!, personTips: M4.tips!, genderTip: M3.tip_en!, joinTip: M8.tip_en!,
  tenses: M5.tenses!, fixed: M5.invariant_words!, agreement: M6.agreement_matrix!, sentences: M7.rules as unknown as { name: string; explanation_en: string; examples: { ta: string; en: string; breakdown?: string }[] }[],
  joins: M8.rules as unknown as { condition: string; connector: string; examples: { parts: string; result: string }[] }[],
  flash: CURRICULUM.bonus_flashcards.cards,
};

const TONES: Tone[] = ["red", "blue", "green", "gold", "plum"];
/** English meanings for curriculum words that came without one. */
export const GLOSS: Record<string, string> = {
  சிறுவன்: "boy", தோழன்: "friend (male)", வீரன்: "warrior, hero", சிறுமி: "girl", தோழி: "friend (female)", அரசி: "queen", தலைவி: "leader (female)",
  சிறுவர்: "children", சிறுமிகள்: "girls", மக்கள்: "people", பெண்கள்: "women", ஆசிரியர்கள்: "teachers", அது: "it / that", சிறியது: "small one", அவை: "those", குதிரைகள்: "horses",
  மனிதர்: "humans", தேவர்: "divine beings", மகள்: "daughter", விலங்கு: "animal", பறவை: "bird", கல்: "stone", மரம்: "tree",
  நான்: "I", யான்: "I (old form)", நாம்: "we (you too)", நாங்கள்: "we (not you)", யாம்: "we (old form)", நீ: "you", நீர்: "you (old respectful form)", நீவிர்: "you (plural, old form)", நீங்கள்: "you (plural / respectful)",
  அவன்: "he", அவள்: "she", அவர்: "he / she (respectful)", அவர்கள்: "they",
  வந்தேன்: "I came", வந்தோம்: "we came", நடந்தாய்: "you walked", வந்தீர்கள்: "you (plural) came", சென்றீர்கள்: "you (plural) went",
  வந்தான்: "he came", சென்றாள்: "she went", படித்தனர்: "they studied", பறந்தது: "it flew", பறந்தன: "they (non-human) flew",
  மணி: "bell", ஓசை: "sound", கடை: "shop", மலை: "mountain", தீ: "fire", இல்: "in", அம்மா: "Mother", ஐ: "object ending", பூ: "flower", தெரு: "street",
};

/** Tamil letters as a reader sees them: a consonant keeps its vowel sign or dot. */
export const letters = (word: string) => word.match(/[\u0B80-\u0BBD\u0BD0-\u0BFF][\u0BBE-\u0BCD\u0BD7]*|[^\u0B80-\u0BFF]/gu) ?? [];
/** Colours the last `count` letters, or the first ones when negative. */
export function split(ta: string, count: number): Example {
  const l = letters(ta);
  return count > 0 ? { ta, parts: [l.slice(0, -count).join(""), l.slice(-count).join(""), ""] } : { ta, parts: ["", l.slice(0, -count).join(""), l.slice(-count).join("")] };
}
/** Colours examples written as before|coloured|after. */
export function painter(piped: string[]) {
  const parts = new Map(piped.map((s) => [s.replaceAll("|", ""), [...s.split("|"), "", ""].slice(0, 3) as [string, string, string]]));
  return (e: { ta: string; en?: string }): Example => ({ ta: e.ta, en: e.en, parts: parts.get(e.ta) });
}
const VOWEL_SIGN: Record<string, string> = { ஆ: "ா", இ: "ி", ஈ: "ீ", உ: "ு", ஊ: "ூ", எ: "ெ", ஏ: "ே", ஐ: "ை", ஒ: "ொ", ஓ: "ோ", ஔ: "ௌ" };
/** How many letters at the end carry an ending such as -ஆன். Its first vowel sits on the letter before it: வந் + தான். */
const endingSize = (word: string, endings: string[]) => {
  const hit = [...endings].sort((a, b) => b.length - a.length).find((e) => {
    const [first = "", ...rest] = letters(e.replace("-", ""));
    const tail = rest.join("");
    if (VOWEL_SIGN[first]) return word.endsWith(VOWEL_SIGN[first] + tail);
    if (first === "அ") return tail ? word.endsWith(tail) && !/[\u0BBE-\u0BCD]$/u.test(word.slice(0, -tail.length)) : !/[\u0BBE-\u0BCD]$/u.test(word);
    return word.endsWith(first + tail);
  });
  return hit ? letters(hit.replace("-", "")).length : 0;
};
export function markEnding(ta: string, endings: string[], en = GLOSS[ta]): Example {
  const n = endingSize(ta, endings);
  return n ? { ...split(ta, n), en } : { ta, en };
}

export function joined(parts: string, result: string) {
  const [first, second] = parts.split(" + ");
  return { first, second, result };
}
/** Puts a connector between two words: மணி + ய் + அழகு → மணியழகு. */
export function joinWith(first: string, second: string, connector: string) {
  const [head = "", ...rest] = [...second];
  return first + connector.replace("்", "") + (VOWEL_SIGN[head] ?? "") + rest.join("");
}

/** Where the tense marker sits inside each verb. */
const TENSE_AT: Record<string, [string, string, string]> = {
  வந்தான்: ["வந்", "தா", "ன்"], பேசினார்கள்: ["பே", "சினா", "ர்கள்"], பாடுகிறேன்: ["பாடு", "கிறே", "ன்"], "அது வரும்": ["அது வ", "ரும்", ""], "பறவை பறக்கும்": ["பறவை பறக்", "கும்", ""],
  பாடுகின்றேன்: ["பாடு", "கின்றே", "ன்"], மேய்கின்றன: ["மேய்", "கின்ற", "ன"],
  விளையாடுவான்: ["விளையாடு", "வா", "ன்"], கொடுப்பாய்: ["கொடு", "ப்பா", "ய்"], செய்வீர்கள்: ["செய்", "வீ", "ர்கள்"],
};
const letterCard = (i: number, rule: string): Card => {
  const x = raw.letters[i];
  return { title: x.subtitle_en, ta: x.subtitle_ta, rule, look: "letters", groups: (x.groups ?? []).map((g, k) => ({ ta: g.name_ta, en: g.name_en, tone: TONES[k % 5], examples: g.letters.map((ta) => ({ ta })) })) };
};

export const MODULES: Module[] = [
  {
    id: M1.id, order: 1, icon: "🔤", en: M1.title_en, ta: M1.title_ta,
    overview: "Tamil is built from 12 vowels and 18 consonants. Put them together, add ஃ, and you have all 247 letters.",
    rule: raw.letters[2].rule_en!,
    cards: [
      { ...letterCard(0, VOWEL_RULE), path: "vowels" },
      letterCard(1, raw.letters[1].rule_en!),
      letterCard(3, `${raw.letters[3].rule_en} You will also meet guest letters in words like ஸ்கூல்.`),
      { title: "How your mouth moves", ta: "", rule: "Say each letter. Feel your lips and your tongue.", look: "letters", groups: raw.sounds.map((x, k) => ({ ta: "", en: x.tip_en, tone: TONES[k % 5], examples: x.letters.map((ta) => ({ ta })) })) },
    ],
    tip: "See a dot on top? It is a pure consonant, and it lasts only half a beat (அரை மாத்திரை).",
  },
  {
    id: M2.id, order: 2, icon: "👉", en: M2.title_en, ta: M2.title_ta,
    overview: "One small letter tells you if something is far or near.", rule: M2.rule_en!,
    cards: raw.pointers.map((t) => ({
      title: t.name_en, ta: t.name_ta, rule: t.rule_en, look: "words" as const,
      groups: ([["அ", "far", "red"], ["இ", "near", "green"], ["உ", "in between · old Tamil", "blue"]] as const)
        .map(([ta, en, tone]) => ({ ta, en, tone, examples: t.examples.filter((e) => e.ta.startsWith(ta)).map((e) => ({ ...split(e.ta, -1), en: e.en })) }))
        .filter((g) => g.examples.length),
    })),
    tip: "Swap அ for இ and “far” becomes “near”: அவன் → இவன், அது → இது.",
  },
  {
    id: M3.id, order: 3, icon: "👪", en: M3.title_en, ta: M3.title_ta,
    overview: "Every Tamil noun is either human or non-human. After that, the ending gives you a clue about gender and number.",
    rule: "Two classes: உயர்திணை (human) and அஃறிணை (non-human). Together they have five genders (ஐம்பால்).",
    cards: [
      { title: "Two classes", ta: "இருதிணை", rule: "Ask first: is it a person, or not?", look: "words", groups: [
        { ta: raw.classes[0].class_ta, en: raw.classes[0].class_en, tone: "red", examples: ["மனிதர்", "தேவர்", "வீரன்", "மகள்"].map((ta) => ({ ta, en: GLOSS[ta] })) },
        { ta: raw.classes[1].class_ta, en: raw.classes[1].class_en, tone: "green", examples: ["விலங்கு", "பறவை", "கல்", "மரம்"].map((ta) => ({ ta, en: GLOSS[ta] })) },
      ] },
      ...raw.classes.map((c) => ({
        title: `${c.class_en}: endings`, ta: c.class_ta, rule: c === raw.classes[0] ? raw.genderTip : "The coloured ending is your clue: one, or many.", look: "words" as const,
        groups: c.genders.map((g, k) => ({ ta: g.gender_ta, en: `${g.gender_en} · ${g.number}`, tone: TONES[k % 5], endings: g.endings, examples: g.examples.map((ta) => markEnding(ta, g.endings)) })),
      })),
    ],
    tip: "Animals and things have no male or female form here. Only “one” (ஒன்றன்பால்) or “many” (பலவின்பால்).",
  },
  {
    id: M4.id, order: 4, icon: "🙋", en: M4.title_en, ta: M4.title_ta,
    overview: "Who is speaking, who is listening, and who are we talking about?", rule: raw.personTips[0],
    cards: [
      ...raw.persons.map((x) => ({
        title: x.person_en, ta: x.person_ta, rule: "Each pronoun is singular or plural. The verb changes with it.", look: "words" as const,
        groups: [
          { ta: "", en: "Singular", tone: "red" as const, examples: x.singular.map((ta) => ({ ta, en: GLOSS[ta] })) },
          { ta: "", en: x.person_ta === "தன்மை" ? "Plural" : "Plural / respectful", tone: "blue" as const, examples: x.plural.map((ta) => ({ ta, en: GLOSS[ta] })) },
          ...(x.old.length ? [{ ta: "", en: "Old Tamil: for reading only", tone: "gold" as const, old: true, examples: x.old.map((ta) => ({ ta, en: GLOSS[ta] })) }] : []),
          { ta: "வினை", en: "Verbs you will meet", tone: "green" as const, examples: x.verb_examples.map((ta) => ({ ta, en: GLOSS[ta] })) },
        ],
      })),
      { title: "Saying “all”", ta: "எல்லோரும் / எல்லாம்", rule: "For people, say எல்லோரும். For things, say எல்லாம்.", look: "words", groups: [
        { ta: "எல்லோரும்", en: "all (people)", tone: "red", examples: ([["நாம்", "all of us"], ["நீங்கள்", "all of you"], ["அவர்கள்", "all of them (people)"]] as const).map(([w, en]) => ({ ta: `${w} எல்லோரும்`, parts: [`${w} `, "எல்லோரும்", ""], en })) },
        { ta: "எல்லாம்", en: "all (things)", tone: "green", examples: [{ ta: "அவை எல்லாம்", parts: ["அவை ", "எல்லாம்", ""], en: "all of them (things)" }] },
      ] },
    ],
    tip: "A boy and a girl both say நான் புத்தகம் கொடுத்தேன் (I gave the book). “I” and “you” never show gender.",
  },
  {
    id: M5.id, order: 5, icon: "⏳", en: M5.title_en, ta: M5.title_ta,
    overview: "A small piece inside the verb tells you when it happens.", rule: "Look inside the verb for the tense marker: past, present or future.",
    cards: [
      { title: "Three tenses", ta: "காலம்", rule: "Each tense has its own markers.", look: "words", groups: raw.tenses.map((t, k) => ({ ta: t.tense_ta, en: t.tense_en, tone: TONES[k % 5], endings: t.markers, examples: t.examples.map((e) => ({ ...e, parts: TENSE_AT[e.ta] })) })) },
      { title: "Words that never change", ta: "", rule: "These stay the same for every gender and person. யார் is for people only.", look: "words", groups: [
        { ta: "", en: "Always the same", tone: "gold", examples: raw.fixed.filter((w) => w.ta !== "யார்").map((w) => ({ ta: w.ta, en: w.en })) },
        { ta: "யார்", en: "Who? (people only)", tone: "plum", examples: [{ ta: "அவன் யார்?", en: "Who is he?" }, { ta: "அவள் யார்?", en: "Who is she?" }, { ta: "அவர் யார்?", en: "Who is that? (respectful)" }] },
      ] },
    ],
    tip: "Hear கிறு or கின்று in the middle of a verb? It is happening now.",
  },
  {
    id: M6.id, order: 6, icon: "🧩", en: M6.title_en, ta: M6.title_ta,
    overview: "Change the subject, and the end of the verb changes too.", rule: M6.rule_en!,
    cards: [{ title: "Subject and ending", ta: "இயைபு", rule: "The same colour marks the ending in every sentence.", look: "words", groups: ["1st", "2nd", "3rd"].map((n, k) => ({
      ta: raw.persons[k].person_ta, en: `${n} person`, tone: TONES[k % 5],
      examples: raw.agreement.filter((a) => a.category.startsWith(n)).map((a) => ({ ...markEnding(a.sentence_ta, [a.ending]), en: a.sentence_en })),
    })) }],
    tip: "நாங்கள் takes the same ending as நாம் (-ஓம்), and the respectful அவர் takes -ஆர்.",
    activity: "verbs",
  },
  {
    id: M7.id, order: 7, icon: "🧱", en: M7.title_en, ta: M7.title_ta,
    overview: "In English the verb sits in the middle. In Tamil it usually waits until the end.", rule: raw.sentences[0].explanation_en,
    cards: raw.sentences.map((r, k) => ({
      title: r.name, ta: ["எழுவாய் + செயப்படுபொருள் + பயனிலை", "பயனிலை", "[நீ] போ", "", "துணைவினை"][k], rule: r.explanation_en, look: "words" as const,
      groups: [{ ta: "", en: "Examples", tone: TONES[k % 5], examples: r.examples.map((e) => ({ ...focus(e.ta, k), en: e.en })) }],
    })),
    tip: "Not sure where the verb goes? Put it last.",
    activity: "sentence",
  },
  {
    id: M8.id, order: 8, icon: "🔗", en: M8.title_en, ta: M8.title_ta,
    overview: "When one word ends in a vowel and the next begins with one, a small letter slips in to join them.",
    rule: "After இ, ஈ, ஐ add ய். After அ, ஆ, ஊ, ஓ add வ்.",
    cards: raw.joins.map((r, k) => ({
      title: `Join with ${r.connector}`, ta: "உடம்படுமெய்", rule: `${r.condition}: add ${r.connector}.`, look: "words" as const,
      groups: [{ ta: r.connector, en: "slips in between", tone: TONES[k % 5], examples: r.examples.map((e) => {
        const { first, second, result } = joined(e.parts, e.result);
        const [slip = "", ...rest] = letters(result.slice(first.length));
        return { ta: result, parts: [first, slip, rest.join("")], en: `${e.parts}  (${GLOSS[first]} + ${GLOSS[second]})` };
      }) }],
    })),
    tip: `Listen to the first word’s last sound. ${raw.joinTip}`,
    activity: "join",
  },
];
/** The word each sentence rule is about: the predicate, except for adjectives, where it is the first word. */
function focus(ta: string, rule: number): Example {
  const w = ta.split(" ");
  if (w.length < 2) return { ta, parts: ["", ta, ""] };
  return rule === 3 ? { ta, parts: ["", w[0], ` ${w.slice(1).join(" ")}`] } : { ta, parts: [`${w.slice(0, -1).join(" ")} `, w[w.length - 1], ""] };
}

/* ---------- Activities ---------- */

/** The seven subjects asked for, then the two other rows of the table. */
export const SUBJECTS = [...["நான்", "நீ", "அவன்", "அவள்", "அவர்கள்", "அது", "அவை"], ...["நாம்", "நீங்கள்"]].map((ta) => {
  const a = raw.agreement.find((x) => x.subject === ta)!;
  const verb = a.sentence_ta.slice(ta.length + 1);
  return { ta, gloss: GLOSS[ta], ending: a.ending, verb: markEnding(verb, [a.ending], a.sentence_en), en: a.sentence_en, sentence: a.sentence_ta, category: a.category };
});

export type Role = "S" | "O" | "V";
export const ROLES: Record<Role, { ta: string; en: string; tone: Tone }> = {
  S: { ta: "எழுவாய்", en: "Subject", tone: "red" }, O: { ta: "செயப்படுபொருள்", en: "Object", tone: "blue" }, V: { ta: "பயனிலை", en: "Predicate", tone: "green" },
};
export type Puzzle = { en: string; words: { ta: string; role: Role }[] };
const puzzle = (ta: string, en: string): Puzzle => {
  const w = ta.split(" ");
  return { en, words: w.map((x, i) => ({ ta: x, role: i === 0 ? "S" : i === w.length - 1 ? "V" : "O" })) };
};
export const PUZZLES: Puzzle[] = [
  puzzle("கந்தன் வந்தான்", "Kandhan came"),
  puzzle("வேலன் மரத்தை வெட்டினான்", "Velan cut the tree"),
  puzzle("நான் புத்தகம் கொடுத்தேன்", "I gave the book"),
  puzzle("முருகன் படித்தான்", "Murugan studied"),
  puzzle("இவன் முருகன்", "This is Murugan"),
  puzzle("முருகன் வந்தானா?", "Did Murugan come?"),
];
export const JOINS = raw.joins.flatMap((r) => r.examples.map((e) => ({ ...joined(e.parts, e.result), connector: r.connector })));

/* ---------- What is remembered ---------- */

export type Grammar = { done: string[]; best: Record<string, number>; known: string[]; /** How many times the vowel path was finished. */ vowels: number };
export const noGrammar = (): Grammar => ({ done: [], best: {}, known: [], vowels: 0 });
const isModule = (id: unknown): id is string => [...CURRICULUM.modules, ...CURRICULUM2.modules, ...CURRICULUM3.modules].some((m) => m.id === id);
export function loadGrammar(rawSave: unknown): Grammar {
  const r = (rawSave && typeof rawSave === "object" ? rawSave : {}) as Partial<Grammar>;
  return {
    done: Array.isArray(r.done) ? [...new Set(r.done.filter(isModule))] : [],
    best: Object.fromEntries(Object.entries(r.best && typeof r.best === "object" ? r.best : {}).filter(([id, n]) => isModule(id) && typeof n === "number" && n >= 0 && n <= 100)),
    known: Array.isArray(r.known) ? [...new Set(r.known.filter((ta) => raw.flash.some((c) => c.ta === ta)))] : [],
    vowels: typeof r.vowels === "number" && Number.isInteger(r.vowels) && r.vowels > 0 ? r.vowels : 0,
  };
}
export const PASS = 60;
/** Keeps the best score, and marks the module done once it is passed. */
export function saveQuiz(g: Grammar, id: string, percent: number): Grammar {
  return {
    ...g, best: { ...g.best, [id]: Math.max(g.best[id] ?? 0, percent) },
    done: percent >= PASS && !g.done.includes(id) ? [...g.done, id] : g.done,
  };
}
