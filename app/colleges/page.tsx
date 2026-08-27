import { createMetadata } from "@/lib/seo";
import { sectionImages } from "@/data/images";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { CollegePartnerForm } from "@/components/forms/CollegePartnerForm";
import { CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export const metadata = createMetadata({
  title: "Partner With IN10",
  description:
    "Partner your college with IN10 to provide international career opportunities for hospitality students.",
  path: "/colleges",
});

const benefits = [
  {
    id: "benefits",
    title: "Why Colleges Partner With Us",
    image: sectionImages.collegeCampus,
    items: [
      "Expand international placement opportunities",
      "Enhance college reputation globally",
      "Dedicated placement support team",
      "Structured student training programs",
    ],
  },
  {
    id: "placement",
    title: "Placement Support",
    image: sectionImages.collegePlacement,
    items: [
      "End-to-end student guidance",
      "Employer interview coordination",
      "Visa and documentation assistance",
      "Pre-departure orientation",
    ],
  },
  {
    id: "resources",
    title: "Resources",
    image: sectionImages.collegeClassroom,
    items: [
      "Marketing materials for colleges",
      "Information sessions for students",
      "Regular progress reporting",
      "Alumni success stories",
    ],
  },
];

export default function CollegesPage() {
  return (
    <>
      <PageHero
        badge="For Colleges"
        title="Partner With IN10"
        subtitle="Help your students access international career opportunities with a trusted global partner."
        image={sectionImages.collegeCampus}
      />

      <section className="bg-background py-14 md:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {benefits.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={section.image}
                    alt={section.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h2 className="text-[15px] font-bold text-foreground">{section.title}</h2>
                  <ul className="mt-3 space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] text-muted">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-14 md:py-20">
        <Container>
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-2 text-center text-section-title font-bold text-foreground">
              Request College Partnership
            </h2>
            <p className="mb-6 text-center text-sm text-muted">
              Fill out the form below and our team will get in touch with you.
            </p>
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft md:p-8">
              <CollegePartnerForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
