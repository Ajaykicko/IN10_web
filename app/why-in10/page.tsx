import { createMetadata } from "@/lib/seo";
import { whyIn10Checklist } from "@/data/benefits";
import { stats } from "@/data/stats";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { StatsCounter } from "@/components/home/StatsCounter";
import { CTASection } from "@/components/home/CTASection";
import { CheckCircle2 } from "lucide-react";

export const metadata = createMetadata({
  title: "Why IN10",
  description:
    "Discover why students and colleges choose IN10 for international internships, training, and career development.",
  path: "/why-in10",
});

export default function WhyIN10Page() {
  return (
    <>
      <PageHero
        badge="Why IN10"
        title="Why Students Choose IN10"
        subtitle="International exposure. Real experience. Better career opportunities."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-foreground">What Sets Us Apart</h2>
              <ul className="mt-6 space-y-4">
                {whyIn10Checklist.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="size-5 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Our Impact</h2>
              <StatsCounter stats={stats} />
            </div>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
