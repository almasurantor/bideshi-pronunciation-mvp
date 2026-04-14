/**
 * Canonical Bengali / Bangla script model for curriculum, quizzes, and TTS labels.
 *
 * Sources (for pedagogy & completeness — verify with a native teacher for your audience):
 * - Wikipedia — Bengali alphabet (abugida, vowels, consonants by class, conjuncts, কার):
 *   https://en.wikipedia.org/wiki/Bengali_alphabet
 * - Easy Bengali Typing — letter lists (12 vowels, 32 consonants, dependent signs, numerals):
 *   https://www.easybengalityping.com/bangla/alphabet
 * - Unicode Bengali block: U+0980–U+09FF (see Unicode chart linked from Wikipedia).
 */

/** স্বরবর্ণ — independent vowel letters (syllable-initial or after another vowel). */
export const INDEPENDENT_VOWELS: {
  grapheme: string;
  nameBn: string;
  /** Rough roman / ISO 15919–style hint for learners */
  romanHint: string;
  /** Short gloss for UI */
  gloss: string;
}[] = [
  { grapheme: "অ", nameBn: "স্বর অ", romanHint: "ô", gloss: "inherent-vowel class / short o-like" },
  { grapheme: "আ", nameBn: "স্বর আ", romanHint: "a", gloss: "আ / aa" },
  { grapheme: "ই", nameBn: "হ্রস্ব ই", romanHint: "i", gloss: "short i" },
  { grapheme: "ঈ", nameBn: "দীর্ঘ ঈ", romanHint: "ī", gloss: "long i (spelling; often same sound as ই)" },
  { grapheme: "উ", nameBn: "হ্রস্ব উ", romanHint: "u", gloss: "short u" },
  { grapheme: "ঊ", nameBn: "দীর্ঘ ঊ", romanHint: "ū", gloss: "long u (spelling)" },
  { grapheme: "ঋ", nameBn: "হ্রস্ব ঋ", romanHint: "ri", gloss: "vocalic r (often /ri/ in practice)" },
  { grapheme: "ঌ", nameBn: "হ্রস্ব ঌ", romanHint: "li", gloss: "rare; classical / li" },
  { grapheme: "এ", nameBn: "স্বর এ", romanHint: "e", gloss: "e" },
  { grapheme: "ঐ", nameBn: "স্বর ঐ", romanHint: "oi", gloss: "oi diphthong" },
  { grapheme: "ও", nameBn: "স্বর ও", romanHint: "o", gloss: "o" },
  { grapheme: "ঔ", nameBn: "স্বর ঔ", romanHint: "ou", gloss: "ou diphthong" },
];

/**
 * Dependent vowel signs (কার) — combine with consonants; cannot stand alone.
 * Graphemes may be combining characters — display with a base like ক in UI.
 */
export const DEPENDENT_VOWEL_SIGNS: {
  grapheme: string;
  romanHint: string;
  gloss: string;
  /** Unicode name pattern */
  note?: string;
}[] = [
  { grapheme: "া", romanHint: "ā", gloss: "aa / া কার" },
  { grapheme: "ি", romanHint: "i", gloss: "ি কার" },
  { grapheme: "ী", romanHint: "ī", gloss: "ী কার" },
  { grapheme: "ু", romanHint: "u", gloss: "ু কার" },
  { grapheme: "ূ", romanHint: "ū", gloss: "ূ কার" },
  { grapheme: "ৃ", romanHint: "ri", gloss: "ৃ কার (vocalic r)" },
  { grapheme: "ৄ", romanHint: "r̥̄", gloss: "rare classical", note: "ৄ" },
  { grapheme: "ে", romanHint: "e", gloss: "ে কার" },
  { grapheme: "ৈ", romanHint: "ai", gloss: "ৈ কার" },
  { grapheme: "ো", romanHint: "o", gloss: "ো কার (two-part with ে in some analyses)" },
  { grapheme: "ৌ", romanHint: "au", gloss: "ৌ কার" },
];

