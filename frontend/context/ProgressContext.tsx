import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { getAssessmentForUnit } from "../data/assessments";
import { BIDESHI_COURSE, getFlatLessons, type Course } from "../data/courseData";
import { computeEarnedBadgeIds } from "../data/badges";
import { backfillXpLedger } from "../lib/xpLedger";
import { nextStreak } from "../lib/streak";

const STORAGE_KEY = "bideshi-learning-progress-v1";

export type UserPreferences = {
  dailyGoalMinutes: 5 | 10 | 15 | 20;
  proficiency: "complete_beginner" | "beginner" | "intermediate" | "advanced";
  dailyReminders: boolean;
  streakNotifications: boolean;
};

export type AssessmentResult = {
  unitId: string;
  scorePercent: number;
  completedAt: string;
};

export type ProgressSnapshot = {
  xp: number;
  streak: number;
  lastPracticeDay: string | null;
  completedLessonIds: string[];
  lastLessonId: string | null;
  displayName: string;
  earnedBadgeIds: string[];
  lessonNextActivityIndex: Record<string, number>;
  /** XP events for weekly/monthly leaderboard (lesson completions). */
  xpLedger: { at: string; xp: number }[];
  preferences: UserPreferences;
  assessmentResults: AssessmentResult[];
};

const defaultPreferences: UserPreferences = {
  dailyGoalMinutes: 10,
  proficiency: "complete_beginner",
  dailyReminders: true,
  streakNotifications: false,
};

const defaultSnapshot: ProgressSnapshot = {
  xp: 0,
  streak: 0,
  lastPracticeDay: null,
  completedLessonIds: [],
  lastLessonId: null,
  displayName: "Learner",
  earnedBadgeIds: [],
  lessonNextActivityIndex: {},
  xpLedger: [],
  preferences: { ...defaultPreferences },
  assessmentResults: [],
};

function normalizeLessonNextIndex(raw: unknown): Record<string, number> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "number" && Number.isFinite(v)) out[k] = Math.max(0, Math.floor(v));
  }
  return out;
}

function normalizeXpLedger(raw: unknown): { at: string; xp: number }[] {
  if (!Array.isArray(raw)) return [];
  const out: { at: string; xp: number }[] = [];
  for (const e of raw) {
    if (e && typeof e === "object" && typeof (e as { at?: string }).at === "string" && typeof (e as { xp?: number }).xp === "number") {
      out.push({ at: (e as { at: string }).at, xp: Math.max(0, (e as { xp: number }).xp) });
    }
  }
  return out.slice(-200);
}

function normalizePreferences(raw: unknown): UserPreferences {
  if (typeof raw !== "object" || raw === null) return { ...defaultPreferences };
  const p = raw as Partial<UserPreferences>;
  const daily = [5, 10, 15, 20].includes(p.dailyGoalMinutes as number) ? (p.dailyGoalMinutes as 5 | 10 | 15 | 20) : 10;
  const profs = ["complete_beginner", "beginner", "intermediate", "advanced"] as const;
  const proficiency = profs.includes(p.proficiency as (typeof profs)[number])
    ? (p.proficiency as UserPreferences["proficiency"])
    : "complete_beginner";
  return {
    dailyGoalMinutes: daily,
    proficiency,
    dailyReminders: typeof p.dailyReminders === "boolean" ? p.dailyReminders : defaultPreferences.dailyReminders,
    streakNotifications:
      typeof p.streakNotifications === "boolean" ? p.streakNotifications : defaultPreferences.streakNotifications,
  };
}

function normalizeAssessmentResults(raw: unknown): AssessmentResult[] {
  if (!Array.isArray(raw)) return [];
  const out: AssessmentResult[] = [];
  for (const x of raw) {
    if (
      x &&
      typeof x === "object" &&
      typeof (x as AssessmentResult).unitId === "string" &&
      typeof (x as AssessmentResult).scorePercent === "number" &&
      typeof (x as AssessmentResult).completedAt === "string"
    ) {
      out.push({
        unitId: (x as AssessmentResult).unitId,
        scorePercent: Math.min(100, Math.max(0, (x as AssessmentResult).scorePercent)),
        completedAt: (x as AssessmentResult).completedAt,
      });
    }
  }
  return out;
}

