import type { HomeLanguage } from "./progress.ts";
import { HINDI_HOME } from "./hindiHome.ts";
import { TELUGU_HOME } from "./teluguHome.ts";
import { KANNADA_HOME } from "./kannadaHome.ts";
import { MALAYALAM_HOME } from "./malayalamHome.ts";

export type Match = [tamil: string, home: string];
export type Card = {
  id: string; kind: "bridge" | "trap"; icon: string; title: string;
  /** Said aloud by Kili too, so it has no Tamil letters. */ tell: string;
  /** Word by word, one under the other. */ rows: Match[][];
  /** The parts of a row are said and joined as one word. */ joined?: boolean;
  ask: string; show: string; options: string[]; answer: string; why: string;
};
type Choice = [title: string, text: string];
/** The fixed words on the screens made for learners of this language. */
export type HomeUi = {
  question: string; mine: string; from: string; showLetters: string;
  bridges: Choice; vowels: Choice; islands: Choice; letters: Choice; adventure: Choice; quiz: Choice; visit: Choice;
  alphabet: string; talk: string; covered: string; again: string; fresh: string;
  known: string; careful: string; differs: string; speak: string; bravo: string; next: string; finish: string; notYet: string;
  joined: string; recap: string; reward: string; back: string; hear: string; hearLabel: string; noVoice: string;
  step: string; listen: string; pick: string;
};
/** Everything the app needs to teach Tamil from one language. */
export type Home = {
  id: Exclude<HomeLanguage, "en">;
  /** In its own script. */ name: string;
  /** For Kili’s voice. */ voice: string;
  t: (en: string) => string;
  sound: (ta: string, roman?: string) => string;
  key: string; letterSounds: string;
  ui: HomeUi; cards: Card[]; say: { ta: string; en: string; icon: string }[];
  /** How each vowel pair compares with this language, by its short letter. The two heroes share one note. `aloud` is for Kili’s voice. */
  notes: Record<string, { easy: boolean; say: string; aloud: string }>;
};
export const HOMES: Record<Exclude<HomeLanguage, "en">, Home> = { hi: HINDI_HOME, te: TELUGU_HOME, kn: KANNADA_HOME, ml: MALAYALAM_HOME };
export const homeOf = (id: HomeLanguage): Home | undefined => (id === "en" ? undefined : HOMES[id]);
