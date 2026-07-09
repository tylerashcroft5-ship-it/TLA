import { WHATSAPP_URL } from "@/lib/whatsapp";

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact"
      style={{
        position: "relative",
        padding: "120px 48px",
        textAlign: "center",
        overflow: "hidden",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(100% 120% at 50% 100%,rgba(255,30,30,.18) 0%,rgba(10,10,10,0) 55%)",
        }}
      />
      <div style={{ position: "relative" }}>
        <div
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: 13,
            letterSpacing: 2,
            color: "var(--red)",
            marginBottom: 22,
          }}
        >
          {"// LET'S TALK"}
        </div>
        <h2
          style={{
            margin: "0 auto",
            maxWidth: 900,
            fontFamily: "var(--font-archivo)",
            fontWeight: 900,
            fontSize: "clamp(40px,6vw,88px)",
            lineHeight: 0.92,
            letterSpacing: -2,
            textTransform: "uppercase",
          }}
        >
          Got a project?
          <br />
          Let&apos;s build it.
        </h2>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: "var(--red)",
            color: "#fff",
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 0.5,
            padding: "19px 38px",
            borderRadius: 2,
            marginTop: 40,
            boxShadow: "0 0 40px rgba(255,30,30,.4)",
          }}
        >
          CONTACT US &nbsp;→
        </a>
        <p
          style={{
            margin: "22px 0 0",
            fontFamily: "var(--font-space-mono)",
            fontSize: 13,
            letterSpacing: 0.5,
            color: "var(--dim)",
          }}
        >
          Opens WhatsApp — 07707 787826 · replies within a few hours
        </p>
      </div>
    </section>
  );
}
