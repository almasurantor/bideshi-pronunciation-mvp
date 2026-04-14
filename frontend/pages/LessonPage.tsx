import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { findLesson } from "../data/courseData";
import { LessonProgressBar } from "../components/learning/ProgressBar";
import { ActivityRenderer, activityTitle } from "../components/learning/ActivityRenderer";

export function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { course, snapshot, isLessonUnlocked, isLessonComplete, completeLesson, setLastLesson, setLessonActivityProgress } =
    useProgress();

  const lesson = lessonId ? findLesson(course, lessonId) : undefined;
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  // Resume saved step when switching lessons only (not on every progress tick).
  useEffect(() => {
    const le = lessonId ? findLesson(course, lessonId) : undefined;
    if (!le) return;
    if (isLessonComplete(le.id)) {
      setIndex(0);
      setFinished(false);
      return;
    }
    const saved = snapshot.lessonNextActivityIndex?.[le.id] ?? 0;
    const len = le.activities.length;
    const max = len === 0 ? 0 : Math.max(0, len - 1);
    setIndex(len === 0 ? 0 : Math.min(saved, max));
    setFinished(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-sync index only when lesson route changes
  }, [lessonId]);

  useEffect(() => {
    if (lessonId) setLastLesson(lessonId);
  }, [lessonId, setLastLesson]);

  const unlocked = lesson ? isLessonUnlocked(lesson.id) : false;

  const activity = lesson?.activities[index];
  const total = lesson?.activities.length ?? 0;
  const noActivities = total === 0;

  const onStepDone = useCallback(() => {
    if (!lesson) return;
    if (index + 1 >= total) {
      completeLesson(lesson.id, lesson.xpReward);
      setFinished(true);
    } else {
      setLessonActivityProgress(lesson.id, index + 1);
      setIndex((i) => i + 1);
    }
  }, [lesson, index, total, completeLesson, setLessonActivityProgress]);

  const summary = useMemo(() => {
    if (!lesson) return null;
    return (
      <div style={{ textAlign: "center", padding: "32px 20px" }}>
        <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🎉</div>
        <h2 style={{ color: "var(--primary)", margin: "0 0 8px" }}>Lesson complete!</h2>
        <p style={{ color: "var(--text-muted)" }}>{lesson.title}</p>
        <p style={{ fontWeight: 800, color: "var(--duo-gold, #ca8a04)", marginTop: 16 }}>+{lesson.xpReward} XP</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 20px",
              borderRadius: 12,
              border: "none",
              background: "var(--duo-gold, #eab308)",
              color: "#fff",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            Back to dashboard
          </button>
          <button
            type="button"
            onClick={() => navigate(`/unit/${lesson.unitId}`)}
            style={{
              padding: "12px 20px",
              borderRadius: 12,
              border: "1px solid var(--border)",
              background: "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Unit overview
          </button>
        </div>
      </div>
    );
  }, [lesson, navigate]);

  if (!lesson) {
    return (
      <div style={{ padding: 24 }}>
        <p>Lesson not found.</p>
        <Link to="/dashboard">Home</Link>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <p>This lesson is locked. Finish the previous lesson first.</p>
        <Link to="/dashboard">← Dashboard</Link>
      </div>
    );
  }

  if (noActivities && !finished) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
        <div style={{ maxWidth: 520, margin: "0 auto", padding: "24px 20px 32px" }}>
          <Link to={`/unit/${lesson.unitId}`} style={{ fontSize: 14, fontWeight: 700, color: "var(--primary)", textDecoration: "none" }}>
            ← Back
          </Link>
          <h1 style={{ fontSize: "1.25rem", color: "var(--primary)", marginTop: 16, textAlign: "center" }}>{lesson.title}</h1>
          {lesson.concept ? (
            <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: 15, marginTop: 12, lineHeight: 1.5 }}>{lesson.concept}</p>
          ) : null}
          <div
            style={{
              marginTop: 24,
              padding: 24,
              background: "var(--surface)",
              borderRadius: 20,
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow)",
              textAlign: "center",
            }}
          >
            <p style={{ color: "var(--text-muted)", margin: "0 0 16px", lineHeight: 1.5 }}>
              Activities for this lesson aren’t wired yet. This lesson will not auto-complete.
              Add activities when you are ready, then return to continue the normal flow.
            </p>
            <Link
              to={`/unit/${lesson.unitId}`}
              style={{
                display: "inline-block",
                padding: "12px 22px",
                borderRadius: 12,
                border: "1px solid var(--border)",
                background: "#fff",
                color: "var(--primary)",
                fontWeight: 800,
                textDecoration: "none",
              }}
            >
              Back to unit
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", padding: 24 }}>
        <div
          style={{
            maxWidth: 520,
            margin: "40px auto",
            background: "var(--surface)",
            borderRadius: 20,
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow)",
          }}
        >
          {summary}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "16px 20px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <Link to={`/unit/${lesson.unitId}`} style={{ fontSize: 14, fontWeight: 700, color: "var(--primary)", textDecoration: "none" }}>
            ← Back
          </Link>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
            {total > 0 ? `${index + 1} / ${total}` : "—"}
          </span>
        </div>
        <LessonProgressBar value={total > 0 ? index + 1 : 0} max={Math.max(1, total)} />
        <h1 style={{ fontSize: "1.25rem", color: "var(--primary)", marginTop: 16, textAlign: "center" }}>{lesson.title}</h1>
        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: 14, marginTop: 4 }}>
          {activity ? activityTitle(activity.type) : ""}
        </p>

        <div
          style={{
            marginTop: 24,
            padding: 24,
            background: "var(--surface)",
            borderRadius: 20,
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow)",
          }}
        >
          {activity && <ActivityRenderer lesson={lesson} activity={activity} onComplete={onStepDone} />}
        </div>
      </div>
    </div>
  );
}
