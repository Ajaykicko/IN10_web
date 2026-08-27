import { createMetadata } from "@/lib/seo";
import { sectionImages } from "@/data/images";
import { stats } from "@/data/stats";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/home/CTASection";
import { StatsCounter } from "@/components/home/StatsCounter";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about IN10 — empowering students with global internship opportunities through international exposure and career development.",
  path: "/about-us",
});

const sections = [
  {
    title: "Who We Are",
    content:
      "IN10 is an international internship consultancy dedicated to helping Hotel Management, Hospitality, and Healthcare students build global careers.",
    image: sectionImages.aboutTeam,
  },
  {
    title: "What We Do",
    content:
      "We connect students with premium international employers, provide industry training, and guide them through every step.",
    image: sectionImages.whyMain,
  },
  {
    title: "Our Mission",
    content:
      "To empower students with real international work experience, professional training, and career development.",
    image: sectionImages.aboutTraining,
  },
  {
    title: "Our Vision",
    content:
      "To be the most trusted international internship partner for hospitality and healthcare education institutions.",
    image: sectionImages.whySecondary1,
  },
  {
    title: "Our Global Network",
    content:
      "IN10 partners with colleges and employers across New Zealand, France, Malaysia, Mauritius, and more.",
    image: sectionImages.whySecondary2,
  },
  {
    title: "Our Commitment",
    content:
      "We are committed to a safe, transparent, and supportive process for every student.",
    image: sectionImages.aboutTeam,
  },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        badge="About IN10"
        title="About Us"
        subtitle="Empowering the next generation of global hospitality and healthcare professionals."
        image={sectionImages.aboutHero}
      />

      <section className="bg-background py-14 md:py-20">
        <Container>
          <StatsCounter stats={stats} />
        </Container>
      </section>

      <section className="bg-background py-14 md:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <div
                key={section.title}
                className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all hover:-translate-y-[3px] hover:shadow-soft"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <ImageWithFallback
                    src={section.image}
                    alt={section.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-[15px] font-bold text-foreground">{section.title}</h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {section.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
