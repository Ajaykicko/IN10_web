import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { ApplicationForm } from "@/components/forms/ApplicationForm";

export const metadata = createMetadata({
  title: "Apply Now",
  description:
    "Apply for your international internship with IN10. Take the first step toward your global career.",
  path: "/apply-now",
});

export default function ApplyNowPage() {
  return (
    <>
      <PageHero
        badge="Application"
        title="Apply for Your International Internship"
        subtitle="Take the first step toward your global career."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 shadow-soft md:p-10">
            <ApplicationForm />
          </div>
        </Container>
      </section>
    </>
  );
}
