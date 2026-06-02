import Link from "next/link";

import {
  MARKETING_NAV_LINKS,
  MARKETING_WAITLIST_HREF,
  MARKETING_WAITLIST_LABEL,
} from "@/lib/marketing-nav";
import { MarketingWordmark } from "@/components/marketing/marketing-wordmark";
import { FONT_OUTFIT } from "@/components/marketing/tokens";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#04342c",
        color: "#e1f5ee",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        textAlign: "center",
        fontFamily: FONT_OUTFIT,
      }}
    >
      <Link
        href="/"
        aria-label="grubshelf home"
        style={{ display: "block", marginBottom: 40 }}
      >
        <MarketingWordmark height={32} />
      </Link>
      <h1
        style={{
          fontSize: 48,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          margin: "0 0 16px",
        }}
      >
        Page not found
      </h1>
      <p
        style={{
          fontSize: 17,
          lineHeight: 1.6,
          color: "rgba(225,245,238,0.65)",
          maxWidth: 400,
          margin: "0 0 32px",
        }}
      >
        That aisle doesn&apos;t exist. Head back to the shelf.
      </p>
      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "center",
        }}
      >
        <NavLink href="/">Home</NavLink>
        {MARKETING_NAV_LINKS.map((link) => (
          <NavLink key={link.href} href={link.href}>
            {link.label}
          </NavLink>
        ))}
        <NavLink href={MARKETING_WAITLIST_HREF}>{MARKETING_WAITLIST_LABEL}</NavLink>
      </nav>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      style={{
        color: "#e8a020",
        fontSize: 15,
        fontWeight: 600,
        textDecoration: "none",
      }}
    >
      {children}
    </Link>
  );
}
