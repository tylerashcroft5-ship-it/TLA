"use client";

import { useState } from "react";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const links = [
  { href: "#work", label: "Work" },
  { href: "#products", label: "Products" },
  { href: "#contact", label: "Studio" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className="nav"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 40px",
          background: "rgba(10,10,10,.82)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontFamily: "var(--font-archivo)",
              fontWeight: 900,
              fontSize: 24,
              letterSpacing: 2,
            }}
          >
            TLA
          </span>
          <span
            style={{
              width: 9,
              height: 9,
              background: "var(--red)",
              borderRadius: "50%",
              boxShadow: "0 0 12px var(--red)",
            }}
          />
        </div>
        <div
          className="nav-desktop"
          style={{ display: "flex", alignItems: "center", gap: 34 }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                color: "var(--wht)",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 0.5,
                opacity: 0.8,
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--red)",
              color: "#fff",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 0.5,
              padding: "11px 20px",
              borderRadius: 2,
            }}
          >
            START A PROJECT
          </a>
        </div>
        {/* burger */}
        <button
          className="nav-burger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          style={{
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: 6,
            background: "transparent",
            border: "1px solid var(--line)",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          <span style={{ width: 20, height: 2, background: "var(--wht)", display: "block" }} />
          <span style={{ width: 20, height: 2, background: "var(--wht)", display: "block" }} />
          <span style={{ width: 20, height: 2, background: "var(--wht)", display: "block" }} />
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(6,6,6,.98)",
            backdropFilter: "blur(6px)",
            display: "flex",
            flexDirection: "column",
            padding: 22,
            animation: "menuIn .25s ease",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontFamily: "var(--font-archivo)",
                  fontWeight: 900,
                  fontSize: 24,
                  letterSpacing: 2,
                }}
              >
                TLA
              </span>
              <span
                style={{
                  width: 9,
                  height: 9,
                  background: "var(--red)",
                  borderRadius: "50%",
                  boxShadow: "0 0 12px var(--red)",
                }}
              />
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              style={{
                width: 44,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
                border: "1px solid var(--line)",
                borderRadius: 4,
                color: "var(--wht)",
                fontSize: 26,
                cursor: "pointer",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-archivo)",
                  fontWeight: 900,
                  fontSize: 44,
                  letterSpacing: -1,
                  textTransform: "uppercase",
                  color: "var(--wht)",
                  borderBottom: "1px solid var(--line)",
                  padding: "18px 0",
                }}
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              background: "var(--red)",
              color: "#fff",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 0.5,
              padding: 20,
              borderRadius: 2,
              boxShadow: "0 0 30px rgba(255,30,30,.35)",
            }}
          >
            START A PROJECT &nbsp;→
          </a>
        </div>
      )}
    </>
  );
}
