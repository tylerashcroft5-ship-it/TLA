export default function Footer() {
  return (
    <footer
      className="foot"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 20,
        padding: "34px 48px",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
        <span
          style={{
            fontFamily: "var(--font-archivo)",
            fontWeight: 900,
            fontSize: 20,
            letterSpacing: 2,
          }}
        >
          TLA
        </span>
        <span style={{ width: 8, height: 8, background: "var(--red)", borderRadius: "50%" }} />
      </div>
      <div
        style={{
          display: "flex",
          gap: 26,
          fontSize: 13,
          color: "var(--dim)",
          fontFamily: "var(--font-space-mono)",
        }}
      >
        <a href="#" style={{ color: "var(--dim)" }}>
          Twitter
        </a>
        <a href="#" style={{ color: "var(--dim)" }}>
          LinkedIn
        </a>
        <a href="#" style={{ color: "var(--dim)" }}>
          Dribbble
        </a>
      </div>
      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 12, color: "var(--dim)" }}>
        © 2026 TLA STUDIO
      </span>
    </footer>
  );
}