export function withSnapshotDefaults(p: Partial<ProgressSnapshot>): ProgressSnapshot {
  return {
    ...defaultSnapshot,
    ...p,
    preferences: p.preferences ? normalizePreferences(p.preferences) : defaultSnapshot.preferences,
    xpLedger: p.xpLedger ?? defaultSnapshot.xpLedger,
    assessmentResults: p.assessmentResults ?? defaultSnapshot.assessmentResults,
  };
}

function syncEarnedBadges(s: ProgressSnapshot): ProgressSnapshot {
  const totalLessons = getFlatLessons(BIDESHI_COURSE).length;
  const earned = computeEarnedBadgeIds(
    {
      xp: s.xp,
      streak: s.streak,
      completedLessonIds: s.completedLessonIds,
      displayName: s.displayName,
      earnedBadgeIds: s.earnedBadgeIds,
    },
    totalLessons,
  );
  return { ...s, earnedBadgeIds: earned };
}

function loadSnapshot(): ProgressSnapshot {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return syncEarnedBadges({ ...defaultSnapshot });
    const p = JSON.parse(raw) as Partial<ProgressSnapshot>;
    const base: ProgressSnapshot = {
      xp: typeof p.xp === "number" ? p.xp : 0,
      streak: typeof p.streak === "number" ? p.streak : 0,
      lastPracticeDay: typeof p.lastPracticeDay === "string" || p.lastPracticeDay === null ? p.lastPracticeDay ?? null : null,
      completedLessonIds: Array.isArray(p.completedLessonIds) ? p.completedLessonIds : [],
      lastLessonId: typeof p.lastLessonId === "string" || p.lastLessonId === null ? p.lastLessonId ?? null : null,
      displayName: typeof p.displayName === "string" && p.displayName.trim() ? p.displayName.trim() : "Learner",
      earnedBadgeIds: Array.isArray(p.earnedBadgeIds) ? p.earnedBadgeIds : [],
      lessonNextActivityIndex: normalizeLessonNextIndex(p.lessonNextActivityIndex),
      xpLedger: normalizeXpLedger(p.xpLedger),
      preferences: normalizePreferences(p.preferences),
      assessmentResults: normalizeAssessmentResults(p.assessmentResults),
    };
    const backfilled = backfillXpLedger(base);
    return syncEarnedBadges(backfilled);
  } catch {
    return syncEarnedBadges({ ...defaultSnapshot });
  }
}

function saveSnapshot(s: ProgressSnapshot) {
  const synced = syncEarnedBadges(s);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(synced));
  memory = synced;
}

let memory = typeof window !== "undefined" ? loadSnapshot() : syncEarnedBadges({ ...defaultSnapshot });
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return memory;
}

