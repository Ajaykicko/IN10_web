import { CheckCircle2 } from "lucide-react";
import { whyIn10Checklist } from "@/data/benefits";
import { stats } from "@/data/stats";
import { sectionImages } from "@/data/images";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { StatsCounter } from "@/components/home/StatsCounter";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export function WhyIN10() {
  return (
    <section className="relative overflow-hidden bg-background py-14 md:py-20 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn direction="right">
            <SectionHeading
              title="Why Students Choose IN10"
              align="left"
              className="mb-6"
            />
            <ul className="grid gap-2 sm:grid-cols-2">
              {whyIn10Checklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-[13px] text-foreground md:text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn direction="left" delay={0.15}>
            {/* Editorial image collage */}
            <div className="relative pb-6 pl-2 pr-2 md:pb-0 md:pl-0 md:pr-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
                <ImageWithFallback
                  src={sectionImages.whyMain}
                  alt="Hospitality professionals in international hotel environment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 size-28 md:size-32">
                <div className="relative size-full overflow-hidden rounded-xl border-4 border-card shadow-soft">
                  <ImageWithFallback
                    src={sectionImages.whySecondary1}
                    alt="International hospitality student"
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </div>
              </div>
              <div className="absolute -right-3 top-6 size-24 md:size-28">
                <div className="relative size-full overflow-hidden rounded-xl border-4 border-card shadow-soft">
                  <ImageWithFallback
                    src={sectionImages.whySecondary2}
                    alt="Hotel management professional at work"
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </div>
              </div>
            </div>
            <StatsCounter stats={stats} />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
