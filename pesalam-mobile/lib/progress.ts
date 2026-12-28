import { WORLDS } from "./catch.ts";
import { REMEMBER } from "./quizMaker.ts";
import { emptyBank, loadBank, type Bank } from "./bank.ts";
import { CHAPTERS } from "./story.ts";
import { HEROES } from "./heroes.ts";
import { TALKS } from "./talks.ts";
import { loadGrammar, noGrammar, type Grammar } from "./grammar/lessons.ts";
import { loadChallenges, noChallenges, type Challenges } from "./challenges.ts";

export type DialectMode = "spoken" | "formal";
export type TrackFocus = "both" | "pesu" | "ezhuthu";

export type SrsItem = {
  intervalDays: number;
  ease: number;
  reps: number;
  lapses: number;
  nextReviewDate: string; // YYYY-MM-DD
  lastResult: "pass" | "close" | "miss";
};

/** The language the learner already speaks. */
export const HOME_LANGUAGES = ["en", "hi", "te", "kn", "ml"] as const;
export type HomeLanguage = (typeof HOME_LANGUAGES)[number];
export type UserPrefs = {
  home: HomeLanguage;
  /** The learner has picked a language on the first screen. */
  homeChosen: boolean;
  showRoman: boolean;
  dialect: DialectMode;
  track: TrackFocus;
  dailyGoalXp: number;
};

export type ProgressState = {
  version: 2;
  xp: number;
  dailyXp: number;
  streak: number;
  bestStreak: number;
  lastActiveDate: string | null;
  streakFreezes: number;
  confidence: number; // 15..100 non-punitive Agal flame confidence meter
  doneNodes: string[]; // `${unitId}:${phraseIdx}`
  doneUnits: string[]; // unitId[]
  skills: { speak: string[]; write: string[] }; // phrases said and handwritten successfully
  letterStars: string[];
  bank: Bank;
  avatar: { id: string; changes: number }; // historic figure worn, and changes used
  talks: string[]; // daily conversations finished
  challenges: Challenges; // free talks, races and secret messages
  grammar: Grammar; // modules passed, best quiz scores and known flashcards
  bridges: number; // times the bridges and traps were finished
  scrolls: string[]; // lands whose reading scroll is finished
  crossings: number;
  village: Village;
  adventure: { pieces: number; cards: string[] };
  ezhuthu: {
    answeredCorrect: string[]; // question prompts/ids answered correctly at least once
    bestScore: number;
    completedRuns: number;
    /** Questions asked lately, so the next round asks others. */ recent: string[];
  };
  /** The most stars won in each Catch world. */ catchStars: Record<string, number>;
  familyMissions: {
    completedDates: string[];
    notes: string[];
  };
  srs: Record<string, SrsItem>;
  prefs: UserPrefs;
};

export const STORAGE_KEY = "pesalam-progress";

