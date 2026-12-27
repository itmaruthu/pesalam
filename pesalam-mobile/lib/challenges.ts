import type { LookId } from "./cast.ts";
import type { PlaceId } from "../components/stage/Places";
import { guided } from "./roman.ts";
import { evaluateSpeech, type SpeechEvaluation } from "./speechEval.ts";

/** Three speaking challenges with no script to repeat. */
export type Say = { ta: string; roman: string; en: string };
export type ChallengeId = "paatti" | "race" | "secret";

/* ---------- 1. Talk freely with Paatti ---------- */

export const CHATS_A_DAY = 5;
export const CHAT_TURNS = 8; // The same limit is enforced by the server.

/** Goal ids match firebase/functions/speaking.js, which judges them. */
export type Goal = { id: string; label: string; idea: Say };
export type Mission = { id: string; icon: string; title: string; brief: string; place: PlaceId; open: Say; goals: Goal[] };
export const MISSIONS: Mission[] = guided<Mission[]>([
  {
    id: "beach", icon: "🌊", title: "Let me go to the beach!", place: "thinnai",
    brief: "You want to go to the beach this evening. Paatti worries. Talk her into it.",
    open: { ta: "என்ன கண்ணு, எங்க கிளம்பிட்ட?", roman: "Enna kannu, enga kelambitta?", en: "What is it, dear? Where are you off to?" },
    goals: [
      { id: "ask", label: "Say you want to go to the beach", idea: { ta: "பாட்டி, நான் பீச்சுக்கு போகட்டுமா?", roman: "Paatti, naan beach-ukku pogattuma?", en: "Paatti, may I go to the beach?" } },
      { id: "who", label: "Tell her who is going with you", idea: { ta: "என் ஃப்ரெண்ட்ஸ் கூட போறேன்", roman: "En friends kooda poren", en: "I am going with my friends" } },
      { id: "when", label: "Promise when you will be back", idea: { ta: "ஆறு மணிக்கு வந்துடுவேன்", roman: "Aaru manikku vandhuduven", en: "I will be back at six" } },
    ],
  },
  {
    id: "murukku", icon: "🥨", title: "The murukku secret", place: "dining",
    brief: "Paatti’s murukku recipe is a family secret. Charm it out of her.",
    open: { ta: "வா கண்ணு, சூடா முறுக்கு இருக்கு. சாப்பிடு!", roman: "Vaa kannu, sooda murukku irukku. Saapidu!", en: "Come, dear, there is hot murukku. Eat!" },
    goals: [
      { id: "taste", label: "Tell her how good it is", idea: { ta: "முறுக்கு ரொம்ப நல்லா இருக்கு!", roman: "Murukku romba nalla irukku!", en: "The murukku is very good!" } },
      { id: "ask", label: "Ask how she makes it", idea: { ta: "இத எப்படி செஞ்சீங்க?", roman: "Idha eppadi senjeenga?", en: "How did you make this?" } },
      { id: "help", label: "Offer to help her", idea: { ta: "நான் உங்களுக்கு உதவி பண்றேன்", roman: "Naan ungalukku udhavi panren", en: "I will help you" } },
    ],
  },
  {
    id: "miss", icon: "📞", title: "Cheer Paatti up", place: "call",
    brief: "You are far away and Paatti misses you. Make her smile on the phone.",
    open: { ta: "ஹலோ கண்ணு! உன் குரல் கேட்டு எவ்வளவு நாளாச்சு!", roman: "Hello kannu! Un kural kettu evvalavu naalaachu!", en: "Hello, dear! It has been so long since I heard your voice!" },
    goals: [
      { id: "ask", label: "Ask how she is", idea: { ta: "எப்படி இருக்கீங்க பாட்டி?", roman: "Eppadi irukkeenga Paatti?", en: "How are you, Paatti?" } },
      { id: "news", label: "Tell her something about your day", idea: { ta: "இன்னைக்கு ஸ்கூல்ல விளையாடினேன்", roman: "Innaikku school-la vilaiyaadinen", en: "I played at school today" } },
      { id: "visit", label: "Say you miss her, or will visit", idea: { ta: "சீக்கிரம் உங்கள பாக்க வர்றேன்", roman: "Seekkiram ungala paakka varren", en: "I will come to see you soon" } },
    ],
  },
  {
    id: "fever", icon: "🤒", title: "I don’t feel well", place: "home",
    brief: "You feel ill. Paatti has a remedy, but first she must know what is wrong.",
    open: { ta: "என்ன கண்ணு, முகம் வாடி இருக்கு?", roman: "Enna kannu, mugam vaadi irukku?", en: "What is it, dear? You look tired." },
    goals: [
      { id: "what", label: "Say what is wrong", idea: { ta: "எனக்கு தலை வலிக்குது", roman: "Enakku thalai valikkudhu", en: "I have a headache" } },
      { id: "when", label: "Say since when", idea: { ta: "நேத்துல இருந்து வலிக்குது", roman: "Nethula irundhu valikkudhu", en: "It has hurt since yesterday" } },
      { id: "ate", label: "Tell her what you ate or drank", idea: { ta: "நான் இன்னும் சாப்பிடல", roman: "Naan innum saapidala", en: "I have not eaten yet" } },
    ],
  },
]);

