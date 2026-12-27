/** “Beat & Stretch”: the 12 vowels as five twin pairs and two long heroes, with the learner's own word list. */
export type VowelWord = { ta: string; en: string; icon: string; /** Read in books, rarely said. */ book?: boolean; /** What people say at home instead. */ home?: string };
export type Vowel = { letter: string; beats: 1 | 2; words: VowelWord[] }; // The first word is on the lesson card; the other four are for the games.
export type Pair = { short: Vowel; long: Vowel; hook: string };
export type Hero = { vowel: Vowel; hook: string };

const w = (icon: string, ta: string, en: string, more: Partial<VowelWord> = {}): VowelWord => ({ ta, en, icon, ...more });
const v = (letter: string, beats: 1 | 2, ...words: VowelWord[]): Vowel => ({ letter, beats, words });
const book = { book: true };

export const PAIRS: Pair[] = [
  { hook: "ஆ is அ with a curled tail, dragging out the sound.",
    short: v("அ", 1, w("👩", "அம்மா", "Mom"), w("👨", "அப்பா", "Dad"), w("🐿️", "அணில்", "Squirrel"), w("🍚", "அரிசி", "Rice"), w("❤️", "அன்பு", "Love")),
    long: v("ஆ", 2, w("🐐", "ஆடு", "Goat"), w("🐢", "ஆமை", "Turtle"), w("🌊", "ஆறு", "River / Six"), w("🦉", "ஆந்தை", "Owl"), w("🌳", "ஆலமரம்", "Banyan tree")) },
  { hook: "ஈ looks like a buzzing fly’s wings. Hold it: “eeee!”",
    short: v("இ", 1, w("🍃", "இலை", "Leaf"), w("🍽️", "இட்லி", "Idli"), w("🍬", "இனிப்பு", "Sweet"), w("⛈️", "இடி", "Thunder"), w("🌙", "இரவு", "Night")),
    long: v("ஈ", 2, w("🪰", "ஈ", "Housefly"), w("🔱", "ஈட்டி", "Spear"), w("💧", "ஈரம்", "Wetness"), w("🌴", "ஈச்சமரம்", "Date palm"), w("🤲", "ஈகை", "Generosity", book)) },
  { hook: "ஊ adds a seat on top (ள), like swinging long on an ஊஞ்சல்.",
    short: v("உ", 1, w("🧂", "உப்பு", "Salt"), w("🍛", "உணவு", "Food"), w("🌍", "உலகம்", "World"), w("👄", "உதடு", "Lip"), w("👕", "உடை", "Clothes")),
    long: v("ஊ", 2, w("🛝", "ஊஞ்சல்", "Swing"), w("🪡", "ஊசி", "Needle"), w("🏘️", "ஊர்", "Town / Village"), w("🫙", "ஊறுகாய்", "Pickle"), w("🟣", "ஊதா", "Purple")) },
  { hook: "ஏ drops a long leg straight down, like a tall ladder.",
    short: v("எ", 1, w("🐭", "எலி", "Mouse"), w("🐜", "எறும்பு", "Ant"), w("🍋", "எலுமிச்சை", "Lemon"), w("8️⃣", "எட்டு", "Eight"), w("🛢️", "எண்ணெய்", "Oil")),
    long: v("ஏ", 2, w("🪜", "ஏணி", "Ladder"), w("🏞️", "ஏரி", "Lake"), w("7️⃣", "ஏழு", "Seven"), w("🌿", "ஏலக்காய்", "Cardamom"), w("🐂", "ஏர்", "Plough")) },
  { hook: "ஓ adds a wave loop at the bottom, like a boat on water.",
    short: v("ஒ", 1, w("1️⃣", "ஒன்று", "One", { home: "ஒண்ணு" }), w("🐪", "ஒட்டகம்", "Camel"), w("🔔", "ஒலி", "Sound"), w("💡", "ஒளி", "Light"), w("9️⃣", "ஒன்பது", "Nine", { home: "ஒம்பது" })),
    long: v("ஓ", 2, w("🚣", "ஓடம்", "Boat"), w("🐺", "ஓநாய்", "Wolf"), w("🏃", "ஓட்டம்", "Running"), w("📜", "ஓலை", "Palm leaf"), w("🎨", "ஓவியம்", "Painting")) },
];
export const HEROES: Hero[] = [
  { hook: "A wavy shape with no short twin. Always 2 beats.",
    vowel: v("ஐ", 2, w("5️⃣", "ஐந்து", "Five", { home: "அஞ்சு" }), w("🎯", "ஐம்பது", "Fifty", { home: "அம்பது" }), w("🤔", "ஐயம்", "Doubt", { book: true, home: "சந்தேகம்" }), w("🖐️", "ஐவர்", "Five people", { book: true, home: "அஞ்சு பேர்" }), w("📅", "ஐப்பசி", "Tamil month (Oct–Nov)")) },
  { hook: "ஒ and ள standing together. Always 2 beats.",
    vowel: v("ஔ", 2, w("👵", "ஔவையார்", "Poetess Avvaiyar"), w("💊", "ஔடதம்", "Medicine", { book: true, home: "மருந்து" }), w("😒", "ஔவியம்", "Jealousy", { book: true, home: "பொறாமை" }), w("🪔", "ஔவை", "Avvai"), w("🎁", "ஔதாரியம்", "Generosity", book)) },
];
export const VOWELS: Vowel[] = [...PAIRS.flatMap((x) => [x.short, x.long]), ...HEROES.map((h) => h.vowel)];
export const VOWEL_RULE = "5 vowels are short: 1 beat. 7 vowels are long: 2 beats.";
export const SHORT = "Short · 1 beat", LONG = "Long · 2 beats";
export const lengthName = (x: Vowel) => (x.beats === 1 ? SHORT : LONG);
export const pairOf = (letter: string) => PAIRS.find((x) => x.short.letter === letter || x.long.letter === letter);

