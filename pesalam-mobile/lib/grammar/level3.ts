import { CURRICULUM3 } from "./curriculum3.ts";
import { painter, type Group, type Module, type Tone } from "./lessons.ts";

/** Level 3, built from its curriculum: from short sentences to natural everyday ones. */
const [M1, M2, M3, M4, M5, M6, M7, M8] = CURRICULUM3.modules;
type En = { ta: string; en: string };
type Named = { name_en: string; name_ta: string; rule_en: string; examples: En[] };
const voice = M5.sections![1] as unknown as { name_en: string; name_ta: string; rule_en: string; pairs: { active_ta: string; active_en: string; passive_ta: string; passive_en: string }[]; passive_verb_examples: string[] };
export const raw3 = {
  longer: M1.rules! as Named[], types: M2.types! as Named[], excited: M2.bonus_tip! as { title_en: string; rule_en: string; examples: En[] },
  adjectives: M3.sections![0] as Named, adverbs: M3.sections![1] as Named,
  tenses: M3.sections![2] as unknown as { name_en: string; name_ta: string; rule_en: string; patterns: { tense: string; pattern_ta: string; meaning_en: string }[] },
  compare: M4.comparison_types!, oldCompare: M4.old_tamil!, causative: M5.sections![0] as Named, voice, speech: M6.types! as Named[],
  answers: M7.answer_types!.map((a) => {
    const [, ta, en] = a.example_a.match(/^(.*) \((.*)\)$/)!;
    return { ...a, ta, en };
  }),
  joins: M8.sandhi_changes!, noDouble: M8.no_doubling_tip!, books: M8.everyday_vs_literary!,
};

/* ---------- English for Tamil that came without it ---------- */

export const QUESTION_EN: Record<string, string> = { "சென்னைக்கு வழி எது?": "Which is the way to Chennai?", "இது செய்வாயா?": "Will you do this?", "கடைக்குப் போவாயா?": "Will you go to the shop?" };
export const JOIN_EN: Record<string, string> = {
  மாங்காய்: "unripe mango", நாய்க்கால்: "dog’s leg", புளியம்பழம்: "tamarind fruit", பற்பொடி: "tooth powder", பொற்குடம்: "gold pot", மரவேர்: "tree root", பழமரம்: "fruit tree",
};
const PASSIVE_EN: Record<string, string> = { செய்யப்பட்டது: "it was done", எழுதப்பட்டது: "it was written", கட்டப்பட்டது: "it was built / tied" };
const NO_DOUBLE_EN: Record<string, string> = { "தம்பி சிறியவன்": "younger brother is small", "அவள் சிறியவள்": "she is small", "அண்ணன் பெரியவன்": "older brother is big" };

/** before | coloured | after */
export const PIPED3 = [
  "ஊருக்குப் போ|னேன்", "இராமனும், கிருஷ்ணனும், கோவிந்தனும், முருகனும் |போனார்கள்", "இராமன் காலையில் எழுந்து, பல் தேய்த்து, குளித்து, கடவுளை வணங்கி, சாப்பிட்டு, பள்ளிக்குப் |போனான்", "இராமன் தன் |வீட்டையும் ஆடுமாடுகளையும்| விற்றான்",
  "நெல்லையப்பன் நெல்லைக்குச் |சென்றான்", "மழை |பெய்ததால்|, நான் குடை எடுத்தேன்", "|கண்டேன்| நான் சீதையை", "|சீதையை| நான் கண்டேன்",
  "|நல்ல| மனிதன்", "|பெரிய| மரம்", "|சிறிய| வீடு", "|புதிய| சட்டை", "|இனிய| குரல்", "|மெல்லிய| துணி", "|வலிமையான| கை", "|மெல்லப்| பேசினான்", "சத்தமா|கப்| பேசினான்", "வேகமா|க| ஓடினான்", "அழகா|கப்| பாடினாள்", "செய்|த", "செய்|கின்ற", "செய்|யும்",
  "தாமரை|யில்| சிவந்த முகம்", "பாம்|பின்| சீறினான்", "அவ|னில்| இவன் நல்லவன்", "அத|னின்| இது பெரிது", "மயில் |போல| ஆடினாள்", "பாம்பு |போலச்| சீறினான்", "அவனை |விட| இவன் உயரம்", "அதை |விட| இது பெரிது", "அவர் செல்வத்|தில்| பெரியவர்", "இராமன் அழ|கில்| சிறந்தவன்",
  "செய்ய| வை|", "சிரிக்க| வை|", "நடக்க| வை|", "எழுப்|பு", "உருட்|டு", "கற்|பி", "வேலன் முருகனை |அடித்தான்", "முருகன் வேல|னால்| அடிக்கப்பட்டான்", "செய்யப்|பட்டது", "எழுதப்|பட்டது", "கட்டப்|பட்டது",
  "'நான் வருவேன்' |என்று| கண்ணன் கூறினான்", "கண்ணன், தான் வருவ|தாகக்| கூறினான்",
  "மா|ங்|காய்", "நாய்|க்|கால்", "புளி|யம்|பழம்", "ப|ற்|பொடி", "பொ|ற்|குடம்",
];
const show = painter(PIPED3);
const TONES: Tone[] = ["red", "blue", "green", "gold", "plum"];
const words = (ta: string, en: string, tone: Tone, examples: { ta: string; en?: string }[]): Group => ({ ta, en, tone, examples: examples.map(show) });
const named = (list: Named[]) => list.map((r, k) => ({ title: r.name_en, ta: r.name_ta, rule: r.rule_en, look: "words" as const, groups: [words("", "Example", TONES[k % 5], r.examples)] }));

