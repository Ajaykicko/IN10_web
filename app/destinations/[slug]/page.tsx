import { notFound } from "next/navigation";
import {
  destinations,
  getDestinationBySlug,
} from "@/data/destinations";
import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { GradientButton } from "@/components/ui/gradient-button";
import { FAQ } from "@/components/shared/FAQ";
import { CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) return {};
  return createMetadata({
    title: `${destination.name} Internship`,
    description: destination.overview,
    path: `/destinations/${slug}`,
  });
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  return (
    <>
      <section className="relative bg-background py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-4xl">{destination.flag}</span>
              <h1 className="mt-4 text-4xl font-bold text-foreground md:text-5xl">
                {destination.name}
              </h1>
              <p className="mt-2 text-lg font-medium text-primary">
                {destination.duration}
              </p>
              <p className="mt-4 text-lg text-muted">{destination.overview}</p>
              <GradientButton href="/apply-now" className="mt-8" size="lg">
                Apply for Internship
              </GradientButton>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <ImageWithFallback
                src={destination.image}
                alt={`Luxury hotel internship in ${destination.name}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Eligibility</h2>
              <ul className="mt-4 space-y-2">
                {destination.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Hotel Opportunities</h2>
              <ul className="mt-4 space-y-2">
                {destination.hotels.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { title: "Stipend", content: destination.stipend },
              { title: "Food & Accommodation", content: destination.foodAccommodation },
              { title: "Visa Support", content: destination.visaSupport },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <h3 className="font-semibold text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm text-muted">{card.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">Application Process</h2>
            <ol className="mt-4 space-y-3">
              {destination.applicationProcess.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-muted">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-alt text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {destination.faqs.length > 0 && (
            <div className="mt-16">
              <h2 className="mb-6 text-2xl font-bold text-foreground">FAQ</h2>
              <FAQ
                items={destination.faqs.map((f) => ({
                  question: f.q,
                  answer: f.a,
                }))}
              />
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
