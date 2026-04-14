import React, { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { getSortedUnits } from "../../data/courseData";
import { useProgress } from "../../context/ProgressContext";

const navy = "#1a2b48";
const redLogo = "#c0392b";
const textMuted = "#6b7280";
const textLocked = "#9ca3af";
const textStrong = "#111827";

export function Sidebar() {
  const { course, isLessonComplete } = useProgress();
  const units = useMemo(() => getSortedUnits(course), [course]);

  const unitAccessible = (unitIdx: number) => {
    if (unitIdx === 0) return true;
    const prev = units[unitIdx - 1];
    if (!prev?.lessons?.length) return false;
    const lastLesson = prev.lessons[prev.lessons.length - 1];
    return isLessonComplete(lastLesson.id);
  };

  return (
    <aside
      style={{
        width: 280,
        minHeight: "100vh",
        background: "#faf8f5",
        borderRight: "1px solid #e8e4dc",
        padding: "22px 16px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 22,
          paddingLeft: 4,
        }}
      >
        <span
          style={{
            fontFamily: '"Noto Sans Bengali", system-ui, sans-serif',
            fontSize: 28,
            fontWeight: 700,
            color: redLogo,
            lineHeight: 1,
          }}
          aria-hidden
        >
          ব
        </span>
        <span style={{ fontWeight: 800, fontSize: 17, color: navy, letterSpacing: "-0.02em" }}>Bideshi Learning</span>
      </div>

      <NavLink
        to="/dashboard"
        end
        style={({ isActive }) => ({
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 14px",
          borderRadius: 12,
          textDecoration: "none",
          fontSize: 14,
          fontWeight: 600,
          color: isActive ? "#fff" : textMuted,
          background: isActive ? navy : "transparent",
          transition: "background 0.15s, color 0.15s",
        })}
      >
        <span style={{ fontSize: 16, width: 22, textAlign: "center" }} aria-hidden>
          🏠
        </span>
        Home
      </NavLink>

      <NavLink
        to="/profile"
        style={({ isActive }) => ({
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 14px",
          borderRadius: 12,
          textDecoration: "none",
          fontSize: 14,
          fontWeight: 600,
          color: isActive ? "#fff" : textMuted,
          background: isActive ? navy : "transparent",
          transition: "background 0.15s, color 0.15s",
        })}
      >
        <span style={{ fontSize: 16, width: 22, textAlign: "center" }} aria-hidden>
          👤
        </span>
        Profile
      </NavLink>
      <NavLink
        to="/leaderboard"
        style={({ isActive }) => ({
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 14px",
          borderRadius: 12,
          textDecoration: "none",
          fontSize: 14,
          fontWeight: 600,
          color: isActive ? "#fff" : textMuted,
          background: isActive ? navy : "transparent",
          transition: "background 0.15s, color 0.15s",
        })}
      >
        <span style={{ fontSize: 16, width: 22, textAlign: "center" }} aria-hidden>
          🏆
        </span>
        Leaderboard
      </NavLink>
      <NavLink
        to="/assessments"
        style={({ isActive }) => ({
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 14px",
          borderRadius: 12,
          textDecoration: "none",
          fontSize: 14,
          fontWeight: 600,
          color: isActive ? "#fff" : textMuted,
          background: isActive ? navy : "transparent",
          transition: "background 0.15s, color 0.15s",
        })}
      >
        <span style={{ fontSize: 16, width: 22, textAlign: "center" }} aria-hidden>
          📝
        </span>
        Assessments
      </NavLink>
      <NavLink
        to="/preferences"
        style={({ isActive }) => ({
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "11px 14px",
          borderRadius: 12,
          textDecoration: "none",
          fontSize: 14,
          fontWeight: 600,
          color: isActive ? "#fff" : textMuted,
          background: isActive ? navy : "transparent",
          transition: "background 0.15s, color 0.15s",
        })}
      >
        <span style={{ fontSize: 16, width: 22, textAlign: "center" }} aria-hidden>
          ⚙️
        </span>
        Preferences
      </NavLink>

      <div
        style={{
          marginTop: 22,
          marginBottom: 10,
          paddingLeft: 4,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.1em",
          color: textMuted,
          textTransform: "uppercase",
        }}
      >
        Course units
      </div>

      {units.map((u, idx) => {
        const locked = !unitAccessible(idx);
        const row = (
          <>
            <span
              style={{
                fontWeight: locked ? 500 : 700,
                color: locked ? textLocked : textStrong,
                flex: 1,
                textAlign: "left",
                fontSize: 14,
              }}
            >
              {u.order} {u.title}
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                color: locked ? textLocked : textStrong,
                fontSize: 16,
                lineHeight: 1,
              }}
              aria-hidden
            >
              {locked && <span style={{ fontSize: 12 }}>🔒</span>}
              <span style={{ opacity: locked ? 0.45 : 0.75, fontWeight: 300 }}>›</span>
            </span>
          </>
        );

        if (locked) {
          return (
            <div
              key={u.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 12px",
                borderRadius: 10,
                cursor: "not-allowed",
                userSelect: "none",
              }}
            >
              {row}
            </div>
          );
        }

        return (
          <NavLink
            key={u.id}
            to={`/unit/${u.id}`}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 12px",
              borderRadius: 10,
              textDecoration: "none",
              color: "inherit",
              background: isActive ? "rgba(26, 43, 72, 0.06)" : "transparent",
            })}
          >
            {row}
          </NavLink>
        );
      })}
    </aside>
  );
}
