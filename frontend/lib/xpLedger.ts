import type { ProgressSnapshot } from "../context/ProgressContext";
import { BIDESHI_COURSE, getFlatLessons } from "../data/courseData";

export type LeaderboardPeriod = "week" | "month" | "all";

function startOfWeek(d: Date): Date {
  const x = new Date(d);
  const day = x.getDay();
  const diff = (day + 6) % 7; // Monday = 0
  x.setDate(x.getDate() - diff);
  x.setHours(0, 0, 0, 0);
  return x;
}

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1, 0, 0, 0, 0);
}

/** Sum XP from ledger entries in the current calendar week (Mon–Sun). */
export function sumXpInCurrentWeek(ledger: { at: string; xp: number }[] | undefined): number {
  if (!ledger?.length) return 0;
  const now = new Date();
  const start = startOfWeek(now).getTime();
  const end = now.getTime();
  return ledger.filter((e) => {
    const t = new Date(e.at).getTime();
    return t >= start && t <= end;
  }).reduce((s, e) => s + e.xp, 0);
}

/** Sum XP from ledger entries in the current calendar month. */
export function sumXpInCurrentMonth(ledger: { at: string; xp: number }[] | undefined): number {
  if (!ledger?.length) return 0;
  const now = new Date();
  const start = startOfMonth(now).getTime();
  const end = now.getTime();
  return ledger.filter((e) => {
    const t = new Date(e.at).getTime();
    return t >= start && t <= end;
  }).reduce((s, e) => s + e.xp, 0);
}

/** Backfill ledger from completed lessons (spread over recent days) when upgrading old saves. */
export function backfillXpLedger(snapshot: ProgressSnapshot): ProgressSnapshot {
  if (snapshot.xpLedger?.length) return snapshot;
  const flat = getFlatLessons(BIDESHI_COURSE);
  const entries: { at: string; xp: number }[] = [];
  const now = Date.now();
  const msPerDay = 86400000;
  let dayOffset = 0;
  for (const id of snapshot.completedLessonIds) {
    const lesson = flat.find((l) => l.id === id);
    if (!lesson) continue;
    const at = new Date(now - dayOffset * msPerDay).toISOString();
    entries.push({ at, xp: lesson.xpReward });
    dayOffset += 1;
  }
  return { ...snapshot, xpLedger: entries };
}

export function getUserXpForPeriod(snapshot: ProgressSnapshot, period: LeaderboardPeriod): number {
  if (period === "all") return snapshot.xp;
  const ledger = snapshot.xpLedger ?? [];
  if (period === "week") return sumXpInCurrentWeek(ledger);
  return sumXpInCurrentMonth(ledger);
}
