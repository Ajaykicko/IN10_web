import { Container } from "@/components/layout/Container";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  badge?: string;
  image?: string;
};

export function PageHero({ title, subtitle, badge, image }: PageHeroProps) {
  if (image) {
    return (
      <section className="relative min-h-[240px] overflow-hidden py-16 md:min-h-[280px] md:py-20">
        <ImageWithFallback src={image} alt="" fill className="object-cover object-center" sizes="100vw" priority aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/30" />
        <Container className="relative text-center">
          {badge && (
            <span className="mb-3 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm md:text-xs">
              {badge}
            </span>
          )}
          <h1 className="text-section-title font-bold tracking-tight text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 md:text-[15px]">
              {subtitle}
            </p>
          )}
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-background py-12 md:py-16">
      <Container className="text-center">
        {badge && (
          <span className="mb-3 inline-block rounded-full bg-surface-elevated px-3 py-1 text-[11px] font-medium text-primary shadow-sm md:text-xs">
            {badge}
          </span>
        )}
        <h1 className="text-section-title font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted md:text-[15px]">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