/* ---------- Lessons ---------- */

export const MODULES3: Module[] = [
  {
    id: M1.id, order: 1, icon: "🚂", en: M1.title_en, ta: M1.title_ta, activity: "chain", overview: "A long sentence is like a train. Many little actions, one engine at the end.", rule: "Only the last verb is complete. It tells you who did it all.",
    cards: named(raw3.longer), tip: "Hear போனேன்? You already know it was “I”. No நான் needed.",
  },
  {
    id: M2.id, order: 2, icon: "🏗️", en: M2.title_en, ta: M2.title_ta, activity: "transform", overview: "One idea, many ideas, or one idea leading to another.", rule: "Simple has one main verb. Compound joins full statements. Complex adds a supporting part: because, if or when.",
    cards: [...named(raw3.types), { title: "When you are excited!", ta: "", rule: raw3.excited.rule_en, look: "words", groups: [words("", "Same words, new order", "gold", raw3.excited.examples)] }],
    tip: "Whatever you say first gets the spotlight.",
  },
  {
    id: M3.id, order: 3, icon: "🎰", en: M3.title_en, ta: M3.title_ta, activity: "slots", overview: "Add colour to what you say. Which house? How did he speak?", rule: "Put the describing word right before the word it describes.",
    cards: [
      ...named([raw3.adjectives, raw3.adverbs]),
      { title: raw3.tenses.name_en, ta: raw3.tenses.name_ta, rule: raw3.tenses.rule_en, look: "words", groups: raw3.tenses.patterns.map((p, k) => words("", p.tense, TONES[k % 5], [{ ta: p.pattern_ta, en: p.meaning_en }])) },
    ],
    tip: "பெரிய goes before a noun. பெரிது means “is big”. To say how, use -ஆக: சத்தமாக, வேகமாக.",
  },
  {
    id: M4.id, order: 4, icon: "⚖️", en: M4.title_en, ta: M4.title_ta, activity: "compare", overview: "Is it like a peacock? Is it bigger than that? Two small words say it all.", rule: M4.rule_en!,
    cards: [
      ...raw3.compare.map((c, k) => ({ title: c.type_en, ta: c.type_ta, rule: [`Put ${c.equivalent_ta} after the thing it is like.`, `Add -ஐ to the other one, then say ${c.equivalent_ta}.`, `${c.equivalent_ta} says what someone is great in.`][k], look: "words" as const, groups: [words("", "Examples", TONES[k % 5], c.examples)] })),
      { title: raw3.oldCompare.name_en, ta: raw3.oldCompare.name_ta, rule: raw3.oldCompare.rule_en, look: "words", old: true, groups: [words("", "From poems", "gold", raw3.oldCompare.examples)] },
    ],
    tip: "Two mangoes in your hand? அதை விட இது பெரிது: this one is bigger than that one.",
  },
  {
    id: M5.id, order: 5, icon: "🔄", en: M5.title_en, ta: M5.title_ta, activity: "flip", overview: "Who did it? Who was it done to? Turn the sentence around and see.", rule: raw3.voice.rule_en,
    cards: [
      ...named([raw3.causative]),
      { title: raw3.voice.name_en, ta: raw3.voice.name_ta, rule: raw3.voice.rule_en, look: "words", groups: [
        words("செய்வினை", "Active", "red", raw3.voice.pairs.map((x) => ({ ta: x.active_ta, en: x.active_en }))), words("செயப்பாட்டு வினை", "Passive", "blue", raw3.voice.pairs.map((x) => ({ ta: x.passive_ta, en: x.passive_en }))),
        words("", "More passive verbs", "green", raw3.voice.passive_verb_examples.map((ta) => ({ ta, en: PASSIVE_EN[ta] }))),
      ] },
    ],
    tip: "See -ஆல் on a person? That person did it. In speech, people mostly keep the active form.",
  },
  {
    id: M6.id, order: 6, icon: "💭", en: M6.title_en, ta: M6.title_ta, activity: "speech", overview: "You can repeat someone’s exact words, or tell what they meant.", rule: "Exact words need quotes and என்று. Reported words need no quotes, and நான் becomes தான்.",
    cards: named(raw3.speech), tip: "என்று works like closing the speech bubble.",
  },
  {
    id: M7.id, order: 7, icon: "🗨️", en: M7.title_en, ta: M7.title_ta, activity: "reply", overview: "“Will you do this?” There are more answers than yes and no!", rule: M7.rule_en!,
    cards: [[0, 3], [3, 6], [6, 8]].map(([a, z], k) => ({ title: ["Straight answers", "Clever answers", "Roundabout answers"][k], ta: "விடை", rule: ["Point, say no, or say yes.", "Give it back, ask back, or say how you feel.", "Say what will happen, or talk about something else you will do."][k], look: "words" as const,
      groups: raw3.answers.slice(a, z).map((x, i) => words(x.name_ta, x.name_en, TONES[(a + i) % 5], [{ ta: x.example_q, en: QUESTION_EN[x.example_q] }, { ta: x.ta, en: x.en }])) })),
    tip: "உடம்பு வலிக்கும் never says no, but everyone understands it.",
  },
  {
    id: M8.id, order: 8, icon: "🕵️", en: M8.title_en, ta: M8.title_ta, activity: "spot", overview: "When words join, a letter may arrive, change or leave. And books have their own fancy words!", rule: "Three changes: added, changed or dropped.",
    cards: [
      { title: "Three changes", ta: "விகாரம்", rule: "Compare the two words with the joined word.", look: "words", groups: raw3.joins.map((j, k) => words(j.name_ta, j.name_en, TONES[k % 5], j.examples.map((e) => ({ ta: e.result, en: `${e.parts}  (${JOIN_EN[e.result]})` })))) },
      { title: "No doubling after people", ta: "உயர்திணைப் பெயர்", rule: raw3.noDouble.rule_en, look: "words", groups: [words("", "Nothing is added", "gold", raw3.noDouble.examples.map((ta) => ({ ta, en: NO_DOUBLE_EN[ta] })))] },
      { title: "Everyday and book words", ta: "இயற்சொல் / திரிசொல்", rule: raw3.books.rule_en, look: "words", groups: raw3.books.pairs.map((x, k) => words("", x.en, TONES[k % 5], [{ ta: x.everyday_ta, en: "everyday" }, ...x.literary_ta.split(", ").map((ta) => ({ ta, en: "in books" }))])) },
    ],
    tip: "Use the everyday word when you talk. Enjoy the book word when you read.",
  },
];

