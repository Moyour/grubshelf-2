"use client";

import {
  MARKETING_PRICING_FREE,
  MARKETING_PRICING_PREMIUM,
  type MarketingPricingTier,
} from "@/lib/marketing-pricing-tiers";

import { FONT_MONO, FONT_OUTFIT, GS } from "./tokens";

/** Design B — side-by-side comparison panel on dark teal */

function TierColumn({ tier, featured }: { tier: MarketingPricingTier; featured?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "40px 36px 36px",
        minHeight: "100%",
        background: featured ? "rgba(232,160,32,0.06)" : "transparent",
      }}
    >
      {tier.tag ? (
        <div
          style={{
            alignSelf: "flex-start",
            fontFamily: FONT_MONO,
            fontSize: 10,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            background: GS.amber,
            color: GS.amberInk,
            padding: "6px 12px",
            borderRadius: 999,
            fontWeight: 600,
            marginBottom: 16,
          }}
        >
          {tier.tag}
        </div>
      ) : (
        <div style={{ height: 34, marginBottom: 16 }} aria-hidden />
      )}

      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 11,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: featured ? GS.amberDark : GS.subtle,
          marginBottom: 8,
          fontWeight: 600,
        }}
      >
        {tier.name}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            fontFamily: FONT_OUTFIT,
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            color: GS.bgTeal,
            flexShrink: 0,
          }}
        >
          {tier.price}
        </div>
        {(tier.sub || tier.yearlyNote) ? (
          <div style={{ paddingTop: 6, minWidth: 0 }}>
            {tier.sub ? (
              <div
                style={{
                  fontFamily: FONT_OUTFIT,
                  fontSize: 14,
                  lineHeight: 1.4,
                  color: GS.subtle,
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
                  color: GS.amberDark,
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
          margin: 0,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          marginBottom: 28,
        }}
      >
        {tier.features.map((f) => (
          <li
            key={f}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontSize: 14,
              lineHeight: 1.55,
              color: GS.ink,
            }}
          >
            <span
              style={{
                flexShrink: 0,
                marginTop: 2,
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: featured ? GS.amber : GS.mint,
              }}
              aria-hidden
            />
            {f}
          </li>
        ))}
      </ul>

      <button
        type="button"
        style={{
          width: "100%",
          padding: "14px 20px",
          borderRadius: 10,
          cursor: "pointer",
          fontFamily: FONT_OUTFIT,
          fontWeight: 700,
          fontSize: 14,
          background: tier.ctaStyle === "primary" ? GS.amber : "transparent",
          color: tier.ctaStyle === "primary" ? GS.amberInk : GS.bgTeal,
          border:
            tier.ctaStyle === "primary" ? "none" : `1.5px solid ${GS.bgTeal}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        {tier.cta} <span aria-hidden>→</span>
      </button>
    </div>
  );
}

export function PricingSectionB() {
  return (
    <section
      id="pricing-b"
      style={{
        background: GS.bgTeal,
        color: GS.textOnDark,
        padding: "160px 80px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: GS.amber,
              marginBottom: 20,
            }}
          >
            Design B · comparison panel
          </div>
          <h2
            style={{
              fontFamily: FONT_OUTFIT,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: GS.textOnDark,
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
              color: GS.textOnDarkMuted,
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
          style={{
            background: GS.paper,
            borderRadius: 20,
            border: `1px solid ${GS.paperBorder}`,
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "1fr 1px 1.05fr",
          }}
        >
          <TierColumn tier={MARKETING_PRICING_FREE} />
          <div style={{ background: GS.paperBorder }} aria-hidden />
          <TierColumn tier={MARKETING_PRICING_PREMIUM} featured />
        </div>
      </div>
    </section>
  );
}
