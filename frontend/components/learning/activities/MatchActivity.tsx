import React, { useMemo, useState } from "react";
import type { Lesson } from "../../../data/courseData";
import { MATCH_POOL, pickQuestionPairs, shuffle, type MatchPair } from "../../../data/matchPool";
import { speakText } from "../../../lib/speech";

function pairsForLesson(lesson: Lesson): MatchPair[] {
  const fromLesson = MATCH_POOL.filter((p) => lesson.letters.includes(p.letter));
  if (fromLesson.length >= 2) return shuffle([...fromLesson]).slice(0, 2);
  return pickQuestionPairs(2);
}

export function MatchActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const pairs = useMemo(() => pairsForLesson(lesson), [lesson.id, lesson.letters.join("")]);
  const [rightOrder] = useState(() => shuffle(pairs));
  const [pickedLeft, setPickedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(() => new Set());

  const onPickLeft = (id: string) => {
    if (matched.has(id)) return;
    setPickedLeft(id);
  };

  const onPickRight = (id: string) => {
    if (matched.has(id) || !pickedLeft) return;
    if (pickedLeft === id) {
      setMatched((m) => new Set(m).add(id));
    }
    setPickedLeft(null);
  };

  const allDone = matched.size === pairs.length;

  return (
    <div>
      <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: 16 }}>
        Tap a letter, then tap its sound.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          maxWidth: 480,
          margin: "0 auto",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {pairs.map((p) => {
            const isMatched = matched.has(p.id);
            const isSel = pickedLeft === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={isMatched}
                onClick={() => onPickLeft(p.id)}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  border: `2px solid ${isMatched ? "var(--success)" : isSel ? "var(--primary)" : "var(--border)"}`,
                  background: isMatched ? "#ecfdf5" : "#fff",
                  cursor: isMatched ? "default" : "pointer",
                }}
              >
                <span className="bangla" style={{ fontSize: "1.8rem" }}>
                  {p.letter}
                </span>
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {rightOrder.map((p) => {
            const isMatched = matched.has(p.id);
            return (
              <button
                key={`r-${p.id}`}
                type="button"
                disabled={isMatched}
                onClick={() => onPickRight(p.id)}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  border: `2px solid ${isMatched ? "var(--success)" : "var(--border)"}`,
                  background: isMatched ? "#ecfdf5" : "#fff",
                  cursor: isMatched ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontWeight: 600 }}>{p.roman}</span>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    speakText(p.roman, "en-US");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") speakText(p.roman, "en-US");
                  }}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "var(--duo-gold, #eab308)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: 12,
                  }}
                >
                  🔊
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 24 }}>
        <button
          type="button"
          disabled={!allDone}
          onClick={onDone}
          style={{
            padding: "14px 28px",
            borderRadius: 14,
            border: "none",
            background: allDone ? "var(--duo-gold, #eab308)" : "var(--cream)",
            color: allDone ? "#fff" : "var(--text-muted)",
            fontWeight: 800,
            cursor: allDone ? "pointer" : "not-allowed",
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
