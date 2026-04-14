import React, { useMemo, useState } from "react";
import type { Lesson } from "../../../data/courseData";

const BANK: { bangla: string; english: string; words: string[] }[] = [
  { bangla: "আমি ভাত খাই", english: "I eat rice", words: ["আমি", "ভাত", "খাই"] },
  { bangla: "আমি কলম খুঁজছি", english: "I am looking for a pen", words: ["আমি", "কলম", "খুঁজছি"] },
  { bangla: "তুমি কোথায় যাচ্ছো", english: "Where are you going", words: ["তুমি", "কোথায়", "যাচ্ছো"] },
];

function shuffleStrings(items: string[]): string[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function SentenceActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const q = useMemo(() => BANK[lesson.id.length % BANK.length], [lesson.id]);
  const [shuffled] = useState(() => shuffleStrings(q.words));
  const [chosen, setChosen] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const ok = checked && chosen.length === q.words.length && chosen.every((w, i) => w === q.words[i]);

  const tap = (w: string) => {
    if (checked) return;
    if (chosen.includes(w)) return;
    setChosen((c) => [...c, w]);
  };

  const reset = () => {
    setChosen([]);
    setChecked(false);
  };

  const check = () => {
    if (chosen.length !== q.words.length) return;
    setChecked(true);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ color: "var(--text-muted)", marginBottom: 8 }}>{q.english}</p>
      <div className="bangla" style={{ fontSize: "1.4rem", opacity: 0.35, marginBottom: 16 }}>
        {q.bangla}
      </div>
      <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>Build the sentence:</p>
      <div style={{ minHeight: 44, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 16 }}>
        {chosen.map((w) => (
          <span
            key={`c-${w}-${chosen.indexOf(w)}`}
            className="bangla"
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              border: "1px solid var(--border)",
              background: "#fff",
              fontSize: "1.1rem",
            }}
          >
            {w}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 16 }}>
        {shuffled.map((w) => {
          const used = chosen.includes(w);
          return (
            <button
              key={`b-${w}`}
              type="button"
              disabled={used || checked}
              onClick={() => tap(w)}
              style={{
                padding: "8px 14px",
                borderRadius: 999,
                border: "1px solid var(--border)",
                background: used ? "var(--cream)" : "#fff",
                cursor: used || checked ? "default" : "pointer",
              }}
            >
              <span className="bangla" style={{ fontSize: "1.05rem" }}>
                {w}
              </span>
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button type="button" onClick={reset} style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border)", background: "#fff" }}>
          Reset
        </button>
        <button
          type="button"
          onClick={check}
          disabled={chosen.length !== q.words.length || checked}
          style={{
            padding: "8px 16px",
            borderRadius: 10,
            border: "none",
            background: chosen.length === q.words.length && !checked ? "var(--duo-gold, #eab308)" : "var(--cream)",
            color: chosen.length === q.words.length && !checked ? "#fff" : "var(--text-muted)",
            fontWeight: 700,
          }}
        >
          Check
        </button>
      </div>
      {checked && (
        <p style={{ marginTop: 12, color: ok ? "var(--success)" : "var(--error)", fontWeight: 700 }}>
          {ok ? "Correct!" : "Try again — tap Reset."}
        </p>
      )}
      {ok && (
        <button
          type="button"
          onClick={onDone}
          style={{
            marginTop: 16,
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
      )}
    </div>
  );
}
