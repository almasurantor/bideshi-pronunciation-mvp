import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { BADGE_DEFINITIONS } from "../data/badges";
import {
  findUnit,
  getFlatLessons,
  getSortedUnits,
  lessonLettersSummary,
  lessonPreviewGlyph,
  type Lesson,
} from "../data/courseData";
import { getYourRank } from "../lib/leaderboard";

const navy = "#1a2b48";
const cream = "#faf9f6";
const sectionBlue = "#93c5fd";
const XP_PER_LEVEL = 150;

function xpToNextLevel(xp: number, level: number): number {
  const nextThreshold = level * XP_PER_LEVEL;
  return Math.max(0, nextThreshold - xp);
}

const GRID_LESSON_SLOTS = 10;

export function DashboardPage() {
  const { course, snapshot, level, isLessonComplete, isLessonUnlocked, setLastLesson } = useProgress();
  const rankInfo = useMemo(
    () => getYourRank(snapshot.xp, snapshot.displayName),
    [snapshot.xp, snapshot.displayName],
  );
  const totalBadgeCount = BADGE_DEFINITIONS.length;
  const units = getSortedUnits(course);
  const flat = getFlatLessons(course);
  const unit1 = units[0];

  const continueLesson = useMemo(() => {
    if (snapshot.lastLessonId && isLessonUnlocked(snapshot.lastLessonId)) {
      const l = flat.find((x) => x.id === snapshot.lastLessonId);
      if (l && !isLessonComplete(l.id)) return l;
    }
    return flat.find((l) => isLessonUnlocked(l.id) && !isLessonComplete(l.id)) ?? null;
  }, [flat, snapshot.lastLessonId, isLessonUnlocked, isLessonComplete]);

  const continueUnit = continueLesson ? findUnit(course, continueLesson.unitId) : unit1;
  const lastLessonForReview = flat.length ? flat[flat.length - 1] : null;

  const completedCount = flat.filter((l) => isLessonComplete(l.id)).length;
  const totalLessons = flat.length;
  const progressFrac = completedCount / Math.max(1, totalLessons);
  const allComplete = totalLessons > 0 && completedCount === totalLessons;

  const firstIncompleteId = flat.find((l) => isLessonUnlocked(l.id) && !isLessonComplete(l.id))?.id ?? null;

  const currentLessonActivityProgress = useMemo(() => {
    if (!firstIncompleteId) return 0;
    const lesson = flat.find((l) => l.id === firstIncompleteId);
    if (!lesson || isLessonComplete(lesson.id)) return 0;
    const actTotal = lesson.activities.length || 1;
    const next = snapshot.lessonNextActivityIndex?.[lesson.id] ?? 0;
    return Math.min(1, next / actTotal);
  }, [firstIncompleteId, flat, isLessonComplete, snapshot.lessonNextActivityIndex]);

  const lessonSlots = useMemo(() => {
    const slots: (Lesson | null)[] = flat.slice(0, GRID_LESSON_SLOTS);
    while (slots.length < GRID_LESSON_SLOTS) slots.push(null);
    return slots.slice(0, GRID_LESSON_SLOTS);
  }, [flat]);

  const displayLetter = (lesson: Lesson | null) => {
    if (!lesson) return "···";
    return lessonPreviewGlyph(lesson);
  };

  const toNext = xpToNextLevel(snapshot.xp, level);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      {allComplete && (
        <div
          style={{
            marginBottom: 20,
            padding: "18px 22px",
            borderRadius: 16,
            background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 45%, #fef9c3 100%)",
            border: "2px solid #34d399",
            boxShadow: "0 4px 20px rgba(16, 185, 129, 0.15)",
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 8 }} aria-hidden>
            🎉
          </div>
          <h2 style={{ margin: 0, fontSize: "1.35rem", color: navy, fontWeight: 800 }}>Course complete!</h2>
          <p style={{ margin: "8px 0 0", color: "#047857", fontSize: 15, lineHeight: 1.5, fontWeight: 600 }}>
            You’ve finished every lesson in <strong>Bangla Foundations</strong>. Revisit any lesson below to practice, or check your badges on{" "}
            <Link to="/profile" style={{ color: navy, fontWeight: 800 }}>
              Profile
            </Link>
            .
          </p>
        </div>
      )}

      {/* Your progress row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: navy, marginBottom: 8 }}>Your Progress</div>
          <div style={{ height: 8, borderRadius: 999, background: "#e5e7eb", overflow: "hidden" }}>
            <div
              style={{
                width: `${Math.round(progressFrac * 100)}%`,
                height: "100%",
                background: "#eab308",
                borderRadius: 999,
                transition: "width 0.4s ease",
              }}
            />
          </div>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#6b7280", whiteSpace: "nowrap" }}>
          {completedCount}/{totalLessons} Lessons
        </div>
      </div>

      {/* Welcome banner */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          padding: "22px 26px",
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #e8e4dc",
          boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
          marginBottom: 20,
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "1.5rem", color: navy, fontWeight: 800 }}>
            Welcome back, {snapshot.displayName.trim() || "Learner"}! <span aria-hidden>👋</span>
          </h1>
          <p style={{ margin: "8px 0 0", color: "#6b7280", fontSize: 15 }}>Want to continue your learning journey?</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: navy }}>Level {level}</div>
          <div style={{ fontSize: "2rem", fontWeight: 800, color: "#ca8a04", lineHeight: 1.2 }}>{snapshot.xp} XP</div>
        </div>
      </div>

      {/* Stats grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        {[
          {
            icon: "🔥",
            value: String(snapshot.streak),
            title: "Streak",
            sub: "Don't break it!",
            subColor: "#6b7280",
            link: null as string | null,
          },
          {
            icon: "📊",
            value: String(level),
            title: "Current Level",
            sub: `${toNext} xp to next level`,
            subColor: "#ca8a04",
            link: null as string | null,
          },
          {
            icon: "🏆",
            value: `#${rankInfo.rank}`,
            title: "Leaderboard",
            sub: `of ${rankInfo.total} local learners · top ${rankInfo.percentileTop}%`,
            subColor: navy,
            subBold: true,
            link: "/leaderboard" as string | null,
          },
          {
            icon: "🎯",
            value: `${snapshot.earnedBadgeIds.length}`,
            title: "Badges Earned",
            sub: `${Math.max(0, totalBadgeCount - snapshot.earnedBadgeIds.length)} more to unlock`,
            subColor: "#6b7280",
            link: "/profile" as string | null,
          },
        ].map((s) => (
          <div
            key={s.title}
            style={{
              padding: "16px 14px",
              background: "#fff",
              borderRadius: 14,
              border: "1px solid #e8e4dc",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: navy }}>{s.value}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginTop: 4 }}>{s.title}</div>
            {s.link ? (
              <Link
                to={s.link}
                style={{
                  fontSize: 11,
                  color: s.subColor,
                  marginTop: 6,
                  fontWeight: s.subBold ? 700 : 400,
                  display: "inline-block",
                  textDecoration: "none",
                }}
              >
                {s.sub} →
              </Link>
            ) : (
              <div style={{ fontSize: 11, color: s.subColor, marginTop: 6, fontWeight: s.subBold ? 700 : 400 }}>{s.sub}</div>
            )}
          </div>
        ))}
      </div>

      {/* Continue + Assessment */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
          marginBottom: 28,
        }}
      >
        {allComplete && lastLessonForReview ? (
          <div
            style={{
              display: "flex",
              gap: 18,
              alignItems: "center",
              padding: 20,
              background: "#fff",
              borderRadius: 16,
              border: "2px solid #34d399",
              boxShadow: "0 2px 12px rgba(16, 185, 129, 0.12)",
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 14,
                background: cream,
                border: "2px solid #a7f3d0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span className="bangla" style={{ fontSize: "2.5rem", color: navy }}>
                {lessonPreviewGlyph(lastLessonForReview)}
              </span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Review & practice
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.05rem", color: navy, marginTop: 6 }}>You’re all caught up</div>
              <div style={{ fontSize: 14, color: "#6b7280", marginTop: 4 }}>
                Open any lesson to practice again — for example, your last lesson: {lastLessonForReview.title}
              </div>
              <Link
                to={`/lesson/${lastLessonForReview.id}`}
                onClick={() => setLastLesson(lastLessonForReview.id)}
                style={{
                  display: "inline-block",
                  marginTop: 14,
                  padding: "12px 22px",
                  borderRadius: 12,
                  background: "#059669",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: 14,
                  textDecoration: "none",
                }}
              >
                Review last lesson →
              </Link>
            </div>
          </div>
        ) : (
          continueLesson && (
            <div
              style={{
                display: "flex",
                gap: 18,
                alignItems: "center",
                padding: 20,
                background: "#fff",
                borderRadius: 16,
                border: "1px solid #e8e4dc",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: 14,
                  background: cream,
                  border: "2px solid #e8e4dc",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span className="bangla" style={{ fontSize: "2.5rem", color: navy }}>
                  {lessonPreviewGlyph(continueLesson)}
                </span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#ca8a04", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  Continue learning
                </div>
                <div style={{ fontWeight: 800, fontSize: "1.05rem", color: navy, marginTop: 6 }}>
                  Unit {continueUnit?.order ?? 1}: {continueUnit?.title ?? "Vowels"}
                </div>
                <div style={{ fontSize: 14, color: "#6b7280", marginTop: 4 }}>
                  Lesson {flat.findIndex((l) => l.id === continueLesson.id) + 1} — {lessonLettersSummary(continueLesson)}
                </div>
                <Link
                  to={`/lesson/${continueLesson.id}`}
                  onClick={() => setLastLesson(continueLesson.id)}
                  style={{
                    display: "inline-block",
                    marginTop: 14,
                    padding: "12px 22px",
                    borderRadius: 12,
                    background: navy,
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 14,
                    textDecoration: "none",
                  }}
                >
                  Continue Lesson →
                </Link>
              </div>
            </div>
          )
        )}

        <div
          style={{
            padding: 20,
            background: "#fff",
            borderRadius: 16,
            border: "1px solid #e8e4dc",
            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
            display: "flex",
            gap: 16,
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: 48, lineHeight: 1 }} aria-hidden>
            ✏️
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: "1.05rem", color: navy }}>Unit Assessment</div>
            <p style={{ margin: "8px 0 0", fontSize: 14, color: "#6b7280", lineHeight: 1.5 }}>
              Test your knowledge and earn bonus XP!
            </p>
            <button
              type="button"
              title="Coming soon"
              style={{
                marginTop: 12,
                padding: "10px 18px",
                borderRadius: 10,
                border: `2px solid ${navy}`,
                background: "#fff",
                color: navy,
                fontWeight: 700,
                cursor: "not-allowed",
                opacity: 0.65,
              }}
            >
              Start test
            </button>
          </div>
        </div>
      </div>

      {/* All lessons — bordered section */}
      <section
        style={{
          background: "#fff",
          borderRadius: 16,
          border: `2px solid ${sectionBlue}`,
          padding: "20px 20px 24px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        }}
      >
        <h2 style={{ margin: "0 0 18px", fontSize: "1.15rem", color: navy, fontWeight: 800 }}>All Lessons</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
            gap: 12,
          }}
        >
          {lessonSlots.map((lesson, idx) => {
            const n = idx + 1;
            if (!lesson) {
              return (
                <div
                  key={`placeholder-${idx}`}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: "#f3f4f6",
                    border: "1px dashed #d1d5db",
                    textAlign: "center",
                    opacity: 0.85,
                  }}
                >
                  <div className="bangla" style={{ fontSize: "1.8rem", color: "#9ca3af" }}>
                    ···
                  </div>
                  <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 8 }}>Lesson {n}</div>
                  <div style={{ fontSize: 11, marginTop: 6 }}>🔒</div>
                </div>
              );
            }

            const unlocked = isLessonUnlocked(lesson.id);
            const done = isLessonComplete(lesson.id);
            const isCurrent = unlocked && !done && lesson.id === firstIncompleteId;
            const globalIndex = flat.findIndex((l) => l.id === lesson.id) + 1;

            return (
              <div
                key={lesson.id}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: unlocked ? "#fff" : "#f3f4f6",
                  border: `1px solid ${done ? "#22c55e" : isCurrent ? "#eab308" : "#e5e7eb"}`,
                  textAlign: "center",
                  position: "relative",
                  opacity: unlocked ? 1 : 0.55,
                }}
              >
                {done && (
                  <span style={{ position: "absolute", top: 8, right: 8, fontSize: 14 }} aria-label="Completed">
                    ✓
                  </span>
                )}
                <div className="bangla" style={{ fontSize: "1.85rem", color: navy }}>
                  {displayLetter(lesson)}
                </div>
                <div style={{ fontSize: 11, color: "#6b7280", marginTop: 8, fontWeight: 600 }}>Lesson {globalIndex}</div>
                {isCurrent && (
                  <div style={{ height: 5, borderRadius: 999, background: "#e5e7eb", marginTop: 10, overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${Math.round(currentLessonActivityProgress * 100)}%`,
                        height: "100%",
                        background: "#f59e0b",
                        borderRadius: 999,
                        transition: "width 0.3s ease",
                      }}
                    />
                  </div>
                )}
                {!unlocked && <div style={{ fontSize: 11, marginTop: 8 }}>🔒</div>}
                {unlocked && (
                  <Link
                    to={`/lesson/${lesson.id}`}
                    onClick={() => setLastLesson(lesson.id)}
                    style={{
                      display: "block",
                      marginTop: 10,
                      fontSize: 11,
                      fontWeight: 700,
                      color: navy,
                      textDecoration: "none",
                    }}
                  >
                    Open →
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
