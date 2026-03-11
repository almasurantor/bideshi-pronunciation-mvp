/**
 * Normalizes Bangla (and general) text for fair comparison in pronunciation scoring.
 * - Unicode NFC normalization
 * - Trim and collapse whitespace
 * - Remove punctuation
 * - No lowercase for Bangla (script has no case); kept for future Latin support
 */

const PUNCTUATION_REGEX = /[\u2000-\u206F\u2E00-\u2E7F\\'!"#$%&()*+,\-./:;<=>?@[\]^_`{|}~\s]+/gu;

export function normalizeBanglaText(text: string): string {
  if (typeof text !== "string") return "";

  let normalized = text
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .replace(PUNCTUATION_REGEX, "");

  // Optional: lowercase for Latin script if we ever mix scripts
  // normalized = normalized.toLowerCase();
  return normalized.trim();
}
