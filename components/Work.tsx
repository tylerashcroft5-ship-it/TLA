const cases = [
  {
    tag: "BRANDING · WEBFLOW",
    title: "Northwind Rebrand",
    desc: "Full visual identity and marketing site for a logistics startup. +140% demo requests in the first quarter.",
    chips: ["Identity", "Site"],
    reversed: false,
  },
  {
    tag: "AI AUTOMATION",
    title: "Vela Ops Autopilot",
    desc: "A network of AI agents handling intake, routing, and follow-up — saving the team 30+ hours a week.",
    chips: ["Agents", "Ops"],
    reversed: true,
  },
];

function WorkImage() {
  return (
    <div
      className="work-img"
      style={{
        position: "relative",
        height: 340,
        borderRadius: 6,
        overflow: "hidden",
        background: "repeating-linear-gradient(45deg,#161616 0 14px,#0E0E0E 14px 28px)",
        border: "1px solid var(--line)",
      }}
    >
      <span
        style={{
          position: "absolute",
          bottom: 18,
          left: 18,
          fontFamily: "var(--font-space-mono)",
          fontSize: 12,
          color: "var(--dim)",
        }}
      >
        [ project preview ]
      </span>
    </div>
  );
}

function WorkCopy({ item }: { item: (typeof cases)[number] }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: 12,
          letterSpacing: 1,
          color: "var(--red)",
          marginBottom: 14,
        }}
      >
        {item.tag}
      </div>
      <h3 style={{ margin: "0 0 14px", fontSize: 30, fontWeight: 800, lineHeight: 1.05 }}>
        {item.title}
      </h3>
      <p style={{ margin: "0 0 22px", color: "var(--dim)", fontSize: 15, lineHeight: 1.65 }}>
        {item.desc}
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        {item.chips.map((chip) => (
          <span
            key={chip}
            style={{
              border: "1px solid var(--line)",
              padding: "6px 12px",
              borderRadius: 2,
              fontSize: 12,
              color: "var(--dim)",
              fontFamily: "var(--font-space-mono)",
            }}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      className="section"
      style={{ padding: "100px 48px", borderTop: "1px solid var(--line)", background: "#080808" }}
    >
      <div
        className="sec-head"
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 48,
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: 13,
              letterSpacing: 2,
              color: "var(--red)",
              marginBottom: 14,
            }}
          >
            03 — SELECTED WORK
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-archivo)",
              fontWeight: 900,
              fontSize: "clamp(34px,4.5vw,64px)",
              lineHeight: 0.95,
              letterSpacing: -1.5,
              textTransform: "uppercase",
            }}
          >
            Previous
            <br />
            projects
          </h2>
        </div>
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            color: "var(--wht)",
            border: "1px solid rgba(244,243,239,.28)",
            padding: "14px 24px",
            borderRadius: 2,
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          ALL WORK →
        </a>
      </div>

      <div
        className="work-row"
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 32,
          alignItems: "center",
          marginBottom: 28,
        }}
      >
        <WorkImage />
        <WorkCopy item={cases[0]} />
      </div>

      <div
        className="work-row-rev"
        style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 32, alignItems: "center" }}
      >
        <WorkCopy item={cases[1]} />
        <WorkImage />
      </div>
    </section>
  );
}
