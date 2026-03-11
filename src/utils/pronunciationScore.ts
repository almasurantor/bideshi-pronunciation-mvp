/**
 * Pronunciation accuracy scoring using Levenshtein distance and optional WER.
 *
 * FUTURE EXPANSION:
 * - Sentence-level pronunciation: use computeWER and word-level alignment.
 * - Phoneme-based comparison: map graphemes to phonemes (e.g. Bangla IPA) then compare.
 * - Per-letter highlighting: return edit script (insert/delete/substitute) per character.
 */

import Levenshtein from "fast-levenshtein";

export interface PronunciationResult {
  score: number;
  passed: boolean;
  feedback: string;
}

/** Configurable threshold (0–100). Default 75. */
const DEFAULT_PASS_THRESHOLD = 75;

const FEEDBACK_MESSAGES = {
  excellent: "Excellent pronunciation",
  almost: "Almost correct, try refining",
  incorrect: "Incorrect, please try again",
} as const;

/**
 * Computes similarity percentage from Levenshtein distance.
 * score = (1 - distance / maxLength) * 100, clamped to 0–100.
 */
export function calculatePronunciationScore(
  expected: string,
  actual: string,
  passThreshold: number = DEFAULT_PASS_THRESHOLD
): PronunciationResult {
  const exp = expected.trim();
  const act = actual.trim();

  if (exp.length === 0 && act.length === 0) {
    return {
      score: 100,
      passed: true,
      feedback: FEEDBACK_MESSAGES.excellent,
    };
  }

  const maxLength = Math.max(exp.length, act.length, 1);
  const distance = Levenshtein.get(exp, act);
  const similarity = (1 - distance / maxLength) * 100;
  const score = Math.round(Math.max(0, Math.min(100, similarity)));
  const passed = score >= passThreshold;

  let feedback: string;
  if (score >= 90) feedback = FEEDBACK_MESSAGES.excellent;
  else if (score >= 75) feedback = FEEDBACK_MESSAGES.almost;
  else feedback = FEEDBACK_MESSAGES.incorrect;

  return { score, passed, feedback };
}

/**
 * Optional: Word Error Rate (WER) for sentence-level in the future.
 * WER = (S + D + I) / N where S=substitutions, D=deletions, I=insertions, N=ref words.
 * Currently we do single-word comparison; this is here for future sentence support.
 */
export function computeWER(reference: string, hypothesis: string): number {
  const refWords = reference.split(/\s+/).filter(Boolean);
  const hypWords = hypothesis.split(/\s+/).filter(Boolean);
  if (refWords.length === 0) return hypWords.length > 0 ? 1 : 0;
  const distance = Levenshtein.get(refWords.join(" "), hypWords.join(" "));
  return distance / refWords.length;
}
