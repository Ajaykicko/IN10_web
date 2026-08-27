import type { Testimonial } from "@/data/testimonials";
import { FadeIn } from "@/components/motion/FadeIn";
import { Star } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

type TestimonialCardProps = {
  testimonial: Testimonial;
  index: number;
};

export function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <FadeIn delay={index * 0.1}>
      <div className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-[3px] hover:shadow-soft">
        <div className="flex items-center gap-3">
          <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#f7f5ff]">
            <ImageWithFallback
              src={testimonial.image}
              alt={`${testimonial.name}, ${testimonial.course} student`}
              fill
              className="object-cover"
              sizes="44px"
            />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-[12px] text-muted">
              {testimonial.course} • {testimonial.destination}
            </p>
          </div>
        </div>

        <div className="mt-3 flex gap-0.5">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="size-3.5 fill-[#f97316] text-[#f97316]" />
          ))}
        </div>

        <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        {testimonial.isPlaceholder && (
          <p className="mt-3 text-[11px] italic text-muted">
            Placeholder — replace with verified testimonial
          </p>
        )}
      </div>
    </FadeIn>
  );
}
