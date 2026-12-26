/** Who appears in the scenes and how they are drawn. One body plan, dressed differently. */
export type Look = {
  skin: string; hair: "bun" | "braid" | "short" | "bald" | "boy" | "cap" | "turban"; hairColor: string;
  wear: "saree" | "veshti" | "shirt" | "kurti" | "coat"; top: string; low: string; trim: string;
  size: number; stoop?: number;
  glasses?: boolean; bindi?: boolean; moustache?: boolean; beard?: boolean; jasmine?: boolean; vibhuti?: boolean; bag?: string; towel?: string; wrinkles?: boolean;
};
const woman = { skin: "#B9794F", hair: "braid", hairColor: "#1F1410", wear: "saree", size: 0.98, bindi: true } as const;
const man = { skin: "#A5683F", hair: "short", hairColor: "#1B1411", wear: "shirt", size: 1.02 } as const;
const cast = <T extends Record<string, Look>>(c: T): T => c;

export const CAST = cast({
  kid: { skin: "#B5754A", hair: "boy", hairColor: "#1B1310", wear: "shirt", top: "#F2A918", low: "#2A5487", trim: "#9E2135", size: 0.8, bag: "#9E2135" },
  paatti: { skin: "#B47A52", hair: "bun", hairColor: "#E9E4DC", wear: "saree", top: "#6E1322", low: "#9E2135", trim: "#F2A918", size: 0.92, stoop: 5, glasses: true, bindi: true, wrinkles: true },
  amma: { ...woman, top: "#105452", low: "#1B8A84", trim: "#F2C14E", jasmine: true },
  priya: { ...woman, wear: "kurti", top: "#D9577A", low: "#4B2660", trim: "#FFD9A0", jasmine: true },
  neighbour: { ...woman, top: "#7A4A0C", low: "#E08B2C", trim: "#7A1F3A" },
  arun: { ...man, top: "#2B8A54", low: "#33415C", trim: "#E2F6E9" },
  seller: { ...man, wear: "veshti", top: "#E9D7B0", low: "#F7F1E3", trim: "#2B8A54", hair: "turban", moustache: true, towel: "#C14327" },
  shopgirl: { ...woman, wear: "kurti", top: "#2A5487", low: "#1A2C48", trim: "#F2A918" },
  shopkeeper: { ...man, wear: "veshti", top: "#FFFFFF", low: "#F7F1E3", trim: "#9E2135", moustache: true, vibhuti: true, glasses: true },
  driver: { ...man, top: "#C49A4A", low: "#A57C31", trim: "#6E4E14", moustache: true, towel: "#9E2135" },
  conductor: { ...man, top: "#B98C4C", low: "#8D6932", trim: "#5C3F12", moustache: true, bag: "#3B2A1C" },
  clerk: { ...woman, top: "#1A385C", low: "#3E73B4", trim: "#DDE8F6", glasses: true },
  passerby: { ...man, wear: "veshti", top: "#CFE3D2", low: "#FBF7EC", trim: "#2A5487", moustache: true, vibhuti: true },
  waiter: { ...man, top: "#FFFFFF", low: "#2C2320", trim: "#9E2135", moustache: true, towel: "#FFFFFF" },
  teamaster: { ...man, wear: "veshti", top: "#E6B25C", low: "#33506E", trim: "#F7F1E3", hair: "bald", moustache: true, towel: "#D7443A" },
  doctor: { ...woman, wear: "coat", top: "#FFFFFF", low: "#8A5AA6", trim: "#8A5AA6", glasses: true },
  pharmacist: { ...man, wear: "coat", top: "#F4F9FF", low: "#3C4A5E", trim: "#2B8A54", glasses: true },
  appa: { ...man, wear: "veshti", top: "#5C86B8", low: "#F7F1E3", trim: "#9E2135", moustache: true },
  courier: { ...man, top: "#D9572B", low: "#2C2A33", trim: "#FFD28A", hair: "cap", bag: "#2C2A33" },
  athai: { ...woman, top: "#4B2660", low: "#B0307A", trim: "#F2A918", jasmine: true },
});
export type LookId = keyof typeof CAST;

/** Arm angles in degrees: [front shoulder, front elbow, back shoulder, back elbow]. The front arm is the one nearer the other person. */
export type Gesture = "rest" | "listen" | "wave" | "welcome" | "pray" | "offer" | "take" | "sip" | "eat" | "point" | "think" | "tired" | "phone"
  | "laugh" | "count" | "write" | "heart" | "ache" | "show" | "search" | "bless";
export const POSES: Record<Gesture, { arms: [number, number, number, number]; head: number; loop: "none" | "hand" | "nod" | "shake" | "bounce" }> = {
  rest: { arms: [-6, -10, 7, 8], head: 0, loop: "none" },
  listen: { arms: [-10, -26, 9, 14], head: 5, loop: "nod" },
  wave: { arms: [-128, -28, 8, 8], head: -3, loop: "hand" },
  welcome: { arms: [-62, -38, 48, 44], head: 3, loop: "hand" },
  pray: { arms: [-12, 141, 12, -141], head: 9, loop: "nod" },
  offer: { arms: [-54, -34, 8, 12], head: 4, loop: "none" },
  take: { arms: [-48, -40, 8, 12], head: 3, loop: "none" },
  sip: { arms: [-50, -164, 8, 10], head: -7, loop: "none" },
  eat: { arms: [-48, -160, 12, 20], head: 4, loop: "hand" },
  point: { arms: [-84, -8, 8, 10], head: -2, loop: "hand" },
  think: { arms: [-40, -170, 20, -70], head: -8, loop: "none" },
  tired: { arms: [-3, -4, 4, 4], head: 13, loop: "nod" },
  phone: { arms: [-80, -155, 10, 20], head: 7, loop: "nod" },
  laugh: { arms: [-34, -72, 34, 72], head: -9, loop: "bounce" },
  count: { arms: [-38, -128, 8, 10], head: 0, loop: "hand" },
  write: { arms: [-30, -66, 34, -80], head: 14, loop: "hand" },
  heart: { arms: [-8, 131, 8, 10], head: 5, loop: "nod" },
  ache: { arms: [-125, -107, 9, 10], head: 11, loop: "shake" },
  show: { arms: [-72, -48, 10, 12], head: 0, loop: "none" },
  search: { arms: [-42, -60, 42, 60], head: 10, loop: "shake" },
  bless: { arms: [-88, -22, 8, 10], head: 6, loop: "hand" },
};

export type Mood = "calm" | "happy" | "tired" | "worried" | "surprised";
