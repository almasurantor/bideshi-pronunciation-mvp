import React from "react";

export function LessonProgressBar({ value, max }: { value: number; max: number }) {
  const pct = Math.max(0, Math.min(100, Math.round((value / Math.max(1, max)) * 100)));
  return (
    <div
      style={{
        height: 8,
        borderRadius: 999,
        background: "var(--track, #e5e7eb)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: "var(--duo-gold, #eab308)",
          borderRadius: 999,
          transition: "width 0.35s ease",
        }}
      />
    </div>
  );
}
