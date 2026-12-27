import type { Draft } from "./quiz.ts";
import { ADJECTIVES, ADVERBS, BOOKS, CHAIN, CHANGES, COMPARE, MEANINGS, raw3, REPLIES, SPOTS, TYPES, VOICE } from "./level3.ts";
import { meaning, name, rest } from "./quiz2.ts";

export const POOLS3: Record<string, () => Draft[][]> = {
  l3_mod_1_longer_sentences() {
    const [hidden, many, chain, objects] = raw3.longer;
    return [
      [{ ask: "Who went to town?", show: hidden.examples[0].ta, answer: "நான் (I)", others: ["நீ (you)", "அவன் (he)"], why: "நான் is hidden inside -ஏன்." }],
      [
        { ask: "Four people went. Fill in the verb.", blank: "இராமனும், கிருஷ்ணனும், கோவிந்தனும், முருகனும் ___", answer: "போனார்கள்", others: ["போனான்", "போனேன்"], why: many.rule_en },
        { ask: "Raman sold two things. Fill in the first.", blank: "இராமன் தன் ___ ஆடுமாடுகளையும் விற்றான்", answer: "வீட்டையும்", others: ["வீடு"], why: objects.rule_en },
      ],
      [
        { ask: "Which verb is complete and can end the sentence?", answer: "போனான்", others: ["எழுந்து", "வணங்கி", "குளித்து"], why: chain.rule_en },
        { ask: "Which verb is still waiting for another action?", answer: "எழுந்து", others: ["போனான்", "போனேன்"], why: chain.rule_en },
      ],
      CHAIN.map((c) => ({ ask: "What did Raman do?", show: `${c.icon} ${c.ta}`, answer: c.en, others: rest(CHAIN, c).map((x) => x.en), why: `${c.ta} = ${c.en}` })),
    ];
  },
  l3_mod_2_sentence_structures() {
    return [
      TYPES.map((t) => ({ ask: "What type of sentence is this?", show: t.example.ta, answer: name(t.name_ta, t.name_en), others: rest(TYPES, t).map((x) => name(x.name_ta, x.name_en)), why: t.rule_en })),
      meaning(TYPES.map((t) => t.examples[0])),
      [
        { ask: "What is in the spotlight here?", show: "கண்டேன் நான் சீதையை", answer: "Seeing (the verb)", others: ["Seetha (the object)"], why: "கண்டேன் comes first. It is the verb." },
        { ask: "What is in the spotlight here?", show: "சீதையை நான் கண்டேன்", answer: "Seetha (the object)", others: ["Seeing (the verb)"], why: "சீதையை comes first. It is the object." },
      ],
      [{ ask: "Which part gives the reason?", show: "மழை பெய்ததால், நான் குடை எடுத்தேன்", answer: "மழை பெய்ததால்", others: ["நான் குடை எடுத்தேன்"], why: "-ஆல் on the verb means “because”. Taking the umbrella is the main action." }],
    ];
  },
  l3_mod_3_adjectives_adverbs() {
    const fill = (list: typeof ADJECTIVES, why: string) => list.map((e): Draft => ({ ask: `Fill in the blank: ${e.en}`, blank: `___${e.link} ${e.target}`, answer: e.word, others: e.reel.filter((w) => w !== e.word), why }));
    const { patterns } = raw3.tenses;
    return [
      fill(ADJECTIVES, "The describing word sits right before the noun."), fill(ADVERBS, "It sits right before the verb and says how."),
      patterns.map((x) => ({ ask: "Which tense is this?", show: x.pattern_ta, answer: x.tense, others: rest(patterns, x).map((y) => y.tense), why: `${x.pattern_ta} means “${x.meaning_en}”.` })),
      [
        { ask: "Which “big” goes before a noun?", blank: "___ மரம்", answer: "பெரிய", others: ["பெரிது"], why: "Before a noun, use பெரிய." },
        { ask: "Which one says how he spoke?", blank: "___ப் பேசினான்", answer: "சத்தமாக", others: ["சத்தம்"], why: "Add -ஆக to say how: சத்தம் (noise) → சத்தமாக (loudly)." },
      ],
    ];
  },
  l3_mod_4_comparisons() {
    const plain = COMPARE.map((c) => ({ ta: c.ta, en: c.en.replace(/ \(.*\)$/, "") }));
    return [
      COMPARE.map((c) => ({ ask: "What is this sentence saying?", show: c.ta, answer: c.meaning, others: rest(MEANINGS, c.meaning), why: c.en })),
      meaning(plain),
      [
        { ask: "Fill in the blank: she danced like a peacock", blank: "மயில் ___ ஆடினாள்", answer: "போல", others: ["விட"], why: "போல means “like”." },
        { ask: "Fill in the blank: this is bigger than that", blank: "அதை ___ இது பெரிது", answer: "விட", others: ["போல"], why: "-ஐ விட means “than”." },
        { ask: "Fill in the blank: this boy is taller than him", blank: "___ விட இவன் உயரம்", answer: "அவனை", others: ["அவன்", "அவனால்"], why: "The word before விட takes -ஐ." },
      ],
      raw3.compare.map((c) => ({ ask: `Which one says “${["like", "than", "great in"][raw3.compare.indexOf(c)]}”?`, answer: c.equivalent_ta, others: rest(raw3.compare, c).map((x) => x.equivalent_ta), why: `${c.type_ta}: ${c.examples[0].en}` })),
    ];
  },
  l3_mod_5_causative_and_voice() {
    const passive = [VOICE.passive_ta, ...raw3.voice.passive_verb_examples];
    return [
      meaning(raw3.causative.examples),
      [{ ask: "Active or passive?", show: VOICE.active_ta, answer: "Active", others: ["Passive"], why: VOICE.active_en }, ...passive.map((ta): Draft => ({ ask: "Active or passive?", show: ta, answer: "Passive", others: ["Active"], why: "-ப்படு inside the verb makes it passive." }))],
      [VOICE.active_ta, VOICE.passive_ta].map((ta) => ({ ask: "Who did the hitting?", show: ta, answer: "Velan", others: ["Murugan"], why: "Both sentences tell the same story." })),
      [
        { ask: "Fill in the blank: Murugan was hit by Velan", blank: "முருகன் ___ அடிக்கப்பட்டான்", answer: "வேலனால்", others: ["வேலன்"], why: "-ஆல் means “by”." },
        { ask: "Which ending means “by” someone?", answer: "-ஆல்", others: ["-படு", "-ஐ"], why: raw3.voice.rule_en },
      ],
    ];
  },
  l3_mod_6_direct_indirect_speech() {
    const [direct, indirect] = raw3.speech;
    const label = (s: typeof direct) => name(s.name_ta, s.name_en);
    return [
      [direct, indirect].map((s) => ({ ask: "Exact words, or reported?", show: s.examples[0].ta, answer: label(s), others: [label(s === direct ? indirect : direct)], why: s.rule_en })),
      [
        { ask: "Fill in the word that closes the quote.", blank: "'நான் வருவேன்' ___ கண்ணன் கூறினான்", answer: "என்று", others: ["தான்", "வருவதாக"], why: direct.rule_en },
        { ask: "Fill in the blank: Kannan said that he would come", blank: "கண்ணன், தான் ___க் கூறினான்", answer: "வருவதாக", others: ["வருவேன்"], why: indirect.rule_en },
        { ask: "In reported speech, what does “நான்” become?", blank: "நான் வருவேன் → ___ வருவதாக", answer: "தான்", others: ["நீ", "அவர்"], why: "தான் points back to the speaker." },
      ],
      [{ ask: "Who is “நான்” here?", show: direct.examples[0].ta, answer: "Kannan", others: ["The listener"], why: "These are Kannan’s exact words." }],
      meaning([direct.examples[0], indirect.examples[0]]),
    ];
  },
  l3_mod_7_eight_answers() {
    const full = (x: { ta: string; en: string }) => name(x.ta, x.en);
    return [
      REPLIES.map((r) => ({ ask: `Give this kind of answer: ${r.name_en}`, show: `${r.example_q} (${r.question_en})`, answer: full(r), others: r.others.map(full), why: `${r.name_ta} · ${r.name_en}` })),
      REPLIES.map((r) => ({ ask: `What kind of answer is this? ${r.example_q}`, show: full(r), answer: r.name_en, others: rest(REPLIES, r).map((x) => x.name_en), why: `${r.name_ta} · ${r.name_en}` })),
    ];
  },
  l3_mod_8_sandhi_and_word_types() {
    const all = BOOKS.flatMap((x) => x.books.map((w) => ({ w, ...x })));
    return [
      SPOTS.map((s) => ({ ask: "Was a letter added, changed or dropped?", show: `${s.join} = ${s.ta}`, answer: s.change, others: rest(CHANGES, s.change), why: s.why })),
      all.map((x) => ({ ask: "Which everyday word means the same as this book word?", show: x.w, answer: x.everyday, others: rest(BOOKS.map((y) => y.everyday), x.everyday), why: `${x.w} and ${x.everyday} both mean “${x.en}”.` })),
      BOOKS.map((x) => ({ ask: `Which is the everyday word for “${x.en}”?`, answer: x.everyday, others: x.books, why: raw3.books.rule_en })),
      [{ ask: "Which one is written correctly?", answer: "தம்பி சிறியவன்", others: ["தம்பிச் சிறியவன்"], why: raw3.noDouble.rule_en }],
    ];
  },
};
