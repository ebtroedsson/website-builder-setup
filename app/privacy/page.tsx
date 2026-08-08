import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How FactorNexa collects, uses, and protects your personal and business information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated August 8, 2026" breadcrumbs={[{ href: "/privacy", label: "Privacy Policy" }]} compact />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl max-w-3xl space-y-10 text-muted leading-relaxed">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Information we collect</h2>
              <p className="mt-3">
                When you use our Qualification Wizard, apply for funding, register for the client portal, or contact
                us, we collect information you provide directly — such as your name, business name, email, phone
                number, industry, and financial details relevant to underwriting (accounts receivable, invoice
                volume, customer credit information, and similar). When you upload documents in the client portal, we
                store those files securely and associate them with your account.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">How we use it</h2>
              <p className="mt-3">
                We use your information to evaluate funding eligibility, connect you with a suitable factoring
                partner, service your account, communicate with you about your application or active facility, and
                improve our qualification models. We do not sell your personal or business information to third
                parties.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">How we share it</h2>
              <p className="mt-3">
                As a factoring brokerage, we may share application details with vetted factoring partners in our
                network solely for the purpose of underwriting and funding your facility. We may also share
                information with service providers who help us operate our platform (e.g., hosting, document storage)
                under confidentiality obligations, or as required by law.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Data security</h2>
              <p className="mt-3">
                Passwords are hashed, not stored in plain text. Session tokens are stored as one-way hashes so a
                database read alone cannot be replayed as a valid login. Uploaded documents are stored outside the
                public web root and are only ever served back through an authenticated request that verifies you own
                the document.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Your choices</h2>
              <p className="mt-3">
                You can request access to, correction of, or deletion of your personal information by contacting us
                at{" "}
                <a href="mailto:privacy@factornexa.com" className="text-teal-600 hover:underline">
                  privacy@factornexa.com
                </a>
                . Deleting account data tied to an active or historical funded facility may be limited by
                recordkeeping obligations under applicable financial regulations.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Contact</h2>
              <p className="mt-3">
                Questions about this policy can be directed to{" "}
                <a href="mailto:privacy@factornexa.com" className="text-teal-600 hover:underline">
                  privacy@factornexa.com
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
