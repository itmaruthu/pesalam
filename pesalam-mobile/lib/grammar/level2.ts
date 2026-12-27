import { CURRICULUM2 } from "./curriculum2.ts";
import { letters, painter, type Group, type Module, type Tone } from "./lessons.ts";

/** Level 2, built from its curriculum. */
const [M1, M2, M3, M4, M5, M6, M7, M8] = CURRICULUM2.modules;
type En = { ta: string; en: string };
export const raw2 = {
  oldCommands: M2.old_tamil!, stems: M4.stem_changes!, everyday: M7.everyday!,
  moods: M1.sentence_types!, polarity: M1.polarity!, trick: M1.quick_question_tip!, commands: M2.categories! as { name_en: string; name_ta: string; rule_en: string; examples: En[] }[],
  calls: M3.transformations!, endings: M4.endings! as { markers: string[]; meaning_en: string; examples: En[] }[],
  describe: M5.sections! as { name_en: string; name_ta: string; rule_en?: string; examples: (En & { category?: string })[] }[],
  helpers: M6.helpers!, nouns: M6.verbal_nouns!, sounds: M6.sound_words!, neutral: M7.common_nouns!, contrast: M7.contrast_examples!,
  joins: M8.patterns! as { pattern_en: string; pattern_ta: string; rule_en?: string; examples: { parts: string; result: string; en?: string; type?: string }[] }[],
};

const TONES: Tone[] = ["red", "blue", "green", "gold", "plum"];
/** before | coloured | after, for each example with a part worth noticing. */
export const PIPED = [
  "முருகன் பாடம் |படித்தான்", "முருகா! |வா", "முருகன் வந்|தானா?", "|ஆ!| முருகா!", "|ஆகா!| இன்று வேலன் எவ்வளவு திறமையுடன் போர் செய்து வெற்றி பெற்றான்!",
  "முருகன் படிக்க|வில்லை", "கோவிந்த|னா?", "கிருஷ்ண|னோ?", "இராம|னே!", "|எந்த| மாடு?",
  "வா|ருங்கள்", "நட|ங்கள்", "உட்கா|ருங்கள்", "சாப்பி|டுங்கள்", "சாப்பி|டாதே", "போ|காதே", "ஓ|டாதே", "பே|சாதே", "போ|காதீர்கள்", "ஈவது விலக்|கேல்", "எண் எழுத்து இக|ழேல்", "ஊக்கமது கைவி|டேல்", "வரு|க", "வா|ழிய",
  "மர|த்தை| வெட்டினான்", "கோட்டை|யைக்| கட்டினான்", "பண|த்தைப்| பெற்றான்", "பொன்|னால்| செய்த மோதிரம்", "வாள் |கொண்டு| வெட்டினான்", "அவ|னுடன்| போனான்",
  "ஏழைக|ளுக்குச்| சோறு போட்டான்", "கூலி|க்கு| வேலை செய்தான்", "வண்டி|யிலிருந்து| இறங்கினான்", "ஊரி|லிருந்து| வந்தான்", "அம்மா|வுடைய| பை", "அவ|னுடைய| புத்தகம்", "எ|னது| வீடு", "மேசை |மேல்| புத்தகம்", "மர|த்தில்", "வீ|ட்டில்", "ஆ|ற்றில்", "ஊ|ரில்| இருந்தான்", "அவ|னிடம்| போனான்", "மர|த்தில்| பறவை", "கை|யில்| மோதிரம்",
  "|வலிமையுள்ள| வேலன்", "|வலிமையற்ற| அரக்கனை", "|எளிதில்| அழித்தான்", "|கருங்|குதிரை", "|செந்|தாமரை", "|வட்டக்|கல்", "|சதுரப்|பலகை", "|புளிக்|குழம்பு", "|புளிச்|சோறு", "|மா|மரம்", "|சாரைப்|பாம்பு",
  "|சாப்பிட்ட| மனிதன்", "|படித்த| பையன்", "|பாடிய| பெண்", "|சாப்பிட்டுப்| போனான்", "பாடம் |படித்து| விளையாடினான்",
  "வந்து|விட்டான்", "முடித்து|விட்டாள்", "அடித்துக்|கொண்டான்", "குத்திக்|கொண்டான்", "ஆகு|தல்", "படித்|தல்", "ஆ|டல்", "படிப்|பு", "பார்|வை", "செல|வு", "கல்|வி", "|கலகல|வென்று சிரித்தாள்", "|சடசட|வென்று மழை பெய்தது", "ஓடை |சலசல|வென்று ஓடியது",
  "வீடு இடிந்|தது", "வீடு இடிந்|தன", "வீடு|கள்| இடிந்தன", "|இரண்டு| வீடு",
];
const show = painter(PIPED);

