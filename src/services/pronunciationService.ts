/**
 * Orchestrates: transcribe audio → normalize → score.
 * Single responsibility: take file path + expected word, return result.
 *
 * FUTURE EXPANSION: Storing user history, progress tracking, and multiple words
 * or sentence-level checks would integrate here (e.g. persist result to DB).
 */

import { transcribeAudio } from "./googleTranscribeService";
import { normalizeBanglaText } from "../utils/normalizeBanglaText";
import { calculatePronunciationScore } from "../utils/pronunciationScore";
import { config } from "../config";

export interface PronunciationCheckResult {
  expectedWord: string;
  transcription: string;
  score: number;
  passed: boolean;
  feedback: string;
}

export async function checkPronunciation(
  audioFilePath: string,
  expectedWord: string
): Promise<PronunciationCheckResult> {
  const rawTranscription = await transcribeAudio(audioFilePath);
  const normalizedExpected = normalizeBanglaText(expectedWord);
  const normalizedActual = normalizeBanglaText(rawTranscription);

  const { score, passed, feedback } = calculatePronunciationScore(
    normalizedExpected,
    normalizedActual,
    config.pronunciation.passThreshold
  );

  return {
    expectedWord: expectedWord,
    transcription: rawTranscription.trim(),
    score,
    passed,
    feedback,
  };
}

/**
 * Score only (no audio, no OpenAI). Use for testing or with browser speech-to-text.
 */
export function scoreOnly(expectedWord: string, transcription: string): PronunciationCheckResult {
  const normalizedExpected = normalizeBanglaText(expectedWord);
  const normalizedActual = normalizeBanglaText(transcription);

  const { score, passed, feedback } = calculatePronunciationScore(
    normalizedExpected,
    normalizedActual,
    config.pronunciation.passThreshold
  );

  return {
    expectedWord: expectedWord,
    transcription: transcription.trim(),
    score,
    passed,
    feedback,
  };
}
