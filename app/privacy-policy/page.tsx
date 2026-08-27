import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "IN10 International Internship privacy policy.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <section className="py-16 md:py-24">
        <Container>
          <div className="prose prose-slate mx-auto max-w-3xl">
            <p className="text-muted">
              This privacy policy explains how IN10 International Internship collects,
              uses, and protects your personal information when you use our website
              and submit applications.
            </p>
            <h2 className="mt-8 text-xl font-bold text-foreground">Information We Collect</h2>
            <p className="text-muted">
              We collect information you provide through application forms, contact
              forms, and partnership enquiries, including name, email, phone number,
              educational details, and uploaded documents.
            </p>
            <h2 className="mt-8 text-xl font-bold text-foreground">How We Use Your Information</h2>
            <p className="text-muted">
              Your information is used to process applications, communicate with you
              about internship opportunities, and improve our services. We do not sell
              your personal data to third parties.
            </p>
            <h2 className="mt-8 text-xl font-bold text-foreground">Data Security</h2>
            <p className="text-muted">
              We implement appropriate security measures to protect your data. Resume
              files are stored securely and access is restricted to authorized personnel.
            </p>
            <h2 className="mt-8 text-xl font-bold text-foreground">Contact</h2>
            <p className="text-muted">
              For privacy-related enquiries, contact us at {siteConfig.email}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
