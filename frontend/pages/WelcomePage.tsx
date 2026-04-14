import React from "react";
import { useNavigate } from "react-router-dom";

export function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "var(--welcome-bg, #f9f3e5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ position: "absolute", top: 24, left: 28, fontSize: 11, letterSpacing: "0.12em", color: "var(--text-muted)", fontWeight: 600 }}>
        BIDESHI LEARNING
      </div>

      <div
        style={{
          width: 88,
          height: 88,
          borderRadius: "50%",
          background: "var(--duo-gold, #eab308)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
          boxShadow: "0 8px 24px rgba(234, 179, 8, 0.35)",
        }}
      >
        <span className="bangla" style={{ fontSize: "2.5rem", color: "#fff" }}>
          ব
        </span>
      </div>

      <h1
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          color: "var(--primary)",
          fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
          margin: "0 0 12px",
          textAlign: "center",
        }}
      >
        Welcome to Bideshi Learning
      </h1>
      <p style={{ maxWidth: 420, textAlign: "center", color: "var(--text-muted)", margin: "0 0 32px", lineHeight: 1.6 }}>
        Master Bengali through structured units, guided lessons, and the same practice tools you already love.
      </p>

      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        style={{
          width: "100%",
          maxWidth: 320,
          padding: "16px 20px",
          borderRadius: 14,
          border: "none",
          background: "var(--duo-red, #b91c1c)",
          color: "#fff",
          fontWeight: 800,
          fontSize: 16,
          cursor: "pointer",
          marginBottom: 12,
          boxShadow: "var(--shadow)",
        }}
      >
        Take Placement Test
      </button>
      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        style={{
          width: "100%",
          maxWidth: 320,
          padding: "16px 20px",
          borderRadius: 14,
          border: "2px solid var(--duo-red, #b91c1c)",
          background: "#fff",
          color: "var(--primary)",
          fontWeight: 800,
          fontSize: 16,
          cursor: "pointer",
          marginBottom: 28,
        }}
      >
        Start from beginning
      </button>

      <p style={{ fontSize: 14, color: "var(--text-muted)" }}>
        Already have an account?{" "}
        <button type="button" style={{ border: "none", background: "none", color: "var(--primary)", fontWeight: 800, cursor: "pointer" }}>
          Log In
        </button>
      </p>
    </div>
  );
}
