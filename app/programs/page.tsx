import { createMetadata } from "@/lib/seo";
import { programs } from "@/data/programs";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { ProgramCard } from "@/components/shared/ProgramCard";

export const metadata = createMetadata({
  title: "Internship Programs",
  description:
    "Explore IN10 international hospitality, hotel management, healthcare, and career development programs.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        badge="Programs"
        title="Internship Programs"
        subtitle="Industry-focused international programs designed for hospitality and healthcare students."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, i) => (
              <ProgramCard key={program.slug} program={program} index={i} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
