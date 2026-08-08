import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { FundingCalculatorFull } from "@/components/FundingCalculatorFull";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Funding Calculator — Estimate Your Cash Today",
  description:
    "Model your own invoice factoring facility. Enter monthly receivables, average invoice size, advance rate, and fee to see your estimated cash today, reserve, fee, and total funding capacity.",
  alternates: { canonical: "/funding-calculator" },
};

export default function FundingCalculatorPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Live calculator"
          title="Model your own factoring facility."
          subtitle="Adjust your monthly receivables, average invoice, advance rate, and fee to see exactly what factoring would put in your bank account — no signup required."
          breadcrumbs={[{ href: "/funding-calculator", label: "Funding Calculator" }]}
          compact
        />
        <section className="bg-navy-900 pb-16 md:pb-20">
          <div className="container-xl max-w-5xl">
            <FundingCalculatorFull />
          </div>
        </section>
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy">How these numbers are calculated</h2>
            <div className="mt-6 space-y-5 text-muted leading-relaxed">
              <p>
                <span className="font-semibold text-navy">Estimated Cash Today</span> is your monthly receivables
                multiplied by the advance rate — the portion wired to your account, typically within 24 hours of
                invoice verification.
              </p>
              <p>
                <span className="font-semibold text-navy">Reserve</span> is the remaining balance (100% minus your
                advance rate) held until your customer pays, then released back to you minus the fee.
              </p>
              <p>
                <span className="font-semibold text-navy">Estimated Fee</span> is the factoring company&apos;s
                discount, charged as a percentage of invoice face value.
              </p>
              <p>
                <span className="font-semibold text-navy">Total Funding Capacity</span> is the full facility size
                available against your stated monthly receivables volume.
              </p>
              <p>
                These figures are directional estimates. Your actual advance rate and fee depend on your industry,
                customer credit quality, payment terms, and invoice verification — confirmed during underwriting.
              </p>
            </div>
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
