"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

import { FONT_HAND, FONT_MONO, FONT_OUTFIT, SECTION_PAD_X } from "./tokens";

type Side = "left" | "right";

type FeatureProps = {
  n: string;
  title: string;
  body: string;
  bullets: string[];
  bgColor: string;
  textColor: string;
  visual: ReactNode;
  side: Side;
};

export function ProductSection() {
  return (
    <>
      <section
        id="vf-features"
        style={{
          background: "#04342c",
          color: "#e1f5ee",
          padding: `96px ${SECTION_PAD_X} 64px`,
          textAlign: "center",
        }}
      >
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
          Three things, done
          <br />
          properly.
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
          Pantry, list, meals. Each one feeds the other two — that&apos;s the
          whole product.
        </p>
      </section>

      <FeatureBlock
        n="01"
        title="The pantry that actually knows what's in it."
        body="Scan a receipt or barcode once. We track what you have, when it expires, and what's about to go off. No more 'do I have eggs' — open the app, see eggs."
        bullets={[
          "Scan-to-add from receipts",
          "Expiry tracking with smart reminders",
          "Family sharing so two of you stop buying milk",
        ]}
        bgColor="#faeeda"
        textColor="#04342c"
        visual={<PantryMock />}
        side="right"
      />

      <FeatureBlock
        n="02"
        title="A shopping list that follows you in."
        body="The list is on your phone, sorted by aisle. Items you already have at home are dimmed — so you don't buy a fourth bottle of olive oil. Cross off as you go."
        bullets={[
          "Auto-sorted by store layout",
          "Already-have items dimmed",
          "Works offline at the dead-zone in aisle 7",
        ]}
        bgColor="#04342c"
        textColor="#e1f5ee"
        visual={<ListMock />}
        side="left"
      />

      <FeatureBlock
        n="03"
        title="Meal ideas based on what's about to go off."
        body="Cilantro expires Tuesday. So does the chicken. We don't recommend a recipe — we recommend the recipe that uses both of them, tonight."
        bullets={[
          "Recipes weighted by what's expiring",
          'No "do you have saffron" suggestions',
          "Save the keepers, archive the rest",
        ]}
        bgColor="#fff8eb"
        textColor="#04342c"
        visual={<MealsMock />}
        side="right"
      />
    </>
  );
}

function FeatureBlock({
  title,
  body,
  bullets,
  bgColor,
  textColor,
  visual,
  side,
}: FeatureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const isDark = textColor === "#e1f5ee";

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        background: bgColor,
        color: textColor,
        padding: `80px ${SECTION_PAD_X}`,
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 100,
          alignItems: "center",
        }}
      >
        <div
          style={{
            order: side === "left" ? 2 : 1,
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateX(0)"
              : `translateX(${side === "left" ? 40 : -40}px)`,
            transition: "all 0.95s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <h3
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: textColor,
              margin: 0,
              marginBottom: 24,
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.65,
              color: isDark ? "rgba(225,245,238,0.7)" : "#5f5e5a",
              margin: 0,
              marginBottom: 28,
              maxWidth: 460,
            }}
          >
            {body}
          </p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {bullets.map((b, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  fontSize: 15,
                  lineHeight: 1.5,
                  color: isDark ? "rgba(225,245,238,0.85)" : "#1a1a18",
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    marginTop: 2,
                    width: 18,
                    height: 18,
                    borderRadius: 5,
                    background: isDark
                      ? "rgba(29,158,117,0.2)"
                      : "rgba(29,158,117,0.15)",
                    color: "#1d9e75",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            order: side === "left" ? 1 : 2,
            display: "flex",
            justifyContent: "center",
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateY(0) scale(1)"
              : "translateY(20px) scale(0.96)",
            transition: "all 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s",
          }}
        >
          {visual}
        </div>
      </div>
    </section>
  );
}

