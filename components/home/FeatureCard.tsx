import type { FeatureHighlight } from "@/data/benefits";
import { FadeIn } from "@/components/motion/FadeIn";

type FeatureCardProps = {
  feature: FeatureHighlight;
  index: number;
};

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = feature.icon;
  return (
    <FadeIn delay={index * 0.08}>
      <div className="group rounded-2xl border border-border/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-[3px] hover:shadow-soft">
        <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-surface-alt transition-colors group-hover:bg-primary">
          <Icon className="size-5 text-primary transition-colors group-hover:text-white" />
        </div>
        <h3 className="font-heading text-[15px] font-semibold text-foreground">{feature.title}</h3>
        <p className="font-body mt-1 text-[13px] font-normal text-muted">{feature.description}</p>
      </div>
    </FadeIn>
  );
}