const QUESTIONS = ["Is it Govindan?", "Could it be Krishnan?", "Raman himself!", "Which cow?"];

/* ---------- Joining ---------- */

export const GLOSS2: Record<string, string> = {
  மண்: "earth, mud", வீடு: "house", பொன்: "gold", மணி: "gem", வேல்: "spear", அழகு: "beauty", பால்: "milk", இனிது: "sweet", கல்: "stone", எறிந்தான்: "he threw",
  நாடு: "country", ஆண்டான்: "he ruled", அறிவு: "knowledge", இல்லை: "no, not there", கதவு: "door", உடைத்தான்: "he broke",
  வாழை: "banana plant", பழம்: "fruit", பலா: "jackfruit tree", காய்: "unripe fruit", புளி: "tamarind", சோறு: "rice", அங்கு: "there", கண்டான்: "he saw", இங்கு: "here", சென்றான்: "he went",
  மரம்: "tree", காடு: "forest", மாடு: "cow or bull", மலை: "mountain", அந்த: "that", பையன்: "boy",
};
/** Joins made wrong on purpose, each by using a rule that does not fit. */
const WRONG_JOINS: Record<string, string[]> = {
  மண்வீடு: ["மண்ணுவீடு", "மண்வ்வீடு"], பொன்மணி: ["பொன்னுமணி", "பொன்ம்மணி"], வேலழகு: ["வேல்லழகு", "வேல்வழகு"], பாலினிது: ["பால்லினிது", "பால்வினிது"],
  கல்லெறிந்தான்: ["கலெறிந்தான்", "கல்வெறிந்தான்"], மண்ணழகு: ["மணழகு", "மண்வழகு"], நாடாண்டான்: ["நாடுவாண்டான்", "நாடுயாண்டான்"], அறிவில்லை: ["அறிவுவில்லை", "அறிவுயில்லை"], கதவுடைத்தான்: ["கதவுவுடைத்தான்", "கதவுயுடைத்தான்"],
  வாழைப்பழம்: ["வாழைபழம்", "வாழைக்பழம்"], பலாக்காய்: ["பலாகாய்", "பலாப்காய்"], புளிச்சோறு: ["புளிசோறு", "புளிக்சோறு"], "அங்குக் கண்டான்": ["அங்குச் கண்டான்", "அங்குப் கண்டான்"], "அங்குச் சென்றான்": ["அங்குக் சென்றான்", "அங்குப் சென்றான்"], "அந்தப் பையன்": ["அந்த பையன்", "அந்தக் பையன்"],
};
export type Join2 = { first: string; second: string; result: string; en: string; wrong: string[]; pattern: string; why: string; short: boolean; parts?: [string, string, string] };
const WHY = ["Nothing changes. Just put them side by side.", "The vowel hops onto the last consonant.", "The உ at the end drops off, and the vowel takes its place.", "Here the hard letter (க, ச, த, ப) that starts the second word is doubled. It happens after words like அந்த and அங்கு, and when a tree or fruit name comes first."];
export const JOINS2: Join2[] = raw2.joins.flatMap((p, k) => p.examples.map((e) => {
  const [first, second] = e.parts.split(" + ");
  const short = e.type === "short_word_doubling";
  const all = letters(e.result), n = letters(first).length - (k === 1 && !short ? 1 : k === 2 ? 1 : 0);
  const parts: [string, string, string] | undefined = k === 0 ? undefined : [all.slice(0, n).join(""), all[n], all.slice(n + 1).join("")];
  return { first, second, result: e.result, en: e.en ?? `${GLOSS2[first]} + ${GLOSS2[second]}`, wrong: WRONG_JOINS[e.result], pattern: p.pattern_en, why: short ? "A short word, so its last consonant doubles first. Then the vowel hops on." : WHY[k], short, parts };
}));

