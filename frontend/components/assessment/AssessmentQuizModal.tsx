import React, { useCallback, useState } from "react";
import type { UnitAssessmentDef } from "../../data/assessments";
import { getQuizQuestionsForUnit } from "../../data/assessments";

const navy = "#1a2b48";

type Props = {
  def: UnitAssessmentDef;
  onClose: () => void;
  onComplete: (scorePercent: number) => void;
};

export function AssessmentQuizModal({ def, onClose, onComplete }: Props) {
  const questions = getQuizQuestionsForUnit(def.unitId);
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const q = questions[idx];
  const total = questions.length;
  const isLast = idx >= total - 1;

  const submitAnswer = useCallback(() => {
    if (picked === null || !q) return;
    const ok = picked === q.correctIndex;
    const nextCorrect = correct + (ok ? 1 : 0);
    if (isLast) {
      const pct = Math.round((nextCorrect / total) * 100);
      onComplete(pct);
      setShowResult(true);
      return;
    }
    setCorrect(nextCorrect);
    setIdx((i) => i + 1);
    setPicked(null);
  }, [picked, q, isLast, correct, total, onComplete]);

  if (!q) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="quiz-title"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 480,
          background: "#fff",
          borderRadius: 20,
          padding: 24,
          boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
        }}
      >
        <h2 id="quiz-title" style={{ margin: "0 0 8px", color: navy, fontSize: "1.15rem" }}>
          {def.title}
        </h2>
        <p style={{ margin: "0 0 16px", color: "#6b7280", fontSize: 14 }}>{def.subtitle}</p>

        {showResult ? (
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 8 }} aria-hidden>
              ✅
            </div>
            <p style={{ fontWeight: 800, color: navy, fontSize: "1.1rem" }}>Assessment saved</p>
            <p style={{ color: "#6b7280", marginTop: 8 }}>Your score is recorded in Previous assessments.</p>
            <button
              type="button"
              onClick={onClose}
              style={{
                marginTop: 20,
                width: "100%",
                padding: "14px",
                borderRadius: 12,
                border: "none",
                background: navy,
                color: "#fff",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#ca8a04", marginBottom: 8 }}>
              Question {idx + 1} / {total}
            </div>
            <p style={{ fontWeight: 700, color: navy, marginBottom: 16, lineHeight: 1.4 }}>{q.question}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {q.options.map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPicked(i)}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 12,
                    border: `2px solid ${picked === i ? navy : "#e5e7eb"}`,
                    background: picked === i ? "rgba(26,43,72,0.06)" : "#fff",
                    textAlign: "left",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: 12,
                  border: "1px solid #e5e7eb",
                  background: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={picked === null}
                onClick={submitAnswer}
                style={{
                  flex: 2,
                  padding: "12px",
                  borderRadius: 12,
                  border: "none",
                  background: navy,
                  color: "#fff",
                  fontWeight: 800,
                  cursor: picked === null ? "not-allowed" : "pointer",
                  opacity: picked === null ? 0.5 : 1,
                }}
              >
                {isLast ? "Finish" : "Next"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
