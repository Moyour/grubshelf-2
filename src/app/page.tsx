import { FaqSection } from "@/components/marketing/faq-section";
import { HeroSection } from "@/components/marketing/hero-section";
import { NewsletterSection } from "@/components/marketing/newsletter-section";
import { ProductSection } from "@/components/marketing/product-section";
import { SavingsSection } from "@/components/marketing/savings-section";
import { SiteFooter } from "@/components/marketing/site-footer";
import { StorySection } from "@/components/marketing/story-section";
import { PricingSection } from "@/components/marketing/pricing-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <main>
        <StorySection />
        <ProductSection />
        <SavingsSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <NewsletterSection />
      </main>
      <SiteFooter />
    </>
  );
}
