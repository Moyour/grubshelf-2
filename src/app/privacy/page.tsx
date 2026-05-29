import type { Metadata } from "next";

import {
  LegalContact,
  LegalLink,
  LegalList,
  LegalListItem,
} from "@/components/marketing/legal-content";
import { LegalPageLayout } from "@/components/marketing/legal-page-layout";
import { LegalSection } from "@/components/marketing/legal-section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "grubshelf privacy policy — how we handle your pantry, grocery, and meal planning data.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/privacy" },
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://grubshelf.app";

const TOC = [
  { id: "overview", title: "Overview" },
  { id: "what-we-collect", title: "What we collect" },
  { id: "what-we-do-not-collect", title: "What we don't" },
  { id: "third-party-services", title: "Third parties" },
  { id: "data-storage-and-security", title: "Security" },
  { id: "your-rights", title: "Your rights" },
  { id: "changes", title: "Changes" },
  { id: "contact", title: "Contact" },
] as const;

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Policy",
      item: `${siteUrl}/privacy`,
    },
  ],
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      description="Your kitchen data is personal. Here is what we collect, why, and what we never touch."
      lastUpdated="May 2026"
      toc={[...TOC]}
      relatedLink={{
        href: "/terms",
        label: "Terms of Use",
        description:
          "The rules and conditions for using grubshelf during early access.",
      }}
      breadcrumbJsonLd={breadcrumbJsonLd}
    >
      <LegalSection id="overview" title="Overview" number={1}>
        <p style={{ margin: 0 }}>
          grubshelf (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a
          pantry and grocery management app. We believe your kitchen data is
          personal. This policy explains what we collect, why, and how we
          protect it.
        </p>
      </LegalSection>

      <LegalSection id="what-we-collect" title="What we collect" number={2}>
        <LegalList>
          <LegalListItem>
            <strong>Newsletter</strong> — email address when you subscribe to
            From the Shelf on this site (handled by Buttondown).
          </LegalListItem>
          <LegalListItem>
            <strong>Account information</strong> — email address when you create
            an app account during early access.
          </LegalListItem>
          <LegalListItem>
            <strong>App data</strong> — pantry items, shopping lists, expiry
            dates, and meal plans you create within the app. This data is
            stored to provide the service.
          </LegalListItem>
          <LegalListItem>
            <strong>Device information</strong> — basic device type, OS
            version, and app version for crash reporting and compatibility.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection
        id="what-we-do-not-collect"
        title="What we do not collect"
        number={3}
      >
        <LegalList>
          <LegalListItem>We do not sell your data to third parties.</LegalListItem>
          <LegalListItem>We do not use your data for advertising.</LegalListItem>
          <LegalListItem>
            We do not track your location, contacts, or browsing activity.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection id="third-party-services" title="Third-party services" number={4}>
        <p style={{ margin: 0 }}>
          We use{" "}
          <LegalLink href="https://buttondown.com/legal/privacy" external>
            Buttondown
          </LegalLink>{" "}
          to manage our newsletter. When you subscribe, your email address is
          shared with Buttondown under their privacy policy. No other app data
          is shared with them.
        </p>
      </LegalSection>

      <LegalSection
        id="data-storage-and-security"
        title="Data storage and security"
        number={5}
      >
        <p style={{ margin: 0 }}>
          Your data is stored securely using industry-standard encryption in
          transit and at rest. We retain your data for as long as you have an
          active account.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" title="Your rights" number={6}>
        <p style={{ margin: "0 0 12px" }}>You can at any time:</p>
        <LegalList>
          <LegalListItem>
            <strong>Export</strong> your data from within the app.
          </LegalListItem>
          <LegalListItem>
            <strong>Delete</strong> your account and all associated data by
            contacting us.
          </LegalListItem>
          <LegalListItem>
            <strong>Unsubscribe</strong> from our newsletter using the link in
            any email.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection id="changes" title="Changes to this policy" number={7}>
        <p style={{ margin: 0 }}>
          We may update this policy from time to time. Significant changes will
          be communicated through the app or via email. Continued use of
          grubshelf after changes constitutes acceptance of the updated
          policy.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact" number={8} isLast>
        <LegalContact
          email="privacy@grubshelf.com"
          label="Questions about your data?"
        />
      </LegalSection>
    </LegalPageLayout>
  );
}
