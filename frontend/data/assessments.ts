import type { Course } from "./courseData";
import { getSortedUnits } from "./courseData";

export type AssessmentSection = {
  id: string;
  title: string;
  description: string;
  icon: string;
  questionCount: number;
};

export type UnitAssessmentDef = {
  unitId: string;
  title: string;
  subtitle: string;
  questionCount: number;
  durationMinutes: number;
  xpReward: number;
  sections: AssessmentSection[];
};

/** One assessment per course unit — copy matches learning focus. */
export function getUnitAssessments(course: Course): UnitAssessmentDef[] {
  const units = getSortedUnits(course);
  const templates: Record<string, Omit<UnitAssessmentDef, "unitId">> = {
    "unit-1": {
      title: "Unit 1 Assessment: Vowels",
      subtitle: "Test your knowledge of Bengali vowels.",
      questionCount: 15,
      durationMinutes: 10,
      xpReward: 150,
      sections: [
        { id: "w", title: "Writing Section", description: "Write the vowels you hear", icon: "✍️", questionCount: 5 },
        { id: "l", title: "Listening Section", description: "Match sounds to letters", icon: "🎧", questionCount: 5 },
        { id: "s", title: "Speaking Section", description: "Record your pronunciation", icon: "🎤", questionCount: 5 },
      ],
    },
    "unit-2": {
      title: "Unit 2 Assessment: Consonants (Part 1)",
      subtitle: "Velar consonants and basic syllables.",
      questionCount: 15,
      durationMinutes: 12,
      xpReward: 160,
      sections: [
        { id: "w", title: "Writing Section", description: "Trace and identify letters", icon: "✍️", questionCount: 5 },
        { id: "l", title: "Listening Section", description: "Recognize consonant sounds", icon: "🎧", questionCount: 5 },
        { id: "s", title: "Speaking Section", description: "Pronounce syllables", icon: "🎤", questionCount: 5 },
      ],
    },
    "unit-3": {
      title: "Unit 3 Assessment: Consonants (Part 2)",
      subtitle: "Palatal consonants.",
      questionCount: 12,
      durationMinutes: 10,
      xpReward: 155,
      sections: [
        { id: "w", title: "Writing Section", description: "Write letters from prompts", icon: "✍️", questionCount: 4 },
        { id: "l", title: "Listening Section", description: "Match pairs", icon: "🎧", questionCount: 4 },
        { id: "s", title: "Speaking Section", description: "Speak minimal pairs", icon: "🎤", questionCount: 4 },
      ],
    },
    "unit-4": {
      title: "Unit 4 Assessment: Vowel diacritics",
      subtitle: "কার and vowel signs.",
      questionCount: 12,
      durationMinutes: 10,
      xpReward: 150,
      sections: [
        { id: "w", title: "Writing Section", description: "Add correct diacritics", icon: "✍️", questionCount: 4 },
        { id: "l", title: "Listening Section", description: "Hear and choose the sign", icon: "🎧", questionCount: 4 },
        { id: "s", title: "Speaking Section", description: "Read words aloud", icon: "🎤", questionCount: 4 },
      ],
    },
    "unit-5": {
      title: "Unit 5 Assessment: Consonant clusters",
      subtitle: "যুক্তাক্ষর and conjuncts.",
      questionCount: 10,
      durationMinutes: 12,
      xpReward: 180,
      sections: [
        { id: "w", title: "Writing Section", description: "Write common clusters", icon: "✍️", questionCount: 4 },
        { id: "l", title: "Listening Section", description: "Identify conjunct sounds", icon: "🎧", questionCount: 3 },
        { id: "s", title: "Speaking Section", description: "Break down clusters", icon: "🎤", questionCount: 3 },
      ],
    },
  };

  return units.map((u) => {
    const t = templates[u.id];
    if (t) return { unitId: u.id, ...t };
    return {
      unitId: u.id,
      title: `Unit ${u.order} Assessment`,
      subtitle: u.description ?? u.title,
      questionCount: 12,
      durationMinutes: 10,
      xpReward: 150,
      sections: [
        { id: "w", title: "Writing", description: "Written questions", icon: "✍️", questionCount: 4 },
        { id: "l", title: "Listening", description: "Listening questions", icon: "🎧", questionCount: 4 },
        { id: "s", title: "Speaking", description: "Speaking questions", icon: "🎤", questionCount: 4 },
      ],
    };
  });
}

export function getAssessmentForUnit(course: Course, unitId: string): UnitAssessmentDef | undefined {
  return getUnitAssessments(course).find((a) => a.unitId === unitId);
}

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
};

/** Short quiz items per unit — used for a real score when finishing an assessment. */
export function getQuizQuestionsForUnit(unitId: string): QuizQuestion[] {
  const banks: Record<string, QuizQuestion[]> = {
    "unit-1": [
      { question: "Which pair are Bengali vowels?", options: ["ক খ", "অ আ", "১ ২"], correctIndex: 1 },
      { question: "The vowel আ is often romanized as:", options: ["o", "a", "u"], correctIndex: 1 },
      { question: "Which describes a short /i/ vowel in this course?", options: ["ঈ", "ই", "উ"], correctIndex: 1 },
    ],
    "unit-2": [
      { question: "Which group are velar consonants?", options: ["চ ছ", "ক খ গ ঘ", "ট ঠ"], correctIndex: 1 },
      { question: "The letter ক is usually romanized as:", options: ["kô", "chô", "tô"], correctIndex: 0 },
      { question: "Which is a conjunct in Bangla script?", options: ["Always a single letter", "Letters can form clusters", "Only vowels cluster"], correctIndex: 1 },
    ],
    "unit-3": [
      { question: "Palatal consonants in this unit include:", options: ["ক খ", "চ ছ জ ঝ", "প ফ"], correctIndex: 1 },
      { question: "Which letter matches a palatal /ch/ sound?", options: ["ক", "চ", "ট"], correctIndex: 1 },
      { question: "Minimal pairs help you practice:", options: ["Only writing", "Sound contrasts", "Only numbers"], correctIndex: 1 },
    ],
    "unit-4": [
      { question: "A কার is a:", options: ["Consonant only", "Vowel sign / diacritic", "Punctuation mark"], correctIndex: 1 },
      { question: "The diacritic ি usually goes:", options: ["Before the consonant", "After the consonant", "Below only"], correctIndex: 0 },
      { question: "া often lengthens or marks:", options: ["Only /o/", "Vowel /a/ or length", "Silent letters"], correctIndex: 1 },
    ],
    "unit-5": [
      { question: "যুক্তাক্ষর refers to:", options: ["Single vowels", "Consonant conjuncts", "Numbers"], correctIndex: 1 },
      { question: "ক্ষ is an example of:", options: ["A pure vowel", "A consonant cluster", "A punctuation"], correctIndex: 1 },
      { question: "Conjuncts are common in:", options: ["English only", "Bangla script", "Roman numerals only"], correctIndex: 1 },
    ],
  };
  return banks[unitId] ?? banks["unit-1"];
}
