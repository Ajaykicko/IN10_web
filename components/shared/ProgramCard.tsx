import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Program } from "@/data/programs";
import { FadeIn } from "@/components/motion/FadeIn";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

type ProgramCardProps = {
  program: Program;
  index?: number;
};

export function ProgramCard({ program, index = 0 }: ProgramCardProps) {
  return (
    <FadeIn delay={index * 0.08}>
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-400 hover:-translate-y-[3px] hover:shadow-soft">
        <div className="relative aspect-[16/10] overflow-hidden">
          <ImageWithFallback
            src={program.image}
            alt={program.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute left-3 top-3 rounded-full bg-surface-elevated/95 px-2.5 py-0.5 text-[11px] font-semibold text-primary shadow-sm">
            {program.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-4 md:p-5">
          <h3 className="text-[15px] font-semibold leading-snug text-foreground md:text-base">
            {program.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">
            {program.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-surface-alt px-2.5 py-0.5 text-[11px] font-medium text-primary">
              {program.duration}
            </span>
            <span className="rounded-full bg-surface-alt px-2.5 py-0.5 text-[11px] font-medium text-muted">
              {program.destinations.slice(0, 2).join(", ")}
              {program.destinations.length > 2 ? " +" : ""}
            </span>
          </div>
          <Link
            href="/apply-now"
            className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-semibold text-primary transition-all group-hover:gap-2"
          >
            View Program <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </FadeIn>
  );
}