function PhoneFrame({
  children,
  glow,
}: {
  children: ReactNode;
  glow?: boolean;
}) {
  return (
    <div
      style={{
        background: "#1a1a18",
        borderRadius: 44,
        border: "3px solid #3a3a36",
        padding: 8,
        width: 300,
        height: 600,
        position: "relative",
        boxShadow: glow
          ? "0 30px 60px rgba(0,0,0,0.4), 0 0 80px rgba(232,160,32,0.12)"
          : "0 30px 60px rgba(0,0,0,0.3)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          width: 110,
          height: 30,
          background: "#000",
          borderRadius: 18,
          zIndex: 5,
        }}
      />
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#faeeda",
          borderRadius: 36,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 24,
            right: 24,
            zIndex: 4,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 600,
            color: "#1a1a18",
          }}
        >
          <span>9:41</span>
          <span style={{ display: "flex", gap: 4, fontSize: 10 }}>
            <span>•••</span>
            <span>5G</span>
            <span>96</span>
          </span>
        </div>
        <div style={{ paddingTop: 50, height: "100%", overflow: "hidden" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

type Tone = "good" | "warn" | "bad";
const TONES: Record<Tone, { bg: string; fg: string }> = {
  good: { bg: "rgba(29,158,117,0.18)", fg: "#1d9e75" },
  warn: { bg: "rgba(232,160,32,0.20)", fg: "#ba7517" },
  bad: { bg: "rgba(163,45,45,0.18)", fg: "#a32d2d" },
};

function PantryMock() {
  const items: { name: string; expiry: string; tone: Tone; qty: number }[] = [
    { name: "avocados", expiry: "2 days", tone: "warn", qty: 4 },
    { name: "spinach", expiry: "today", tone: "bad", qty: 1 },
    { name: "milk · 2%", expiry: "5 days", tone: "good", qty: 1 },
    { name: "eggs", expiry: "8 days", tone: "good", qty: 12 },
    { name: "cilantro", expiry: "2 days", tone: "warn", qty: 1 },
    { name: "tomatoes", expiry: "4 days", tone: "good", qty: 6 },
  ];

  return (
    <PhoneFrame glow>
      <div
        style={{
          padding: "0 16px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 9,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#5f5e5a",
              marginBottom: 4,
            }}
          >
            In the fridge
          </div>
          <div
            style={{
              fontFamily: FONT_OUTFIT,
              fontWeight: 700,
              fontSize: 26,
              color: "#04342c",
              letterSpacing: "-0.02em",
            }}
          >
            Pantry
          </div>
          <div
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 13,
              color: "#5f5e5a",
              marginTop: 2,
            }}
          >
            32 items · 3 expiring soon
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
          {["All", "Expiring", "Fresh", "Low"].map((p, i) => (
            <span
              key={i}
              style={{
                fontFamily: FONT_OUTFIT,
                fontSize: 11,
                fontWeight: 600,
                padding: "5px 11px",
                borderRadius: 999,
                background: i === 1 ? "#04342c" : "transparent",
                color: i === 1 ? "#e1f5ee" : "#5f5e5a",
                border: i === 1 ? "none" : "1px solid #e8d8b8",
              }}
            >
              {p}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            marginTop: 6,
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                background: "#fff8eb",
                borderRadius: 10,
                border: "1px solid #e8d8b8",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: "#faeeda",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_MONO,
                  fontSize: 9,
                  color: "#5f5e5a",
                  fontWeight: 600,
                }}
              >
                ×{item.qty}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: FONT_HAND,
                    fontSize: 17,
                    color: "#1a1a18",
                    lineHeight: 1.1,
                  }}
                >
                  {item.name}
                </div>
              </div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 9,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  background: TONES[item.tone].bg,
                  color: TONES[item.tone].fg,
                  padding: "4px 9px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                {item.expiry}
              </span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

function ListMock() {
  const items = [
    { name: "eggs", aisle: "Dairy", checked: true, hasIt: false },
    { name: "oat milk", aisle: "Dairy", checked: true, hasIt: false },
    { name: "spinach", aisle: "Produce", checked: false, hasIt: true },
    { name: "tomatoes", aisle: "Produce", checked: false, hasIt: false },
    { name: "cilantro", aisle: "Produce", checked: false, hasIt: false },
    { name: "pasta", aisle: "Dry", checked: false, hasIt: true },
    { name: "olive oil", aisle: "Dry", checked: false, hasIt: false },
  ];

  return (
    <PhoneFrame glow>
      <div
        style={{
          padding: "0 16px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 9,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#5f5e5a",
              marginBottom: 4,
            }}
          >
            Tuesday&apos;s run · 2/7
          </div>
          <div
            style={{
              fontFamily: FONT_OUTFIT,
              fontWeight: 700,
              fontSize: 26,
              color: "#04342c",
              letterSpacing: "-0.02em",
            }}
          >
            Grocery list
          </div>
          <div
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 13,
              color: "#5f5e5a",
              marginTop: 2,
            }}
          >
            Big Grocer · ~58
          </div>
        </div>

        {["Dairy", "Produce", "Dry"].map((aisle) => (
          <div key={aisle}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 9,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#ba7517",
                fontWeight: 600,
                padding: "4px 8px",
                marginBottom: 4,
              }}
            >
              · {aisle} aisle ·
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {items
                .filter((i) => i.aisle === aisle)
                .map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 10px",
                      background: "#fff8eb",
                      borderRadius: 8,
                      border: "1px solid #e8d8b8",
                      opacity: item.hasIt ? 0.4 : 1,
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        flexShrink: 0,
                        border: item.checked ? "none" : "1.5px solid #d3c5a3",
                        borderRadius: 5,
                        background: item.checked ? "#1d9e75" : "transparent",
                        color: "#fff",
                        fontSize: 11,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.checked ? "✓" : ""}
                    </div>
                    <span
                      style={{
                        flex: 1,
                        fontFamily: FONT_HAND,
                        fontSize: 17,
                        color: "#1a1a18",
                        textDecoration: item.checked ? "line-through" : "none",
                      }}
                    >
                      {item.name}
                    </span>
                    {item.hasIt && (
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 8,
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          color: "#5f5e5a",
                        }}
                      >
                        have it
                      </span>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

function MealsMock() {
  return (
    <PhoneFrame glow>
      <div
        style={{
          padding: "0 16px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 9,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#5f5e5a",
              marginBottom: 4,
            }}
          >
            Tonight · uses what&apos;s expiring
          </div>
          <div
            style={{
              fontFamily: FONT_OUTFIT,
              fontWeight: 700,
              fontSize: 26,
              color: "#04342c",
              letterSpacing: "-0.02em",
            }}
          >
            For dinner
          </div>
        </div>

        <div
          style={{
            background: "linear-gradient(135deg, #04342c 0%, #0f6e56 100%)",
            borderRadius: 14,
            padding: 16,
            color: "#e1f5ee",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -20,
              right: -20,
              width: 120,
              height: 120,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(232,160,32,0.4), transparent 70%)",
            }}
          />
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 9,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#e8a020",
              marginBottom: 6,
              fontWeight: 600,
            }}
          >
            Saves 2 expiring
          </div>
          <div
            style={{
              fontFamily: FONT_OUTFIT,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: 10,
            }}
          >
            Chicken with cilantro-lime rice
          </div>
          <div
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 12,
              color: "rgba(225,245,238,0.7)",
              marginBottom: 10,
            }}
          >
            25 min · uses cilantro, chicken, lime
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 9,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                background: "rgba(232,160,32,0.25)",
                color: "#e8a020",
                padding: "4px 9px",
                borderRadius: 999,
                fontWeight: 600,
              }}
            >
              cilantro · 2d
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 9,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                background: "rgba(232,160,32,0.25)",
                color: "#e8a020",
                padding: "4px 9px",
                borderRadius: 999,
                fontWeight: 600,
              }}
            >
              chicken · 2d
            </span>
          </div>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 9,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#5f5e5a",
            marginTop: 4,
          }}
        >
          Or one of these
        </div>
        {[
          { title: "Spinach pasta", meta: "uses spinach (today)", urgent: true },
          { title: "Tomato bruschetta", meta: "uses tomatoes (4d)", urgent: false },
        ].map((r, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              background: "#fff8eb",
              borderRadius: 10,
              border: "1px solid #e8d8b8",
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONT_OUTFIT,
                  fontWeight: 600,
                  fontSize: 14,
                  color: "#04342c",
                }}
              >
                {r.title}
              </div>
              <div
                style={{
                  fontFamily: FONT_OUTFIT,
                  fontSize: 11,
                  color: "#5f5e5a",
                  marginTop: 1,
                }}
              >
                {r.meta}
              </div>
            </div>
            {r.urgent && (
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 8,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  background: "rgba(163,45,45,0.18)",
                  color: "#a32d2d",
                  padding: "3px 7px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                today
              </span>
            )}
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
