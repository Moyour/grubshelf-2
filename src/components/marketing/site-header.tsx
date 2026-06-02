import Link from "next/link";

import {
  MARKETING_NAV_LINKS,
  MARKETING_WAITLIST_HREF,
  MARKETING_WAITLIST_LABEL,
} from "@/lib/marketing-nav";

import { MarketingWordmark } from "./marketing-wordmark";
import { marketingNavCtaStyle, marketingNavLinkStyle } from "./nav-link-styles";
import { FONT_OUTFIT, SECTION_PAD_X } from "./tokens";

export function SiteHeader() {
  return (
    <header
      className="site-header"
      style={{
        background: "#04342c",
        borderBottom: "1px solid rgba(225,245,238,0.08)",
        padding: `20px ${SECTION_PAD_X}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
        }}
        aria-label="grubshelf home"
      >
        <MarketingWordmark />
      </Link>
      <nav style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {MARKETING_NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{ ...marketingNavLinkStyle, fontFamily: FONT_OUTFIT }}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href={MARKETING_WAITLIST_HREF}
          style={{ ...marketingNavCtaStyle, fontFamily: FONT_OUTFIT }}
        >
          {MARKETING_WAITLIST_LABEL}
        </Link>
      </nav>
    </header>
  );
}
