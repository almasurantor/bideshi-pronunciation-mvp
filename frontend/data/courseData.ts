/**
 * Bideshi Learning — 5 Units + 4 Categories.
 * Structure: Course → Units → Lessons → Activities.
 */

import { vowelRomanHints } from "./bengaliAlphabet";

export type ActivityType =
  | "intro"
  | "trace"
  | "listen"
  | "match"
  | "speak"
  | "quiz"
  | "sentence"
  | "syllable";

export interface ActivityStep {
  id: string;
  type: ActivityType;
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  subtitle?: string;
  /** Concept-only copy (no letters yet, or supplements `letters`). */
  concept?: string;
  /** Graphemes or clusters for this lesson; may be empty for pure concept lessons. */
  letters: string[];
  roman?: string[];
  xpReward: number;
  activities: ActivityStep[];
}

export type UnitCategory = "foundations" | "consonants" | "diacritics" | "application";

export interface Unit {
  id: string;
  category: UnitCategory;
  title: string;
  description?: string;
  order: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  units: Unit[];
}

/** Vowel deck — independent স্বরবর্ণ hints for activities that need roman pools. */
export const VOWEL_ROMAN: Record<string, string> = vowelRomanHints();

function buildMixedActivities(lessonId: string, hasLetters: boolean): ActivityStep[] {
  if (!hasLetters) {
    // Concept-first lessons still get progressable steps without letter-dependent logic.
    return [
      { id: `${lessonId}-intro`, type: "intro" },
      { id: `${lessonId}-sentence`, type: "sentence" },
      { id: `${lessonId}-speak`, type: "speak" },
      { id: `${lessonId}-quiz`, type: "quiz" },
    ];
  }
  return [
    { id: `${lessonId}-intro`, type: "intro" },
    { id: `${lessonId}-trace`, type: "trace" },
    { id: `${lessonId}-listen`, type: "listen" },
    { id: `${lessonId}-match`, type: "match" },
    { id: `${lessonId}-syllable`, type: "syllable" },
    { id: `${lessonId}-sentence`, type: "sentence" },
    { id: `${lessonId}-speak`, type: "speak" },
    { id: `${lessonId}-quiz`, type: "quiz" },
  ];
}

/** Build `lesson-${unitId}-${n}` id. */
function L(
  unitId: string,
  n: number,
  title: string,
  opts: {
    letters?: string[];
    concept?: string;
    subtitle?: string;
    roman?: string[];
    xpReward?: number;
  } = {},
): Lesson {
  const id = `lesson-${unitId}-${n}`;
  const letters = opts.letters ?? [];
  return {
    id,
    unitId,
    title,
    subtitle: opts.subtitle,
    concept: opts.concept,
    letters,
    roman: opts.roman,
    xpReward: opts.xpReward ?? 20,
    activities: buildMixedActivities(id, letters.length > 0),
  };
}

/* ─── Unit 1: Foundations ─── */
const UNIT_1: Unit = {
  id: "unit-1",
  category: "foundations",
  title: "Foundations",
  description: "Introduction, vowels, and diacritic concepts.",
  order: 1,
  lessons: [
    L("unit-1", 1, "Introduction to Bangla script", {
      letters: ["অ", "আ", "ক"],
      roman: ["ô", "a", "kô"],
      concept: "Orientation: script name, left-to-right reading, মাত্রা.",
    }),
    L("unit-1", 2, "How letters and sounds work", {
      letters: ["অ", "ক", "কা", "কি"],
      concept: "Abugida basics: consonants with inherent vowel vs independent vowels.",
    }),
    L("unit-1", 3, "Inherent vowel (অ sound concept)", {
      letters: ["অ"],
      roman: ["ô"],
      concept: "Every consonant carries an /ɔ/-class vowel unless a কার or হসন্ত changes it.",
    }),
    L("unit-1", 4, "অ, আ", { letters: ["অ", "আ"], roman: ["ô", "a"] }),
    L("unit-1", 5, "ই, ঈ", { letters: ["ই", "ঈ"], roman: ["i", "ī"] }),
    L("unit-1", 6, "Review (Part 1)", { letters: ["অ", "আ", "ই", "ঈ"] }),
    L("unit-1", 7, "উ, ঊ", { letters: ["উ", "ঊ"], roman: ["u", "ū"] }),
    L("unit-1", 8, "ঋ", { letters: ["ঋ"], roman: ["ri"] }),
    L("unit-1", 9, "এ, ঐ", { letters: ["এ", "ঐ"], roman: ["e", "oi"] }),
    L("unit-1", 10, "ও, ঔ", { letters: ["ও", "ঔ"], roman: ["o", "ou"] }),
    L("unit-1", 11, "Full Vowel Review", { letters: ["অ", "আ", "ই", "ঈ", "উ", "ঊ", "ঋ", "এ", "ঐ", "ও", "ঔ"] }),
    L("unit-1", 12, "What are কার (vowel signs)?", {
      concept: "Dependent vowel marks that sit on consonants — preview only.",
    }),
    L("unit-1", 13, "How vowels attach to consonants", {
      concept: "Concept only: consonant + কার → one syllable (e.g. ক + া → কা).",
    }),
  ],
};

