"use client";

import { useState } from "react";

import { MARKETING_FAQS } from "@/lib/marketing-faqs";

import { FONT_OUTFIT, SECTION_PAD_X } from "./tokens";

export function FaqSection() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section
      id="v5-faq"
      style={{
        background: "#faeeda",
        padding: `96px ${SECTION_PAD_X}`,
      }}
    >
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#04342c",
              margin: 0,
            }}
          >
            Things people ask
          </h2>
        </div>

        <div
          style={{
            background: "#fff8eb",
            borderRadius: 18,
            border: "1px solid #e8d8b8",
            overflow: "hidden",
          }}
        >
          {MARKETING_FAQS.map((faq, i) => (
            <FaqItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
              isLast={i === MARKETING_FAQS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type FaqItemProps = {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
  isLast: boolean;
};

function FaqItem({ q, a, isOpen, onToggle, isLast }: FaqItemProps) {
  return (
    <div style={{ borderBottom: isLast ? "none" : "1px solid #e8d8b8" }}>
      <button
        type="button"
        onClick={onToggle}
        style={{
          width: "100%",
          padding: "24px 32px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "left",
          fontFamily: FONT_OUTFIT,
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: "#04342c",
            letterSpacing: "-0.01em",
          }}
        >
          {q}
        </span>
        <span
          style={{
            width: 24,
            height: 24,
            flexShrink: 0,
            color: "#ba7517",
            fontSize: 20,
            fontWeight: 700,
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: isOpen ? 400 : 0,
          overflow: "hidden",
          transition: "max-height 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div
          style={{
            padding: "0 32px 28px",
            fontSize: 16,
            lineHeight: 1.7,
            color: "#5f5e5a",
            maxWidth: 700,
          }}
        >
          {a}
        </div>
      </div>
    </div>
  );
}
