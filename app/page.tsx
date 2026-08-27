import { featureHighlights } from "@/data/benefits";
import { destinations } from "@/data/destinations";
import { faqItems } from "@/data/faq";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { HeroSection } from "@/components/home/HeroSection";
import { HomePromoSection } from "@/components/home/HomePromoSection";
import { FeatureCard } from "@/components/home/FeatureCard";
import { DestinationCard } from "@/components/home/DestinationCard";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { WhyIN10 } from "@/components/home/WhyIN10";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { CareerPrograms } from "@/components/home/CareerPrograms";
import { TestimonialCard } from "@/components/home/TestimonialCard";
import { CTASection } from "@/components/home/CTASection";
import { FAQ } from "@/components/shared/FAQ";
import { GradientButton } from "@/components/ui/gradient-button";
import { FloatingEnquiryWidget } from "@/components/home/FloatingEnquiryWidget";

export default function HomePage() {
  return (
    <div className="homepage">
      <FloatingEnquiryWidget />
      <HeroSection />
      <HomePromoSection />

      <section className="bg-white py-14 md:py-20 lg:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featureHighlights.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#fafaff] py-14 md:py-20 lg:py-28">
        <Container>
          <SectionHeading
            title="Top Global Destinations"
            subtitle="Choose your dream destination"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination, i) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                index={i}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <GradientButton href="/destinations" variant="outline">
              View All Destinations
            </GradientButton>
          </div>
        </Container>
      </section>

      <BenefitsSection />
      <WhyIN10 />
      <ProcessTimeline />
      <CareerPrograms />

      <section className="bg-[#fafaff] py-14 md:py-20 lg:py-28">
        <Container>
          <SectionHeading title="What Our Students Say" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 md:py-20 lg:py-28">
        <Container>
          <SectionHeading title="Frequently Asked Questions" />
          <div className="mx-auto max-w-3xl">
            <FAQ items={faqItems} />
          </div>
          <div className="mt-8 text-center">
            <GradientButton href="/faq" variant="outline">
              View All FAQs
            </GradientButton>
          </div>
        </Container>
      </section>

      <CTASection />
    </div>
  );
}
