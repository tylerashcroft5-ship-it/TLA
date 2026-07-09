import Image from "next/image";

const cases = [
  {
    tag: "WEB DESIGN · HEALTHCARE",
    title: "Cognitive Calmness",
    desc: "CBT therapy practice site for a registered mental health nurse — calm, editorial design with a built-in enquiry flow.",
    chips: ["Design", "Build"],
    img: "/work/cognitive-calmness.jpg",
    alt: "Cognitive Calmness website — therapy practice homepage",
  },
  {
    tag: "WEB DESIGN · AESTHETICS",
    title: "Honor Sofia",
    desc: "Luxury beauty aesthetics & IV therapy clinic — treatments, prices, and an Instagram-first booking journey.",
    chips: ["Branding", "Site"],
    img: "/work/honor-sofia.jpg",
    alt: "Honor Sofia website — beauty aesthetics and IV therapy homepage",
  },
  {
    tag: "WEB DESIGN · CARE SERVICES",
    title: "Company2You",
    desc: "Companionship & befriending service for older adults across West Lancs — a warm, trusted presence with booking and pricing built in.",
    chips: ["Site", "Booking"],
    img: "/work/company2you.jpg",
    alt: "Company2You website — companionship service homepage",
  },
  {
    tag: "WEB DESIGN · LOCAL BUSINESS",
    title: "FAST FIT Tyres",
    desc: "High-impact site for an Ellesmere Port tyre garage — services, brands, and a call-now conversion focus.",
    chips: ["Site", "Local"],
    img: "/work/fastfit-tyres.jpg",
    alt: "FAST FIT Tyres website — tyre garage homepage",
  },
];

function WorkImage({ item }: { item: (typeof cases)[number] }) {
  return (
    <div
      className="work-img"
      style={{
        position: "relative",
        height: 340,
        borderRadius: 6,
        overflow: "hidden",
        background: "#0E0E0E",
        border: "1px solid var(--line)",
      }}
    >
      <Image
        src={item.img}
        alt={item.alt}
        fill
        sizes="(max-width: 720px) 100vw, 60vw"
        style={{ objectFit: "cover", objectPosition: "top" }}
      />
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
      </div>

      {cases.map((item, i) =>
        i % 2 === 0 ? (
          <div
            key={item.title}
            className="work-row"
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr",
              gap: 32,
              alignItems: "center",
              marginBottom: i < cases.length - 1 ? 28 : 0,
            }}
          >
            <WorkImage item={item} />
            <WorkCopy item={item} />
          </div>
        ) : (
          <div
            key={item.title}
            className="work-row-rev"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.4fr",
              gap: 32,
              alignItems: "center",
              marginBottom: i < cases.length - 1 ? 28 : 0,
            }}
          >
            <WorkCopy item={item} />
            <WorkImage item={item} />
          </div>
        )
      )}
    </section>
  );
}