/* ---------- Lessons ---------- */

const words = (ta: string, en: string, tone: Tone, examples: { ta: string; en?: string }[]): Group => ({ ta, en, tone, examples: examples.map(show) });
const byKind = [...new Set(raw2.describe[1].examples.map((e) => e.category!))];

export const MODULES2: Module[] = [
  {
    id: M1.id, order: 1, icon: "💬", en: M1.title_en, ta: M1.title_ta, activity: "mood",
    overview: "You can tell, ask, order or shout! Each one has its own kind of sentence.", rule: "Four types: statement, command, question and exclamation.",
    cards: [
      { title: "The four types", ta: M1.title_ta, rule: "Listen to how each one sounds.", look: "words", groups: raw2.moods.map((m, k) => words(m.type_ta, `${m.type_en}. ${m.rule_en}`, TONES[k % 5], m.examples)) },
      { title: "Yes or no", ta: "", rule: "Positive says it happened. Negative says it did not.", look: "words", groups: [words(raw2.polarity.positive.label_ta, "Positive", "green", [raw2.polarity.positive]), words(raw2.polarity.negative.label_ta, "Negative", "red", [raw2.polarity.negative])] },
      { title: "Small sounds, big change", ta: "வினா", rule: raw2.trick.rule_en, look: "words", groups: [words("", "One name, many feelings", "plum", raw2.trick.examples.map((ta, i) => ({ ta, en: QUESTIONS[i] })))] },
    ],
    tip: "Want to ask? Stretch the end with ஆ: முருகன் வந்தானா?",
  },
  {
    id: M2.id, order: 2, icon: "🙏", en: M2.title_en, ta: M2.title_ta, activity: "command",
    overview: "Talk one way to a friend, and another way to Grandma.", rule: "Change the ending, and a command becomes polite, a “don’t!” or a kind wish.",
    cards: [
      ...raw2.commands.map((c, k) => ({ title: c.name_en, ta: c.name_ta, rule: c.rule_en, look: "words" as const, groups: [words("", "Examples", TONES[k % 5], c.examples)] })),
      { title: raw2.oldCommands.name_en, ta: raw2.oldCommands.name_ta, rule: raw2.oldCommands.rule_en, look: "words", old: true, groups: [words("", "Lines from the poem", "gold", raw2.oldCommands.examples)] },
    ],
    tip: "வருக and வாழிய never change, whoever you say them to.",
  },
  {
    id: M3.id, order: 3, icon: "📣", en: M3.title_en, ta: M3.title_ta, activity: "call", overview: "Calling your older brother? அண்ணன் becomes அண்ணா!", rule: M3.rule_en!,
    cards: [{ title: "Name word → calling word", ta: "விளி", rule: "Each word changes in its own small way.", look: "words", groups: raw2.calls.map((c, k) => ({ ta: `${c.base} → ${c.vocative}`, en: c.en, tone: TONES[k % 5], examples: [{ ta: c.vocative, en: c.change_en }] })) }],
    tip: "அம்மா and தம்பி are the easy ones. They stay the same!",
  },
  {
    id: M4.id, order: 4, icon: "🧲", en: M4.title_en, ta: M4.title_ta, activity: "ending", overview: "English says “in the town”. Tamil sticks “in” onto the end of “town”.", rule: M4.rule_en!,
    cards: [
      { title: raw2.stems.name_en, ta: raw2.stems.name_ta, rule: raw2.stems.rule_en, look: "words", groups: [words("", "Watch the middle", "plum", raw2.stems.examples)] },
      ...raw2.endings.map((e, k) => ({ title: ["The object: -ஐ", "By / With", "To / For", "From", "Whose?", "In / At / To / On"][k], ta: e.markers.join("  "), rule: `${e.meaning_en}.`, look: "words" as const, groups: [words("", "Examples", TONES[k % 5], e.examples)] })),
    ],
    tip: "Say the noun first, then add the little word: ஊர் → ஊரில்.",
  },
  {
    id: M5.id, order: 5, icon: "🎨", en: M5.title_en, ta: M5.title_ta, overview: "Little words in front tell you more: what colour, what shape, or what happened.", rule: raw2.describe[0].rule_en!,
    cards: [
      { title: raw2.describe[0].name_en, ta: raw2.describe[0].name_ta, rule: raw2.describe[0].rule_en!, look: "words", groups: [
        words("", "The whole sentence", "gold", raw2.describe[0].examples),
        words("", "Piece by piece", "red", [{ ta: "வலிமையுள்ள வேலன்", en: "strong Velan" }, { ta: "வலிமையற்ற அரக்கனை", en: "the weak demon" }, { ta: "எளிதில் அழித்தான்", en: "easily destroyed" }]),
      ] },
      { title: raw2.describe[1].name_en, ta: raw2.describe[1].name_ta, rule: "Two words become one. The first part describes the second.", look: "words", groups: byKind.map((kind, k) => words("", kind, TONES[k % 5], raw2.describe[1].examples.filter((e) => e.category === kind))) },
      ...raw2.describe.slice(2).map((d, k) => ({ title: ["Action before a noun", "Action before an action"][k], ta: d.name_ta, rule: d.rule_en!, look: "words" as const, groups: [words("", "Examples", TONES[k + 2], d.examples)] })),
    ],
    tip: "படித்த waits for a noun. படித்து waits for another action.",
  },
  {
    id: M6.id, order: 6, icon: "🥁", en: M6.title_en, ta: M6.title_ta, overview: "Helper verbs finish an action. Other endings turn it into a name. And some words just sound fun!", rule: "Look at the end of the word. That is where the helper sits.",
    cards: [
      { title: "Helper verbs", ta: "துணைவினை", rule: "They add a little extra meaning to the action.", look: "words", groups: raw2.helpers.map((h, k) => words(h.marker, h.meaning_en, TONES[k % 5], h.examples)) },
      { title: "Action nouns", ta: raw2.nouns.name_ta, rule: raw2.nouns.rule_en, look: "words", groups: [words("", "Actions as names", "green", raw2.nouns.examples)] },
      { title: "Fun sound words", ta: raw2.sounds.name_ta, rule: raw2.sounds.rule_en, look: "words", groups: [words("", "Say them aloud!", "plum", raw2.sounds.examples)] },
    ],
    tip: "Rain goes சடசட. A stream goes சலசல. Laughter goes கலகல.",
  },
  {
    id: M7.id, order: 7, icon: "🔍", en: M7.title_en, ta: M7.title_ta, activity: "count", overview: "வீடு can be one house or many houses. How do you know? Be a detective!", rule: M7.rule_en!,
    cards: [
      { title: "Look at the end", ta: "", rule: "-து means one. -அன means many.", look: "words", groups: raw2.contrast.map((c, k) => words("", c.number === "singular" ? "One" : "Many", TONES[k % 5], [c])) },
      { title: "Words for one or many", ta: M7.title_ta, rule: "The noun itself does not change.", look: "words", groups: [words("", "Common nouns", "green", raw2.neutral.map((ta) => ({ ta, en: GLOSS2[ta] })))] },
      { title: raw2.everyday.name_en, ta: "", rule: raw2.everyday.rule_en, look: "words", groups: [words("", "Everyday ways", "blue", raw2.everyday.examples)] },
    ],
    tip: "No -கள் on the noun? The verb has the clue.",
  },
  {
    id: M8.id, order: 8, icon: "🧩", en: M8.title_en, ta: M8.title_ta, activity: "arcade", overview: "Everyday words love to join up. There are four easy ways.", rule: "Look at how the first word ends and how the second word begins.",
    cards: raw2.joins.map((p, k) => ({
      title: p.pattern_en, ta: p.pattern_ta, rule: p.rule_en ?? WHY[k], look: "words" as const,
      groups: (k === 1 ? [false, true] : [null]).map((short, i) => ({ ta: "", en: short === null ? "Examples" : short ? "Short word: double it first" : "The vowel hops on", tone: TONES[(k + i * 2) % 5], examples: JOINS2.filter((j) => j.pattern === p.pattern_en && (short === null || j.short === short)).map((j) => ({ ta: j.result, parts: j.parts, en: `${j.first} + ${j.second}  (${j.en})` })) })),
    })),
    tip: "In Level 1, short தெரு kept its உ. Longer words like நாடு drop it: நாடு + ஆண்டான் = நாடாண்டான்.",
  },
];

