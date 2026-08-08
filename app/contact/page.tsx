import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { ORG_CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to a FactorNexa funding specialist about your invoice factoring needs — no obligation, no credit pull.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Let's talk about your funding."
          subtitle="Tell us about your business and we'll connect you with a funding specialist who knows your industry."
          breadcrumbs={[{ href: "/contact", label: "Contact" }]}
          compact
        />
        <section className="bg-paper py-16 md:py-24">
          <div className="container-xl grid lg:grid-cols-[1fr,1.4fr] gap-12 items-start">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">Other ways to reach us</h2>
              <div className="mt-6 space-y-5 text-sm">
                <div>
                  <p className="text-muted">Email</p>
                  <a href={`mailto:${ORG_CONTACT.email}`} className="font-semibold text-navy hover:text-teal-600 transition-colors">
                    {ORG_CONTACT.email}
                  </a>
                </div>
                <div>
                  <p className="text-muted">Phone</p>
                  <a href={`tel:${ORG_CONTACT.phone}`} className="font-semibold text-navy hover:text-teal-600 transition-colors">
                    (800) 555-0142
                  </a>
                </div>
                <div>
                  <p className="text-muted">Hours</p>
                  <p className="font-semibold text-navy">Mon–Fri, 7am–7pm CT</p>
                </div>
              </div>
              <div className="mt-8 rounded-xl bg-white border border-navy-100 p-5">
                <p className="text-sm text-navy-700">
                  Prefer a guided path? Try the{" "}
                  <a href="/qualification-wizard" className="text-teal-600 font-semibold hover:underline">
                    Qualification Wizard
                  </a>{" "}
                  for an instant funding readiness score, or{" "}
                  <a href="/apply" className="text-teal-600 font-semibold hover:underline">
                    apply now
                  </a>{" "}
                  for a free quote.
                </p>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
