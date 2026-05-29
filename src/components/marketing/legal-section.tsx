import { FONT_MONO, FONT_OUTFIT, GS } from "./tokens";

type LegalSectionProps = {
  id: string;
  title: string;
  number: number;
  children: React.ReactNode;
  isLast?: boolean;
};

export function LegalSection({
  id,
  title,
  number,
  children,
  isLast = false,
}: LegalSectionProps) {
  return (
    <section
      id={id}
      style={{
        scrollMarginTop: 96,
        padding: "32px 0",
        borderBottom: isLast ? "none" : `1px solid ${GS.paperBorder}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 14,
          marginBottom: 16,
        }}
      >
        <span
          aria-hidden="true"
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: GS.amberDark,
            flexShrink: 0,
          }}
        >
          {String(number).padStart(2, "0")}
        </span>
        <h2
          style={{
            fontFamily: FONT_OUTFIT,
            fontSize: 22,
            fontWeight: 700,
            color: GS.bgTeal,
            margin: 0,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
          }}
        >
          {title}
        </h2>
      </div>
      <div
        style={{
          paddingLeft: 36,
          fontSize: 15,
          lineHeight: 1.8,
          color: "#3d3c39",
        }}
      >
        {children}
      </div>
    </section>
  );
}
