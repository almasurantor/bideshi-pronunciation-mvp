import React, { useCallback, useMemo, useRef, useState } from "react";
import type { Lesson } from "../../../data/courseData";
import { WORDS, type WordEntry } from "../../../words";

const API_CHECK = "/api/pronunciation/check";

interface PronunciationResult {
  expectedWord: string;
  transcription: string;
  score: number;
  passed: boolean;
  feedback: string;
}

function pickWord(lesson: Lesson): WordEntry {
  const hit = WORDS.find((w) => lesson.letters.some((L) => w.word.includes(L)));
  return hit ?? WORDS[0];
}

export function SpeakActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const entry = useMemo(() => pickWord(lesson), [lesson.id, lesson.letters.join("")]);
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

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
        formData.append("expectedWord", entry.word);
        try {
          const res = await fetch(API_CHECK, { method: "POST", body: formData });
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
  }, [entry.word]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current = null;
      setRecording(false);
    }
  }, [recording]);

  const canContinue = !!result || !!error;

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ color: "var(--text-muted)", marginBottom: 8 }}>Say this word clearly</p>
      <div className="bangla" style={{ fontSize: "2.2rem", marginBottom: 6 }}>
        {entry.word}
      </div>
      <p style={{ fontSize: 14, color: "var(--text-muted)" }}>{entry.pronunciation}</p>
      <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{entry.meaning}</p>

      <div style={{ marginTop: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        {!recording ? (
          <button
            type="button"
            onClick={startRecording}
            disabled={loading}
            style={{
              width: 88,
              height: 88,
              borderRadius: "50%",
              background: loading ? "var(--cream)" : "var(--duo-gold, #eab308)",
              border: "none",
              color: "#fff",
              cursor: loading ? "wait" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            🎤
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            style={{
              padding: "12px 24px",
              borderRadius: 999,
              border: "2px solid var(--error)",
              background: "#fff",
              color: "var(--error)",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Stop recording
          </button>
        )}
        {loading && <span style={{ fontSize: 14, color: "var(--text-muted)" }}>Checking…</span>}
      </div>

      {error && (
        <p style={{ color: "var(--error)", marginTop: 12, fontSize: 14 }}>
          {error} — you can still continue to the next step.
        </p>
      )}

      {result && (
        <div
          style={{
            marginTop: 16,
            padding: 14,
            borderRadius: 12,
            background: "var(--card)",
            border: "1px solid var(--border)",
            textAlign: "left",
            maxWidth: 400,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <div style={{ fontWeight: 800, color: result.passed ? "var(--success)" : "var(--error)" }}>
            {result.score}% — {result.passed ? "Nice!" : "Keep practicing"}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{result.feedback}</div>
          <div style={{ fontSize: 12, marginTop: 6 }}>Heard: {result.transcription || "—"}</div>
        </div>
      )}

      <button
        type="button"
        disabled={!canContinue}
        onClick={onDone}
        style={{
          marginTop: 20,
          padding: "14px 28px",
          borderRadius: 14,
          border: "none",
          background: canContinue ? "var(--duo-gold, #eab308)" : "var(--cream)",
          color: canContinue ? "#fff" : "var(--text-muted)",
          fontWeight: 800,
          cursor: canContinue ? "pointer" : "not-allowed",
        }}
      >
        Continue
      </button>
    </div>
  );
}
