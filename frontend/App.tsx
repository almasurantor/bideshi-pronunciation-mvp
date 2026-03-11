import { useState, useRef, useCallback } from "react";
import { WORDS } from "./words";

const API_CHECK = "/api/pronunciation/check";

interface Result {
  expectedWord: string;
  transcription: string;
  score: number;
  passed: boolean;
  feedback: string;
}

function ScoreCircle({ score, passed }: { score: number; passed: boolean }) {
  const r = 44;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div style={{ position: "relative", width: 120, height: 120 }}>
      <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--cream)" strokeWidth="10" />
        <circle
          className="score-circle"
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={passed ? "var(--success)" : "var(--error)"}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.5rem",
          fontWeight: 700,
          color: "var(--text)",
        }}
      >
        {score}%
      </span>
    </div>
  );
}

export default function App() {
  const [wordIndex, setWordIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const currentWord = WORDS[wordIndex];
  const expectedWord = currentWord.word;

  const pickDifferentWord = useCallback(() => {
    setWordIndex((i) => (i + 1) % WORDS.length);
    setResult(null);
    setError(null);
  }, []);

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setLoading(true);
        setResult(null);
        const formData = new FormData();
        formData.append("audio", blob, "recording.webm");
        formData.append("expectedWord", expectedWord);
        try {
          const res = await fetch(API_CHECK, {
            method: "POST",
            body: formData,
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.message || data.error || "Request failed");
          setResult(data);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
          setLoading(false);
        }
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecording(true);
    } catch {
      setError("Microphone access denied or unavailable.");
    }
  }, [expectedWord]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current = null;
      setRecording(false);
    }
  }, [recording]);

  const tryAgain = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return (
    <div
      style={{
        padding: 28,
        maxWidth: 480,
        width: "100%",
        background: "var(--surface)",
        borderRadius: "var(--radius)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <h1 style={{ fontSize: "1.35rem", fontWeight: 600, color: "var(--primary)" }}>Speaking Practice</h1>
        <button
          type="button"
          onClick={pickDifferentWord}
          style={{
            padding: "6px 12px",
            fontSize: 12,
            fontWeight: 600,
            background: "transparent",
            color: "var(--primary)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Different word
        </button>
      </div>

      {/* Word selector - compact */}
      <div style={{ marginBottom: 20 }}>
        <select
          value={wordIndex}
          onChange={(e) => {
            setWordIndex(Number(e.target.value));
            setResult(null);
            setError(null);
          }}
          style={{
            width: "100%",
            padding: "10px 12px",
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            color: "var(--text)",
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          {WORDS.map((w, i) => (
            <option key={w.id} value={i}>
              {w.word} — {w.meaning}
            </option>
          ))}
        </select>
      </div>

      {/* Word + pronunciation */}
      <div
        style={{
          padding: "24px 20px",
          background: "var(--card)",
          borderRadius: "var(--radius)",
          border: "1px solid var(--border)",
          marginBottom: 24,
          textAlign: "center",
        }}
      >
        <div className="bangla" style={{ fontSize: "2.25rem", marginBottom: 8 }}>
          {currentWord.word}
        </div>
        <p style={{ margin: 0, fontSize: "1rem", color: "var(--text-muted)" }}>
          Say “{currentWord.pronunciation}” out loud
        </p>
        <p style={{ margin: "6px 0 0", fontSize: "0.9rem", color: "var(--text-muted)" }}>
          <strong style={{ color: "var(--text)" }}>Meaning:</strong> {currentWord.meaning}
        </p>
        <button
          type="button"
          onClick={pickDifferentWord}
          style={{
            marginTop: 12,
            padding: 6,
            fontSize: 12,
            background: "none",
            color: "var(--text-muted)",
            border: "none",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          Don’t understand? Pick a different word
        </button>
      </div>

      {/* Example sentences - collapsible */}
      <details
        style={{
          marginBottom: 24,
          padding: "12px 16px",
          background: "var(--card)",
          borderRadius: "var(--radius)",
          border: "1px solid var(--border)",
        }}
      >
        <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: "0.85rem", color: "var(--text-muted)" }}>
          Example sentences
        </summary>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18 }}>
          {currentWord.examples.map((ex, i) => (
            <li key={i} style={{ marginBottom: 8, fontSize: "0.85rem" }}>
              <span className="bangla" style={{ display: "block", marginBottom: 2 }}>
                {ex.bangla}
              </span>
              <span style={{ color: "var(--text-muted)" }}>{ex.english}</span>
            </li>
          ))}
        </ul>
      </details>

      {/* Record (Google Cloud) to speak - main CTA */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        {!recording ? (
          <>
            <button
              type="button"
              className="btn-gold"
              onClick={startRecording}
              disabled={loading}
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: loading ? "var(--cream)" : "var(--gold)",
                color: "#fff",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "var(--shadow)",
                transition: "background 0.2s",
              }}
              aria-label="Record"
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            </button>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-muted)" }}>
              {loading ? "Checking…" : "Tap the microphone and speak"}
            </p>
            <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Record (Google Cloud) to speak
            </p>
          </>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div
              className="recording-pulse"
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: "var(--error)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "var(--shadow)",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            </div>
            <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Recording…</span>
            <button
              type="button"
              onClick={stopRecording}
              style={{
                padding: "10px 24px",
                fontSize: 14,
                fontWeight: 600,
                background: "transparent",
                color: "var(--error)",
                border: "2px solid var(--error)",
                borderRadius: "var(--radius)",
                cursor: "pointer",
              }}
            >
              Stop
            </button>
          </div>
        )}
      </div>

      {/* Tip */}
      <div
        style={{
          marginTop: 24,
          padding: "12px 14px",
          background: "var(--bg)",
          borderRadius: 10,
          border: "1px solid var(--border)",
          display: "flex",
          alignItems: "flex-start",
          gap: 10,
        }}
      >
        <span style={{ color: "var(--gold)", fontSize: "1.1rem" }}>💡</span>
        <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--text-muted)" }}>
          Tip: Listen first, then match the pronunciation.
        </p>
      </div>

      {error && (
        <div
          style={{
            marginTop: 20,
            padding: 12,
            background: "#fef2f2",
            border: "1px solid var(--error)",
            borderRadius: "var(--radius)",
            color: "var(--error)",
            fontSize: "0.9rem",
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div
          className="result-card"
          style={{
            marginTop: 24,
            padding: 22,
            background: "var(--card)",
            borderRadius: "var(--radius)",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 16 }}>
            <ScoreCircle score={result.score} passed={result.passed} />
            <div>
              <p style={{ margin: 0, fontWeight: 600, fontSize: "1.05rem", color: "var(--text)" }}>
                {result.passed ? "Passed" : "Try again"}
              </p>
              <p style={{ margin: "4px 0 0", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                {result.feedback}
              </p>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--text-muted)" }}>
            <strong style={{ color: "var(--text)" }}>Heard:</strong> {result.transcription || "(empty)"}
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <button
              type="button"
              onClick={tryAgain}
              style={{
                padding: "8px 16px",
                fontSize: 13,
                background: "var(--gold)",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Try again
            </button>
            <button
              type="button"
              onClick={pickDifferentWord}
              style={{
                padding: "8px 16px",
                fontSize: 13,
                background: "var(--surface)",
                color: "var(--text)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              Different word
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
