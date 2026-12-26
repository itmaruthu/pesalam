import { coins, daysBetween, type ProgressState } from "./progress.ts";

/**
 * Sangam Bank. Two kinds of money, so that a learner who has spent the day's
 * travel money can still enjoy what they have earned:
 * - the purse (படி, "padi"): given fresh every day, pays for lessons, never piles up
 * - savings: earned by finishing lessons, spent in the shop
 * Both are counted in kaasu (காசு), an old Tamil word for coin. It is play money only.
 */
export const DAILY_PADI = 100;
export const LESSON_FEE = 20;
export const REWARD = { lesson: 40, replay: 5, land: 100 } as const;

export type Bank = {
  purse: number;
  purseDate: string;
  paid: string[]; // lessons paid for and not finished yet
  earned: number;
  spent: number;
  owned: string[];
  book: { date: string; what: string; amount: number }[];
};

export type Item = { id: string; icon: string; ta: string; name: string; price: number; about: string; kind: "help" | "treasure" };
export const SHOP: Item[] = [
  { id: "meal", icon: "🍱", ta: "கட்டுச்சோறு", name: "Travel meal", price: 60, kind: "help", about: "Packed rice for the road. Pays for one more lesson today." },
  { id: "oil", icon: "🪔", ta: "விளக்கெண்ணெய்", name: "Lamp oil", price: 80, kind: "help", about: "Keeps your streak lamp burning for one missed day. Hold up to 3." },
  { id: "pot", icon: "🏺", ta: "பானை", name: "Keezhadi pot", price: 80, kind: "treasure", about: "Potters at Keezhadi scratched names in Tamil letters on pots like this." },
  { id: "salt", icon: "🧂", ta: "உப்பு", name: "Salt of the shore", price: 60, kind: "treasure", about: "Salt makers called umanar carried salt inland in carts, says Sangam poetry." },
  { id: "drum", icon: "🥁", ta: "முரசு", name: "Royal drum", price: 150, kind: "treasure", about: "A king’s murasu was so honoured that it had its own bed." },
  { id: "pearls", icon: "📿", ta: "முத்து", name: "Korkai pearls", price: 200, kind: "treasure", about: "Pearls from the Pandya port of Korkai were famous across the seas." },
  { id: "yazh", icon: "🎶", ta: "யாழ்", name: "Yazh", price: 250, kind: "treasure", about: "The harp of the old Tamil bards, named with the letter ழ." },
  { id: "silk", icon: "🧣", ta: "பட்டு", name: "Silk robe", price: 300, kind: "treasure", about: "Kanchipuram weavers are still famous for their silk." },
  { id: "ship", icon: "⛵", ta: "கப்பல்", name: "Chola ship", price: 400, kind: "treasure", about: "Rajendra Cholan’s fleet sailed to Southeast Asia about a thousand years ago." },
  { id: "elephant", icon: "🐘", ta: "யானை", name: "Royal elephant", price: 500, kind: "treasure", about: "Sangam poems praise kings by the strength of their elephants." },
];

export const emptyBank = (): Bank => ({ purse: 0, purseDate: "", paid: [], earned: 0, spent: 0, owned: [], book: [] });

const count = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.round(v)) : 0);
const strings = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string"))] : []);
export function loadBank(raw: unknown): Bank {
  const b = (raw && typeof raw === "object" ? raw : {}) as Partial<Bank>;
  return {
    purse: Math.min(DAILY_PADI * 10, count(b.purse)),
    purseDate: typeof b.purseDate === "string" ? b.purseDate : "",
    paid: strings(b.paid),
    earned: count(b.earned),
    spent: count(b.spent),
    owned: strings(b.owned).filter((id) => SHOP.some((i) => i.id === id && i.kind === "treasure")),
    book: Array.isArray(b.book) ? b.book.filter((e) => typeof e?.what === "string" && typeof e?.amount === "number").slice(0, 20) : [],
  };
}

const write = (bank: Bank, date: string, what: string, amount: number): Bank["book"] =>
  [{ date, what, amount }, ...bank.book].slice(0, 20);
const withBank = (state: ProgressState, patch: Partial<Bank>): ProgressState => ({ ...state, bank: { ...state.bank, ...patch } });

/** Fills the purse once a day. Yesterday's leftover does not carry over. */
export function openPurse(state: ProgressState, today: string): ProgressState {
  const b = state.bank;
  // A date slightly ahead means the clock went back (or the learner flew west): no second padi.
  // A date far ahead was a wrong clock, and must not lock the learner out.
  if (b.purseDate && b.purseDate >= today && daysBetween(today, b.purseDate) <= 1) return state;
  return withBank(state, { purse: DAILY_PADI, purseDate: today, book: write(b, today, "Daily padi", DAILY_PADI) });
}

/** Lessons already paid for can be reopened free, so leaving early never costs twice. */
export const canStart = (state: ProgressState, node: string) =>
  state.bank.paid.includes(node) || state.bank.purse >= LESSON_FEE;

export function payForLesson(state: ProgressState, node: string, today: string): ProgressState {
  const b = state.bank;
  if (b.paid.includes(node) || b.purse < LESSON_FEE) return state;
  return withBank(state, { purse: b.purse - LESSON_FEE, paid: [...b.paid, node], book: write(b, today, "Lesson fee", -LESSON_FEE) });
}

/** Pays the reward and closes the paid lesson. Repeats earn a little; first finishes earn a lot. */
export function rewardLesson(state: ProgressState, node: string, firstTime: boolean, today: string): ProgressState {
  const b = state.bank;
  const amount = firstTime ? REWARD.lesson : REWARD.replay;
  return withBank(state, {
    paid: b.paid.filter((n) => n !== node), earned: b.earned + amount,
    book: write(b, today, firstTime ? "Lesson reward" : "Practice reward", amount),
  });
}

/** Completes a land once: its word, its reward and one avatar change. */
export function finishLand(state: ProgressState, id: string, name: string, today: string): ProgressState {
  if (state.scrolls.includes(id)) return state;
  const b = state.bank;
  return {
    ...withBank(state, { earned: b.earned + REWARD.land, book: write(b, today, `${name} complete`, REWARD.land) }),
    scrolls: [...state.scrolls, id],
  };
}

/** Why something cannot be bought, or an empty string if it can. */
export function whyNot(state: ProgressState, item: Item): string {
  if (state.bank.owned.includes(item.id)) return "Yours";
  if (item.id === "oil" && state.streakFreezes >= 3) return "Lamp full";
  const short = item.price - coins(state);
  return short > 0 ? `${short} more to go` : "";
}

export function buy(state: ProgressState, id: string, today: string): ProgressState {
  const item = SHOP.find((i) => i.id === id);
  if (!item || whyNot(state, item)) return state;
  const b = state.bank;
  const next = withBank(state, {
    spent: b.spent + item.price,
    purse: id === "meal" ? b.purse + LESSON_FEE : b.purse,
    owned: item.kind === "treasure" ? [...b.owned, id] : b.owned,
    book: write(b, today, item.name, -item.price),
  });
  return id === "oil" ? { ...next, streakFreezes: state.streakFreezes + 1 } : next;
}

/** The first choice is free. After that, each completed land gives one change. */
export const avatarChanges = (state: ProgressState) =>
  state.avatar.id ? Math.max(0, state.scrolls.length - state.avatar.changes) : 1;
export function wearAvatar(state: ProgressState, id: string): ProgressState {
  if (id === state.avatar.id || !avatarChanges(state)) return state;
  return { ...state, avatar: { id, changes: state.avatar.changes + (state.avatar.id ? 1 : 0) } };
}
