import React, { useMemo, useState } from "react";
import type { Lesson } from "../../../data/courseData";
import { VOWEL_ROMAN } from "../../../data/courseData";
import { MATCH_POOL, shuffle } from "../../../data/matchPool";
import { speakText } from "../../../lib/speech";

function buildOptions(lesson: Lesson, correct: string): string[] {
  const set = new Set<string>([correct]);
  const consonantPool = MATCH_POOL.map((p) => p.letter).filter((l) => l !== correct);
  const vowelPool = Object.keys(VOWEL_ROMAN).filter((l) => l !== correct);
  const isVowelLesson = lesson.letters.every((l) => VOWEL_ROMAN[l] !== undefined);
  const filler = isVowelLesson ? vowelPool : consonantPool;
  const extraPool = shuffle([...new Set([...filler, ...consonantPool, ...vowelPool])]);
  for (const l of extraPool) {
    if (set.size >= 4) break;
    if (!set.has(l)) set.add(l);
  }
  return shuffle([...set]);
}

export function ListenActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const correctLetter = useMemo(
    () => lesson.letters[Math.floor(Math.random() * lesson.letters.length)] ?? lesson.letters[0],
    [lesson.id, lesson.letters],
  );

  const options = useMemo(() => buildOptions(lesson, correctLetter), [lesson, correctLetter]);

  const [selected, setSelected] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const romanHint = (ch: string) => {
    const i = lesson.letters.indexOf(ch);
    if (lesson.roman && i >= 0) return lesson.roman[i];
    const fromPool = MATCH_POOL.find((p) => p.letter === ch);
    if (fromPool) return fromPool.roman;
    return VOWEL_ROMAN[ch] ?? ch;
  };

  const playPrompt = () => {
    speakText(correctLetter, "bn-BD");
  };

  const pick = (ch: string) => {
    if (done) return;
    setSelected(ch);
    if (ch === correctLetter) setDone(true);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ color: "var(--text-muted)", marginBottom: 12 }}>Tap the speaker, then choose the letter you hear.</p>
      <button
        type="button"
        onClick={playPrompt}
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "var(--duo-gold, #eab308)",
          border: "none",
          color: "#fff",
          fontSize: 22,
          cursor: "pointer",
          marginBottom: 20,
        }}
      >
        🔊
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 12,
          maxWidth: 360,
          margin: "0 auto 20px",
        }}
      >
        {options.map((ch) => {
          const sel = selected === ch;
          const ok = done && ch === correctLetter;
          const bad = sel && ch !== correctLetter;
          return (
            <button
              key={ch}
              type="button"
              onClick={() => pick(ch)}
              style={{
                padding: "20px",
                borderRadius: 14,
                border: `2px solid ${ok ? "var(--success)" : bad ? "var(--error)" : "var(--border)"}`,
                background: ok ? "#ecfdf5" : bad ? "#fef2f2" : "#fff",
                cursor: done ? "default" : "pointer",
              }}
            >
              <span className="bangla" style={{ fontSize: "2rem" }}>
                {ch}
              </span>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{romanHint(ch)}</div>
            </button>
          );
        })}
      </div>
      {done && (
        <button
          type="button"
          onClick={onDone}
          style={{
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
