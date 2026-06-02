"use client";

import { useEffect, useRef, useState } from "react";

import {
  MARKETING_NAV_LINKS,
  MARKETING_WAITLIST_HREF,
  MARKETING_WAITLIST_LABEL,
} from "@/lib/marketing-nav";

import { MarketingWordmark } from "./marketing-wordmark";
import { marketingNavCtaStyle, marketingNavLinkStyle } from "./nav-link-styles";
import { FONT_HAND, FONT_MONO, FONT_OUTFIT, NOISE_BG_URL, SECTION_PAD_X } from "./tokens";

type Tone = "good" | "warn" | "bad";

type Item = {
  text: string;
  expiry: string;
  tone: Tone;
};

const ITEMS: Item[] = [
  { text: "eggs", expiry: "8d", tone: "good" },
  { text: "oat milk", expiry: "5d", tone: "good" },
  { text: "spinach", expiry: "2d", tone: "warn" },
  { text: "tomatoes", expiry: "4d", tone: "good" },
  { text: "cilantro!!", expiry: "today", tone: "bad" },
];

const TONES: Record<Tone, { bg: string; fg: string }> = {
  good: { bg: "rgba(29,158,117,0.18)", fg: "#1d9e75" },
  warn: { bg: "rgba(232,160,32,0.20)", fg: "#ba7517" },
  bad: { bg: "rgba(163,45,45,0.18)", fg: "#a32d2d" },
};

