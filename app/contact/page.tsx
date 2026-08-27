import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { whatsAppUrl } from "@/lib/utils/phone";import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = createMetadata({
  title: "Contact Us",
  description: "Get in touch with the IN10 team for internship enquiries, partnerships, and support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Get in Touch"
        title="Contact Us"
        subtitle="Have questions? Our team is here to help you start your international career journey."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-section-title font-bold text-foreground">Contact Information</h2>
              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="text-muted hover:text-primary">
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a href={`tel:${siteConfig.phone}`} className="text-muted hover:text-primary">
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 size-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">WhatsApp</p>
                    <a
                      href={whatsAppUrl(siteConfig.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-primary"
                    >
                      {siteConfig.whatsapp}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Location</p>
                    <p className="text-muted">{siteConfig.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Working Hours</p>
                    <p className="text-muted">{siteConfig.workingHours}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex aspect-video items-center justify-center rounded-2xl border border-border bg-surface-alt text-muted">
                Google Maps placeholder
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
              <h2 className="mb-6 text-lg font-bold text-foreground">Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
