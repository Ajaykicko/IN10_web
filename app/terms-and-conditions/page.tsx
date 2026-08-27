import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description: "IN10 International Internship terms and conditions.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" />
      <section className="py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-[15px] leading-relaxed text-muted">
            <p>
              By using the IN10 International Internship website and services, you
              agree to the following terms and conditions.
            </p>

            <div>
              <h2 className="text-lg font-bold text-foreground">Services</h2>
              <p className="mt-2">
                IN10 provides international internship placement consultancy services
                for hospitality and healthcare students. Placement is subject to
                eligibility, employer requirements, and visa approval.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">Application Process</h2>
              <p className="mt-2">
                Submitting an application does not guarantee placement. All applications
                are subject to review, training completion, and employer selection.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">Fees &amp; Payments</h2>
              <p className="mt-2">
                Program fees, if applicable, will be communicated during the counselling
                process. Payment terms will be outlined in your service agreement.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">Refund Policy</h2>
              <p className="mt-2">
                If the candidate/client withdraws or cancels the process, only{" "}
                <strong className="text-foreground">50% of the service fee will be refunded</strong>.
                The remaining <strong className="text-foreground">50% is non-refundable</strong>.
                No full refund will be provided.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">Visa &amp; Job Outcomes</h2>
              <p className="mt-2">
                Visa and job outcomes are subject to eligibility, employer approval,
                embassy and government regulations and are not guaranteed by Maverick Ghouse.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">Limitation of Liability</h2>
              <p className="mt-2">
                IN10 is not liable for delays or changes caused by visa authorities,
                employers, or circumstances beyond our reasonable control.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">Contact</h2>
              <ul className="mt-2 space-y-2">
                <li>
                  Refunds:{" "}
                  <a
                    href="mailto:refunds@maverickghouse.com"
                    className="text-primary hover:underline"
                  >
                    refunds@maverickghouse.com
                  </a>
                </li>
                <li>
                  HR &amp; Eligibility:{" "}
                  <a
                    href="mailto:hr@maverickghouse.com"
                    className="text-primary hover:underline"
                  >
                    hr@maverickghouse.com
                  </a>
                </li>
                <li>
                  Legal &amp; Compliance:{" "}
                  <a
                    href="mailto:legal@maverickghouse.com"
                    className="text-primary hover:underline"
                  >
                    legal@maverickghouse.com
                  </a>
                </li>
              </ul>
              <p className="mt-4">
                Chennai jurisdiction applies to applicable legal and administrative matters.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
