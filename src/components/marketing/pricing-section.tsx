"use client";

import {
  MARKETING_PRICING_FREE,
  MARKETING_PRICING_PREMIUM,
  type MarketingPricingTier,
} from "@/lib/marketing-pricing-tiers";

import { FONT_HAND, FONT_MONO, FONT_OUTFIT, GS, SECTION_PAD_X } from "./tokens";

const RULED_LINES =
  "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(4,52,44,0.07) 27px, rgba(4,52,44,0.07) 28px)";

const RULED_LINES_DARK =
  "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(225,245,238,0.08) 27px, rgba(225,245,238,0.08) 28px)";

/** Design A — fridge-list paper cards (live) */

function PaperTierCard({
  tier,
  variant,
  rotation,
  lift,
}: {
  tier: MarketingPricingTier;
  variant: "light" | "dark";
  rotation: number;
  lift?: boolean;
}) {
  const dark = variant === "dark";

  return (
    <article
      style={{
        position: "relative",
        flex: "1 1 340px",
        maxWidth: 400,
        transform: `rotate(${rotation}deg)${lift ? " translateY(-28px)" : ""}`,
        transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {tier.tag ? (
        <div
          style={{
            position: "absolute",
            top: -14,
            right: 20,
            zIndex: 2,
            fontFamily: FONT_HAND,
            fontSize: 18,
            color: GS.amberInk,
            background: GS.amber,
            padding: "4px 14px 6px",
            borderRadius: 4,
            transform: "rotate(6deg)",
            boxShadow: "2px 3px 0 rgba(4,52,44,0.12)",
          }}
        >
          {tier.tag}
        </div>
      ) : null}

      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -10,
          left: "50%",
          transform: "translateX(-50%) rotate(-1deg)",
          width: 72,
          height: 24,
          background: dark ? "rgba(232,160,32,0.55)" : "rgba(232,160,32,0.45)",
          borderRadius: 2,
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: "relative",
          background: dark ? GS.bgTeal : GS.paper,
          color: dark ? GS.textOnDark : GS.bgTeal,
          borderRadius: 6,
          border: dark ? "none" : `1px solid ${GS.paperBorder}`,
          padding: "44px 32px 36px",
          minHeight: lift ? 520 : 480,
          display: "flex",
          flexDirection: "column",
          backgroundImage: dark ? RULED_LINES_DARK : RULED_LINES,
          boxShadow: dark
            ? "0 28px 56px rgba(4,52,44,0.35), 4px 8px 0 rgba(232,160,32,0.15)"
            : "0 16px 40px rgba(4,52,44,0.1), 2px 4px 0 rgba(4,52,44,0.04)",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            left: 28,
            top: 36,
            bottom: 36,
            width: 1,
            background: dark ? "rgba(163,45,45,0.35)" : "rgba(163,45,45,0.25)",
          }}
        />

        <p
          style={{
            fontFamily: FONT_HAND,
            fontSize: 28,
            margin: "0 0 20px 12px",
            color: dark ? GS.amber : GS.bgTeal,
            lineHeight: 1.1,
          }}
        >
          {tier.name} list
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 14,
            marginLeft: 12,
            marginBottom: 24,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 52,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            {tier.price}
          </span>
          {(tier.sub || tier.yearlyNote) ? (
            <div style={{ paddingTop: 8, minWidth: 0 }}>
              {tier.sub ? (
                <div
                  style={{
                    fontFamily: FONT_OUTFIT,
                    fontSize: 14,
                    lineHeight: 1.4,
                    color: dark ? GS.textOnDarkMuted : GS.subtle,
                  }}
                >
                  {tier.sub}
                </div>
              ) : null}
              {tier.yearlyNote ? (
                <div
                  style={{
                    fontFamily: FONT_OUTFIT,
                    fontSize: 13,
                    lineHeight: 1.45,
                    color: GS.amber,
                    fontWeight: 600,
                    marginTop: tier.sub ? 4 : 0,
                  }}
                >
                  {tier.yearlyNote}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 0 28px 12px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {tier.features.map((f, i) => (
            <li
              key={f}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                fontFamily: FONT_OUTFIT,
                fontSize: 15,
                lineHeight: 1.5,
                color: dark ? "rgba(225,245,238,0.9)" : GS.ink,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  color: dark ? GS.amber : GS.amberDark,
                  flexShrink: 0,
                  marginTop: 3,
                  fontWeight: 600,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {f}
            </li>
          ))}
        </ul>

        <button
          type="button"
          style={{
            marginLeft: 12,
            width: "calc(100% - 12px)",
            padding: "15px 20px",
            borderRadius: 10,
            cursor: "pointer",
            fontFamily: FONT_OUTFIT,
            fontWeight: 700,
            fontSize: 14,
            background: tier.ctaStyle === "primary" ? GS.amber : "transparent",
            color: tier.ctaStyle === "primary" ? GS.amberInk : dark ? GS.textOnDark : GS.bgTeal,
            border:
              tier.ctaStyle === "primary"
                ? "none"
                : `1.5px solid ${dark ? "rgba(225,245,238,0.3)" : GS.bgTeal}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {tier.cta} <span aria-hidden>→</span>
        </button>
      </div>
    </article>
  );
}

export function PricingSection() {
  return (
    <section
      id="pricing"
      style={{
        background: GS.cream,
        padding: `96px ${SECTION_PAD_X}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "12%",
          left: "-8%",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "rgba(29,158,117,0.08)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "8%",
          right: "-6%",
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "rgba(232,160,32,0.1)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 920, margin: "0 auto", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: GS.bgTeal,
              margin: 0,
              maxWidth: 680,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            What it costs.
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              color: GS.subtle,
              marginTop: 24,
              maxWidth: 540,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Free on the App Store. Premium when your household needs the full shelf.
          </p>
        </div>

        <div
          className="pricing-cards"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 40,
            alignItems: "flex-end",
            justifyContent: "center",
            paddingTop: 16,
          }}
        >
          <PaperTierCard
            tier={MARKETING_PRICING_FREE}
            variant="light"
            rotation={-2.5}
          />
          <PaperTierCard
            tier={MARKETING_PRICING_PREMIUM}
            variant="dark"
            rotation={2}
            lift
          />
        </div>
      </div>
    </section>
  );
}
