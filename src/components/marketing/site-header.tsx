import Link from "next/link";

import { FONT_OUTFIT } from "./tokens";

const NAV_LINKS = [
  { label: "Features", href: "/#vf-features" },
  { label: "FAQ", href: "/#v5-faq" },
];

export function SiteHeader() {
  return (
    <header
      style={{
        background: "#04342c",
        borderBottom: "1px solid rgba(225,245,238,0.08)",
        padding: "20px 56px",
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
        <img
          src="/brand/wordmark/grubshelf-wordmark-mint-on-dark.svg"
          alt="grubshelf"
          style={{ height: 28, width: "auto", display: "block" }}
        />
      </Link>
      <nav style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              color: "rgba(225,245,238,0.65)",
              fontSize: 14,
              textDecoration: "none",
              fontFamily: FONT_OUTFIT,
            }}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/#vf-waitlist"
          style={{
            background: "#e8a020",
            color: "#412402",
            padding: "10px 20px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            textDecoration: "none",
            fontFamily: FONT_OUTFIT,
          }}
        >
          Get From the Shelf
        </Link>
      </nav>
    </header>
  );
}