/* ─── Unit 2: Consonants (Core) ─── */
const UNIT_2: Unit = {
  id: "unit-2",
  category: "consonants",
  title: "Consonants (Core)",
  description: "বর্গ consonants + bridge with vowels.",
  order: 2,
  lessons: [
    L("unit-2", 1, "Velar: ক, খ", { letters: ["ক", "খ"], roman: ["kô", "khô"] }),
    L("unit-2", 2, "Velar: গ, ঘ", { letters: ["গ", "ঘ"], roman: ["gô", "ghô"] }),
    L("unit-2", 3, "Velar: ঙ", { letters: ["ঙ"], roman: ["ṅô"] }),
    L("unit-2", 4, "Palatal: চ, ছ", { letters: ["চ", "ছ"], roman: ["cô", "chô"] }),
    L("unit-2", 5, "Palatal: জ, ঝ", { letters: ["জ", "ঝ"], roman: ["jô", "jhô"] }),
    L("unit-2", 6, "Palatal: ঞ", { letters: ["ঞ"], roman: ["ñô"] }),
    L("unit-2", 7, "Retroflex: ট, ঠ", { letters: ["ট", "ঠ"], roman: ["ṭô", "ṭhô"] }),
    L("unit-2", 8, "Retroflex: ড, ঢ", { letters: ["ড", "ঢ"], roman: ["ḍô", "ḍhô"] }),
    L("unit-2", 9, "Retroflex: ণ", { letters: ["ণ"], roman: ["ṇô"] }),
    L("unit-2", 10, "Dental: ত, থ", { letters: ["ত", "থ"], roman: ["tô", "thô"] }),
    L("unit-2", 11, "Dental: দ, ধ", { letters: ["দ", "ধ"], roman: ["dô", "dhô"] }),
    L("unit-2", 12, "Dental: ন", { letters: ["ন"], roman: ["nô"] }),
    L("unit-2", 13, "Labial: প, ফ", { letters: ["প", "ফ"], roman: ["pô", "phô"] }),
    L("unit-2", 14, "Labial: ব, ভ", { letters: ["ব", "ভ"], roman: ["bô", "bhô"] }),
    L("unit-2", 15, "Labial: ম", { letters: ["ম"], roman: ["mô"] }),
    L("unit-2", 16, "Bridge — Consonants + Vowels", {
      concept:
        "Audio-based syllable building, drag-and-drop vowel selection, early sound→letter quiz. Consonants carry inherent অ; combine with কার.",
      letters: ["ক", "কা", "কি", "কু"],
    }),
  ],
};

/* ─── Unit 3: Consonants (Extended) ─── */
const UNIT_3: Unit = {
  id: "unit-3",
  category: "consonants",
  title: "Consonants (Extended)",
  description: "Semi-vowels, sibilants, modified and special signs.",
  order: 3,
  lessons: [
    L("unit-3", 1, "Semi-vowels & Liquids: য, র, ল", { letters: ["য", "র", "ল"], roman: ["jô", "rô", "lô"] }),
    L("unit-3", 2, "Sibilants: শ, ষ, স", { letters: ["শ", "ষ", "স"], roman: ["śô", "ṣô", "sô"] }),
    L("unit-3", 3, "Aspirate: হ", { letters: ["হ"], roman: ["hô"] }),
    L("unit-3", 4, "Modified letters: ড়, ঢ়, য়", { letters: ["ড়", "ঢ়", "য়"], roman: ["ṛô", "ṛhô", "ẏô"] }),
    L("unit-3", 5, "Special: ৎ", { letters: ["ৎ"], concept: "Khanda ta in clusters / tatsama words." }),
    L("unit-3", 6, "Special marks: ং, ঃ, ঁ", { letters: ["ং", "ঃ", "ঁ"] }),
    L("unit-3", 7, "Extended review", { letters: ["য", "র", "ল", "শ", "ষ", "স", "হ", "ড়", "ঢ়", "য়", "ৎ", "ং", "ঃ", "ঁ"] }),
  ],
};