/** Consonants grouped by Sanskrit-style বর্গ (stops + nasals) + sibilants, etc. — see Wikipedia table. */
export type ConsonantGroupId = "velar" | "palatal" | "retroflex" | "dental" | "labial" | "low" | "additional";

export interface ConsonantEntry {
  grapheme: string;
  romanHint: string;
  group: ConsonantGroupId;
  /** Bengali letter name + inherent ô (simplified) */
  nameHint: string;
}

export const CONSONANTS: ConsonantEntry[] = [
  // Velar (কণ্ঠ্য)
  { grapheme: "ক", romanHint: "kô", group: "velar", nameHint: "ক্" },
  { grapheme: "খ", romanHint: "khô", group: "velar", nameHint: "খ্" },
  { grapheme: "গ", romanHint: "gô", group: "velar", nameHint: "গ্" },
  { grapheme: "ঘ", romanHint: "ghô", group: "velar", nameHint: "ঘ্" },
  { grapheme: "ঙ", romanHint: "ṅô", group: "velar", nameHint: "ঙ্" },
  // Palatal (তালব্য)
  { grapheme: "চ", romanHint: "cô", group: "palatal", nameHint: "চ্" },
  { grapheme: "ছ", romanHint: "chô", group: "palatal", nameHint: "ছ্" },
  { grapheme: "জ", romanHint: "jô", group: "palatal", nameHint: "জ্" },
  { grapheme: "ঝ", romanHint: "jhô", group: "palatal", nameHint: "ঝ্" },
  { grapheme: "ঞ", romanHint: "ñô", group: "palatal", nameHint: "ঞ্" },
  // Retroflex (মূর্ধন্য) — phonetically often alveolar in modern Bangla
  { grapheme: "ট", romanHint: "ṭô", group: "retroflex", nameHint: "ট্" },
  { grapheme: "ঠ", romanHint: "ṭhô", group: "retroflex", nameHint: "ঠ্" },
  { grapheme: "ড", romanHint: "ḍô", group: "retroflex", nameHint: "ড্" },
  { grapheme: "ঢ", romanHint: "ḍhô", group: "retroflex", nameHint: "ঢ্" },
  { grapheme: "ণ", romanHint: "ṇô", group: "retroflex", nameHint: "ণ্" },
  // Dental (দন্ত্য)
  { grapheme: "ত", romanHint: "tô", group: "dental", nameHint: "ত্" },
  { grapheme: "থ", romanHint: "thô", group: "dental", nameHint: "থ্" },
  { grapheme: "দ", romanHint: "dô", group: "dental", nameHint: "দ্" },
  { grapheme: "ধ", romanHint: "dhô", group: "dental", nameHint: "ধ্" },
  { grapheme: "ন", romanHint: "nô", group: "dental", nameHint: "ন্" },
  // Labial (ওষ্ঠ্য)
  { grapheme: "প", romanHint: "pô", group: "labial", nameHint: "প্" },
  { grapheme: "ফ", romanHint: "phô", group: "labial", nameHint: "ফ্" },
  { grapheme: "ব", romanHint: "bô", group: "labial", nameHint: "ব্" },
  { grapheme: "ভ", romanHint: "bhô", group: "labial", nameHint: "ভ্" },
  { grapheme: "ম", romanHint: "mô", group: "labial", nameHint: "ম্" },
  // Semi-vowels / liquids / fricatives (lower rows on Wikipedia)
  { grapheme: "য", romanHint: "jô", group: "low", nameHint: "য্ (often affricate /dʒ/ initially)" },
  { grapheme: "র", romanHint: "rô", group: "low", nameHint: "র্" },
  { grapheme: "ল", romanHint: "lô", group: "low", nameHint: "ল্" },
  { grapheme: "শ", romanHint: "śô", group: "low", nameHint: "শ্" },
  { grapheme: "ষ", romanHint: "ṣô", group: "low", nameHint: "ষ্" },
  { grapheme: "স", romanHint: "sô", group: "low", nameHint: "স্" },
  { grapheme: "হ", romanHint: "hô", group: "low", nameHint: "হ্" },
  // Vidyasagar-era / modern additions
  { grapheme: "ড়", romanHint: "ṛô", group: "additional", nameHint: "ড়্ (flap allophone)" },
  { grapheme: "ঢ়", romanHint: "ṛhô", group: "additional", nameHint: "ঢ়্" },
  { grapheme: "য়", romanHint: "ẏô", group: "additional", nameHint: "অন্তঃস্থ য়" },
];

