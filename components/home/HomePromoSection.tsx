import { sectionImages } from "@/data/images";
import { Container } from "@/components/layout/Container";
import { GradientButton } from "@/components/ui/gradient-button";
import { FadeIn } from "@/components/motion/FadeIn";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export function HomePromoSection() {
  return (
    <section className="bg-white py-10 md:py-12 lg:py-14">
      <Container>
        <FadeIn>
          <div className="overflow-hidden rounded-3xl border border-[#f3e8ff] bg-gradient-to-br from-[#fdf4ff] via-white to-[#fff7ed] p-5 shadow-soft md:p-8 lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f7f5ff] lg:aspect-[5/4]">
                <ImageWithFallback
                  src={sectionImages.promoStudent}
                  alt="International student preparing for hospitality internship abroad"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <div className="flex flex-col justify-center">
                <span className="font-body mb-3 inline-block w-fit rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-primary shadow-sm ring-1 ring-[#f3e8ff] md:text-xs">
                  Start Your Journey
                </span>
                <h2 className="text-section-title text-foreground">
                  Ready to Start Your{" "}
                  <span className="gradient-text">International Career?</span>
                </h2>
                <p className="font-body mt-3 text-sm font-normal leading-relaxed text-muted md:text-[15px]">
                  Gain real-world experience at premium international hotels
                  and healthcare institutions worldwide.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <GradientButton href="/apply-now">Apply Now</GradientButton>
                  <GradientButton href="/contact" variant="outline">
                    Talk to Our Expert
                  </GradientButton>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
