import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { BADGE_DEFINITIONS } from "../data/badges";

const navy = "#1a2b48";

export function ProfilePage() {
  const { snapshot, setDisplayName, resetProgress } = useProgress();
  const [name, setName] = useState(snapshot.displayName === "Learner" ? "" : snapshot.displayName);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(snapshot.displayName === "Learner" ? "" : snapshot.displayName);
  }, [snapshot.displayName]);

  const earnedSet = new Set(snapshot.earnedBadgeIds);

  const onSave = () => {
    setDisplayName(name.trim() || "Learner");
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <h1 style={{ color: navy, fontWeight: 800, marginTop: 0 }}>Profile</h1>
      <p style={{ color: "#6b7280", marginBottom: 24 }}>
        Your name appears on the dashboard and leaderboard. Badges unlock as you learn—they’re based on your real progress.
      </p>

      <section
        style={{
          padding: 20,
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #e8e4dc",
          marginBottom: 20,
        }}
      >
        <label htmlFor="display-name" style={{ fontWeight: 700, color: navy, display: "block", marginBottom: 8 }}>
          Display name
        </label>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <input
            id="display-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            maxLength={48}
            style={{
              flex: "1 1 200px",
              padding: "12px 14px",
              borderRadius: 12,
              border: "1px solid #e5e7eb",
              fontSize: 16,
            }}
          />
          <button
            type="button"
            onClick={onSave}
            style={{
              padding: "12px 20px",
              borderRadius: 12,
              border: "none",
              background: navy,
              color: "#fff",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            Save
          </button>
        </div>
        {saved && (
          <p style={{ color: "#16a34a", fontSize: 14, marginTop: 12, marginBottom: 0 }}>Saved.</p>
        )}
      </section>

      <section
        style={{
          padding: 20,
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #e8e4dc",
          marginBottom: 20,
        }}
      >
        <h2 style={{ margin: "0 0 16px", fontSize: "1.1rem", color: navy }}>Badges</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
          {BADGE_DEFINITIONS.map((b) => {
            const earned = earnedSet.has(b.id);
            return (
              <li
                key={b.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: 12,
                  borderRadius: 12,
                  background: earned ? "rgba(34, 197, 94, 0.08)" : "#f9fafb",
                  border: `1px solid ${earned ? "#86efac" : "#e5e7eb"}`,
                }}
              >
                <span style={{ fontSize: 22 }} aria-hidden>
                  {earned ? "🏅" : "○"}
                </span>
                <div>
                  <div style={{ fontWeight: 700, color: navy }}>{b.title}</div>
                  <div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>{b.description}</div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        style={{
          padding: 20,
          background: "#fff3cd",
          borderRadius: 16,
          border: "1px solid #fde68a",
        }}
      >
        <h2 style={{ margin: "0 0 8px", fontSize: "1rem", color: "#92400e" }}>Reset progress</h2>
        <p style={{ margin: "0 0 12px", fontSize: 14, color: "#78350f" }}>
          Clears XP, streak, completed lessons, lesson resume state, and name. This cannot be undone.
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Reset all learning progress on this device?")) resetProgress();
          }}
          style={{
            padding: "10px 16px",
            borderRadius: 10,
            border: "1px solid #b45309",
            background: "#fff",
            color: "#b45309",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Reset all progress
        </button>
      </section>

      <p style={{ marginTop: 24 }}>
        <Link to="/dashboard" style={{ color: navy, fontWeight: 700 }}>
          ← Dashboard
        </Link>
      </p>
    </div>
  );
}
