import { createMetadata } from "@/lib/seo";
import { faqItems } from "@/data/faq";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { FAQ } from "@/components/shared/FAQ";
import { CTASection } from "@/components/home/CTASection";

export const metadata = createMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about IN10 international internship programs, eligibility, destinations, and application process.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <PageHero
        badge="Help Center"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about IN10 international internships."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <FAQ items={faqItems} />
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