/** How much was said in Tamil, 0 to 100. The recogniser writes English words in English letters. */
export function tamilShare(texts: string[]): number {
  const words = texts.join(" ").split(/[\s,.!?]+/).filter((w) => /\p{L}/u.test(w));
  return words.length ? Math.round((words.filter((w) => /[\u0B80-\u0BFF]/u.test(w)).length / words.length) * 100) : 0;
}

/* ---------- 2. Tongue-twister race ---------- */

/** `variants` are the textbook spellings the recogniser may write for the same spoken words. */
export type Twister = Say & { id: string; icon: string; tip: string; variants: string[] };
export const TWISTERS: Twister[] = guided<Twister[]>([
  { id: "shirt", variants: ["யாரு தச்ச சட்டை எங்க தாத்தா தச்ச சட்டை", "யார் தைச்ச சட்டை எங்க தாத்தா தைச்ச சட்டை"], icon: "👕", ta: "யாரு தச்ச சட்ட எங்க தாத்தா தச்ச சட்ட", roman: "Yaaru thachcha satta enga thaaththaa thachcha satta", en: "Whose stitched shirt? The shirt our grandfather stitched.", tip: "ச்ச is a sharp ‘ch’, ட்ட is a hard ‘t’ with the tongue curled back." },
  { id: "baby", variants: ["பச்சை குழந்தை வாழைப்பழத்துக்கு விம்மி விம்மி அழுதுச்சு", "பச்சை குழந்தை வாழைப்பழத்துக்கு விம்மி விம்மி அழுதது"], icon: "🍌", ta: "பச்ச குழந்தை வாழைப்பழத்துக்கு விம்மி விம்மி அழுதுச்சு", roman: "Pachcha kuzhandhai vaazhaippazhaththukku vimmi vimmi azhudhuchu", en: "The little baby sobbed and sobbed for a banana.", tip: "Every ழ curls the tongue back without touching the roof of the mouth." },
  { id: "banana", variants: ["ஏழைக் கிழவன் வாழைப்பழத் தோல் வழுக்கி விழுந்தான்"], icon: "🧓", ta: "ஏழை கிழவன் வாழைப்பழ தோல் வழுக்கி விழுந்தான்", roman: "Ezhai kizhavan vaazhaippazha thol vazhukki vizhundhaan", en: "The poor old man slipped on a banana skin and fell.", tip: "Six ழ in one line. Keep each one soft." },
  { id: "fox", variants: ["ஓடுற நரியில ஒரு நரி கிழ நரி கிழ நரி முதுகுல ஒரு பிடி நரை முடி", "ஓடுற நரியில ஒரு நரி கிழட்டு நரி கிழட்டு நரி முதுகுல ஒரு பிடி நரை முடி"], icon: "🦊", ta: "ஓடுற நரியில ஒரு நரி கிழ நரி கிழ நரி முதுகுல ஒரு பிடி நர முடி", roman: "Odura nariyila oru nari kizha nari kizha nari mudhugula oru pidi nara mudi", en: "Of the running foxes one is an old fox; on the old fox’s back is a fistful of grey hair.", tip: "Do not let நரி (fox) turn into நர (grey)." },
  { id: "wave", variants: ["கடலோரத்தில அலை உருளுது பிரளுது தத்தளிக்குது தாளம் போடுது", "கடலோரத்தில் அலை உருளுது புரளுது தத்தளிக்குது தாளம் போடுது"], icon: "🌊", ta: "கடலோரத்துல அலை உருளுது பிரளுது தத்தளிக்குது தாளம் போடுது", roman: "Kadalorathula alai uruludhu piraludhu thaththalikkudhu thaalam podudhu", en: "On the shore the wave rolls, tumbles, struggles and beats a rhythm.", tip: "Let ளு roll into து, like the wave itself." },
]);

