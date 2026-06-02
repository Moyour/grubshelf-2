export type MarketingNavLink = {
  label: string;
  href: string;
};

/** In-page anchors (works on `/` and `/#section`). */
export const MARKETING_NAV_LINKS: MarketingNavLink[] = [
  { label: "Features", href: "/#vf-features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#v5-faq" },
];

export const MARKETING_WAITLIST_HREF = "/#vf-waitlist";
export const MARKETING_WAITLIST_LABEL = "Join the Waiting List";

export const MARKETING_FOOTER_PRODUCT_LINKS: MarketingNavLink[] = [
  ...MARKETING_NAV_LINKS,
  { label: MARKETING_WAITLIST_LABEL, href: MARKETING_WAITLIST_HREF },
];
