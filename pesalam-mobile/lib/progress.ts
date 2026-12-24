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

export type UserPrefs = {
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
  ezhuthu: {
    answeredCorrect: string[]; // question prompts/ids answered correctly at least once
    bestScore: number;
    completedRuns: number;
  };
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
    ezhuthu: {
      answeredCorrect: [],
      bestScore: 0,
      completedRuns: 0,
    },
    familyMissions: {
      completedDates: [],
      notes: [],
    },
    srs: {},
    prefs: {
      showRoman: true,
      dialect: "spoken",
      track: "both",
      dailyGoalXp: 30,
    },
  };
}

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
    doneNodes: Array.from(new Set(doneNodes)),
    doneUnits: Array.from(new Set(doneUnits)),
    ezhuthu: {
      answeredCorrect: Array.isArray(ezRaw.answeredCorrect)
        ? ezRaw.answeredCorrect.filter((x): x is string => typeof x === "string")
        : [],
      bestScore: typeof ezRaw.bestScore === "number" ? ezRaw.bestScore : 0,
      completedRuns: typeof ezRaw.completedRuns === "number" ? ezRaw.completedRuns : 0,
    },
    familyMissions: {
      completedDates: Array.isArray(famRaw.completedDates)
        ? famRaw.completedDates.filter((x): x is string => typeof x === "string")
        : [],
      notes: Array.isArray(famRaw.notes)
        ? famRaw.notes.filter((x): x is string => typeof x === "string")
        : [],
    },
    srs: r.srs && typeof r.srs === "object" ? (r.srs as Record<string, SrsItem>) : {},
    prefs: {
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
