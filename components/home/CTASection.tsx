import { Plane } from "lucide-react";
import { sectionImages } from "@/data/images";
import { Container } from "@/components/layout/Container";
import { GradientButton } from "@/components/ui/gradient-button";
import { FadeIn } from "@/components/motion/FadeIn";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <ImageWithFallback
        src={sectionImages.cta}
        alt="International student ready for global career"
        fill
        className="object-cover object-center"
        sizes="100vw"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#5b21b6]/90 via-[#7c3aed]/75 to-[#ec4899]/65" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5'%3E%3Cpath d='M0 30h60M30 0v60'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <Container className="relative">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <Plane className="mx-auto mb-3 size-8 text-white/50" />
          <h2 className="text-section-title font-bold text-white">
            Ready to Start Your International Career?
          </h2>
          <p className="mt-3 text-sm text-white/80 md:text-[15px]">
            Join students building global careers with IN10.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <GradientButton
              href="/apply-now"
              className="border-white bg-white text-primary hover:bg-white/90"
            >
              Apply Now
            </GradientButton>
            <GradientButton
              href="/contact"
              variant="outline"
              className="border-white/50 bg-transparent text-white hover:bg-white/10"
            >
              Talk to Our Expert
            </GradientButton>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
