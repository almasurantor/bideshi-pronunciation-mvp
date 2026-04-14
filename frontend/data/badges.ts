/** Badge rules — uses the same fields as progress snapshot (no import from ProgressContext to avoid cycles). */

export type BadgeProgressSnapshot = {
  xp: number;
  streak: number;
  completedLessonIds: string[];
  /** Default "Learner" until user sets a custom name in Profile */
  displayName?: string;
  earnedBadgeIds?: string[];
};

export type BadgeDef = {
  id: string;
  title: string;
  description: string;
  check: (s: BadgeProgressSnapshot, totalLessonsInCourse: number) => boolean;
};

export const BADGE_DEFINITIONS: BadgeDef[] = [
  {
    id: "first_step",
    title: "First step",
    description: "Complete any lesson",
    check: (s) => s.completedLessonIds.length >= 1,
  },
  {
    id: "dedicated",
    title: "Dedicated",
    description: "Complete 3 lessons",
    check: (s) => s.completedLessonIds.length >= 3,
  },
  {
    id: "scholar",
    title: "Scholar",
    description: "Complete half of all lessons",
    check: (s, total) => s.completedLessonIds.length >= Math.ceil(total / 2),
  },
  {
    id: "course_graduate",
    title: "Course graduate",
    description: "Complete every lesson in the course",
    check: (s, total) => s.completedLessonIds.length >= total && total > 0,
  },
  {
    id: "streak_3",
    title: "On a roll",
    description: "Reach a 3-day streak",
    check: (s) => s.streak >= 3,
  },
  {
    id: "streak_7",
    title: "Week warrior",
    description: "Reach a 7-day streak",
    check: (s) => s.streak >= 7,
  },
  {
    id: "xp_100",
    title: "Century",
    description: "Earn 100 total XP",
    check: (s) => s.xp >= 100,
  },
  {
    id: "xp_500",
    title: "High achiever",
    description: "Earn 500 total XP",
    check: (s) => s.xp >= 500,
  },
  {
    id: "level_5",
    title: "Rising star",
    description: "Reach level 5",
    check: (s) => Math.max(1, Math.floor(s.xp / 150) + 1) >= 5,
  },
  {
    id: "named",
    title: "Introduced",
    description: "Set your display name in Profile",
    check: (s) => {
      const d = (s.displayName ?? "").trim();
      return d.length > 0 && d.toLowerCase() !== "learner";
    },
  },
];

export function computeEarnedBadgeIds(s: BadgeProgressSnapshot, totalLessons: number): string[] {
  const earned = new Set(s.earnedBadgeIds ?? []);
  for (const b of BADGE_DEFINITIONS) {
    if (b.check(s, totalLessons)) earned.add(b.id);
  }
  return [...earned].sort();
}

export function badgeById(id: string): BadgeDef | undefined {
  return BADGE_DEFINITIONS.find((b) => b.id === id);
}
