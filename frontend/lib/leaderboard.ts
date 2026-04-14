/** Local “community” leaderboard: deterministic simulated peers + your XP (no backend). */

import type { LeaderboardPeriod } from "./xpLedger";

const POOL = 200;

const FIRST_NAMES = [
  "Aisha", "Rahim", "Nadia", "Karim", "Sumi", "Tanvir", "Farah", "Imran", "Priya", "Arif",
  "Lamia", "Shuvo", "Mitu", "Hasan", "Rupa", "Joy", "Nabila", "Faisal", "Tania", "Rafiq",
];

function pseudoXp(seed: number, period: LeaderboardPeriod): number {
  const periodSalt = period === "week" ? 17 : period === "month" ? 41 : 0;
  const x = Math.sin((seed + periodSalt) * 127.1 + 311.7) * 10000;
  const f = x - Math.floor(x);
  const base = Math.floor(f * 4800) + 15;
  if (period === "week") return Math.floor(base * 0.22) + 8;
  if (period === "month") return Math.floor(base * 0.48) + 18;
  return base;
}

function peerName(i: number): string {
  const fn = FIRST_NAMES[i % FIRST_NAMES.length];
  const ln = (i * 7) % 99;
  return `${fn} ${ln}`;
}

export type LeaderboardRow = {
  rank: number;
  name: string;
  xp: number;
  isYou: boolean;
};

export function buildLeaderboardRows(
  userXp: number,
  displayName: string,
  period: LeaderboardPeriod = "all",
): LeaderboardRow[] {
  const peers: { name: string; xp: number; isYou: boolean }[] = [];
  for (let i = 0; i < POOL - 1; i += 1) {
    peers.push({ name: peerName(i), xp: pseudoXp(i + 1, period), isYou: false });
  }
  peers.push({ name: displayName.trim() || "You", xp: userXp, isYou: true });

  peers.sort((a, b) => b.xp - a.xp);

  let rank = 1;
  const rows: LeaderboardRow[] = [];
  for (let i = 0; i < peers.length; i += 1) {
    if (i > 0 && peers[i].xp < peers[i - 1].xp) rank = i + 1;
    rows.push({
      rank,
      name: peers[i].name,
      xp: peers[i].xp,
      isYou: peers[i].isYou,
    });
  }
  return rows;
}

export function getYourRank(
  userXp: number,
  displayName: string,
  period: LeaderboardPeriod = "all",
): { rank: number; total: number; percentileTop: number } {
  const rows = buildLeaderboardRows(userXp, displayName, period);
  const you = rows.find((r) => r.isYou);
  const rank = you?.rank ?? rows.length;
  const percentileTop = Math.round((rank / POOL) * 100);
  return { rank, total: POOL, percentileTop: Math.min(100, Math.max(1, percentileTop)) };
}

export function avatarLetterFromName(name: string): string {
  const t = name.trim();
  if (!t) return "?";
  const ch = t[0];
  return ch.toUpperCase();
}
