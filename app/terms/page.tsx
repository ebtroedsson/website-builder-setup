import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing your use of the FactorNexa website, Qualification Wizard, application process, and client portal.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero eyebrow="Legal" title="Terms of Service" subtitle="Last updated August 8, 2026" breadcrumbs={[{ href: "/terms", label: "Terms" }]} compact />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl max-w-3xl space-y-10 text-muted leading-relaxed">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">FactorNexa is a brokerage, not a lender</h2>
              <p className="mt-3">
                FactorNexa connects businesses with third-party factoring companies in our network. We are not a
                lender and do not ourselves purchase invoices. Any quote, advance rate, fee, or funding estimate
                provided through this site, the Qualification Wizard, or the Funding Calculator is indicative only
                and subject to underwriting and final agreement with a funding partner.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Use of the site and tools</h2>
              <p className="mt-3">
                The Qualification Wizard and Funding Calculator are provided for informational purposes and do not
                constitute a funding commitment. You agree to provide accurate information when applying, and
                understand that misrepresenting business or financial information may result in application denial
                or termination of an active facility.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Client portal accounts</h2>
              <p className="mt-3">
                You are responsible for maintaining the confidentiality of your client portal login credentials and
                for all activity under your account. Documents uploaded to the portal must be accurate and belong to
                your business. We reserve the right to suspend accounts suspected of fraudulent activity.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">No guarantee of approval</h2>
              <p className="mt-3">
                Qualification scores, approval probabilities, and estimated terms shown on this site are generated
                by a rules-based model for informational purposes and do not guarantee approval or specific pricing
                from any funding partner. Final terms are set by the funding partner following full underwriting.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Limitation of liability</h2>
              <p className="mt-3">
                FactorNexa provides this site and its tools &quot;as is&quot; without warranties of any kind. To the
                fullest extent permitted by law, FactorNexa is not liable for any indirect, incidental, or
                consequential damages arising from your use of the site or reliance on any estimate it produces.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Contact</h2>
              <p className="mt-3">
                Questions about these terms can be directed to{" "}
                <a href="mailto:legal@factornexa.com" className="text-teal-600 hover:underline">
                  legal@factornexa.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
