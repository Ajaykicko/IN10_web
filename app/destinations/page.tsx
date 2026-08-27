import { createMetadata } from "@/lib/seo";
import { destinations } from "@/data/destinations";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { DestinationCard } from "@/components/home/DestinationCard";

export const metadata = createMetadata({
  title: "Destinations",
  description:
    "Explore international internship destinations with IN10 — New Zealand, France, Malaysia, and Mauritius.",
  path: "/destinations",
});

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        badge="Global Opportunities"
        title="Top Global Destinations"
        subtitle="Choose your dream destination for a paid international hospitality internship."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {destinations.map((destination, i) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                index={i}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
