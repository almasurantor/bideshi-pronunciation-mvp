import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AssessmentQuizModal } from "../components/assessment/AssessmentQuizModal";
import { useProgress } from "../context/ProgressContext";
import { getUnitAssessments, type UnitAssessmentDef } from "../data/assessments";
import { getSortedUnits } from "../data/courseData";

const navy = "#1a2b48";

function formatCompletedAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  const days = Math.floor(ms / 86400000);
  if (days < 0) return "Completed recently";
  if (days === 0) return "Completed today";
  if (days === 1) return "Completed 1 day ago";
  return `Completed ${days} days ago`;
}

function getFeatured(
  course: ReturnType<typeof useProgress>["course"],
  snapshot: ReturnType<typeof useProgress>["snapshot"],
): { def: UnitAssessmentDef; locked: boolean; reason: string | null; allDone: boolean } | null {
  const units = getSortedUnits(course);
  const defs = getUnitAssessments(course);
  if (!defs.length) return null;

  for (const def of defs) {
    const unit = units.find((u) => u.id === def.unitId);
    if (!unit?.lessons?.length) continue;
    const lessonsDone = unit.lessons.every((l) => snapshot.completedLessonIds.includes(l.id));
    const taken = snapshot.assessmentResults?.some((r) => r.unitId === def.unitId);
    if (lessonsDone && !taken) return { def, locked: false, reason: null, allDone: false };
  }

  for (const def of defs) {
    const unit = units.find((u) => u.id === def.unitId);
    if (!unit?.lessons?.length) continue;
    const lessonsDone = unit.lessons.every((l) => snapshot.completedLessonIds.includes(l.id));
    if (!lessonsDone) {
      return {
        def,
        locked: true,
        reason: `Complete all lessons in ${unit.title} to unlock this assessment.`,
        allDone: false,
      };
    }
  }

  const last = defs[defs.length - 1];
  return { def: last, locked: false, reason: null, allDone: true };
}

export function AssessmentsPage() {
  const { course, snapshot, recordAssessmentResult } = useProgress();
  const [quizDef, setQuizDef] = useState<UnitAssessmentDef | null>(null);

  const featured = useMemo(() => getFeatured(course, snapshot), [course, snapshot]);

  const previous = useMemo(() => {
    const list = [...(snapshot.assessmentResults ?? [])];
    list.sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
    return list;
  }, [snapshot.assessmentResults]);

  const defsByUnit = useMemo(() => {
    const m = new Map<string, UnitAssessmentDef>();
    getUnitAssessments(course).forEach((d) => m.set(d.unitId, d));
    return m;
  }, [course]);

  if (!featured) {
    return (
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <p style={{ color: "#6b7280" }}>No assessments are configured for this course.</p>
        <Link to="/dashboard" style={{ color: navy, fontWeight: 700 }}>
          ← Dashboard
        </Link>
      </div>
    );
  }

  const def = featured.def;

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <h1 style={{ color: navy, fontWeight: 800, marginTop: 0, display: "flex", alignItems: "center", gap: 10 }}>
        <span aria-hidden>📝</span> Assessments
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 20 }}>Complete unit lessons, then take an assessment. Scores and dates are saved on this device.</p>

      {def.title && (
        <div
          style={{
            padding: 24,
            background: "#fff",
            borderRadius: 16,
            border: "1px solid #e8e4dc",
            marginBottom: 20,
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          }}
        >
          <h2 style={{ margin: "0 0 6px", color: navy, fontSize: "1.25rem" }}>{def.title}</h2>
          <p style={{ margin: "0 0 20px", color: "#6b7280", fontSize: 15 }}>{def.subtitle}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12, marginBottom: 22 }}>
            {[
              [`${def.questionCount}`, "Questions"],
              [`~${def.durationMinutes} min`, "Duration"],
              [`${def.xpReward} XP`, "Reward"],
            ].map(([v, lab]) => (
              <div key={lab} style={{ padding: 14, background: "#faf8f5", borderRadius: 12, textAlign: "center", border: "1px solid #e8e4dc" }}>
                <div style={{ fontWeight: 800, color: navy }}>{v}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{lab}</div>
              </div>
            ))}
          </div>

          {def.sections.map((s) => (
            <div
              key={s.id}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                padding: "12px 0",
                borderTop: "1px solid #f3f4f6",
              }}
            >
              <span style={{ fontSize: 22 }} aria-hidden>
                {s.icon}
              </span>
              <div>
                <div style={{ fontWeight: 700, color: navy }}>{s.title}</div>
                <div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>
                  {s.questionCount} questions — {s.description}
                </div>
              </div>
            </div>
          ))}

          {featured.allDone && (
            <p style={{ margin: "16px 0 0", fontSize: 14, color: "#059669", fontWeight: 600 }}>
              You’ve finished every unit assessment. You can retake any assessment from the list below — your latest score is saved.
            </p>
          )}

          {featured.locked && featured.reason && (
            <p style={{ margin: "16px 0 0", fontSize: 14, color: "#b45309", fontWeight: 600 }}>{featured.reason}</p>
          )}

          <button
            type="button"
            disabled={featured.locked}
            onClick={() => !featured.locked && setQuizDef(def)}
            style={{
              marginTop: 20,
              width: "100%",
              padding: "14px 20px",
              borderRadius: 12,
              border: "none",
              background: featured.locked ? "#e5e7eb" : navy,
              color: featured.locked ? "#9ca3af" : "#fff",
              fontWeight: 800,
              fontSize: 16,
              cursor: featured.locked ? "not-allowed" : "pointer",
            }}
          >
            {featured.allDone ? "Retake assessment" : "Start Assessment"}
          </button>
        </div>
      )}

      <div
        style={{
          padding: 20,
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #e8e4dc",
        }}
      >
        <h2 style={{ margin: "0 0 14px", fontSize: "1.05rem", color: navy }}>Previous Assessments</h2>
        {previous.length === 0 ? (
          <p style={{ margin: 0, color: "#9ca3af", fontSize: 14 }}>No assessments completed yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {previous.map((r) => {
              const d = defsByUnit.get(r.unitId);
              return (
                <li
                  key={`${r.unitId}-${r.completedAt}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 0",
                    borderBottom: "1px solid #f3f4f6",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: navy }}>{d?.title ?? `Unit assessment`}</div>
                    <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>{formatCompletedAgo(r.completedAt)}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ fontWeight: 800, color: "#ca8a04", fontSize: "1.1rem" }}>{r.scorePercent}%</div>
                    {d && (
                      <button
                        type="button"
                        onClick={() => setQuizDef(d)}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 10,
                          border: `1px solid ${navy}`,
                          background: "#fff",
                          color: navy,
                          fontWeight: 700,
                          fontSize: 13,
                          cursor: "pointer",
                        }}
                      >
                        Retake
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {quizDef && (
        <AssessmentQuizModal
          def={quizDef}
          onClose={() => setQuizDef(null)}
          onComplete={(pct) => {
            recordAssessmentResult(quizDef.unitId, pct);
          }}
        />
      )}

      <p style={{ marginTop: 24 }}>
        <Link to="/dashboard" style={{ color: navy, fontWeight: 700 }}>
          ← Dashboard
        </Link>
      </p>
    </div>
  );
}
