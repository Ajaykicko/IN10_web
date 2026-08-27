import {
  GraduationCap,
  Globe,
  TrendingUp,
  Utensils,
  Home,
  Wallet,
} from "lucide-react";
import { benefitStrip } from "@/data/benefits";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";

const iconMap = {
  training: GraduationCap,
  exposure: Globe,
  career: TrendingUp,
  food: Utensils,
  accommodation: Home,
  stipend: Wallet,
};

export function BenefitsSection() {
  return (
    <section className="gradient-bg py-14 md:py-20 lg:py-28">
      <Container>
        <SectionHeading
          title="Internship Benefits"
          align="center"
          light
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefitStrip.map((benefit, i) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap];
            return (
              <FadeIn key={benefit.title} delay={i * 0.08}>
                <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
                    <Icon className="size-6 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-white md:text-[15px]">
                    {benefit.title}
                  </h3>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
