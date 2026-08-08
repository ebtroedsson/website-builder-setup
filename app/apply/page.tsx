import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ApplicationForm, ApplicationPromises } from "@/components/ApplicationForm";

export const metadata: Metadata = {
  title: "Apply Now — Get a Free Funding Quote",
  description:
    "Apply for invoice factoring in minutes. No credit pull on your business, no obligation, and a funding specialist follows up within 1 hour.",
  alternates: { canonical: "/apply" },
};

export default function ApplyPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Apply now"
          title="Get a free, no-obligation quote in minutes."
          subtitle="Tell us a bit about your business and the invoices you'd like to factor. A funding specialist will follow up with real terms — not a generic rate sheet."
          breadcrumbs={[{ href: "/apply", label: "Apply Now" }]}
        >
          <div className="mt-2">
            <ApplicationPromises />
          </div>
        </PageHero>
        <section className="bg-paper py-16 md:py-24">
          <div className="container-xl max-w-2xl">
            <ApplicationForm />
            <p className="mt-6 text-center text-sm text-muted">
              Not ready to apply?{" "}
              <a href="/qualification-wizard" className="text-teal-600 font-semibold hover:underline">
                Try the Qualification Wizard
              </a>{" "}
              for an instant readiness score first.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
