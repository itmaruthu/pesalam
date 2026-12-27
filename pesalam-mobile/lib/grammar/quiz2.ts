import type { Draft } from "./quiz.ts";
import { ATTACH, CALLS, COUNTS, GLOSS2, JOINS2, raw2 } from "./level2.ts";

export const name = (ta: string, en: string) => `${ta} · ${en}`;
export const rest = <T,>(list: T[], x: T) => list.filter((y) => y !== x);
/** “What does this mean?”, with the wrong answers taken from the same list. */
export const meaning = (list: { ta: string; en: string }[]): Draft[] => list.map((e) => ({ ask: "What does this mean?", show: e.ta, answer: e.en, others: rest(list, e).map((x) => x.en), why: `${e.ta} = ${e.en}` }));

export const POOLS2: Record<string, () => Draft[][]> = {
  l2_mod_1_sentence_types() {
    const label = (m: (typeof raw2.moods)[number]) => name(m.type_ta, m.type_en);
    const { positive, negative } = raw2.polarity;
    const feelings = ["Asks: is it him?", "Wonders: could it be him?", "Stresses: he himself!"];
    return [
      raw2.moods.flatMap((m) => m.examples.map((e): Draft => ({ ask: "What type of sentence is this?", show: e.ta, answer: label(m), others: rest(raw2.moods, m).map(label), why: `${m.type_en}: ${m.rule_en}` }))),
      raw2.moods.map((m) => ({ ask: `Tap the ${m.type_en.toLowerCase()}.`, answer: m.examples[0].ta, others: rest(raw2.moods, m).map((x) => x.examples[0].ta), why: `${m.examples[0].ta} = ${m.examples[0].en}` })),
      [
        { ask: "Did Murugan study?", show: negative.ta, answer: "No", others: ["Yes"], why: `${negative.label_ta} (negative): ${negative.en}` },
        { ask: "Did Murugan study?", show: positive.ta, answer: "Yes", others: ["No"], why: `${positive.label_ta} (positive): ${positive.en}` },
      ],
      raw2.trick.examples.slice(0, 3).map((ta, i) => ({ ask: "What does the last sound add to the name?", show: ta, answer: feelings[i], others: rest(feelings, feelings[i]), why: raw2.trick.rule_en })),
    ];
  },
  l2_mod_2_commands_wishes() {
    const label = (c: (typeof raw2.commands)[number]) => name(c.name_ta, c.name_en);
    const [plain, polite, dont, wish] = raw2.commands;
    return [
      raw2.commands.flatMap((c) => c.examples.map((e): Draft => ({ ask: "What kind of word is this?", show: `${e.ta} · ${e.en}`, answer: label(c), others: rest(raw2.commands, c).map(label), why: c.rule_en }))),
      raw2.commands.flatMap((c) => meaning(c.examples)),
      [
        { ask: "Say “please come” to an elder.", answer: "வாருங்கள்", others: ["வா", "வராதே"], why: `வா → வாருங்கள், spoken வாங்க. ${polite.rule_en}` },
        { ask: "Say “please walk” to an elder.", answer: "நடங்கள்", others: ["நட", "நடக்காதே"], why: `நட → நடங்கள். ${polite.rule_en}` },
        { ask: "Tell a friend “do not eat”.", answer: "சாப்பிடாதே", others: ["சாப்பிடு", "சாப்பிடுங்கள்"], why: `சாப்பிடு → சாப்பிடாதே. ${dont.rule_en}` },
        { ask: "Tell an elder “please do not go”.", answer: "போகாதீர்கள்", others: ["போகாதே", "போ"], why: dont.rule_en },
        { ask: "Say “come” to a friend.", answer: "வா", others: ["போ", "நட"], why: plain.rule_en },
      ],
      [{ ask: "Which wish means “may you live well”?", answer: wish.examples[1].ta, others: [wish.examples[0].ta, "போகாதே"], why: wish.rule_en }],
    ];
  },
  l2_mod_3_vocative() {
    const change = (base: string) => raw2.calls.find((c) => c.base === base)!;
    return [
      CALLS.map((c) => ({ ask: `Call out: ${c.en}! Which word do you use?`, show: `${c.face} ${c.base}`, answer: c.vocative, others: c.wrong, why: `${c.base} → ${c.vocative}. ${c.change_en}.` })),
      CALLS.map((c) => ({ ask: "Who is being called?", show: `${c.vocative}!`, answer: c.en, others: rest(CALLS, c).map((x) => x.en), why: `${c.base} → ${c.vocative}` })),
      [
        { ask: "What changes when you call out?", show: "மகன் → மகனே", answer: change("மகன்").change_en, others: [change("தம்பி").change_en, change("அரசன்").change_en], why: "மகன் + ஏ = மகனே" },
        { ask: "What changes when you call out?", show: "தம்பி → தம்பி", answer: change("தம்பி").change_en, others: [change("மகன்").change_en, change("அரசன்").change_en], why: "தம்பி stays the same." },
      ],
    ];
  },
  l2_mod_4_case_endings() {
    const [object, tool, to, from, whose] = raw2.endings;
    const ask = (word: string, set: typeof object, others: string[]): Draft[] => set.markers.map((m) => ({ ask: `Which ending means “${word}”?`, answer: m, others, why: set.meaning_en }));
    // Two forms of one noun, so only the ending decides.
    const pairs: [string, string, string, string, string][] = [
      ["He was in the town", "___ இருந்தான்", "ஊரில்", "ஊரிலிருந்து", "-இல் means “in”."], ["He came from the town", "___ வந்தான்", "ஊரிலிருந்து", "ஊரில்", "-இருந்து means “from”."],
      ["He went with him", "___ போனான்", "அவனுடன்", "அவனிடம்", "-உடன் means “with”."], ["He went to him", "___ போனான்", "அவனிடம்", "அவனுடன்", "-இடம் means “to” a person."],
      ["He cut the tree", "___ வெட்டினான்", "மரத்தை", "மரத்தில்", "-ஐ marks the object."], ["A bird in the tree", "___ பறவை", "மரத்தில்", "மரத்தை", "-இல் means “in”."],
      ["Mom’s bag", "___ பை", "அம்மாவுடைய", "அம்மாவுக்கு", "-உடைய means “belonging to”."],
    ];
    return [
      pairs.map(([en, blank, answer, other, why]) => ({ ask: `Fill in the blank: ${en}`, blank, answer, others: [other], why })),
      raw2.endings.flatMap((e) => meaning(e.examples)),
      [...ask("from", from, [...object.markers, ...tool.markers, ...to.markers]), ...ask("by / with", tool, [...object.markers, ...to.markers, ...from.markers]), ...ask("whose", whose, [...object.markers, ...to.markers, ...from.markers]), ...ask("to / for", to, [...object.markers, ...tool.markers, ...from.markers])],
      ATTACH.map((a) => ({ ask: `Fill in the English: ${a.ta}`, blank: a.say, answer: a.chip, others: rest(["in", "with", "from", "to"], a.chip), why: `${a.ta} = ${a.en}` })),
    ];
  },
  l2_mod_5_modifiers_participles() {
    const [, compound, noun, action] = raw2.describe;
    const kinds = [...new Set(compound.examples.map((e) => e.category!))];
    const label = (d: typeof noun) => name(d.name_ta, d === noun ? "action before a noun" : "action before an action");
    return [
      meaning(compound.examples),
      compound.examples.map((e) => ({ ask: "What does the first part tell you?", show: `${e.ta} · ${e.en}`, answer: e.category!, others: rest(kinds, e.category!), why: `${e.ta} = ${e.en}` })),
      [noun, action].flatMap((d) => d.examples.map((e): Draft => ({ ask: "Which kind of mini-action is this?", show: e.ta, answer: label(d), others: [label(d === noun ? action : noun)], why: d.rule_en! }))),
      [
        { ask: "Fill in the blank: the man who ate", blank: "சாப்பிட்ட ___", answer: "மனிதன்", others: ["போனான்"], why: noun.rule_en! },
        { ask: "Fill in the blank: having eaten, he went", blank: "சாப்பிட்டுப் ___", answer: "போனான்", others: ["மனிதன்"], why: action.rule_en! },
        { ask: "Fill in the blank: strong Velan", blank: "___ வேலன்", answer: "வலிமையுள்ள", others: ["வலிமையற்ற"], why: "வலிமை is strength. -உள்ள has it. -அற்ற is without it." },
      ],
    ];
  },
  l2_mod_6_helpers_nouns_sounds() {
    const nouns = raw2.nouns.examples;
    return [
      raw2.helpers.flatMap((h) => h.examples.map((e): Draft => ({ ask: "What does the helper verb tell you?", show: `${e.ta} · ${e.en}`, answer: h.meaning_en, others: rest(raw2.helpers, h).map((x) => x.meaning_en), why: `${h.marker}: ${h.meaning_en}` }))),
      meaning(nouns),
      nouns.map((e) => ({ ask: "Which ending makes this an action noun?", show: `${e.ta} · ${e.en}`, answer: `-${e.suffix}`, others: rest(nouns, e).filter((x) => x.suffix !== e.suffix && !(e.suffix === "தல்" && x.suffix === "அல்")).map((x) => `-${x.suffix}`), why: `${e.ta} ends in -${e.suffix}.` })),
      [
        { ask: "Fill in the sound: the rain fell", blank: "___ மழை பெய்தது", answer: "சடசடவென்று", others: ["கலகலவென்று"], why: "Rain goes சடசட." },
        { ask: "Fill in the sound: she laughed merrily", blank: "___ சிரித்தாள்", answer: "கலகலவென்று", others: ["சடசடவென்று", "சலசலவென்று"], why: "Laughter goes கலகல." },
        { ask: "Fill in the sound: the stream ran along", blank: "ஓடை ___ ஓடியது", answer: "சலசலவென்று", others: ["கலகலவென்று", "சடசடவென்று"], why: "A stream goes சலசல." },
      ],
    ];
  },
  l2_mod_7_number_neutral_nouns() {
    const [one, many] = COUNTS;
    return [
      COUNTS.map((c) => ({ ask: "One or many?", show: c.ta, answer: c.many ? "Many" : "One", others: [c.many ? "One" : "Many"], why: `The verb ends in ${c.parts[1]}. ${c.en}.` })),
      [
        { ask: `Fill in the blank: ${one.en}`, blank: "வீடு ___", answer: "இடிந்தது", others: ["இடிந்தன"], why: "-து means one." },
        { ask: `Fill in the blank: ${many.en}`, blank: "வீடு ___", answer: "இடிந்தன", others: ["இடிந்தது"], why: "-அன means many." },
      ],
      raw2.neutral.map((ta) => ({ ask: "What does this word mean?", show: ta, answer: GLOSS2[ta], others: rest(raw2.neutral, ta).map((x) => GLOSS2[x]), why: `${ta}: ${GLOSS2[ta]}. In formal Tamil it can mean one or many.` })),
      [{ ask: "The noun has no -கள். Where is the clue for one or many?", answer: "In the verb at the end", others: ["In the noun"], why: "The noun stays the same: வீடு இடிந்தது, வீடு இடிந்தன." }],
    ];
  },
  l2_mod_8_easy_word_joining() {
    const patterns = raw2.joins.map((p) => p.pattern_en);
    return [
      JOINS2.map((j) => ({ ask: "Which one is joined correctly?", show: `${j.first} + ${j.second}`, answer: j.result, others: j.wrong, why: j.why })),
      // Short words double a letter too, so “doubling” is not offered beside them.
      JOINS2.map((j) => ({ ask: "How did these words join?", show: `${j.first} + ${j.second} = ${j.result}`, answer: j.pattern, others: patterns.filter((x) => x !== j.pattern && !(j.short && x === patterns[3])), why: j.why })),
      meaning(raw2.joins.flatMap((p) => p.examples.flatMap((e) => (e.en ? [{ ta: e.result, en: e.en }] : [])))),
    ];
  },
};
