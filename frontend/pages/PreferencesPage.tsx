import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProgress, type UserPreferences } from "../context/ProgressContext";

const navy = "#1a2b48";
const gold = "#eab308";

const GOALS = [5, 10, 15, 20] as const;

const PROF: { id: UserPreferences["proficiency"]; title: string; sub: string }[] = [
  { id: "complete_beginner", title: "Complete Beginner", sub: "I don't know any Bangla" },
  { id: "beginner", title: "Beginner", sub: "I know some letters and words" },
  { id: "intermediate", title: "Intermediate", sub: "I can read and write basic sentences" },
  { id: "advanced", title: "Advanced", sub: "I want to improve my fluency" },
];

export function PreferencesPage() {
  const { snapshot, setPreferences } = useProgress();
  const p = snapshot.preferences;

  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<UserPreferences["dailyGoalMinutes"]>(p.dailyGoalMinutes);
  const [proficiency, setProficiency] = useState<UserPreferences["proficiency"]>(p.proficiency);
  const [dailyReminders, setDailyReminders] = useState(p.dailyReminders);
  const [streakNotifications, setStreakNotifications] = useState(p.streakNotifications);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setDailyGoalMinutes(p.dailyGoalMinutes);
    setProficiency(p.proficiency);
    setDailyReminders(p.dailyReminders);
    setStreakNotifications(p.streakNotifications);
  }, [p.dailyGoalMinutes, p.proficiency, p.dailyReminders, p.streakNotifications]);

  const save = () => {
    setPreferences({
      dailyGoalMinutes,
      proficiency,
      dailyReminders,
      streakNotifications,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <h1 style={{ color: navy, fontWeight: 800, marginTop: 0, display: "flex", alignItems: "center", gap: 10 }}>
        <span aria-hidden>⚙️</span> Learning Preferences
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 24 }}>These settings are saved on this device and used for reminders and your study goal.</p>

      <section
        style={{
          padding: 22,
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #e8e4dc",
          marginBottom: 18,
        }}
      >
        <h2 style={{ margin: "0 0 14px", fontSize: "1.05rem", color: navy }}>Daily Learning Goal</h2>
        <p style={{ margin: "0 0 14px", color: "#6b7280", fontSize: 14 }}>How much time do you want to spend learning each day?</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {GOALS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setDailyGoalMinutes(g)}
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                border: `2px solid ${dailyGoalMinutes === g ? gold : "#e5e7eb"}`,
                background: dailyGoalMinutes === g ? "#fef9c3" : "#fff",
                fontWeight: 700,
                cursor: "pointer",
                color: navy,
              }}
            >
              {g} min
            </button>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: 22,
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #e8e4dc",
          marginBottom: 18,
        }}
      >
        <h2 style={{ margin: "0 0 14px", fontSize: "1.05rem", color: navy }}>Current Proficiency</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {PROF.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => setProficiency(row.id)}
              style={{
                textAlign: "left",
                padding: "14px 16px",
                borderRadius: 12,
                border: `2px solid ${proficiency === row.id ? navy : "#e5e7eb"}`,
                background: "#fff",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: 800, color: navy }}>{row.title}</div>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>{row.sub}</div>
            </button>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: 22,
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #e8e4dc",
          marginBottom: 22,
        }}
      >
        <h2 style={{ margin: "0 0 14px", fontSize: "1.05rem", color: navy }}>Notifications</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, cursor: "pointer" }}>
            <div>
              <div style={{ fontWeight: 700, color: navy }}>Daily Reminders</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Get reminded to practice</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={dailyReminders}
              onClick={() => setDailyReminders((v) => !v)}
              style={{
                width: 52,
                height: 28,
                borderRadius: 999,
                border: "none",
                background: dailyReminders ? gold : "#e5e7eb",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 3,
                  left: dailyReminders ? 26 : 3,
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "#fff",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  transition: "left 0.15s",
                }}
              />
            </button>
          </label>
          <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, cursor: "pointer" }}>
            <div>
              <div style={{ fontWeight: 700, color: navy }}>Streak Notifications</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Alerts when your streak is at risk</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={streakNotifications}
              onClick={() => setStreakNotifications((v) => !v)}
              style={{
                width: 52,
                height: 28,
                borderRadius: 999,
                border: "none",
                background: streakNotifications ? gold : "#e5e7eb",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 3,
                  left: streakNotifications ? 26 : 3,
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "#fff",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  transition: "left 0.15s",
                }}
              />
            </button>
          </label>
        </div>
      </section>

      <button
        type="button"
        onClick={save}
        style={{
          width: "100%",
          padding: "14px 20px",
          borderRadius: 12,
          border: "none",
          background: navy,
          color: "#fff",
          fontWeight: 800,
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        Save Preferences
      </button>
      {saved && (
        <p style={{ marginTop: 12, color: "#16a34a", fontWeight: 600, textAlign: "center" }}>Preferences saved.</p>
      )}

      <p style={{ marginTop: 28 }}>
        <Link to="/dashboard" style={{ color: navy, fontWeight: 700 }}>
          ← Dashboard
        </Link>
      </p>
    </div>
  );
}
