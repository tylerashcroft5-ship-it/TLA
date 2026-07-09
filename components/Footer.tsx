import { WHATSAPP_URL } from "@/lib/whatsapp";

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
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontSize: 13,
          color: "var(--dim)",
          fontFamily: "var(--font-space-mono)",
          letterSpacing: 0.5,
        }}
      >
        WhatsApp — 07707 787826
      </a>
      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 12, color: "var(--dim)" }}>
        © 2026 TLA STUDIO
      </span>
    </footer>
  );
}
