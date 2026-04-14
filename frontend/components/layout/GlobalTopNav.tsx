import React, { useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useProgress } from "../../context/ProgressContext";

const navy = "#1a2b48";
const redLogo = "#c0392b";

export function GlobalTopNav() {
  const { snapshot } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  const avatarLetter = useMemo(() => {
    const t = snapshot.displayName.trim();
    if (!t) return "L";
    return t[0].toUpperCase();
  }, [snapshot.displayName]);

  const linkStyle: React.CSSProperties = {
    color: navy,
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 600,
    padding: "6px 4px",
    border: "none",
    background: "none",
    cursor: "pointer",
    fontFamily: "inherit",
  };

  return (
    <header
      style={{
        background: "#fff",
        borderBottom: "1px solid #e8e4dc",
        padding: "12px 20px 10px",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              border: "none",
              background: "transparent",
              padding: 8,
              cursor: "pointer",
              fontSize: 20,
              lineHeight: 1,
              color: navy,
            }}
          >
            ☰
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: '"Noto Sans Bengali", system-ui, sans-serif',
                fontSize: 22,
                fontWeight: 700,
                color: redLogo,
              }}
              aria-hidden
            >
              ব
            </span>
            <span style={{ fontWeight: 800, fontSize: 15, color: navy }}>Bideshi Learning</span>
          </div>
          <nav style={{ display: "flex", alignItems: "center", gap: 18, marginLeft: 8 }}>
            <NavLink to="/dashboard" style={({ isActive }) => ({ ...linkStyle, borderBottom: isActive ? `2px solid ${navy}` : "2px solid transparent" })}>
              Home
            </NavLink>
            <button type="button" style={linkStyle} title="Coming soon">
              Catalogue
            </button>
            <button type="button" style={linkStyle} title="Coming soon">
              Articles
            </button>
            <button type="button" style={linkStyle} title="Coming soon">
              Contact
            </button>
          </nav>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              borderRadius: 999,
              background: "#fef9c3",
              border: "1px solid #fde68a",
              fontSize: 13,
              fontWeight: 700,
              color: "#92400e",
            }}
          >
            <span aria-hidden>🔥</span>
            Streak {snapshot.streak} {snapshot.streak === 1 ? "day" : "days"}
          </div>
          <Link
            to="/profile"
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: navy,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 15,
              textDecoration: "none",
            }}
            title="Profile"
            aria-label="Profile"
          >
            {avatarLetter}
          </Link>
        </div>
      </div>
      {menuOpen && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid #eee",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <NavLink to="/dashboard" onClick={() => setMenuOpen(false)} style={{ ...linkStyle, padding: "8px 0" }}>
            Home
          </NavLink>
          <span style={{ ...linkStyle, textAlign: "left", opacity: 0.7 }}>Catalogue (soon)</span>
          <span style={{ ...linkStyle, textAlign: "left", opacity: 0.7 }}>Articles (soon)</span>
          <span style={{ ...linkStyle, textAlign: "left", opacity: 0.7 }}>Contact (soon)</span>
        </div>
      )}
    </header>
  );
}
