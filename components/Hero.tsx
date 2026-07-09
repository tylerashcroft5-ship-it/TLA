"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const RED = { color: "var(--red)" };

// Rotating hero headlines. Index 0 is the original; the cycle returns to it.
const HEADLINES: React.ReactNode[] = [
  <>
    Bold digital
    <br />
    studio<span style={RED}>.</span> Built
    <br />
    to automate.
  </>,
  <>
    Websites that
    <br />
    sell<span style={RED}>.</span> Systems
    <br />
    that scale.
  </>,
  <>
    We design<span style={RED}>.</span>
    <br />
    We automate<span style={RED}>.</span>
    <br />
    You grow<span style={RED}>.</span>
  </>,
];

const ROTATE_MS = 4200;
const FADE_MS = 500;

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [headline, setHeadline] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rotate = setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setHeadline((i) => (i + 1) % HEADLINES.length);
        setVisible(true);
      }, FADE_MS);
    }, ROTATE_MS);

    return () => clearInterval(rotate);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Respect reduced-motion: show the first frame, don't force playback.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }

    v.loop = true;
    v.muted = true;
    v.playsInline = true;

    const kick = () => {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };

    const onEnded = () => {
      v.currentTime = 0;
      kick();
    };
    const onPause = () => {
      if (v.ended || document.hidden) return;
      kick();
    };
    const onVisibility = () => {
      if (!document.hidden) kick();
    };

    v.addEventListener("ended", onEnded);
    v.addEventListener("pause", onPause);
    document.addEventListener("visibilitychange", onVisibility);
    kick();

    return () => {
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("pause", onPause);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <header
      className="hero"
      style={{
        position: "relative",
        height: "calc(100vh - 66px)",
        minHeight: 640,
        maxHeight: 900,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 48,
      }}
    >
      {/* base black */}
      <div style={{ position: "absolute", inset: 0, background: "#050505" }} />
      {/* faint grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)",
          backgroundSize: "46px 46px",
          animation: "gridShift 6s linear infinite",
          opacity: 0.35,
        }}
      />
      {/* full-bleed laptop video background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        src="/assets/hero-laptop.mp4"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "saturate(1.15) contrast(1.05)",
        }}
      />
      {/* darkening overlays so H1/CTA stay legible on top */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,.55) 40%,rgba(5,5,5,.25) 75%,rgba(5,5,5,.4) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg,rgba(5,5,5,.5) 0%,rgba(5,5,5,0) 35%,rgba(5,5,5,.85) 100%)",
        }}
      />
      {/* reel tag */}
      <div
        className="reel-tag"
        style={{
          position: "absolute",
          top: 32,
          left: 48,
          display: "flex",
          alignItems: "center",
          gap: 9,
          fontFamily: "var(--font-space-mono)",
          fontSize: 12,
          letterSpacing: 1,
          color: "var(--dim)",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            background: "var(--red)",
            borderRadius: "50%",
            animation: "pulseGlow 2s infinite",
          }}
        />{" "}
        LIVE SHOWREEL — 2026
      </div>
      <div
        className="reel-tag-r"
        style={{
          position: "absolute",
          top: 32,
          right: 48,
          fontFamily: "var(--font-space-mono)",
          fontSize: 12,
          letterSpacing: 1,
          color: "var(--dim)",
        }}
      >
        WEB DESIGN &nbsp;×&nbsp; AI AUTOMATION
      </div>
      {/* H1 + CTA bottom-left */}
      <div style={{ position: "relative", maxWidth: 820 }}>
        <div
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: 13,
            letterSpacing: 2,
            color: "var(--red)",
            marginBottom: 20,
          }}
        >
          {"// DESIGN + AUTOMATION STUDIO"}
        </div>
        <h1
          className="hero-h1"
          style={{
            margin: 0,
            fontFamily: "var(--font-archivo)",
            fontWeight: 900,
            fontSize: "clamp(48px,7vw,104px)",
            lineHeight: 0.9,
            letterSpacing: -2,
            textTransform: "uppercase",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(14px)",
            transition: `opacity ${FADE_MS}ms ease, transform ${FADE_MS}ms ease`,
          }}
        >
          {HEADLINES[headline]}
        </h1>
        <div
          className="hero-ctas"
          style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 36 }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "var(--red)",
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 0.5,
              padding: "17px 30px",
              borderRadius: 2,
              boxShadow: "0 0 30px rgba(255,30,30,.35)",
            }}
          >
            GET STARTED &nbsp;→
          </a>
          <a
            href="#work"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "transparent",
              color: "var(--wht)",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 0.5,
              padding: "17px 30px",
              borderRadius: 2,
              border: "1px solid rgba(244,243,239,.28)",
            }}
          >
            SEE THE WORK
          </a>
        </div>
      </div>
    </header>
  );
}