/* ---------- Games ---------- */

/** Raman's morning, in the order of the curriculum's sentence. */
export const CHAIN = [
  { ta: "காலையில் எழுந்து", verb: "எழுந்து", en: "woke up", icon: "🌅" }, { ta: "பல் தேய்த்து", verb: "தேய்த்து", en: "brushed his teeth", icon: "🪥" }, { ta: "குளித்து", verb: "குளித்து", en: "bathed", icon: "🚿" }, { ta: "கடவுளை வணங்கி", verb: "வணங்கி", en: "prayed", icon: "🙏" },
  { ta: "சாப்பிட்டு", verb: "சாப்பிட்டு", en: "ate", icon: "🍚" }, { ta: "பள்ளிக்குப் போனான்", verb: "போனான்", en: "went to school", icon: "🏫" },
];
export const CHAIN_SENTENCE = raw3.longer[2].examples[0];

export const TYPES = raw3.types.map((t, k) => ({ ...t, label: ["Simple", "Compound", "Complex"][k], short: t.name_ta.split(" ")[0], tone: TONES[k % 5], icon: ["🟥", "🟦🟦🟦🟦", "🟩➡️🟩"][k], look: ["One idea, one main verb.", "Four full statements, side by side.", "First the reason, then what happened."][k], example: show(t.examples[0]) }));
export const EXCITED = raw3.excited.examples.map(show);

