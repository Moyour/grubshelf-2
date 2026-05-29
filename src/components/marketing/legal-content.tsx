import Link from "next/link";

import { FONT_MONO, GS } from "./tokens";

export const legalListStyle: React.CSSProperties = {
  marginTop: 12,
  marginBottom: 0,
  paddingLeft: 0,
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: 10,
};

export const legalListItemStyle: React.CSSProperties = {
  position: "relative",
  paddingLeft: 20,
};

export const legalBulletStyle: React.CSSProperties = {
  position: "absolute",
  left: 0,
  top: "0.65em",
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: GS.mint,
  transform: "translateY(-50%)",
};

export function LegalList({ children }: { children: React.ReactNode }) {
  return <ul style={legalListStyle}>{children}</ul>;
}

export function LegalListItem({ children }: { children: React.ReactNode }) {
  return (
    <li style={legalListItemStyle}>
      <span aria-hidden="true" style={legalBulletStyle} />
      {children}
    </li>
  );
}

export function LegalLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const style: React.CSSProperties = {
    color: GS.amberDark,
    fontWeight: 600,
    textDecoration: "underline",
    textUnderlineOffset: 4,
    textDecorationColor: "rgba(186,117,23,0.35)",
  };

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        style={style}
        {...(external || href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} style={style}>
      {children}
    </Link>
  );
}

export function LegalContact({
  email,
  label = "Questions?",
}: {
  email: string;
  label?: string;
}) {
  return (
    <div
      style={{
        marginTop: 8,
        padding: "20px 24px",
        borderRadius: 14,
        background: "rgba(29,158,117,0.08)",
        border: `1px solid rgba(29,158,117,0.18)`,
        borderLeft: `3px solid ${GS.mint}`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: GS.amberDark,
          marginBottom: 8,
          fontWeight: 600,
        }}
      >
        Contact
      </div>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: GS.ink }}>
        {label} Reach us at{" "}
        <LegalLink href={`mailto:${email}`}>{email}</LegalLink>.
      </p>
    </div>
  );
}
