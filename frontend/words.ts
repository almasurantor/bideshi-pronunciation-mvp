/**
 * Bangla words for pronunciation practice.
 * Each has: word (Bangla), meaning (English), pronunciation (Google-style romanization), example sentences.
 */

export interface WordEntry {
  id: string;
  word: string;
  meaning: string;
  /** Google Translate–style pronunciation, e.g. Khābāra */
  pronunciation: string;
  examples: { bangla: string; english: string }[];
}

export const WORDS: WordEntry[] = [
  {
    id: "khabar",
    word: "খাবার",
    meaning: "food, meal",
    pronunciation: "Khābāra",
    examples: [
      { bangla: "আমি খাবার খাচ্ছি।", english: "I am eating food." },
      { bangla: "খাবার প্রস্তুত।", english: "The meal is ready." },
    ],
  },
  {
    id: "pani",
    word: "পানি",
    meaning: "water",
    pronunciation: "Pāni",
    examples: [
      { bangla: "আমাকে এক গ্লাস পানি দিন।", english: "Give me a glass of water." },
      { bangla: "পানি খান।", english: "Drink water." },
    ],
  },
  {
    id: "dhonnobad",
    word: "ধন্যবাদ",
    meaning: "thank you",
    pronunciation: "Dhonnobād",
    examples: [
      { bangla: "আপনাকে ধন্যবাদ।", english: "Thank you." },
      { bangla: "সহায়তার জন্য ধন্যবাদ।", english: "Thanks for your help." },
    ],
  },
  {
    id: "bhalobasha",
    word: "ভালোবাসা",
    meaning: "love",
    pronunciation: "Bhālōbāsā",
    examples: [
      { bangla: "আমি তোমাকে ভালোবাসি।", english: "I love you." },
      { bangla: "ভালোবাসা দিয়ে জীবন সুন্দর।", english: "Life is beautiful with love." },
    ],
  },
  {
    id: "nam",
    word: "নাম",
    meaning: "name",
    pronunciation: "Nāma",
    examples: [
      { bangla: "আপনার নাম কি?", english: "What is your name?" },
      { bangla: "আমার নাম রহিম।", english: "My name is Rahim." },
    ],
  },
  {
    id: "ami",
    word: "আমি",
    meaning: "I, me",
    pronunciation: "Āmi",
    examples: [
      { bangla: "আমি বাংলাদেশে থাকি।", english: "I live in Bangladesh." },
      { bangla: "আমি যাচ্ছি।", english: "I am going." },
    ],
  },
  {
    id: "bhalo",
    word: "ভালো",
    meaning: "good, well",
    pronunciation: "Bhālō",
    examples: [
      { bangla: "আপনি কেমন আছেন? ভালো।", english: "How are you? Good." },
      { bangla: "ভালো কাজ।", english: "Good work." },
    ],
  },
];