/* ---------- Games ---------- */

export const MOODS = raw2.moods.map((m, k) => ({ ...m, icon: ["💬", "📣", "❓", "😮"][k], tone: TONES[k % 5], examples: m.examples.map(show) }));

/** The four ways to speak, starting from “come”. */
export const COMMANDS = raw2.commands.map((c, k) => ({
  ...c, label: ["Casual", "Respectful", "Don’t!", "Polite wish"][k], icon: ["🧒", "👵", "🚫", "🌸"][k], who: ["Say it to one friend", "Say it to an elder, or to many people", "Say it to stop someone", "Say it to welcome or bless anyone"][k],
  tone: TONES[k % 5], start: Math.max(0, c.examples.findIndex((e) => ["வா", "வாருங்கள்", "சாப்பிடாதே", "வருக"].includes(e.ta))), examples: c.examples.map(show),
}));

const FACES: Record<string, string> = { அம்மா: "👩", முருகன்: "🧑", அண்ணன்: "👦", மகன்: "👶", அரசன்: "🤴", தம்பி: "🧒" };
/** The wrong picks are the plain noun and someone else's calling word. தம்பா is made up: தம்பி does not follow அண்ணா. */
const CALL_WRONG: Record<string, string[]> = { அம்மா: ["அண்ணா", "தம்பி"], முருகன்: ["முருகன்", "அண்ணா"], அண்ணன்: ["அண்ணன்", "தம்பி"], மகன்: ["மகன்", "அரசே"], அரசன்: ["அரசன்", "மகனே"], தம்பி: ["தம்பா", "அண்ணா"] };
export const CALLS = raw2.calls.map((c) => ({ ...c, face: FACES[c.base], wrong: CALL_WRONG[c.base] }));

