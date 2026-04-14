import React, { useMemo, useState } from "react";
import type { Lesson } from "../../../data/courseData";
import { VOWEL_ROMAN } from "../../../data/courseData";
import { MATCH_POOL, shuffle } from "../../../data/matchPool";
import { speakText } from "../../../lib/speech";

/** Step 1: find word containing target letter. Step 2: listen ID (reuse listen logic). */
const WORD_BANK = [
  { words: ["মজে", "কাজে", "খুঁজে", "বাজে"], target: "জ", correctIndex: 1 },
  { words: ["পানি", "ভালো", "বই", "খাবার"], target: "ব", correctIndex: 2 },
  { words: ["ধন্যবাদ", "পানি", "ভালোবাসা", "খাবার"], target: "ন", correctIndex: 1 },
];

function listenOptions(lesson: Lesson, correct: string): string[] {
  const set = new Set<string>([correct]);
  const pool = shuffle([
    ...MATCH_POOL.map((p) => p.letter),
    ...Object.keys(VOWEL_ROMAN),
  ]).filter((l) => l !== correct);
  for (const l of pool) {
    if (set.size >= 4) break;
    set.add(l);
  }
  return shuffle([...set]);
}

export function QuizActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const step1 = useMemo(() => WORD_BANK[lesson.id.length % WORD_BANK.length], [lesson.id]);
  const listenCorrect = useMemo(
    () => lesson.letters[Math.floor(Math.random() * lesson.letters.length)] ?? lesson.letters[0],
    [lesson.id, lesson.letters],
  );
  const listenOpts = useMemo(() => listenOptions(lesson, listenCorrect), [lesson, listenCorrect]);

  const [phase, setPhase] = useState<1 | 2>(1);
  const [s1, setS1] = useState<number | null>(null);
  const [s2, setS2] = useState<string | null>(null);
  const [done2, setDone2] = useState(false);

  const roman = (ch: string) => MATCH_POOL.find((p) => p.letter === ch)?.roman ?? VOWEL_ROMAN[ch] ?? ch;

  return (
    <div style={{ textAlign: "center" }}>
      {phase === 1 && (
        <>
          <p style={{ fontWeight: 700, marginBottom: 12 }}>
            Which word contains <span className="bangla">{step1.target}</span>?
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 12,
              maxWidth: 400,
              margin: "0 auto 20px",
            }}
          >
            {step1.words.map((w, idx) => {
              const sel = s1 === idx;
              const ok = s1 !== null && idx === step1.correctIndex;
              const bad = sel && !ok;
              return (
                <button
                  key={w}
                  type="button"
                  disabled={s1 !== null}
                  onClick={() => setS1(idx)}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    border: `2px solid ${s1 !== null && ok && sel ? "var(--success)" : bad ? "var(--error)" : "var(--border)"}`,
                    background: s1 !== null && ok && sel ? "#ecfdf5" : bad ? "#fef2f2" : "#fff",
                    cursor: s1 !== null ? "default" : "pointer",
                  }}
                >
                  <span className="bangla" style={{ fontSize: "1.5rem" }}>
                    {w}
                  </span>
                </button>
              );
            })}
          </div>
          {s1 !== null && (
            <button
              type="button"
              onClick={() => setPhase(2)}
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
              Next part
            </button>
          )}
        </>
      )}

      {phase === 2 && (
        <>
          <p style={{ marginBottom: 12 }}>Listen and pick the letter.</p>
          <button
            type="button"
            onClick={() => speakText(listenCorrect, "bn-BD")}
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: "var(--duo-gold, #eab308)",
              border: "none",
              color: "#fff",
              marginBottom: 16,
              cursor: "pointer",
            }}
          >
            🔊
          </button>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 12,
              maxWidth: 360,
              margin: "0 auto 16px",
            }}
          >
            {listenOpts.map((ch) => {
              const sel = s2 === ch;
              const ok = done2 && ch === listenCorrect;
              const bad = sel && !done2 && ch !== listenCorrect;
              return (
                <button
                  key={ch}
                  type="button"
                  disabled={done2}
                  onClick={() => {
                    setS2(ch);
                    if (ch === listenCorrect) setDone2(true);
                  }}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    border: `2px solid ${ok ? "var(--success)" : bad ? "var(--error)" : "var(--border)"}`,
                    background: ok ? "#ecfdf5" : bad ? "#fef2f2" : "#fff",
                    cursor: done2 ? "default" : "pointer",
                  }}
                >
                  <span className="bangla" style={{ fontSize: "1.8rem" }}>
                    {ch}
                  </span>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{roman(ch)}</div>
                </button>
              );
            })}
          </div>
          {done2 && (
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
        </>
      )}
    </div>
  );
}
