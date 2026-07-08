const items = ["Web Design", "AI Automation", "Brand Systems", "Workflow Bots"];

function MarqueeSet() {
  return (
    <>
      {items.map((item, i) => (
        <span key={i} style={{ display: "contents" }}>
          <span>{item}</span>
          <span style={{ color: "var(--red)" }}>✦</span>
        </span>
      ))}
    </>
  );
}

export default function Marquee() {
  return (
    <div
      style={{
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
        overflow: "hidden",
        padding: "22px 0",
        background: "#080808",
      }}
    >
      <div
        className="marquee"
        style={{
          display: "flex",
          gap: 56,
          width: "max-content",
          animation: "marq 22s linear infinite",
          fontFamily: "var(--font-archivo)",
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: 1,
          textTransform: "uppercase",
          color: "var(--dim)",
          whiteSpace: "nowrap",
        }}
      >
        <MarqueeSet />
        <MarqueeSet />
      </div>
    </div>
  );
}