export function localDateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function addDays(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function daysBetween(fromYmd: string, toYmd: string): number {
  const [fy, fm, fd] = fromYmd.split("-").map(Number);
  const [ty, tm, td] = toYmd.split("-").map(Number);
  const a = Date.UTC(fy, fm - 1, fd);
  const b = Date.UTC(ty, tm - 1, td);
  return Math.round((b - a) / 86_400_000);
}

export function createInitialProgress(): ProgressState {
  return {
    version: 2,
    xp: 0,
    dailyXp: 0,
    streak: 0,
    bestStreak: 0,
    lastActiveDate: null,
    streakFreezes: 1,
    confidence: 80,
    doneNodes: [],
    doneUnits: [],
    skills: { speak: [], write: [] },
    letterStars: [],
    bank: emptyBank(),
    avatar: { id: "", changes: 0 },
    talks: [],
    challenges: noChallenges(),
    grammar: noGrammar(),
    bridges: 0,
    scrolls: [],
    crossings: 0,
    village: loadVillage(undefined),
    adventure: { pieces: 0, cards: [] },
    ezhuthu: {
      answeredCorrect: [],
      bestScore: 0,
      completedRuns: 0,
      recent: [],
    },
    catchStars: {},
    familyMissions: {
      completedDates: [],
      notes: [],
    },
    srs: {},
    prefs: {
      home: "en",
      homeChosen: false,
      showRoman: true,
      dialect: "spoken",
      track: "both",
      dailyGoalXp: 30,
    },
  };
}

// Phrases reworded to sound more like real speech. Old saves keep their history under the new wording.
const REWORDED: Record<string, string> = {
  "விமானம் தாமதம்": "ஃப்ளைட் லேட்டா வருது",
  "உங்களை ரொம்ப மிஸ் பண்ணினேன்": "உங்கள ரொம்ப மிஸ் பண்ணேன்",
  "தப்பா பேசினாலும் பரவாயில்லை": "தப்பா பேசுனாலும் பரவால்ல",
};
const reword = (list: string[]) => list.map((t) => REWORDED[t] ?? t);

const stringList = (raw: unknown) =>
  Array.isArray(raw) ? [...new Set(raw.filter((x): x is string => typeof x === "string"))] : [];

/** Migrates legacy v1 ({ xp, hearts, done }) or partial v2 snapshots safely. */
export function migrateProgress(raw: unknown): ProgressState {
  const base = createInitialProgress();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Record<string, unknown>;

  const xp = typeof r.xp === "number" && Number.isFinite(r.xp) ? Math.max(0, r.xp) : 0;
  const legacyDone = Array.isArray(r.done) ? r.done.filter((x): x is string => typeof x === "string") : [];
  const doneUnits = Array.isArray(r.doneUnits)
    ? r.doneUnits.filter((x): x is string => typeof x === "string")
    : legacyDone;
  const doneNodes = Array.isArray(r.doneNodes)
    ? r.doneNodes.filter((x): x is string => typeof x === "string")
    : [];

  const prefsRaw = (r.prefs && typeof r.prefs === "object" ? r.prefs : {}) as Record<string, unknown>;
  const avatar = r.avatar as Partial<ProgressState["avatar"]> | undefined;
  const story = r.adventure as Partial<ProgressState["adventure"]> | undefined;
  const cards = Array.isArray(story?.cards)
    ? story.cards.filter((c) => typeof c === "string" && /^[கஙசஞடணதநபமயரலவழளறன][ாிீுூெேைொோௌ]?$/u.test(c))
    : [];
  const ezRaw = (r.ezhuthu && typeof r.ezhuthu === "object" ? r.ezhuthu : {}) as Record<string, unknown>;
  const famRaw = (r.familyMissions && typeof r.familyMissions === "object" ? r.familyMissions : {}) as Record<string, unknown>;

  return {
    version: 2,
    xp,
    dailyXp: typeof r.dailyXp === "number" ? Math.max(0, r.dailyXp) : 0,
    streak: typeof r.streak === "number" ? Math.max(0, r.streak) : xp > 0 ? 1 : 0,
    bestStreak: typeof r.bestStreak === "number" ? Math.max(0, r.bestStreak) : xp > 0 ? 1 : 0,
    lastActiveDate: typeof r.lastActiveDate === "string" ? r.lastActiveDate : null,
    streakFreezes: typeof r.streakFreezes === "number" ? Math.max(0, r.streakFreezes) : 1,
    confidence: typeof r.confidence === "number" ? Math.min(100, Math.max(15, r.confidence)) : 80,
    skills: {
      speak: reword(stringList((r.skills as Partial<ProgressState["skills"]> | undefined)?.speak)),
      write: reword(stringList((r.skills as Partial<ProgressState["skills"]> | undefined)?.write)),
    },
    letterStars: Array.isArray(r.letterStars) ? [...new Set(r.letterStars.filter(isBasicLetter))] : [],
    bank: loadBank(r.bank),
    avatar: {
      id: HEROES.some((h) => h.id === avatar?.id) ? avatar!.id! : "",
      changes: typeof avatar?.changes === "number" ? Math.max(0, avatar.changes) : 0,
    },
    talks: stringList(r.talks).filter((id) => TALKS.some((t) => t.id === id)),
    challenges: loadChallenges(r.challenges),
    grammar: loadGrammar(r.grammar),
    bridges: typeof r.bridges === "number" && r.bridges > 0 ? Math.floor(r.bridges) : 0,
    scrolls: stringList(r.scrolls).filter((id) => CHAPTERS.some((c) => c.id === id)),
    crossings: typeof r.crossings === "number" && Number.isInteger(r.crossings)
      ? Math.max(0, Math.min(8, r.crossings)) : 0,
    village: loadVillage(r.village),
    adventure: {
      pieces: typeof story?.pieces === "number" && Number.isInteger(story.pieces)
        ? Math.min(8, Math.max(0, story.pieces)) : 0,
      cards: [...new Set(cards)],
    },
    doneNodes: Array.from(new Set(doneNodes)),
    doneUnits: Array.from(new Set(doneUnits)),
    ezhuthu: {
      answeredCorrect: Array.isArray(ezRaw.answeredCorrect)
        ? ezRaw.answeredCorrect.filter((x): x is string => typeof x === "string")
        : [],
      bestScore: typeof ezRaw.bestScore === "number" ? ezRaw.bestScore : 0,
      completedRuns: typeof ezRaw.completedRuns === "number" ? ezRaw.completedRuns : 0,
      recent: stringList(ezRaw.recent).slice(-REMEMBER),
    },
    catchStars: Object.fromEntries(Object.entries(r.catchStars && typeof r.catchStars === "object" ? r.catchStars : {}).filter(([id, n]) => WORLDS.some((w) => w.id === id) && [1, 2, 3].includes(n as number))) as Record<string, number>,
    familyMissions: {
      completedDates: Array.isArray(famRaw.completedDates)
        ? famRaw.completedDates.filter((x): x is string => typeof x === "string")
        : [],
      notes: Array.isArray(famRaw.notes)
        ? famRaw.notes.filter((x): x is string => typeof x === "string")
        : [],
    },
    srs: r.srs && typeof r.srs === "object"
      ? Object.fromEntries(Object.entries(r.srs as Record<string, SrsItem>).map(([ta, item]) => [REWORDED[ta] ?? ta, item]))
      : {},
    prefs: {
      home: HOME_LANGUAGES.find((x) => x === prefsRaw.home) ?? "en",
      homeChosen: prefsRaw.homeChosen === true || HOME_LANGUAGES.slice(1).some((x) => x === prefsRaw.home),
      showRoman: typeof prefsRaw.showRoman === "boolean" ? prefsRaw.showRoman : true,
      dialect: prefsRaw.dialect === "formal" ? "formal" : "spoken",
      track: prefsRaw.track === "pesu" || prefsRaw.track === "ezhuthu" ? prefsRaw.track : "both",
      dailyGoalXp:
        typeof prefsRaw.dailyGoalXp === "number" && prefsRaw.dailyGoalXp >= 10
          ? prefsRaw.dailyGoalXp
          : 30,
    },
  };
}

/** Records XP and updates daily streak (using a streak freeze for a 1-day gap when available). */
export function recordActivity(
  state: ProgressState,
  xpEarned: number,
  today: string = localDateKey()
): ProgressState {
  const safeXp = Math.max(0, Math.round(xpEarned));
  const isSameDay = state.lastActiveDate === today;
  const baseDailyXp = isSameDay ? state.dailyXp : 0;

  let nextStreak = state.streak;
  let nextFreezes = state.streakFreezes;

  if (!state.lastActiveDate) {
    nextStreak = 1;
  } else {
    const diff = daysBetween(state.lastActiveDate, today);
    if (diff === 1) {
      nextStreak = state.streak + 1;
    } else if (diff === 2 && state.streakFreezes > 0) {
      nextFreezes -= 1;
      nextStreak = state.streak + 1;
    } else if (diff > 1) {
      nextStreak = 1;
    }
  }

  return {
    ...state,
    xp: state.xp + safeXp,
    dailyXp: baseDailyXp + safeXp,
    streak: Math.max(1, nextStreak),
    bestStreak: Math.max(state.bestStreak, Math.max(1, nextStreak)),
    lastActiveDate: today,
    streakFreezes: nextFreezes,
  };
}

/** Adjusts the non-punitive Agal flame confidence meter (bounded 15..100). */
export function adjustConfidence(state: ProgressState, delta: number): ProgressState {
  return {
    ...state,
    confidence: Math.min(100, Math.max(15, state.confidence + delta)),
  };
}

/** Updates SM-2 spaced repetition state for a Tamil phrase. */
export function updateSrs(
  state: ProgressState,
  phraseKey: string,
  result: "pass" | "close" | "miss",
  today: string = localDateKey()
): ProgressState {
  const prev = state.srs[phraseKey] ?? {
    intervalDays: 0,
    ease: 2.3,
    reps: 0,
    lapses: 0,
    nextReviewDate: today,
    lastResult: result,
  };

  // Several exercises in one lesson count as one review, so they cannot stack up intervals.
  if (result !== "miss" && prev.nextReviewDate > today) return state;

  let next: SrsItem;
  if (result === "miss") {
    next = {
      intervalDays: 0,
      ease: Math.max(1.3, Number((prev.ease - 0.2).toFixed(2))),
      reps: 0,
      lapses: prev.lapses + 1,
      nextReviewDate: today,
      lastResult: "miss",
    };
  } else if (result === "close") {
    const reps = prev.reps + 1;
    const intervalDays = reps === 1 ? 1 : Math.max(1, Math.round(prev.intervalDays * 1.4));
    next = {
      intervalDays,
      ease: prev.ease,
      reps,
      lapses: prev.lapses,
      nextReviewDate: addDays(today, intervalDays),
      lastResult: "close",
    };
  } else {
    const reps = prev.reps + 1;
    const intervalDays =
      reps === 1 ? 1 : reps === 2 ? 3 : Math.max(4, Math.round(prev.intervalDays * prev.ease));
    next = {
      intervalDays,
      ease: Math.min(2.8, Number((prev.ease + 0.08).toFixed(2))),
      reps,
      lapses: prev.lapses,
      nextReviewDate: addDays(today, intervalDays),
      lastResult: "pass",
    };
  }

  return {
    ...state,
    srs: {
      ...state.srs,
      [phraseKey]: next,
    },
  };
}

export type Skill = keyof ProgressState["skills"];

/** Remembers that a phrase was said or handwritten successfully. */
export function earnSkill(state: ProgressState, skill: Skill, phraseKey: string): ProgressState {
  if (state.skills[skill].includes(phraseKey)) return state;
  return { ...state, skills: { ...state.skills, [skill]: [...state.skills[skill], phraseKey] } };
}

/** Returns phrases due for spaced-repetition review today, prioritizing lapsed/overdue items. */
export function getDuePhrases<T extends { ta: string }>(
  state: ProgressState,
  phrases: T[],
  today: string = localDateKey()
): T[] {
  return phrases
    .filter((p) => {
      const item = state.srs[p.ta];
      return item && item.nextReviewDate <= today;
    })
    .sort((a, b) => {
      const sa = state.srs[a.ta];
      const sb = state.srs[b.ta];
      if (sa.nextReviewDate !== sb.nextReviewDate) {
        return sa.nextReviewDate.localeCompare(sb.nextReviewDate);
      }
      return sb.lapses - sa.lapses;
    });
}

/** Marks a specific lesson node complete, and marks the parent unit done once all its nodes are complete. */
export function completeNode(
  state: ProgressState,
  unitId: string,
  nodeId: string,
  totalUnitNodes: number,
  bonusXp: number = 20,
  today: string = localDateKey()
): ProgressState {
  const doneNodes = state.doneNodes.includes(nodeId) ? state.doneNodes : [...state.doneNodes, nodeId];
  const prefix = `${unitId}:`;
  const completedInUnit = doneNodes.filter((n) => n.startsWith(prefix)).length;
  const unitNewlyCompleted = completedInUnit >= totalUnitNodes && !state.doneUnits.includes(unitId);
  const doneUnits =
    completedInUnit >= totalUnitNodes && !state.doneUnits.includes(unitId)
      ? [...state.doneUnits, unitId]
      : state.doneUnits;

  let next = recordActivity({ ...state, doneNodes, doneUnits }, bonusXp, today);
  if (unitNewlyCompleted) {
    next = { ...next, streakFreezes: Math.min(3, next.streakFreezes + 1) };
  }
  return next;
}

/** Marks a daily conversation as finished. Repeats still count as practice. */
export function finishTalk(state: ProgressState, id: string, today: string): ProgressState {
  const next = recordActivity(state, state.talks.includes(id) ? 10 : 40, today);
  return state.talks.includes(id) ? next : { ...next, talks: [...state.talks, id] };
}

/** Logs completion of a Sunday Family Mission (capped once per day for XP/freeze reward). */
export function completeFamilyMission(
  state: ProgressState,
  note?: string,
  today: string = localDateKey()
): ProgressState {
  const alreadyDoneToday = state.familyMissions.completedDates.includes(today);
  const trimmed = note?.trim();
  const notes = trimmed ? [trimmed, ...state.familyMissions.notes].slice(0, 20) : state.familyMissions.notes;
  const completedDates = alreadyDoneToday
    ? state.familyMissions.completedDates
    : [today, ...state.familyMissions.completedDates].slice(0, 52);

  let next: ProgressState = {
    ...state,
    familyMissions: { completedDates, notes },
  };
  if (!alreadyDoneToday) {
    next = recordActivity(next, 25, today);
    next = { ...next, streakFreezes: Math.min(3, next.streakFreezes + 1) };
  }
  return next;
}

export function finishQuest(state: ProgressState, index: number, today: string) {
  if (index !== state.adventure.pieces || index >= 8) return state;
  return {
    ...recordActivity(state, 100, today),
    adventure: { ...state.adventure, pieces: index + 1 },
  };
}

export const challenges = ["Move", "Market", "Cook", "Family 1", "Family 2", "Family 3"] as const;
export type Challenge = typeof challenges[number];
export const decor = ["🌺", "🌴", "🪔", "🛝", "⛩️", "🎡"];
export const levels = ["Guided", "Explorer", "Challenge"] as const;
type Village = {
  wins: Challenge[];
  owned: string[];
  plots: string[];
  level: typeof levels[number];
};

function loadVillage(raw: unknown): Village {
  const v = raw as Partial<Village> | undefined;
  const owned = decor.filter(item => Array.isArray(v?.owned) && v.owned.includes(item));
  const saved = Array.isArray(v?.plots) ? v.plots : [];
  return {
    wins: challenges.filter(id => Array.isArray(v?.wins) && v.wins.includes(id)),
    owned,
    plots: Array.from({length: 4}, (_,i) =>
      owned.includes(saved[i]) && saved.indexOf(saved[i]) === i ? saved[i] : ""),
    level: v?.level && levels.includes(v.level) ? v.level : "Guided",
  };
}

/** Savings in the Sangam Bank: lesson rewards plus coins from the games, less what was spent. */
export function coins(state: ProgressState) {
  const { earned, spent } = state.bank;
  return Math.max(0, earned - spent +
    10 * (state.crossings + state.adventure.pieces + state.village.wins.length - state.village.owned.length));
}

export function win(state: ProgressState, id: Challenge, today: string) {
  const v = state.village;
  if (!challenges.includes(id) || v.wins.includes(id)) return state;
  return {
    ...recordActivity(state, id.startsWith("Family") ? 75 : 30, today),
    village: { ...v, wins: [...v.wins,id] },
  };
}

export function decorate(state: ProgressState, item: string, plot: number) {
  const v = state.village;
  if (!Number.isInteger(plot) || plot < 0 || plot >= v.plots.length || (item && !decor.includes(item))) return state;
  const buy = item && !v.owned.includes(item);
  if (buy && coins(state) < 10) return state;
  const plots = v.plots.map((old,i) => i === plot ? item : old === item ? "" : old);
  return { ...state, village: { ...v, plots, owned: buy ? [...v.owned,item] : v.owned } };
}

export function companion(state: ProgressState) {
  const count = state.adventure.pieces + state.village.wins.length;
  return ["🥚 Egg", "🐣 Baby", "🦜 Talking", "🧭 Explorer", "📚 Scholar", "👑 Royal", "✨ Legendary"][
    [1,3,5,8,11,14].filter(n => count >= n).length
  ];
}

export function crossRiver(state: ProgressState, chapter: number, day: string) {
  if (chapter !== state.crossings || chapter >= 8) return state;
  return { ...recordActivity(state, 40, day), crossings: chapter + 1 };
}

function isBasicLetter(value:unknown): value is string {
  return typeof value==="string" && /^(?:[அஆஇஈஉஊஎஏஐஒஓஔஃ]|[கஙசஞடணதநபமயரலவழளறன]்)$/u.test(value);
}
export function earnLetter(state:ProgressState,letter:string,day:string){
  if(!isBasicLetter(letter)||state.letterStars.includes(letter))return state;
  return {...recordActivity(state,20,day),letterStars:[...state.letterStars,letter]};
}