/** The ப் in மெல்லப் பேசினான் only joins the two words, so the word alone is மெல்ல. */
const LINK = /[கசதப]்$/u;
const spin = (list: En[], before: string) => list.map((e) => {
  const [joined, target] = e.ta.split(" ");
  return { ...show(e), en: e.en, word: joined.replace(LINK, ""), link: joined.match(LINK)?.[0] ?? "", target, before, reel: list.map((x) => x.ta.split(" ")[0].replace(LINK, "")) };
});
export const ADJECTIVES = spin(raw3.adjectives.examples, "noun"), ADVERBS = spin(raw3.adverbs.examples, "verb");

const PICTURES: Record<string, [string, string]> = {
  "மயில் போல ஆடினாள்": ["🦚", "💃"], "பாம்பு போலச் சீறினான்": ["🐍", "😤"], "அவனை விட இவன் உயரம்": ["👦", "🧍"], "அதை விட இது பெரிது": ["🥭", "🍉"], "அவர் செல்வத்தில் பெரியவர்": ["💰", "🤵"], "இராமன் அழகில் சிறந்தவன்": ["✨", "🤴"],
};
export const MEANINGS = ["like", "better / bigger than", "because of / in"];
export const COMPARE = raw3.compare.flatMap((c, k) => c.examples.map((e) => ({ ...show(e), en: e.en, meaning: MEANINGS[k], equal: c.equivalent_ta, type: c.type_ta, pictures: PICTURES[e.ta] })));

/** One colour each for the doer, the one it was done to, and the verb. `hi` marks the endings that make it passive. */
export type Piece = { t: string; who: "doer" | "receiver" | "verb"; hi?: boolean; gap?: boolean };
export const ACTIVE: Piece[] = [{ t: "வேலன்", who: "doer", gap: true }, { t: "முருகனை", who: "receiver", gap: true }, { t: "அடித்தான்", who: "verb" }];
export const PASSIVE: Piece[] = [{ t: "முருகன்", who: "receiver", gap: true }, { t: "வேல", who: "doer" }, { t: "னால்", who: "doer", hi: true, gap: true }, { t: "அடிக்க", who: "verb" }, { t: "ப்பட்டான்", who: "verb", hi: true }];
export const VOICE = raw3.voice.pairs[0];
export const CAUSATIVES = raw3.causative.examples.map((e, k) => ({ ...show(e), en: e.en, icon: ["👉", "😂", "🚶", "⏰", "🛞", "👩‍🏫"][k] }));

export const SPEECH = raw3.speech.map((s, k) => ({ ...s, label: ["Exact words", "Reported"][k], example: show(s.examples[0]), en: s.examples[0].en }));

const OTHER_REPLIES: Record<string, En[]> = {
  "சென்னைக்கு வழி எது?": [{ ta: "தெரியாது", en: "I don't know" }, { ta: "ஏன் கேட்கிறாய்?", en: "Why do you ask?" }],
  "கடைக்குப் போவாயா?": [{ ta: "போக மாட்டேன்", en: "I won't go" }, { ta: "போவேன்", en: "I will go" }],
};
export const REPLIES = raw3.answers.map((a, k) => {
  const same = raw3.answers.filter((x) => x !== a && x.example_q === a.example_q);
  // A question that is asked only once gets two more replies that someone could really give.
  const others: En[] = same.length ? same : OTHER_REPLIES[a.example_q];
  return { ...a, icon: ["👆", "🙅", "🙆", "🫵", "🤨", "🤕", "😰", "🏫"][k], question_en: QUESTION_EN[a.example_q], others };
});

const WHAT: Record<string, string> = { மாங்காய்: "ங் came in between.", நாய்க்கால்: "க் came in between.", புளியம்பழம்: "அம் came in between, and ய் links it on.", பற்பொடி: "ல் changed to ற்.", பொற்குடம்: "ன் changed to ற்.", மரவேர்: "The ம் at the end went away.", பழமரம்: "The ம் at the end went away." };
export const CHANGES = ["Added", "Changed", "Dropped"];
export const SPOTS = raw3.joins.flatMap((j, k) => j.examples.map((e) => ({ ...show({ ta: e.result }), join: e.parts, en: JOIN_EN[e.result], change: CHANGES[k], name_ta: j.name_ta, why: WHAT[e.result] })));
export const BOOKS = raw3.books.pairs.map((x, k) => ({ everyday: x.everyday_ta, books: x.literary_ta.split(", "), en: x.en, icon: ["🦜", "🐎", "🚶"][k] }));
