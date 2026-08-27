import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Destination } from "@/data/destinations";
import { FadeIn } from "@/components/motion/FadeIn";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

type DestinationCardProps = {
  destination: Destination;
  index: number;
};

export function DestinationCard({ destination, index }: DestinationCardProps) {
  return (
    <FadeIn delay={index * 0.08}>
      <Link
        href={`/destinations/${destination.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-400 hover:-translate-y-[3px] hover:shadow-soft"
      >
        {/* 60% image area */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <ImageWithFallback
            src={destination.image}
            alt={`Luxury hotel internship in ${destination.name}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/75" />
          <div className="absolute bottom-3 left-3 right-3">
            <span className="text-lg">{destination.flag}</span>
            <h3 className="text-base font-bold text-white md:text-[17px]">
              {destination.name}
            </h3>
          </div>
        </div>

        {/* 40% content */}
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[12px] font-semibold text-primary">
            {destination.duration}
          </p>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">
            {destination.overview}
          </p>
          <ul className="mt-2.5 space-y-0.5">
            {destination.benefits.slice(0, 3).map((b) => (
              <li key={b} className="text-[12px] text-muted">
                • {b}
              </li>
            ))}
          </ul>
          <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-semibold text-primary transition-all group-hover:gap-2">
            Explore Now <ArrowRight className="size-3.5" />
          </span>
        </div>
      </Link>
    </FadeIn>
  );
}
