/** Shared letter ↔ roman pairs for matching / listening labs & course activities. */
export type MatchPair = {
  id: string;
  letter: string;
  roman: string;
};

export const MATCH_POOL: MatchPair[] = [
  { id: "k", letter: "ক", roman: "kô" },
  { id: "kh", letter: "খ", roman: "khô" },
  { id: "g", letter: "গ", roman: "gô" },
  { id: "gh", letter: "ঘ", roman: "ghô" },
  { id: "c", letter: "চ", roman: "chô" },
  { id: "jh", letter: "ঝ", roman: "jhô" },
  { id: "t", letter: "ত", roman: "tô" },
  { id: "th", letter: "থ", roman: "thô" },
  { id: "d", letter: "দ", roman: "dô" },
  { id: "dh", letter: "ধ", roman: "dhô" },
  { id: "p", letter: "প", roman: "pô" },
  { id: "ph", letter: "ফ", roman: "phô" },
];

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickQuestionPairs(count: number): MatchPair[] {
  const pool = shuffle(MATCH_POOL);
  return pool.slice(0, count);
}
