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
  title: "Terms of Use",
  description:
    "grubshelf terms of use — the rules and conditions for using the grubshelf app and website.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/terms" },
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://grubshelf.app";

const TOC = [
  { id: "acceptance", title: "Acceptance" },
  { id: "the-service", title: "The service" },
  { id: "your-account", title: "Your account" },
  { id: "your-content", title: "Your content" },
  { id: "early-access", title: "Early access" },
  { id: "intellectual-property", title: "Intellectual property" },
  { id: "limitation-of-liability", title: "Liability" },
  { id: "termination", title: "Termination" },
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
      name: "Terms of Use",
      item: `${siteUrl}/terms`,
    },
  ],
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Use"
      description="The rules for using grubshelf — what you can expect from us, and what we ask of you."
      lastUpdated="May 2026"
      toc={[...TOC]}
      relatedLink={{
        href: "/privacy",
        label: "Privacy Policy",
        description:
          "How we handle your pantry, grocery, and account data — and what we never collect.",
      }}
      breadcrumbJsonLd={breadcrumbJsonLd}
    >
      <LegalSection id="acceptance" title="Acceptance" number={1}>
        <p style={{ margin: 0 }}>
          By using grubshelf (&quot;the app&quot;, &quot;the service&quot;),
          you agree to these terms. If you do not agree, please do not use the
          app.
        </p>
      </LegalSection>

      <LegalSection id="the-service" title="The service" number={2}>
        <p style={{ margin: 0 }}>
          grubshelf is a pantry tracking, grocery list, and meal planning tool.
          The app is currently in early access and features may change,
          be added, or be removed without notice.
        </p>
      </LegalSection>

      <LegalSection id="your-account" title="Your account" number={3}>
        <LegalList>
          <LegalListItem>
            You are responsible for keeping your account credentials secure.
          </LegalListItem>
          <LegalListItem>
            You must provide accurate information when creating an account.
          </LegalListItem>
          <LegalListItem>
            You may not use the service for any unlawful purpose or to harm
            others.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection id="your-content" title="Your content" number={4}>
        <p style={{ margin: 0 }}>
          You own the data you enter into grubshelf (pantry items, lists, meals).
          We do not claim ownership of your content. We use it only
          to provide and improve the service as described in our{" "}
          <LegalLink href="/privacy">Privacy Policy</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection id="early-access" title="Early access disclaimer" number={5}>
        <p style={{ margin: 0 }}>
          grubshelf is currently in early access. The service is provided
          &quot;as is&quot; without warranty of any kind. We do our best to
          keep your data safe, but we cannot guarantee uninterrupted service or
          zero data loss during the early access period.
        </p>
      </LegalSection>

      <LegalSection
        id="intellectual-property"
        title="Intellectual property"
        number={6}
      >
        <p style={{ margin: 0 }}>
          The grubshelf name, logo, and app design are our property. You may not
          copy, modify, or distribute any part of the app without written
          permission.
        </p>
      </LegalSection>

      <LegalSection
        id="limitation-of-liability"
        title="Limitation of liability"
        number={7}
      >
        <p style={{ margin: 0 }}>
          To the fullest extent permitted by law, grubshelf and its creators
          are not liable for any indirect, incidental, or consequential damages
          arising from your use of the service, including but not limited to
          data loss or service interruption.
        </p>
      </LegalSection>

      <LegalSection id="termination" title="Termination" number={8}>
        <p style={{ margin: 0 }}>
          We may suspend or terminate your access to the service at any time
          for conduct that violates these terms or is otherwise harmful. You may
          delete your account at any time.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to these terms" number={9}>
        <p style={{ margin: 0 }}>
          We may update these terms from time to time. Continued use of
          grubshelf after changes constitutes acceptance of the updated terms.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact" number={10} isLast>
        <LegalContact email="hello@grubshelf.com" />
      </LegalSection>
    </LegalPageLayout>
  );
}
