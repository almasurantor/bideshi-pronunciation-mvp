import React from "react";
import { Link, useParams } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { findUnit, lessonLettersSummary } from "../data/courseData";

export function UnitPage() {
  const { unitId } = useParams<{ unitId: string }>();
  const { course, isLessonUnlocked, isLessonComplete, setLastLesson } = useProgress();
  const unit = unitId ? findUnit(course, unitId) : undefined;

  if (!unit) {
    return (
      <div>
        <p>Unit not found.</p>
        <Link to="/dashboard">Back to home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <Link to="/dashboard" style={{ fontSize: 14, color: "var(--primary)", fontWeight: 600 }}>
        ← Home
      </Link>
      <h1 style={{ marginTop: 12, color: "var(--primary)" }}>
        Unit {unit.order}: {unit.title}
      </h1>
      {unit.description && <p style={{ color: "var(--text-muted)" }}>{unit.description}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 16,
          marginTop: 24,
        }}
      >
        {unit.lessons.map((lesson, idx) => {
          const unlocked = isLessonUnlocked(lesson.id);
          const done = isLessonComplete(lesson.id);
          return (
            <div
              key={lesson.id}
              style={{
                padding: 20,
                borderRadius: 16,
                background: "var(--surface)",
                border: `1px solid ${done ? "var(--success)" : "var(--border)"}`,
                boxShadow: "var(--shadow)",
                opacity: unlocked ? 1 : 0.55,
              }}
            >
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Lesson {idx + 1}</div>
              <div className="bangla" style={{ fontSize: "1.75rem", marginTop: 6, minHeight: "2rem" }}>
                {lessonLettersSummary(lesson)}
              </div>
              <div style={{ fontWeight: 700, marginTop: 8 }}>{lesson.title}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>+{lesson.xpReward} XP</div>
              {unlocked ? (
                <Link
                  to={`/lesson/${lesson.id}`}
                  onClick={() => setLastLesson(lesson.id)}
                  style={{
                    display: "inline-block",
                    marginTop: 14,
                    padding: "8px 14px",
                    borderRadius: 10,
                    background: "var(--duo-gold, #eab308)",
                    color: "#fff",
                    fontWeight: 700,
                    textDecoration: "none",
                    fontSize: 14,
                  }}
                >
                  {done ? "Review" : "Start"}
                </Link>
              ) : (
                <div style={{ marginTop: 14, fontSize: 13 }}>🔒 Locked</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
