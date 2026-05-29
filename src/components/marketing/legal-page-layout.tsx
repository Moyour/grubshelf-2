import Link from "next/link";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { FONT_MONO, FONT_OUTFIT, GS, NOISE_BG_URL } from "./tokens";

export type LegalTocItem = {
  id: string;
  title: string;
};

type RelatedLink = {
  href: string;
  label: string;
  description: string;
};

type LegalPageLayoutProps = {
  title: string;
  description: string;
  lastUpdated: string;
  eyebrow?: string;
  toc: LegalTocItem[];
  relatedLink?: RelatedLink;
  breadcrumbJsonLd: object;
  children: React.ReactNode;
};

export function LegalPageLayout({
  title,
  description,
  lastUpdated,
  eyebrow = "Legal",
  toc,
  relatedLink,
  breadcrumbJsonLd,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader />

      <div style={{ background: GS.cream, minHeight: "100vh" }}>
        <div
          style={{
            position: "relative",
            background: GS.bgTeal,
            padding: "72px 24px 88px",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: NOISE_BG_URL,
              opacity: 0.1,
              mixBlendMode: "soft-light",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: 1080,
              margin: "0 auto",
            }}
          >
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 14,
                color: GS.textOnDarkMuted,
                textDecoration: "none",
                fontWeight: 500,
                fontFamily: FONT_OUTFIT,
                marginBottom: 28,
              }}
            >
              <span aria-hidden="true">←</span>
              Back home
            </Link>

            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: GS.amber,
                marginBottom: 16,
                fontWeight: 600,
              }}
            >
              {eyebrow}
            </div>

            <h1
              style={{
                fontFamily: FONT_OUTFIT,
                fontSize: "clamp(36px, 5vw, 52px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: GS.textOnDark,
                lineHeight: 1.05,
                margin: 0,
                maxWidth: 640,
              }}
            >
              {title}
            </h1>

            <p
              style={{
                marginTop: 16,
                fontSize: 17,
                lineHeight: 1.65,
                color: GS.textOnDarkMuted,
                maxWidth: 560,
                marginBottom: 0,
              }}
            >
              {description}
            </p>

            <div
              style={{
                marginTop: 24,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(225,245,238,0.08)",
                border: "1px solid rgba(225,245,238,0.12)",
                fontFamily: FONT_MONO,
                fontSize: 11,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: GS.textOnDarkFaint,
              }}
            >
              Last updated · {lastUpdated}
            </div>
          </div>
        </div>

        <main
          style={{
            padding: "0 24px 96px",
            marginTop: -40,
            fontFamily: FONT_OUTFIT,
          }}
        >
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <div
              style={{
                background: GS.paper,
                borderRadius: 20,
                border: `1px solid ${GS.paperBorder}`,
                boxShadow: "0 24px 64px rgba(4,52,44,0.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "20px 24px",
                  borderBottom: `1px solid ${GS.paperBorder}`,
                  background: "rgba(250,238,218,0.45)",
                  overflowX: "auto",
                }}
              >
                <nav aria-label="On this page">
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 10,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: GS.amberDark,
                      marginBottom: 12,
                      fontWeight: 600,
                    }}
                  >
                    On this page
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        style={{
                          display: "inline-block",
                          padding: "7px 14px",
                          borderRadius: 999,
                          fontSize: 13,
                          fontWeight: 500,
                          color: GS.bgTeal,
                          textDecoration: "none",
                          background: GS.paper,
                          border: `1px solid ${GS.paperBorder}`,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.title}
                      </a>
                    ))}
                  </div>
                </nav>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr)",
                }}
              >
                <div style={{ padding: "8px 32px 40px" }}>{children}</div>
              </div>
            </div>

            {relatedLink ? (
              <aside
                style={{
                  marginTop: 28,
                  padding: "24px 28px",
                  borderRadius: 16,
                  background: GS.bgTeal,
                  border: "1px solid rgba(225,245,238,0.08)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 10,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: GS.amber,
                      marginBottom: 8,
                      fontWeight: 600,
                    }}
                  >
                    Related
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.6,
                      color: GS.textOnDarkMuted,
                      maxWidth: 480,
                    }}
                  >
                    {relatedLink.description}
                  </p>
                </div>
                <Link
                  href={relatedLink.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 20px",
                    borderRadius: 999,
                    background: GS.amber,
                    color: GS.amberInk,
                    fontSize: 14,
                    fontWeight: 700,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  {relatedLink.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </aside>
            ) : null}
          </div>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
