const products = [
  {
    num: "01",
    name: "Launch Site",
    desc: "A conversion-focused marketing site, designed and shipped in two weeks.",
    price: "$4,900",
    featured: false,
  },
  {
    num: "02",
    name: "Automate Suite",
    desc: "Custom AI workflows wired into your tools — leads, ops, and support on autopilot.",
    price: "$9,900",
    featured: true,
  },
  {
    num: "03",
    name: "Growth Retainer",
    desc: "Ongoing design + automation on tap. Ship improvements every single week.",
    price: "$2,400",
    priceSuffix: "/mo",
    featured: false,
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
          Fixed-scope offers you can buy today — from a launch-ready site to a fully automated back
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
                  ? "repeating-linear-gradient(45deg,#2a1213 0 12px,#140A0A 12px 24px)"
                  : "repeating-linear-gradient(45deg,#161616 0 12px,#0E0E0E 12px 24px)",
                position: "relative",
                borderBottom: `1px solid ${p.featured ? "var(--red)" : "var(--line)"}`,
              }}
            >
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
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  borderTop: `1px solid ${p.featured ? "var(--red)" : "var(--line)"}`,
                  paddingTop: 18,
                }}
              >
                <span style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 26 }}>
                  {p.price}
                  {p.priceSuffix && (
                    <span style={{ fontSize: 14, color: "var(--dim)" }}>{p.priceSuffix}</span>
                  )}
                </span>
                <span style={{ color: "var(--red)", fontWeight: 700, fontSize: 14 }}>Buy →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
