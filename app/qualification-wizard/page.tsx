import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { QualificationWizard } from "@/components/QualificationWizard";

export const metadata: Metadata = {
  title: "Qualification Wizard — Check Your Funding Readiness",
  description:
    "Answer a few questions about your business, customers, and financing to get an instant qualification score, estimated advance rate, funding amount, and recommended factoring program.",
  alternates: { canonical: "/qualification-wizard" },
};

export default function QualificationWizardPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="AI-powered qualification"
          title="See your funding readiness in 5 minutes."
          subtitle="Answer questions about your business, customers, and financing needs. We'll calculate your qualification score, estimated advance rate, funding amount, and recommended program — with plain-English explanations for every result."
          breadcrumbs={[{ href: "/qualification-wizard", label: "Qualification Wizard" }]}
          compact
        />
        <section className="bg-paper py-14 md:py-20">
          <div className="container-xl max-w-4xl">
            <QualificationWizard />
            <p className="mt-6 text-center text-xs text-muted">
              No credit pull on your business. Your answers are saved securely and reviewed by a funding specialist.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
