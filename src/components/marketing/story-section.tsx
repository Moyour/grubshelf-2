"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

import { FONT_HAND, FONT_MONO, FONT_OUTFIT, NOISE_BG_URL, SECTION_PAD_X } from "./tokens";

type BeatVisualKind =
  | "paper-blank"
  | "cart-mess"
  | "receipt"
  | "fridge-bad"
  | "phone-end";

type Beat = {
  n: string;
  title: string;
  body: string;
  visual: BeatVisualKind;
};

const BEATS: Beat[] = [
  {
    n: "01",
    title: "You meant to make a list.",
    body: "But the kid needed something, the dog ate something, and now you're in the parking lot trying to remember if you have eggs.",
    visual: "paper-blank",
  },
  {
    n: "02",
    title: "So you guess.",
    body: "Probably out of milk? Maybe pasta? You buy three things you already have and forget the one thing you came for.",
    visual: "cart-mess",
  },
  {
    n: "03",
    title: "You overspend.",
    body: "Snacks at the checkout. The fancy yogurt. That sauce you'll definitely use this week. The receipt is $87 and you don't know what dinner is.",
    visual: "receipt",
  },
  {
    n: "04",
    title: "Half of it goes off.",
    body: "The cilantro turns blue in the back of the fridge. The spinach turns into liquid. You meant to use them — you really did.",
    visual: "fridge-bad",
  },
  {
    n: "05",
    title: "You do it again next week.",
    body: "Because the loop never breaks. Until something writes the list down for you, follows you to the store, and tells you what you already have.",
    visual: "phone-end",
  },
];