/* ─── Unit 4: Diacritics (Full System) ─── */
const UNIT_4: Unit = {
  id: "unit-4",
  category: "diacritics",
  title: "Diacritics (Full System)",
  description: "কার signs, advanced marks, and cluster intro.",
  order: 4,
  lessons: [
    L("unit-4", 1, "Inherent অ vs া", { letters: ["া"], roman: ["ā"], concept: "Contrast bare consonant vs া কার." }),
    L("unit-4", 2, "ি, ী", { letters: ["ি", "ী"], roman: ["i", "ī"] }),
    L("unit-4", 3, "ু, ূ", { letters: ["ু", "ূ"], roman: ["u", "ū"] }),
    L("unit-4", 4, "ৃ", { letters: ["ৃ"], roman: ["ri"] }),
    L("unit-4", 5, "ে, ৈ", { letters: ["ে", "ৈ"], roman: ["e", "ai"] }),
    L("unit-4", 6, "ো, ৌ", { letters: ["ো", "ৌ"], roman: ["o", "au"] }),
    L("unit-4", 7, "Full diacritics review", { letters: ["া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ"] }),
    L("unit-4", 8, "্ (hasant — removing vowel)", { letters: ["্"], concept: "Virama / hasant suppresses inherent vowel." }),
    L("unit-4", 9, "Intro to forming clusters", { letters: ["ক্", "ক্ত", "ন্দ"], concept: "Conjunct preview." }),
  ],
};

/* ─── Unit 5: Application ─── */
const UNIT_5: Unit = {
  id: "unit-5",
  category: "application",
  title: "Application",
  description: "Syllables, conjuncts, and reading words.",
  order: 5,
  lessons: [
    L("unit-5", 1, "Syllable patterns: ক → কা → কি → কু", { letters: ["ক", "কা", "কি", "কু"] }),
    L("unit-5", 2, "Mixed consonant + কার practice", { letters: ["গা", "তি", "ধু", "পে"] }),
    L("unit-5", 3, "Hard mode (reduced audio support)", { letters: ["ক্ত", "ন্দ", "ত্র"] }),
    L("unit-5", 4, "Conjuncts: ন্দ, প্র, ত্র", { letters: ["ন্দ", "প্র", "ত্র"] }),
    L("unit-5", 5, "Conjuncts: ক্ষ, জ্ঞ, ক্ত", { letters: ["ক্ষ", "জ্ঞ", "ক্ত"] }),
    L("unit-5", 6, "Conjuncts: ঙ্গ, ন্ত, র্গ", { letters: ["ঙ্গ", "ন্ত", "র্গ"] }),
    L("unit-5", 7, "Conjunct review", { letters: ["ন্দ", "প্র", "ত্র", "ক্ষ", "জ্ঞ", "ক্ত", "ঙ্গ", "ন্ত", "র্গ"] }),
    L("unit-5", 8, "Reading words: simple", { letters: ["আমি", "তুমি", "ভাত"] }),
    L("unit-5", 9, "Reading words: common", { letters: ["খাবার", "ধন্যবাদ", "ভালো"] }),
    L("unit-5", 10, "Final reading challenge", { letters: ["বাংলা", "শিক্ষা", "প্রয়াস"] }),
  ],
};

export const BIDESHI_COURSE: Course = {
  id: "bangla-foundations",
  title: "Bangla Foundations",
  units: [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5],
};

export function getSortedUnits(course: Course | undefined | null): Unit[] {
  if (!course?.units?.length) return [];
  return [...course.units].sort((a, b) => a.order - b.order);
}

export function getUnitsByCategory(course: Course | undefined | null, category: UnitCategory): Unit[] {
  return getSortedUnits(course).filter((u) => u.category === category);
}

export function getFlatLessons(course: Course | undefined | null): Lesson[] {
  return getSortedUnits(course).flatMap((u) => u.lessons ?? []);
}

export function findLesson(course: Course | undefined | null, lessonId: string): Lesson | undefined {
  return getFlatLessons(course).find((l) => l.id === lessonId);
}

export function findUnit(course: Course | undefined | null, unitId: string): Unit | undefined {
  return course?.units?.find((u) => u.id === unitId);
}

export function getLessonIndex(course: Course | undefined | null, lessonId: string): number {
  return getFlatLessons(course).findIndex((l) => l.id === lessonId);
}

export function getPreviousLesson(course: Course | undefined | null, lessonId: string): Lesson | null {
  const lessons = getFlatLessons(course);
  const i = lessons.findIndex((l) => l.id === lessonId);
  if (i <= 0) return null;
  return lessons[i - 1] ?? null;
}

/** First display grapheme for dashboards, or a fallback when `letters` is empty. */
export function lessonPreviewGlyph(lesson: Lesson): string {
  if (lesson.letters.length > 0) {
    const last = lesson.letters[lesson.letters.length - 1];
    return last ?? lesson.letters[0] ?? "📚";
  }
  const m = lesson.title.match(/[\u0980-\u09FF]+/);
  return m?.[0] ?? "📚";
}

/** Comma-separated letters, or title for concept-only lessons. */
export function lessonLettersSummary(lesson: Lesson): string {
  if (lesson.letters.length) return lesson.letters.join(", ");
  return lesson.title;
}
