import {
  Languages,
  MessageSquare,
  Sparkles,
  FileText,
} from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { careerPrograms } from "@/data/career-programs";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/home/CTASection";
import { FadeIn } from "@/components/motion/FadeIn";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

const iconMap: Record<string, React.ElementType> = {
  languages: Languages,
  "message-square": MessageSquare,
  sparkles: Sparkles,
  "file-text": FileText,
};

export const metadata = createMetadata({
  title: "Career Development",
  description:
    "IN10 career development programs — language training, interview coaching, personality development, and CV building.",
  path: "/career-development",
});

export default function CareerDevelopmentPage() {
  return (
    <>
      <PageHero
        badge="Career Growth"
        title="Career Development Programs"
        subtitle="Industry-focused training to make you job-ready for international employers."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {careerPrograms.map((program, i) => {
              const Icon = iconMap[program.icon] ?? Sparkles;
              return (
                <FadeIn key={program.slug} delay={i * 0.1}>
                  <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                    <div className="relative aspect-[16/7]">
                      <ImageWithFallback
                        src={program.image}
                        alt={program.title}
                        fill
                        className="object-cover"
                        sizes="50vw"
                      />
                    </div>
                    <div className="p-6">
                      <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-surface-alt">
                        <Icon className="size-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-muted">{program.description}</p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