/* ---------- The five games. `run` counts finished paths, so each visit brings the next set of words. ---------- */

type Rng = () => number;
function mix<T>(list: readonly T[], rng: Rng): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
type Pick = { key: string; answer: string; options: string[]; hint: string };

/** One sound from every pair, never all short or all long, and one hero. */
export function earRounds(rng: Rng = Math.random): (Pick & { vowel: Vowel })[] {
  const sides = mix([1, 1, 2, 2, rng() < 0.5 ? 1 : 2], rng);
  const picked = [...PAIRS.map((x, i) => (sides[i] === 1 ? x.short : x.long)), HEROES[Math.floor(rng() * 2)].vowel];
  return mix(picked, rng).map((vowel) => ({
    vowel, key: vowel.letter, answer: lengthName(vowel), options: [SHORT, LONG],
    hint: pairOf(vowel.letter) ? "Listen: first the short one, then the long one. Now try again." : "This one has no short twin. Listen to it stretch, then try again.",
  }));
}

/** On the first visit these use their lesson word, as a warm-up. */
const WARM_UP = ["அ", "ஆ", "இ", "ஏ", "ஓ"];
export const practiceWord = (x: Vowel, i: number, run: number) => (run === 0 && WARM_UP.includes(x.letter) ? x.words[0] : x.words[1 + ((run + i) % 4)]);
/** All 12 vowels, one missing first letter each. The twin is always among the choices. */
export function builderRounds(run: number, rng: Rng = Math.random): (Pick & { vowel: Vowel; word: VowelWord })[] {
  return mix(VOWELS.map((vowel, i) => {
    const word = practiceWord(vowel, i, run), pair = pairOf(vowel.letter);
    const twin = pair ? (pair.short === vowel ? pair.long : pair.short).letter : HEROES.find((h) => h.vowel !== vowel)!.vowel.letter;
    const other = mix(VOWELS.filter((x) => x !== vowel && x.letter !== twin), rng)[0].letter;
    return { vowel, word, key: word.ta, answer: vowel.letter, options: mix([vowel.letter, twin, other], rng), hint: `Listen to the word. Is the first sound short or long?` };
  }), rng);
}

/** Five short vowels looking for their twins, then the curveball. */
export function twinRounds(rng: Rng = Math.random): (Pick & { ask: string; show: string })[] {
  const longs = VOWELS.filter((x) => x.beats === 2).map((x) => x.letter), hero = HEROES[Math.floor(rng() * 2)].vowel.letter;
  const twins = PAIRS.map((x) => ({
    key: x.short.letter, show: x.short.letter, ask: "Which one is its long twin?", answer: x.long.letter, hint: x.hook,
    options: mix([x.long.letter, ...mix(longs.filter((l) => l !== x.long.letter), rng).slice(0, 2)], rng),
  }));
  return [...mix(twins, rng), {
    key: "solo", show: "🦸", ask: "Curveball! Which vowel has NO short twin?", answer: hero, hint: "Look for one of the two solo heroes.",
    options: mix([hero, ...mix(PAIRS.map((x) => x.long.letter), rng).slice(0, 2)], rng),
  }];
}
export const bucketLetters = (rng: Rng = Math.random) => mix(VOWELS, rng);
export const ECHO = ["அ", "எ", "ஒ"].map((l) => pairOf(l)!);