type ProgressContextValue = {
  course: Course;
  snapshot: ProgressSnapshot;
  level: number;
  isLessonComplete: (lessonId: string) => boolean;
  isLessonUnlocked: (lessonId: string) => boolean;
  setLastLesson: (lessonId: string) => void;
  setDisplayName: (name: string) => void;
  setLessonActivityProgress: (lessonId: string, nextActivityIndex: number) => void;
  completeLesson: (lessonId: string, xpReward: number) => void;
  registerPracticeToday: () => void;
  resetProgress: () => void;
  setPreferences: (prefs: Partial<UserPreferences>) => void;
  recordAssessmentResult: (unitId: string, scorePercent: number) => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const level = useMemo(() => Math.max(1, Math.floor(snapshot.xp / 150) + 1), [snapshot.xp]);

  const completedSet = useMemo(() => new Set(snapshot.completedLessonIds), [snapshot.completedLessonIds]);

  const isLessonComplete = useCallback(
    (lessonId: string) => completedSet.has(lessonId),
    [completedSet],
  );

  const isLessonUnlocked = useCallback(
    (lessonId: string) => {
      const order = getFlatLessons(BIDESHI_COURSE);
      const idx = order.findIndex((l) => l.id === lessonId);
      if (idx === -1) return false;
      if (idx === 0) return true;
      const prev = order[idx - 1];
      return completedSet.has(prev.id);
    },
    [completedSet],
  );

  const setLastLesson = useCallback((lessonId: string) => {
    memory = syncEarnedBadges({ ...memory, lastLessonId: lessonId });
    saveSnapshot(memory);
    emit();
  }, []);

  const setDisplayName = useCallback((name: string) => {
    const displayName = name.trim() || "Learner";
    memory = syncEarnedBadges({ ...memory, displayName });
    saveSnapshot(memory);
    emit();
  }, []);

  const setLessonActivityProgress = useCallback((lessonId: string, nextActivityIndex: number) => {
    const n = Math.max(0, Math.floor(nextActivityIndex));
    memory = syncEarnedBadges({
      ...memory,
      lessonNextActivityIndex: { ...memory.lessonNextActivityIndex, [lessonId]: n },
    });
    saveSnapshot(memory);
    emit();
  }, []);

  const completeLesson = useCallback((lessonId: string, xpReward: number) => {
    if (memory.completedLessonIds.includes(lessonId)) return;
    const completedLessonIds = [...memory.completedLessonIds, lessonId];
    const { streak, lastPracticeDay } = nextStreak(memory.streak, memory.lastPracticeDay);
    const { [lessonId]: _removed, ...restLessonIdx } = memory.lessonNextActivityIndex ?? {};
    const now = new Date().toISOString();
    const xpLedger = [...(memory.xpLedger ?? []), { at: now, xp: xpReward }].slice(-200);
    memory = syncEarnedBadges({
      ...memory,
      xp: memory.xp + xpReward,
      streak,
      lastPracticeDay,
      completedLessonIds,
      lessonNextActivityIndex: restLessonIdx,
      xpLedger,
    });
    saveSnapshot(memory);
    emit();
  }, []);

  const registerPracticeToday = useCallback(() => {
    const { streak, lastPracticeDay } = nextStreak(memory.streak, memory.lastPracticeDay);
    memory = syncEarnedBadges({ ...memory, streak, lastPracticeDay });
    saveSnapshot(memory);
    emit();
  }, []);

  const resetProgress = useCallback(() => {
    memory = syncEarnedBadges({ ...defaultSnapshot });
    saveSnapshot(memory);
    emit();
  }, []);

  const setPreferences = useCallback((prefs: Partial<UserPreferences>) => {
    memory = syncEarnedBadges({
      ...memory,
      preferences: { ...memory.preferences, ...prefs },
    });
    saveSnapshot(memory);
    emit();
  }, []);

  const recordAssessmentResult = useCallback((unitId: string, scorePercent: number) => {
    const completedAt = new Date().toISOString();
    const hadPrev = (memory.assessmentResults ?? []).some((r) => r.unitId === unitId);
    const rest = (memory.assessmentResults ?? []).filter((r) => r.unitId !== unitId);
    const def = getAssessmentForUnit(BIDESHI_COURSE, unitId);
    let xp = memory.xp;
    let xpLedger = [...(memory.xpLedger ?? [])];
    if (!hadPrev && def) {
      xp += def.xpReward;
      xpLedger = [...xpLedger, { at: completedAt, xp: def.xpReward }].slice(-200);
    }
    memory = syncEarnedBadges({
      ...memory,
      xp,
      xpLedger,
      assessmentResults: [...rest, { unitId, scorePercent: Math.min(100, Math.max(0, scorePercent)), completedAt }],
    });
    saveSnapshot(memory);
    emit();
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      course: BIDESHI_COURSE,
      snapshot,
      level,
      isLessonComplete,
      isLessonUnlocked,
      setLastLesson,
      setDisplayName,
      setLessonActivityProgress,
      completeLesson,
      registerPracticeToday,
      resetProgress,
      setPreferences,
      recordAssessmentResult,
    }),
    [
      snapshot,
      level,
      isLessonComplete,
      isLessonUnlocked,
      setLastLesson,
      setDisplayName,
      setLessonActivityProgress,
      completeLesson,
      registerPracticeToday,
      resetProgress,
      setPreferences,
      recordAssessmentResult,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
