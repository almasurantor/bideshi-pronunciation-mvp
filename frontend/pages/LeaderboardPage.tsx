import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { avatarLetterFromName, buildLeaderboardRows } from "../lib/leaderboard";
import type { LeaderboardPeriod } from "../lib/xpLedger";
import { getUserXpForPeriod } from "../lib/xpLedger";

const navy = "#1a2b48";
const gold = "#eab308";
const tabActive = navy;
const tabIdle = "#fff";

function Avatar({
  name,
  size = 56,
  bg = navy,
}: {
  name: string;
  size?: number;
  bg?: string;
}) {
  const L = avatarLetterFromName(name);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: bg,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 800,
        fontSize: size * 0.36,
        flexShrink: 0,
        border: "3px solid #fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
      }}
    >
      {L}
    </div>
  );
}

function PodiumBlock({
  row,
  height,
  medal,
}: {
  row: LeaderboardRow;
  height: number;
  medal: string;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, maxWidth: 160 }}>
      <Avatar name={row.name} size={52} bg={row.isYou ? "#2563eb" : "#93c5fd"} />
      <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", marginTop: 8, textAlign: "center" }}>{row.name}</div>
      <div style={{ fontSize: 13, fontWeight: 800, color: navy, marginTop: 2 }}>{row.xp.toLocaleString()} XP</div>
      <div style={{ fontSize: 22, marginTop: 4 }} aria-hidden>
        {medal}
      </div>
      <div
        style={{
          marginTop: 8,
          width: "100%",
          height,
          borderRadius: "12px 12px 0 0",
          background: `linear-gradient(180deg, ${gold} 0%, #fbbf24 100%)`,
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.35)",
        }}
      />
    </div>
  );
}

export function LeaderboardPage() {
  const { snapshot } = useProgress();
  const [period, setPeriod] = useState<LeaderboardPeriod>("week");

  const userXp = useMemo(() => getUserXpForPeriod(snapshot, period), [snapshot, period]);

  const rows = useMemo(
    () => buildLeaderboardRows(userXp, snapshot.displayName, period),
    [userXp, snapshot.displayName, period],
  );

  const you = useMemo(() => rows.find((r) => r.isYou), [rows]);
  const top3 = rows.slice(0, 3);
  const first = top3[0];
  const second = top3[1];
  const third = top3[2];
  const rest = rows.slice(3);

  const periodLabel =
    period === "week" ? "This Week" : period === "month" ? "This Month" : "All Time";

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ color: navy, fontWeight: 800, marginTop: 0, display: "flex", alignItems: "center", gap: 10 }}>
        <span aria-hidden>🏆</span> Leaderboard
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 16, fontSize: 14 }}>
        Your XP for <strong>{periodLabel}</strong> is tracked when you complete lessons. Other learners are simulated locally so you can see rank — no account required.
      </p>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
        {(
          [
            ["week", "This Week"],
            ["month", "This Month"],
            ["all", "All Time"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setPeriod(key)}
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              border: `2px solid ${period === key ? navy : "#e5e7eb"}`,
              background: period === key ? tabActive : tabIdle,
              color: period === key ? "#fff" : navy,
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Podium */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 12,
          padding: "24px 16px 0",
          marginBottom: 20,
        }}
      >
        {second && <PodiumBlock row={second} height={100} medal="🥈" />}
        {first && <PodiumBlock row={first} height={130} medal="👑" />}
        {third && <PodiumBlock row={third} height={80} medal="🥉" />}
      </div>

      {/* You */}
      {you && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "16px 20px",
            marginBottom: 20,
            background: "#fff",
            borderRadius: 16,
            border: `3px solid ${gold}`,
            boxShadow: "0 4px 16px rgba(234, 179, 8, 0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
            <span style={{ fontWeight: 800, color: navy, fontSize: 18 }}>#{you.rank}</span>
            <Avatar name={you.name} size={48} bg="#2563eb" />
            <span style={{ fontWeight: 800, color: navy, fontSize: 17 }}>You</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 20, color: "#ca8a04", fontVariantNumeric: "tabular-nums" }}>
            {you.xp.toLocaleString()} XP
          </span>
        </div>
      )}

      {/* All rankings */}
      <section
        style={{
          background: "#e0f2fe",
          borderRadius: 16,
          padding: "12px 12px 8px",
          border: "1px solid #bae6fd",
        }}
      >
        <h2 style={{ margin: "4px 8px 12px", fontSize: 15, fontWeight: 800, color: navy }}>All Rankings</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 420, overflow: "auto" }}>
          {rest.map((r, i) => (
            <div
              key={`${r.rank}-${r.name}-${i}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 14px",
                background: "#fff",
                borderRadius: 12,
                border: r.isYou ? `2px solid ${gold}` : "1px solid #e5e7eb",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                <span style={{ fontWeight: 800, color: "#6b7280", width: 36 }}>#{r.rank}</span>
                <Avatar name={r.name} size={40} bg={r.isYou ? "#2563eb" : navy} />
                <span style={{ fontWeight: r.isYou ? 800 : 600, color: navy }}>{r.name}</span>
              </div>
              <span style={{ fontWeight: 800, color: navy, fontVariantNumeric: "tabular-nums" }}>{r.xp.toLocaleString()} XP</span>
            </div>
          ))}
        </div>
      </section>

      <p style={{ marginTop: 20, fontSize: 13, color: "#9ca3af" }}>
        Set your name in{" "}
        <Link to="/profile" style={{ color: navy, fontWeight: 700 }}>
          Profile
        </Link>{" "}
        so “You” matches your display name on the board.
      </p>

      <p style={{ marginTop: 12 }}>
        <Link to="/dashboard" style={{ color: navy, fontWeight: 700 }}>
          ← Dashboard
        </Link>
      </p>
    </div>
  );
}
