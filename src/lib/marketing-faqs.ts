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
    a: "Pantry, shopping list, meals, and history sync across your household — up to five people on Household. When your partner adds milk at the store, you see it. The two-buying-the-same-milk problem is the easiest one we solve.",
  },
  {
    q: "What platforms is GrubShelf on?",
    a: "iOS first. We're building for iPhone and iPad. Android and web are on the roadmap — sign up for From the Shelf and you'll hear when they're ready.",
  },
  {
    q: "When can I get the app?",
    a: "GrubShelf is in early access. Subscribe to From the Shelf on this page — we'll email you first when a spot opens.",
  },
  {
    q: "How much does it cost?",
    a: "The newsletter is free. The app is free during early access. We'll be upfront before anything paid ships.",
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
