import Link from "next/link";
import {
  Languages,
  MessageSquare,
  Sparkles,
  FileText,
  ArrowRight,
} from "lucide-react";
import { careerPrograms } from "@/data/career-programs";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

const iconMap: Record<string, React.ElementType> = {
  languages: Languages,
  "message-square": MessageSquare,
  sparkles: Sparkles,
  "file-text": FileText,
};

export function CareerPrograms() {
  return (
    <section className="bg-background py-14 md:py-20 lg:py-28">
      <Container>
        <SectionHeading
          title="Career Development Programs"
          subtitle="Industry-focused training to make you job-ready"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {careerPrograms.map((program, i) => {
            const Icon = iconMap[program.icon] ?? Sparkles;
            return (
              <FadeIn key={program.slug} delay={i * 0.08}>
                <div className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-400 hover:-translate-y-[3px] hover:shadow-soft">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex size-8 items-center justify-center rounded-lg bg-surface-elevated/90">
                      <Icon className="size-4 text-primary" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-[15px] font-semibold text-foreground">
                      {program.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-muted">
                      {program.description}
                    </p>
                    <Link
                      href="/career-development"
                      className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-primary transition-all group-hover:gap-2"
                    >
                      Learn More <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