export const CHIPS = [{ en: "in", ta: "-இல்" }, { en: "with", ta: "-உடன்" }, { en: "from", ta: "-இருந்து" }, { en: "to", ta: "-கு" }] as const;
const attach = (noun: string, gloss: string, chip: (typeof CHIPS)[number]["en"], ta: string, say: string) => {
  const e = raw2.endings.flatMap((x) => x.examples).find((x) => x.ta === ta)!;
  return { noun, gloss, chip, say, ...show(e), en: e.en };
};
export const ATTACH = [
  attach("ஊர்", "town", "in", "ஊரில் இருந்தான்", "He was ___ the town"),
  attach("அவன்", "him", "with", "அவனுடன் போனான்", "He went ___ him"),
  attach("வண்டி", "cart", "from", "வண்டியிலிருந்து இறங்கினான்", "He got down ___ the cart"),
  attach("ஏழைகள்", "the poor", "to", "ஏழைகளுக்குச் சோறு போட்டான்", "He gave food ___ the poor"),
  attach("மரம்", "tree", "in", "மரத்தில் பறவை", "A bird ___ the tree"),
];

/** One noun, two verbs: only the end tells them apart. */
export const COUNTS = [
  { noun: "வீடு", one: "வீடு இடிந்|தது", many: "வீடு இடிந்|தன", icon: "🏠", en: ["One house collapsed", "Multiple houses collapsed"] },
  { noun: "மாடு", one: "மாடு வந்|தது", many: "மாடு வந்|தன", icon: "🐄", en: ["One cow came", "Many cows came"] },
  { noun: "மரம்", one: "மரம் விழுந்|தது", many: "மரம் விழுந்|தன", icon: "🌳", en: ["One tree fell", "Many trees fell"] },
].flatMap((c) => [false, true].map((many) => {
  const [a, m] = (many ? c.many : c.one).split("|");
  return { noun: c.noun, icon: c.icon, many, ta: a + m, parts: [a, m, ""] as [string, string, string], en: c.en[many ? 1 : 0] };
}));