export function StorySection() {
  return (
    <section
      style={{
        background: "#faeeda",
        padding: `96px ${SECTION_PAD_X}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: NOISE_BG_URL,
          opacity: 0.06,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      <div
        className="story-layout"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "280px 1fr",
          gap: 80,
        }}
      >
        <div className="story-sticky" style={{ position: "sticky", top: 80, alignSelf: "start" }}>
          <h2
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 42,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#04342c",
              margin: 0,
              marginBottom: 20,
            }}
          >
            Why this
            <br />
            keeps happening.
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.65,
              color: "#5f5e5a",
              maxWidth: 240,
              margin: 0,
            }}
          >
            Five beats of a Tuesday. You&apos;ll recognize at least three of
            them.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          {BEATS.map((beat, i) => (
            <BeatRow key={i} {...beat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BeatRow({ n, title, body, visual }: Beat) {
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
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "80px 1fr 280px",
        gap: 32,
        alignItems: "start",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.95s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          letterSpacing: "0.28em",
          color: "#ba7517",
          fontWeight: 600,
          paddingTop: 8,
        }}
      >
        {n}
      </div>
      <div>
        <h3
          style={{
            fontFamily: FONT_OUTFIT,
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            color: "#04342c",
            margin: 0,
            marginBottom: 14,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.65,
            color: "#5f5e5a",
            margin: 0,
            maxWidth: 480,
          }}
        >
          {body}
        </p>
      </div>
      <BeatVisual kind={visual} />
    </div>
  );
}

function BeatVisual({ kind }: { kind: BeatVisualKind }): ReactNode {
  if (kind === "paper-blank") {
    return (
      <div
        style={{
          background: "#fff8eb",
          borderRadius: 4,
          padding: 24,
          boxShadow:
            "0 12px 24px rgba(4,52,44,0.12), 0 4px 8px rgba(4,52,44,0.06)",
          transform: "rotate(-2.5deg)",
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(4,52,44,0.08) 27px, rgba(4,52,44,0.08) 28px)",
          position: "relative",
          height: 200,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 38,
            top: 14,
            bottom: 14,
            width: 1,
            background: "rgba(163,45,45,0.3)",
          }}
        />
        <div
          style={{
            fontFamily: FONT_HAND,
            fontSize: 22,
            color: "#1a1a18",
            lineHeight: "28px",
            paddingLeft: 18,
          }}
        >
          eggs???
        </div>
      </div>
    );
  }
  if (kind === "cart-mess") {
    return (
      <div
        style={{
          background: "#04342c",
          borderRadius: 12,
          padding: 20,
          height: 200,
          color: "#e1f5ee",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 9,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(225,245,238,0.5)",
          }}
        >
          In your cart
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {["×3 pasta (have 2)", "×2 milk (have 1)", "×1 yogurt fancy", "snacks ×4"].map(
            (s, i) => (
              <div
                key={i}
                style={{
                  fontFamily: FONT_HAND,
                  fontSize: 16,
                  color: i < 2 ? "#e8a020" : "#e1f5ee",
                }}
              >
                {s}
              </div>
            ),
          )}
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            color: "#e8a020",
            fontWeight: 600,
          }}
        >
          2 already at home
        </div>
      </div>
    );
  }
  if (kind === "receipt") {
    return (
      <div
        style={{
          background: "#fff8eb",
          padding: "20px 16px",
          height: 220,
          boxShadow: "0 12px 24px rgba(4,52,44,0.1)",
          fontFamily: FONT_MONO,
          fontSize: 10,
          color: "#1a1a18",
          lineHeight: 1.6,
          position: "relative",
          transform: "rotate(1.5deg)",
          clipPath:
            "polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px))",
        }}
      >
        <div style={{ textAlign: "center", fontWeight: 600, marginBottom: 8 }}>
          BIG GROCER · 4:47PM
        </div>
        <div
          style={{
            borderTop: "1px dashed #c0b094",
            borderBottom: "1px dashed #c0b094",
            padding: "6px 0",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>YOGURT FANCY</span>
            <span>6.49</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>SNACK MIX</span>
            <span>5.99</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>PASTA SAUCE</span>
            <span>7.29</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>... 14 more</span>
            <span>...</span>
          </div>
        </div>
        <div
          style={{
            marginTop: 8,
            display: "flex",
            justifyContent: "space-between",
            fontWeight: 700,
            fontSize: 12,
          }}
        >
          <span>TOTAL</span>
          <span>$87.43</span>
        </div>
        <div style={{ marginTop: 6, color: "#a32d2d", fontSize: 9 }}>
          +$31 over your usual
        </div>
      </div>
    );
  }
  if (kind === "fridge-bad") {
    return (
      <div
        style={{
          background: "linear-gradient(180deg, #021f1a 0%, #04342c 100%)",
          borderRadius: 12,
          padding: 16,
          height: 200,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 9,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(225,245,238,0.5)",
          }}
        >
          Day 6 · back of fridge
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { name: "cilantro", state: "gone blue", tone: "#a32d2d" },
            { name: "spinach", state: "liquefied", tone: "#a32d2d" },
            { name: "avocados", state: "today", tone: "#e8a020" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "6px 10px",
                background: "rgba(225,245,238,0.05)",
                borderRadius: 6,
                border: "1px solid rgba(225,245,238,0.08)",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_HAND,
                  fontSize: 16,
                  color: "#e1f5ee",
                  textDecoration: i < 2 ? "line-through" : "none",
                  opacity: i < 2 ? 0.5 : 1,
                }}
              >
                {item.name}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 9,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: item.tone,
                  fontWeight: 600,
                }}
              >
                {item.state}
              </span>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: "auto",
            fontFamily: FONT_MONO,
            fontSize: 11,
            color: "#a32d2d",
            fontWeight: 600,
          }}
        >
          ~$23 binned
        </div>
      </div>
    );
  }
  if (kind === "phone-end") {
    return (
      <div
        style={{
          background: "#1a1a18",
          borderRadius: 24,
          padding: 8,
          height: 220,
          width: 130,
          alignSelf: "center",
          boxShadow: "0 20px 40px rgba(4,52,44,0.25)",
          position: "relative",
        }}
      >
        <div
          style={{
            background: "#faeeda",
            borderRadius: 18,
            width: "100%",
            height: "100%",
            padding: "16px 8px 8px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 7,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#5f5e5a",
              textAlign: "center",
              marginBottom: 4,
            }}
          >
            · grubshelf ·
          </div>
          {["eggs", "oat milk", "spinach", "tomatoes"].map((s, i) => (
            <div
              key={i}
              style={{
                padding: "4px 6px",
                background: "#fff8eb",
                borderRadius: 5,
                border: "1px solid #e8d8b8",
                fontFamily: FONT_HAND,
                fontSize: 11,
                color: "#1a1a18",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
}
