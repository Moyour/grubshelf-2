import Link from "next/link";

import { FONT_MONO, FONT_OUTFIT } from "./tokens";

type FooterLink = { label: string; href: string };

const PRODUCT_LINKS: FooterLink[] = [
  { label: "Features", href: "/#vf-features" },
  { label: "FAQ", href: "/#v5-faq" },
  { label: "From the Shelf", href: "/#vf-waitlist" },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function SiteFooter() {
  return (
    <footer
      style={{
        background: "#021f1a",
        color: "rgba(225,245,238,0.5)",
        padding: "64px 80px 40px",
        borderTop: "1px solid rgba(225,245,238,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          gap: 60,
          marginBottom: 56,
        }}
      >
        <div>
          <span
            style={{
              fontFamily: FONT_OUTFIT,
              fontWeight: 600,
              fontSize: 16,
              color: "#e1f5ee",
              letterSpacing: "-0.01em",
              display: "block",
              marginBottom: 16,
            }}
          >
            grubshelf
          </span>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.6,
              color: "rgba(225,245,238,0.5)",
              margin: 0,
              maxWidth: 320,
            }}
          >
            A quieter way through the store.
          </p>
        </div>
        <FooterCol title="Product" links={PRODUCT_LINKS} />
        <FooterCol title="Legal" links={LEGAL_LINKS} />
      </div>

      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          paddingTop: 32,
          borderTop: "1px solid rgba(225,245,238,0.08)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          © 2026 grubshelf · made for tuesdays
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "#e8a020",
          marginBottom: 16,
          fontWeight: 600,
        }}
      >
        {title}
      </div>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              style={{
                color: "rgba(225,245,238,0.7)",
                textDecoration: "none",
                fontSize: 14,
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
