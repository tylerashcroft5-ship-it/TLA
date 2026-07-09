import { WHATSAPP_URL } from "@/lib/whatsapp";

function LaunchIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <rect x="6" y="10" width="40" height="30" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M6 17h40" stroke="currentColor" strokeWidth="2" />
      <circle cx="11.5" cy="13.5" r="1.4" fill="currentColor" />
      <circle cx="16" cy="13.5" r="1.4" fill="currentColor" />
      <path
        d="M20 33 L30 23 M30 23h-6 M30 23v6"
        stroke="var(--red)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AutomateIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <circle cx="10" cy="26" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="42" cy="12" r="5" stroke="var(--red)" strokeWidth="2" fill="var(--red)" fillOpacity="0.15" />
      <circle cx="42" cy="40" r="5" stroke="currentColor" strokeWidth="2" />
      <path d="M15 24.5 L37 13.5 M15 27.5 L37 38.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <path d="M6 40h40" stroke="currentColor" strokeWidth="2" />
      <rect x="11" y="28" width="6" height="12" fill="currentColor" fillOpacity="0.35" />
      <rect x="23" y="20" width="6" height="20" fill="currentColor" fillOpacity="0.35" />
      <rect x="35" y="10" width="6" height="30" fill="var(--red)" fillOpacity="0.5" />
      <path
        d="M9 24 L21 14 L28 19 L41 6"
        stroke="var(--red)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M33 6h8v8" stroke="var(--red)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const products = [
  {
    num: "01",
    name: "Launch Site",
    desc: "A conversion-focused marketing site, designed and shipped in two weeks.",
    featured: false,
    Icon: LaunchIcon,
  },
  {
    num: "02",
    name: "Automate Suite",
    desc: "Custom AI workflows wired into your tools — leads, ops, and support on autopilot.",
    featured: true,
    Icon: AutomateIcon,
  },
  {
    num: "03",
    name: "Growth Retainer",
    desc: "Ongoing design + automation on tap. Ship improvements every single week.",
    featured: false,
    Icon: GrowthIcon,
  },
];

export default function Products() {
  return (
    <section id="products" className="section" style={{ padding: "100px 48px" }}>
      <div
        className="sec-head"
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 44,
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
            02 — WHAT WE SELL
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
            Products &amp;
            <br />
            packages
          </h2>
        </div>
        <p style={{ maxWidth: 340, margin: 0, color: "var(--dim)", fontSize: 15, lineHeight: 1.6 }}>
          Fixed-scope offers to get you moving — from a launch-ready site to a fully automated back
          office.
        </p>
      </div>
      <div
        className="products-grid"
        style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
      >
        {products.map((p) => (
          <div
            key={p.num}
            className={p.featured ? undefined : "product-card"}
            style={
              p.featured
                ? {
                    border: "1px solid var(--red)",
                    borderRadius: 6,
                    overflow: "hidden",
                    background: "#140A0A",
                    boxShadow: "0 0 40px rgba(255,30,30,.15)",
                  }
                : {
                    borderRadius: 6,
                    overflow: "hidden",
                    background: "#0E0E0E",
                    border: "1px solid var(--line)",
                  }
            }
          >
            <div
              style={{
                height: 180,
                background: p.featured
                  ? "radial-gradient(circle at 50% 50%,rgba(255,30,30,.12) 0%,#140A0A 70%),radial-gradient(rgba(244,243,239,.14) 1px,transparent 1px)"
                  : "radial-gradient(rgba(244,243,239,.1) 1px,transparent 1px)",
                backgroundSize: p.featured ? "cover, 16px 16px" : "16px 16px",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderBottom: `1px solid ${p.featured ? "var(--red)" : "var(--line)"}`,
                color: p.featured ? "var(--wht)" : "var(--dim)",
              }}
            >
              <p.Icon />
              <span
                style={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  fontFamily: "var(--font-space-mono)",
                  fontSize: 12,
                  color: "var(--red)",
                }}
              >
                {p.num}
              </span>
              {p.featured && (
                <span
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    background: "var(--red)",
                    color: "#fff",
                    fontFamily: "var(--font-space-mono)",
                    fontSize: 10,
                    letterSpacing: 1,
                    padding: "5px 9px",
                    borderRadius: 2,
                  }}
                >
                  POPULAR
                </span>
              )}
            </div>
            <div style={{ padding: 26 }}>
              <h3 style={{ margin: "0 0 10px", fontSize: 22, fontWeight: 800 }}>{p.name}</h3>
              <p style={{ margin: "0 0 22px", color: "var(--dim)", fontSize: 14, lineHeight: 1.6 }}>
                {p.desc}
              </p>
              <div
                style={{
                  borderTop: `1px solid ${p.featured ? "var(--red)" : "var(--line)"}`,
                  paddingTop: 18,
                }}
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    background: p.featured ? "var(--red)" : "transparent",
                    color: p.featured ? "#fff" : "var(--wht)",
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: 0.5,
                    padding: "14px 20px",
                    borderRadius: 2,
                    border: p.featured ? "1px solid var(--red)" : "1px solid rgba(244,243,239,.28)",
                    boxShadow: p.featured ? "0 0 30px rgba(255,30,30,.3)" : "none",
                  }}
                >
                  ENQUIRE NOW &nbsp;→
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
