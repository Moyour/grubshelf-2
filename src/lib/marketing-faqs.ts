export type MarketingFaq = { q: string; a: string };

export const MARKETING_FAQS: MarketingFaq[] = [
  {
    q: "How does the pantry track what I have?",
    a: "Scan a receipt or barcode once — we match items to our database and add them to your pantry. You see quantities, expiry dates, and what's about to go off. Filter by expiring, fresh, or low stock. No more guessing whether you have eggs.",
  },
  {
    q: "How does scan-to-add work?",
    a: "Take a photo of your receipt. We OCR it and match items to our database. The first time you scan, expect to confirm a few things — after that it's instant. We don't store the photo or the receipt itself.",
  },
  {
    q: "How does the shopping list know what I already have?",
    a: 'It\'s linked to your pantry. Items you already have at home show up dimmed with a "have it" label — so you don\'t buy a fourth bottle of olive oil. The list sorts by aisle, works offline in dead zones, and you cross off as you go.',
  },
  {
    q: "How do meal suggestions work?",
    a: 'We weight recipes by what\'s expiring soon — cilantro and chicken both due Tuesday means chicken with cilantro-lime rice, not a recipe that needs saffron. Save the keepers, archive the rest. No "do you have X" suggestions for things you don\'t.',
  },
  {
    q: "What notifications do I get?",
    a: "One default: things expiring tomorrow that aren't already in tonight's meal plan. You can turn it off, but most people keep it on because it's the only one that matters.",
  },
  {
    q: "How does family sharing work?",
    a: "Pantry, shopping list, meals, and history sync across your household. Free is a shared pantry for two; Premium adds unlimited members. When your partner adds milk at the store, you see it. The two-buying-the-same-milk problem is the easiest one we solve.",
  },
  {
    q: "What platforms is GrubShelf on?",
    a: "iOS first — iPhone and iPad. Download free on the App Store today. Android and web are on the roadmap; join the waiting list below for updates.",
  },
  {
    q: "When can I get the app?",
    a: "Download GrubShelf on the App Store. Join the waiting list on this page if you want launch updates, tips, and early feature news.",
  },
  {
    q: "How much does it cost?",
    a: "Free is $0 — shared pantry for two, up to 75 items, 2 shopping lists, and 20 barcode scans per month, plus 7-day insights, one household budget, expiry reminders, and email support. Premium is $4.99/month or $49.99/year (save ~17%) with unlimited members, items, lists, and scans, plus full analytics, exports, and priority support. Download on the App Store; Premium is subscribed inside the app.",
  },
];

export function marketingFaqsToJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MARKETING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
