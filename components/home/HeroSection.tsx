"use client";

import { heroSlides, heroStudentAvatars } from "@/data/images";
import { FadeIn } from "@/components/motion/FadeIn";
import { GradientButton } from "@/components/ui/gradient-button";
import { Container } from "@/components/layout/Container";
import { HeroBackgroundSlider } from "@/components/home/HeroBackgroundSlider";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

const studentAvatarAlts = [
  "International hospitality student",
  "Hotel management intern abroad",
  "Hospitality student on global placement",
  "Student preparing for international internship",
  "International career program graduate",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <HeroBackgroundSlider slides={heroSlides} overlay="rich" />

      <Container className="relative z-10 flex min-h-[min(560px,calc(100svh-9rem))] items-center py-12 md:min-h-[min(600px,calc(100svh-9.5rem))] md:py-16 lg:min-h-[min(640px,calc(100svh-10rem))] lg:py-20">
        <FadeIn direction="right" className="w-full max-w-[520px]">
          <span className="font-body mb-4 inline-block rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-primary shadow-sm backdrop-blur-sm md:text-xs">
            Global Exposure • Real Experience • Better Future
          </span>

          <h1 className="font-heading text-hero text-white">
            Your Global Career{" "}
            <span className="gradient-text">Starts Here</span>
          </h1>

          <p className="font-body mt-4 max-w-md text-sm font-normal leading-relaxed text-white/80 md:text-[15px]">
            Premium international internships for students seeking global
            career experience.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <GradientButton href="/destinations">
              Explore Destinations
            </GradientButton>
            <GradientButton
              href="/apply-now"
              variant="outline"
              className="border-white/70 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            >
              Apply Now
            </GradientButton>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 md:mt-8">
            <div className="flex -space-x-2">
              {heroStudentAvatars.map((src, i) => (
                <div
                  key={src}
                  className="relative size-7 shrink-0 rounded-full bg-gradient-to-br from-[#7c3aed] via-[#ec4899] to-[#f97316] p-[2px] shadow-md md:size-8"
                >
                  <div className="relative size-full overflow-hidden rounded-full border-2 border-white">
                    <ImageWithFallback
                      src={src}
                      alt={studentAvatarAlts[i] ?? "IN10 student"}
                      fill
                      className="object-cover"
                      sizes="32px"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="font-body text-[11px] font-medium text-white/75 md:text-xs">
              Trusted by{" "}
              <span className="font-semibold text-white">150+ Colleges</span> ·{" "}
              <span className="font-semibold text-white">10,000+ Students</span>
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