export type Timed = { text: string; start: number | null; end: number | null };
export type Medal = "gold" | "silver" | "bronze";
export type Run = { ev: SpeechEvaluation; seconds: number | null; speed: number | null; pauseAfter: string | null; medal: Medal | null };

/** Tamil letters you can hear as a beat: a consonant with a dot on top does not count. */
export const beats = (ta: string) => (ta.match(/[அ-ஔக-ஹ](?!்)/gu) ?? []).length;
const GOLD = 6, SILVER = 4.5; // Beats a second.
export const goldTime = (t: Say) => Math.round((beats(t.ta) / GOLD) * 10) / 10;

/** Judges one run. No medal without the words, however fast it was. */
export function judgeRun(t: Twister, transcript: string, words: Timed[]): Run {
  const ev = evaluateSpeech(transcript, t);
  const timed = words.filter((w): w is { text: string; start: number; end: number } => w.start !== null && w.end !== null && w.end >= w.start);
  const seconds = timed.length > 1 ? Math.round((timed[timed.length - 1].end - timed[0].start) * 10) / 10 : null;
  if (!seconds || seconds <= 0) return { ev, seconds: null, speed: null, pauseAfter: null, medal: ev.passed ? "bronze" : null };
  const speed = Math.round((beats(t.ta) / seconds) * 10) / 10;
  let pauseAfter: string | null = null, longest = 0.5;
  for (let i = 1; i < timed.length; i++) {
    const gap = timed[i].start - timed[i - 1].end;
    if (gap > longest) { longest = gap; pauseAfter = timed[i - 1].text; }
  }
  const medal = !ev.passed ? null : ev.tier === "exact" && speed >= GOLD ? "gold" : speed >= SILVER ? "silver" : "bronze";
  return { ev, seconds, speed, pauseAfter, medal };
}

/* ---------- 3. Kili's secret message ---------- */

