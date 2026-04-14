import React, { useRef, useState } from "react";
import type { Lesson } from "../../../data/courseData";
import { VOWEL_ROMAN } from "../../../data/courseData";
import { speakText } from "../../../lib/speech";

export function TraceActivity({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const letter = lesson.letters[0] ?? "ক";
  const roman = lesson.roman?.[0] ?? VOWEL_ROMAN[letter] ?? "kô";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [accuracy, setAccuracy] = useState<number | null>(null);

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || submitted) return;
    drawing.current = true;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || submitted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const endDraw = () => {
    drawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setAccuracy(null);
    setSubmitted(false);
  };

  const submit = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    let drawnPixels = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] > 0) drawnPixels += 1;
    }
    const totalPixels = width * height;
    const coverage = drawnPixels / Math.max(1, totalPixels);
    const percent = drawnPixels === 0 ? 0 : Math.round(Math.min(100, coverage * 8000));
    setAccuracy(percent);
    setSubmitted(true);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
        <button
          type="button"
          onClick={() => speakText(roman, "bn-BD")}
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "var(--duo-gold, #eab308)",
            border: "none",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          🔊
        </button>
        <span className="bangla" style={{ fontSize: "1.8rem" }}>
          {letter}
        </span>
      </div>
      <div
        style={{
          margin: "0 auto",
          maxWidth: 420,
          height: 240,
          background: "#faf8f3",
          borderRadius: 20,
          border: "1px solid var(--border)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <canvas
          ref={canvasRef}
          width={420}
          height={240}
          style={{ width: "100%", height: "100%", position: "relative", zIndex: 1, touchAction: "none" }}
          onPointerDown={startDraw}
          onPointerMove={moveDraw}
          onPointerUp={endDraw}
          onPointerLeave={endDraw}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "7rem",
            color: "#e5e7eb",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          {letter}
        </div>
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={clearCanvas}
          style={{
            padding: "8px 14px",
            borderRadius: 999,
            border: "1px solid var(--border)",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={submitted}
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            border: "none",
            background: submitted ? "var(--cream)" : "var(--duo-gold, #eab308)",
            color: submitted ? "var(--text-muted)" : "#fff",
            fontWeight: 700,
            cursor: submitted ? "default" : "pointer",
          }}
        >
          {submitted ? "Submitted" : "Submit"}
        </button>
      </div>
      {accuracy !== null && (
        <p style={{ marginTop: 10, fontSize: 14, color: "var(--text-muted)" }}>Trace coverage: {accuracy}%</p>
      )}
      <button
        type="button"
        disabled={!submitted}
        onClick={onDone}
        style={{
          marginTop: 16,
          padding: "14px 28px",
          borderRadius: 14,
          border: "none",
          background: submitted ? "var(--duo-gold, #eab308)" : "var(--cream)",
          color: submitted ? "#fff" : "var(--text-muted)",
          fontWeight: 800,
          cursor: submitted ? "pointer" : "not-allowed",
        }}
      >
        Continue
      </button>
    </div>
  );
}
