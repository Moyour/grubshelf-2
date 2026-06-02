export const GS = {
  bgDeep: "#021f1a",
  bgTeal: "#04342c",
  ink: "#1a1a18",
  textOnDark: "#e1f5ee",
  textOnDarkMuted: "rgba(225,245,238,0.65)",
  textOnDarkFaint: "rgba(225,245,238,0.5)",
  cream: "#faeeda",
  paper: "#fff8eb",
  paperBorder: "#e8d8b8",
  amber: "#e8a020",
  amberDark: "#ba7517",
  amberInk: "#412402",
  mint: "#1d9e75",
  danger: "#a32d2d",
  subtle: "#5f5e5a",
} as const;

export const NOISE_BG_URL =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export const FONT_OUTFIT = "var(--font-outfit), 'Outfit', system-ui, sans-serif";
export const FONT_MONO =
  "var(--font-plex-mono), 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace";
export const FONT_HAND =
  "var(--font-patrick-hand), 'Patrick Hand', cursive";

/** Horizontal section padding that scales down on small screens. */
export const SECTION_PAD_X = "clamp(24px, 5vw, 80px)";