const clamp = (t: number) => Math.max(0, Math.min(1, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp(t);
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      setProgress(clamp(scrolled / total));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const liftP = easeOut(range(progress, 0.15, 0.4));
  const dissolveP = easeOut(range(progress, 0.4, 0.65));
  const phoneP = easeOut(range(progress, 0.65, 0.85));

  return (
    <div
      ref={sectionRef}
      style={{ position: "relative", height: "300vh", background: "#04342c" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          background: "#04342c",
          perspective: "1600px",
        }}
      >
        {/* Noise */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: NOISE_BG_URL,
            opacity: 0.12,
            mixBlendMode: "soft-light",
            pointerEvents: "none",
          }}
        />

        <div
          className="hero-nav"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: `24px ${SECTION_PAD_X}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{ display: "flex", alignItems: "center", textDecoration: "none" }}
            aria-label="grubshelf home"
          >
            <MarketingWordmark />
          </a>
          <nav
            className="hero-nav-links"
            style={{ display: "flex", gap: 32, alignItems: "center" }}
          >
            {MARKETING_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{ ...marketingNavLinkStyle, fontFamily: FONT_OUTFIT }}
              >
                {link.label}
              </a>
            ))}
            <a
              href={MARKETING_WAITLIST_HREF}
              style={{ ...marketingNavCtaStyle, fontFamily: FONT_OUTFIT }}
            >
              {MARKETING_WAITLIST_LABEL}
            </a>
          </nav>
        </div>

        {/* Headline column */}
        <div
          style={{
            position: "absolute",
            left: SECTION_PAD_X,
            top: "50%",
            transform: "translateY(-50%)",
            maxWidth: 540,
            zIndex: 20,
          }}
        >
          <h1
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              color: "#e1f5ee",
              margin: 0,
            }}
          >
            <span
              style={{
                display: "block",
                opacity: 0,
                animation:
                  "heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards",
              }}
            >
              The list on
            </span>
            <span
              style={{
                display: "block",
                color: "rgba(225,245,238,0.45)",
                opacity: 0,
                animation:
                  "heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards",
              }}
            >
              the fridge follows you
            </span>
            <span
              style={{
                display: "block",
                color: "#e8a020",
                opacity: 0,
                animation:
                  "heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards",
              }}
            >
              to the store.
            </span>
          </h1>

          <p
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 17,
              lineHeight: 1.6,
              color: "rgba(225,245,238,0.65)",
              marginTop: 28,
              maxWidth: 440,
              opacity: 0,
              animation:
                "heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.28s forwards",
            }}
          >
            Track your pantry, expiry, and shopping list in one place. Less
            waste, fewer surprises — and the cilantro you forgot about, rescued
            before it goes blue.
          </p>

          <div
            style={{
              marginTop: 36,
              display: "flex",
              gap: 16,
              alignItems: "center",
              opacity: 0,
              animation:
                "heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.36s forwards",
            }}
          >
            <a
              href="#vf-waitlist"
              style={{
                background: "#e8a020",
                color: "#412402",
                border: "none",
                padding: "16px 32px",
                borderRadius: 12,
                fontFamily: FONT_OUTFIT,
                fontWeight: 700,
                fontSize: 15,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 10,
                textDecoration: "none",
              }}
            >
              {MARKETING_WAITLIST_LABEL}
              <span style={{ fontSize: 16 }}>→</span>
            </a>
            <a
              href="#vf-features"
              style={{
                background: "transparent",
                color: "#e1f5ee",
                border: "1.5px solid rgba(225,245,238,0.25)",
                padding: "16px 28px",
                borderRadius: 12,
                fontFamily: FONT_OUTFIT,
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              See how it works
            </a>
          </div>
        </div>

        {/* Stage column (right side) */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "50%",
            transformStyle: "preserve-3d",
            pointerEvents: "none",
          }}
        >
          {/* Fridge magnet */}
          <div
            style={{
              position: "absolute",
              right: "40%",
              top: "20%",
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#e8a020",
              boxShadow:
                "0 6px 16px rgba(0,0,0,0.5), inset -2px -2px 4px rgba(0,0,0,0.3)",
              opacity: 1 - liftP * 0.7,
              transform: `scale(${1 - liftP * 0.3})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "38%",
              top: "22%",
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.25)",
              opacity: (1 - liftP) * 0.8,
              filter: "blur(10px)",
            }}
          />

          {/* Paper */}
          <div
            style={{
              position: "absolute",
              right: `${lerp(40, 55, dissolveP)}%`,
              top: `${lerp(48, 35, liftP)}%`,
              width: 280,
              height: 380,
              transform: `
                translate(50%, -50%)
                rotateX(${lerp(0, 25, liftP)}deg)
                rotateY(${lerp(-3, -22, liftP)}deg)
                rotateZ(${lerp(-3, -10, liftP) + lerp(0, 15, dissolveP)}deg)
                translateZ(${lerp(0, 180, liftP)}px)
                scale(${lerp(1, 0.92, liftP) * (1 - phoneP * 0.4)})
              `,
              transformOrigin: "center center",
              transformStyle: "preserve-3d",
              background: "#fff8eb",
              borderRadius: 4,
              padding: "36px 32px",
              boxShadow:
                liftP > 0.1
                  ? `0 ${40 + liftP * 60}px ${60 + liftP * 80}px -20px rgba(0,0,0,${0.4 + liftP * 0.3}), 0 ${10 + liftP * 20}px ${20 + liftP * 30}px rgba(0,0,0,0.2)`
                  : "0 12px 24px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.2)",
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(4,52,44,0.08) 35px, rgba(4,52,44,0.08) 36px)",
              opacity: 1 - phoneP,
              transition: "opacity 0.3s",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 50,
                top: 16,
                bottom: 16,
                width: 1,
                background: "rgba(163,45,45,0.3)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -10,
                left: "50%",
                transform: "translateX(-50%) rotate(-2deg)",
                width: 70,
                height: 22,
                background: "rgba(232,160,32,0.5)",
                opacity: 1 - liftP,
                backdropFilter: "blur(2px)",
              }}
            />
            <div
              style={{
                fontFamily: FONT_HAND,
                fontSize: 16,
                color: "rgba(4,52,44,0.5)",
                textAlign: "right",
                marginBottom: 12,
                paddingRight: 4,
              }}
            >
              tuesday · grocery run
            </div>
            <div
              style={{
                fontFamily: FONT_HAND,
                fontSize: 26,
                lineHeight: "40px",
                color: "#1a1a18",
                paddingLeft: 22,
              }}
            >
              {ITEMS.map((item, i) => {
                const itemDissolveP = easeOut(
                  range(dissolveP, i / 8, (i + 4) / 8),
                );
                return (
                  <div
                    key={i}
                    style={{
                      opacity: 1 - itemDissolveP,
                      transform: `translateX(${itemDissolveP * (15 + i * 6)}px) translateY(${-itemDissolveP * (8 + i * 3)}px) rotate(${itemDissolveP * (i - 2) * 4}deg)`,
                      filter: `blur(${itemDissolveP * 1.5}px)`,
                    }}
                  >
                    {item.text}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Floating items in 3D space */}
          {ITEMS.map((item, i) => {
            const startP = i / 8;
            const itemP = easeOut(
              range(progress, 0.42 + startP * 0.04, 0.78 + startP * 0.02),
            );
            const startX = -100;
            const midX = -180 + i * 25;
            const endX = 0;
            const startY = -150 + i * 50;
            const midY = -250 + i * 20;
            const endY = -180 + i * 60;
            const startZ = 100;
            const midZ = 400;
            const endZ = 0;
            const t = itemP;
            const x =
              (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * midX + t * t * endX;
            const y =
              (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * midY + t * t * endY;
            const z =
              (1 - t) * (1 - t) * startZ + 2 * (1 - t) * t * midZ + t * t * endZ;
            const visible = itemP > 0.01 && itemP < 0.99;
            const showOnPhone = itemP >= 0.99;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(${x}px, ${y}px) translateZ(${z}px) rotate(${(i - 2) * 6 + t * 30}deg) scale(${0.8 + Math.sin(t * Math.PI) * 0.4})`,
                  fontFamily: FONT_HAND,
                  fontSize: 24,
                  color: "#fff8eb",
                  whiteSpace: "nowrap",
                  opacity: visible ? Math.sin(itemP * Math.PI) : 0,
                  textShadow:
                    "0 6px 20px rgba(0,0,0,0.6), 0 2px 6px rgba(232,160,32,0.3)",
                  pointerEvents: "none",
                  transition: showOnPhone ? "opacity 0.3s" : "none",
                  zIndex: 30,
                }}
              >
                {item.text}
              </div>
            );
          })}

          {/* Phone */}
          <div
            style={{
              position: "absolute",
              right: "25%",
              top: "50%",
              width: 280,
              height: 560,
              transform: `
                translate(50%, -50%)
                translateY(${lerp(120, 0, phoneP)}px)
                scale(${lerp(0.85, 1, phoneP)})
                rotateY(${lerp(-15, 0, phoneP)}deg)
              `,
              opacity: phoneP,
              transition: "opacity 0.3s",
              filter: `drop-shadow(0 ${40 + phoneP * 30}px ${60 + phoneP * 40}px rgba(0,0,0,${0.4 + phoneP * 0.3}))`,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "#1f1f1d",
                borderRadius: 44,
                border: "3px solid #3a3a36",
                padding: 8,
                position: "relative",
                boxShadow: "inset 0 0 0 1px rgba(232,160,32,0.15)",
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
                  zIndex: 2,
                }}
              />
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "#faeeda",
                  borderRadius: 36,
                  padding: "52px 18px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 18,
                    left: 24,
                    right: 24,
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

                <div style={{ marginTop: 6 }}>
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
                    Tuesday&apos;s run
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_OUTFIT,
                      fontWeight: 700,
                      fontSize: 22,
                      color: "#04342c",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Grocery list
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_OUTFIT,
                      fontSize: 12,
                      color: "#5f5e5a",
                      marginTop: 2,
                    }}
                  >
                    5 items · ~58
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    marginTop: 8,
                  }}
                >
                  {ITEMS.map((item, i) => {
                    const landP = easeOut(
                      range(progress, 0.72 + i * 0.02, 0.84 + i * 0.02),
                    );
                    return (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "8px 10px",
                          background: "#fff8eb",
                          borderRadius: 10,
                          border: "1px solid #e8d8b8",
                          opacity: landP,
                          transform: `translateY(${(1 - landP) * 12}px) scale(${0.94 + landP * 0.06})`,
                          boxShadow:
                            landP > 0.5
                              ? "0 2px 4px rgba(4,52,44,0.04)"
                              : "none",
                        }}
                      >
                        <div
                          style={{
                            width: 16,
                            height: 16,
                            border: "1.5px solid #d3c5a3",
                            borderRadius: 4,
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: FONT_HAND,
                            fontSize: 18,
                            color: "#1a1a18",
                            flex: 1,
                          }}
                        >
                          {item.text}
                        </span>
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 9,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            background: TONES[item.tone].bg,
                            color: TONES[item.tone].fg,
                            padding: "3px 8px",
                            borderRadius: 999,
                            fontWeight: 600,
                          }}
                        >
                          {item.expiry}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: "auto",
                    display: "flex",
                    gap: 6,
                    padding: 6,
                    background: "#fff8eb",
                    borderRadius: 12,
                    border: "1px solid #e8d8b8",
                    opacity: easeOut(range(progress, 0.84, 0.92)),
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      padding: "8px 10px",
                      textAlign: "center",
                      background: "#04342c",
                      color: "#e1f5ee",
                      borderRadius: 8,
                      fontFamily: FONT_OUTFIT,
                      fontWeight: 600,
                      fontSize: 11,
                    }}
                  >
                    Pantry
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "8px 10px",
                      textAlign: "center",
                      color: "#5f5e5a",
                      fontFamily: FONT_OUTFIT,
                      fontWeight: 500,
                      fontSize: 11,
                    }}
                  >
                    Meals
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "8px 10px",
                      textAlign: "center",
                      color: "#5f5e5a",
                      fontFamily: FONT_OUTFIT,
                      fontWeight: 500,
                      fontSize: 11,
                    }}
                  >
                    Shop
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                inset: -20,
                borderRadius: 60,
                boxShadow: `0 0 80px ${20 + phoneP * 40}px rgba(232,160,32,${phoneP * 0.15})`,
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        {/* Scroll hint */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            opacity: 1 - progress * 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            fontFamily: FONT_MONO,
            fontSize: 10,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(225,245,238,0.4)",
            pointerEvents: "none",
          }}
        >
          <span>Scroll to play</span>
          <div
            style={{
              width: 1,
              height: 24,
              background: "rgba(232,160,32,0.5)",
              animation: "scrollHint 1.6s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </div>
  );
}
