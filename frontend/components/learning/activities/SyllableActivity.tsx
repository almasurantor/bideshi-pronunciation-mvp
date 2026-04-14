import React, { useMemo, useState } from "react";
import type { Lesson } from "../../../data/courseData";
import { speakText } from "../../../lib/speech";

type Q = {
  baseConsonant: string;
  vowelOptions: string[];
  correctIndex: number;
  resultSyllable: string;
};

const BANK: Q[] = [
  { baseConsonant: "ক", vowelOptions: ["অ", "আ", "ই"], correctIndex: 1, resultSyllable: "কা" },
  { baseConsonant: "ক", vowelOptions: ["উ", "ই", "আ"], correctIndex: 0, resultSyllable: "কু" },
  { baseConsonant: "গ", vowelOptions: ["অ", "ই", "উ"], correctIndex: 1, resultSyllable: "গি" },
  { baseConsonant: "ত", vowelOptions: ["এ", "ও", "আ"], correctIndex: 2, resultSyllable: "তা" },
];

export function SyllableActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const q = useMemo(() => BANK[lesson.id.length % BANK.length], [lesson.id]);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const correct = selected === q.correctIndex;

  const play = () => speakText(q.resultSyllable, "bn-BD");

  return (
    <div style={{ textAlign: "center" }}>
      <button
        type="button"
        onClick={play}
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          border: "1px solid var(--border)",
          background: "#fff",
          marginBottom: 16,
          cursor: "pointer",
        }}
      >
        🔊
      </button>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
        <div style={{ padding: "12px 20px", borderRadius: 14, border: "1px solid var(--border)", background: "#fff" }}>
          <span className="bangla" style={{ fontSize: "2rem" }}>
            {q.baseConsonant}
          </span>
        </div>
        <span style={{ fontSize: 22 }}>+</span>
        <div style={{ padding: "12px 20px", borderRadius: 14, border: "1px dashed var(--border)", background: "#fffbeb", minWidth: 64 }}>
          {selected === null ? (
            <span style={{ color: "var(--text-muted)" }}>?</span>
          ) : (
            <span className="bangla" style={{ fontSize: "1.8rem" }}>
              {q.vowelOptions[selected]}
            </span>
          )}
        </div>
        <span style={{ fontSize: 22 }}>=</span>
        <div style={{ padding: "12px 20px", borderRadius: 14, border: "1px solid var(--border)", background: "#fff" }}>
          <span className="bangla" style={{ fontSize: "2rem" }}>
            {q.resultSyllable}
          </span>
        </div>
      </div>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 12 }}>Pick the vowel that completes the syllable.</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 16 }}>
        {q.vowelOptions.map((v, idx) => {
          const isSel = selected === idx;
          return (
            <button
              key={v}
              type="button"
              disabled={checked}
              onClick={() => setSelected(idx)}
              style={{
                width: 72,
                height: 72,
                borderRadius: 14,
                border: `2px solid ${checked && isSel ? (correct ? "var(--success)" : "var(--error)") : isSel ? "var(--duo-gold, #eab308)" : "var(--border)"}`,
                background: "#fff",
                cursor: checked ? "default" : "pointer",
              }}
            >
              <span className="bangla" style={{ fontSize: "1.8rem" }}>
                {v}
              </span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        disabled={selected === null || checked}
        onClick={() => setChecked(true)}
        style={{
          padding: "10px 22px",
          borderRadius: 999,
          border: "none",
          background: selected === null || checked ? "var(--cream)" : "var(--duo-gold, #eab308)",
          color: selected === null || checked ? "var(--text-muted)" : "#fff",
          fontWeight: 700,
          cursor: selected === null || checked ? "not-allowed" : "pointer",
        }}
      >
        Check
      </button>
      {checked && (
        <>
          <p style={{ marginTop: 12, color: correct ? "var(--success)" : "var(--error)", fontWeight: 700 }}>
            {correct ? "Great!" : "Not quite — try another lesson review."}
          </p>
          <button
            type="button"
            onClick={onDone}
            style={{
              marginTop: 12,
              padding: "14px 28px",
              borderRadius: 14,
              border: "none",
              background: "var(--duo-gold, #eab308)",
              color: "#fff",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            Continue
          </button>
        </>
      )}
    </div>
  );
}