/** খণ্ড ত — special dead /t/ (syllable-final / cluster); common in tatsama. */
export const KHANDA_TA = "ৎ";

/**
 * Common conjunct-related codepoints — teach with a dedicated “conjuncts” unit.
 * (Full যুক্তাক্ষর are ligatures of these; see Wikipedia “Consonant conjuncts”.)
 */
export const CONJUNCT_MARKS = {
  /** হসন্ত — suppresses inherent vowel (virama) */
  virama: "\u09CD",
  /**
   * যফলা — virama + য (e.g. ক + this sequence → ক্য). Not the letter য় (U+09DF).
   */
  yaphala: "\u09CD\u09AF",
  /** রেফ — র + virama before the next consonant (e.g. র্ক) */
  reph: "\u09B0\u09CD",
  /** রফলা — virama + র after a consonant (e.g. ক্র) */
  raphala: "\u09CD\u09B0",
  /** নukta — e.g. ড় ঢ় */
  nukta: "\u09BC",
} as const;

/** Bengali digits ০–৯ */
export const BENGALI_DIGITS: { digit: string; value: number }[] = [
  { digit: "০", value: 0 },
  { digit: "১", value: 1 },
  { digit: "২", value: 2 },
  { digit: "৩", value: 3 },
  { digit: "৪", value: 4 },
  { digit: "৫", value: 5 },
  { digit: "৬", value: 6 },
  { digit: "৭", value: 7 },
  { digit: "৮", value: 8 },
  { digit: "৯", value: 9 },
];

/**
 * Assamese / extended glyphs sometimes seen in bilingual material (optional track).
 * See Wikipedia “Comparison of Bengali script with ancestral and related scripts”.
 */
export const EXTENDED_ASSAMESE_STYLE: { grapheme: string; note: string }[] = [
  { grapheme: "ৰ", note: "Assamese /r/ variant" },
  { grapheme: "ৱ", note: "w / labio-velar" },
];

/** Roman hints for স্বরবর্ণ only — use as `VOWEL_ROMAN` in course / quiz pools. */
export function vowelRomanHints(): Record<string, string> {
  return Object.fromEntries(INDEPENDENT_VOWELS.map((v) => [v.grapheme, v.romanHint]));
}

/** All independent vowel graphemes as a flat list */
export function getAllIndependentVowelGraphemes(): string[] {
  return INDEPENDENT_VOWELS.map((v) => v.grapheme);
}

/** All consonant graphemes in teaching order (বর্গ + low + additional) */
export function getAllConsonantGraphemes(): string[] {
  return CONSONANTS.map((c) => c.grapheme);
}

export function consonantsByGroup(group: ConsonantGroupId): ConsonantEntry[] {
  return CONSONANTS.filter((c) => c.group === group);
}

/** Build Record<grapheme, romanHint> for TTS / labels (merge with lesson-specific overrides). */
export function romanHintMap(): Record<string, string> {
  const m: Record<string, string> = { ...Object.fromEntries(INDEPENDENT_VOWELS.map((v) => [v.grapheme, v.romanHint])) };
  for (const c of CONSONANTS) m[c.grapheme] = c.romanHint;
  for (const d of DEPENDENT_VOWEL_SIGNS) m[d.grapheme] = d.romanHint;
  for (const { digit } of BENGALI_DIGITS) m[digit] = digit;
  m[KHANDA_TA] = "t";
  return m;
}
