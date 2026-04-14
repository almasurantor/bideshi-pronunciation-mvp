/** Local-date strings YYYY-MM-DD in user's timezone. */
export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function nextStreak(current: number, lastPracticeDay: string | null): { streak: number; lastPracticeDay: string } {
  const t = todayKey();
  if (!lastPracticeDay) return { streak: 1, lastPracticeDay: t };
  if (lastPracticeDay === t) return { streak: current, lastPracticeDay: t };
  if (lastPracticeDay === yesterdayKey()) return { streak: current + 1, lastPracticeDay: t };
  return { streak: 1, lastPracticeDay: t };
}