export type Secret = Say & { id: string };
export type Scroll = { id: string; icon: string; title: string; place: PlaceId; them: LookId; who: string; secrets: Secret[] };
export const SCROLLS: Scroll[] = guided<Scroll[]>([
  {
    id: "home", icon: "🏠", title: "Messages home", place: "thinnai", them: "amma", who: "Amma", secrets: [
      { id: "hungry", en: "I am hungry.", ta: "எனக்கு பசிக்குது", roman: "Enakku pasikkudhu" },
      { id: "rain", en: "It is raining here.", ta: "இங்க மழை பெய்யுது", roman: "Inga mazhai peyyudhu" },
      { id: "umbrella", en: "Where is my umbrella?", ta: "என் குடை எங்க?", roman: "En kudai enga?" },
      { id: "tomorrow", en: "I will come tomorrow morning.", ta: "நாளைக்கு காலையில வர்றேன்", roman: "Naalaikku kaalaiyila varren" },
    ],
  },
  {
    id: "market", icon: "🧺", title: "Across the market", place: "market", them: "neighbour", who: "The neighbour", secrets: [
      { id: "mango", en: "The mangoes are very sweet.", ta: "மாம்பழம் ரொம்ப இனிப்பா இருக்கு", roman: "Maambazham romba inippa irukku" },
      { id: "water", en: "Please give me some water.", ta: "கொஞ்சம் தண்ணி குடுங்க", roman: "Konjam thanni kudunga" },
      { id: "costly", en: "This shop is too expensive.", ta: "இந்த கடையில விலை ரொம்ப அதிகம்", roman: "Indha kadaiyila vilai romba adhigam" },
      { id: "flowers", en: "Buy flowers for Paatti.", ta: "பாட்டிக்கு பூ வாங்குங்க", roman: "Paattikku poo vaangunga" },
    ],
  },
  {
    id: "road", icon: "🚌", title: "Trouble on the road", place: "bus", them: "arun", who: "Arun", secrets: [
      { id: "bus", en: "The bus has already left.", ta: "பஸ் போயிடுச்சு", roman: "Bus poyiduchu" },
      { id: "key", en: "I lost my key.", ta: "என் சாவி தொலஞ்சு போச்சு", roman: "En saavi tholanju pochu" },
      { id: "wait", en: "Wait for me near the temple.", ta: "கோயில் பக்கத்துல எனக்காக காத்திருங்க", roman: "Koyil pakkathula enakkaaga kaathirunga" },
      { id: "amma", en: "Don’t tell Amma.", ta: "அம்மா கிட்ட சொல்லாதீங்க", roman: "Amma kitta sollaadheenga" },
    ],
  },
]);
export const MATCH = 0.6; // How sure the judge must be that the meaning is the same.
/** Speaking English would pass the meaning check, so at least half must be Tamil. */
export const isTamilEnough = (transcript: string) => tamilShare([transcript]) >= 50;

/* ---------- What is remembered ---------- */

export type Challenges = { won: string[]; best: Record<string, number>; chats: { day: string; count: number } };
export const noChallenges = (): Challenges => ({ won: [], best: {}, chats: { day: "", count: 0 } });
const IDS = new Set([...MISSIONS.map((m) => `paatti:${m.id}`), ...TWISTERS.map((t) => `race:${t.id}`), ...SCROLLS.map((x) => `secret:${x.id}`)]);
export function loadChallenges(raw: unknown): Challenges {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Challenges>;
  const best = r.best && typeof r.best === "object" ? r.best : {};
  return {
    won: Array.isArray(r.won) ? [...new Set(r.won.filter((id) => IDS.has(id)))] : [],
    best: Object.fromEntries(Object.entries(best).filter(([id, s]) => TWISTERS.some((t) => t.id === id) && typeof s === "number" && s > 0)),
    chats: { day: typeof r.chats?.day === "string" ? r.chats.day : "", count: typeof r.chats?.count === "number" ? Math.max(0, r.chats.count) : 0 },
  };
}
export const chatsLeft = (c: Challenges, today: string) => Math.max(0, CHATS_A_DAY - (c.chats.day === today ? c.chats.count : 0));
export const countChat = (c: Challenges, today: string): Challenges => ({ ...c, chats: { day: today, count: c.chats.day === today ? c.chats.count + 1 : 1 } });
/** The best time only ever gets faster. */
export const keepBest = (c: Challenges, id: string, seconds: number): Challenges =>
  c.best[id] && c.best[id] <= seconds ? c : { ...c, best: { ...c.best, [id]: seconds } };
