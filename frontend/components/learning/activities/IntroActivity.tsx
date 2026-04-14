import React from "react";
import type { Lesson } from "../../../data/courseData";
import { VOWEL_ROMAN } from "../../../data/courseData";
import { speakText } from "../../../lib/speech";

export function IntroActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const romanFor = (ch: string, i: number) => lesson.roman?.[i] ?? VOWEL_ROMAN[ch] ?? ch;

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ margin: "0 0 8px", color: "var(--text-muted)", fontSize: 14 }}>Listen to each letter</p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        {lesson.letters.map((letter, i) => (
          <div
            key={letter + i}
            style={{
              padding: "20px 24px",
              borderRadius: 16,
              border: "2px solid var(--duo-gold, #eab308)",
              background: "#fff",
              minWidth: 120,
              boxShadow: "var(--shadow)",
            }}
          >
            <div className="bangla" style={{ fontSize: "2.5rem", marginBottom: 8 }}>
              {letter}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 10 }}>/{romanFor(letter, i)}/</div>
            <button
              type="button"
              onClick={() => speakText(letter, "bn-BD")}
              style={{
                padding: "8px 14px",
                borderRadius: 999,
                border: "none",
                background: "var(--duo-gold, #eab308)",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Play
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onDone}
        className="btn-primary-lg"
        style={{
          padding: "14px 28px",
          borderRadius: 14,
          border: "none",
          background: "var(--duo-gold, #eab308)",
          color: "#fff",
          fontWeight: 800,
          fontSize: 16,
          cursor: "pointer",
          boxShadow: "var(--shadow)",
        }}
      >
        Continue
      </button>
    </div>
  );
}
