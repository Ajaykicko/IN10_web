import { createMetadata } from "@/lib/seo";
import { journeySteps } from "@/data/journey";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { FadeIn } from "@/components/motion/FadeIn";
import { GradientButton } from "@/components/ui/gradient-button";
import { sectionImages } from "@/data/images";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export const metadata = createMetadata({
  title: "Student Journey",
  description:
    "Follow the IN10 student journey from registration to international internship and career growth.",
  path: "/student-journey",
});

export default function StudentJourneyPage() {
  return (
    <>
      <PageHero
        badge="Your Path"
        title="Student Journey"
        subtitle="From registration to international career — every step guided by IN10."
        image={sectionImages.aboutTraining}
      />
      <section className="bg-background py-14 md:py-20">
        <Container className="max-w-3xl">
          <div className="relative">
            <div className="absolute left-[27px] top-0 hidden h-full w-px bg-border md:block" />
            {journeySteps.map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.04}>
                <div className="relative flex gap-4 pb-8 last:pb-0 md:gap-5">
                  <div className="relative z-10 flex size-14 shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl bg-primary shadow-sm md:size-16">
                    <ImageWithFallback
                      src={step.image}
                      alt={`Step ${step.step}: ${step.title}`}
                      fill
                      className="object-cover opacity-30"
                      sizes="64px"
                    />
                    <span className="relative text-xs font-bold text-white">
                      {step.step}
                    </span>
                  </div>
                  <div className="flex-1 rounded-xl border border-border/80 bg-background p-4 transition-all hover:shadow-soft md:p-5">
                    <h3 className="text-[15px] font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 text-center">
            <GradientButton href="/apply-now">Start Your Journey</GradientButton>
          </div>
        </Container>
      </section>
    </>
  );
}
