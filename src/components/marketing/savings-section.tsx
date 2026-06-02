"use client";

import { useEffect, useRef, useState } from "react";

import { FONT_MONO, FONT_OUTFIT, SECTION_PAD_X } from "./tokens";

const STATS = [
  {
    value: "58",
    label: "avg saved per month",
    sub: "on groceries you would have over-bought",
  },
  {
    value: "34%",
    label: "less food binned",
    sub: "after the first 3 weeks of tracking",
  },
  {
    value: "8 min",
    label: "shopping time saved",
    sub: "per run, sorted-by-aisle list",
  },
];

export function SavingsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        background: "#021f1a",
        color: "#e1f5ee",
        padding: `96px ${SECTION_PAD_X}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#e1f5ee",
              margin: 0,
              maxWidth: 720,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            The math we don&apos;t
            <br />
            <span style={{ color: "#e8a020" }}>do in our heads.</span>
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              color: "rgba(225,245,238,0.65)",
              marginTop: 24,
              maxWidth: 540,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Based on early testers over 90 days. Your kitchen will look
            slightly different — but not by much.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 4,
            background: "rgba(225,245,238,0.08)",
            borderRadius: 24,
            overflow: "hidden",
            border: "1px solid rgba(225,245,238,0.08)",
          }}
        >
          {STATS.map((stat, i) => (
            <div
              key={i}
              style={{
                background: "#04342c",
                padding: "60px 40px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.15}s`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_OUTFIT,
                  fontSize: 88,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                  color: "#e8a020",
                  marginBottom: 20,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: FONT_OUTFIT,
                  fontWeight: 600,
                  fontSize: 18,
                  color: "#e1f5ee",
                  marginBottom: 8,
                  letterSpacing: "-0.01em",
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: "rgba(225,245,238,0.55)",
                }}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
