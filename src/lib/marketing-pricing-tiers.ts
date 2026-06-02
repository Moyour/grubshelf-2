export type MarketingPricingTier = {
  name: string;
  price: string;
  sub: string;
  yearlyNote?: string;
  features: string[];
  cta: string;
  ctaStyle: "primary" | "secondary";
  tag?: string;
};

export const MARKETING_PRICING_FREE: MarketingPricingTier = {
  name: "Free",
  price: "$0",
  sub: "forever — no credit card",
  features: [
    "Shared pantry for two",
    "Up to 75 pantry items",
    "2 shopping lists",
    "20 barcode scans per month",
    "7-day insights and one household budget",
    "Expiry reminders and email support",
  ],
  cta: "Download on the App Store",
  ctaStyle: "secondary",
};

export const MARKETING_PRICING_PREMIUM: MarketingPricingTier = {
  name: "Premium",
  price: "$4.99",
  sub: "per month",
  yearlyNote: "or $49.99/year — save ~17%",
  features: [
    "All Free features",
    "Unlimited members, items, lists, and scans",
    "Full analytics, custom categories, and storage locations",
    "Item photos, bulk operations, and per-category budgets",
    "PDF/Excel exports, priority support, and early access to new features",
  ],
  cta: "Download on the App Store",
  ctaStyle: "primary",
  tag: "most popular",
};
