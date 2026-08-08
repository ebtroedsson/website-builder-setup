import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { HowItWorks } from "@/components/HowItWorks";
import { ComparisonTable } from "@/components/ComparisonTable";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "How Invoice Factoring Works",
  description:
    "A complete walkthrough of how invoice factoring works with FactorNexa: from submitting an invoice to receiving your advance and final reserve payment.",
  alternates: { canonical: "/how-it-works" },
};

const SUBPAGES = [
  { href: "/how-it-works/what-is-invoice-factoring", title: "What Is Invoice Factoring?", body: "The fundamentals, in plain English." },
  { href: "/how-it-works/benefits", title: "Benefits of Factoring", body: "Why growing businesses choose factoring over debt." },
  { href: "/industries", title: "Industries We Serve", body: "Programs tailored to 12 B2B industries." },
  { href: "/funding-calculator", title: "Funding Calculator", body: "Model your own cash-today numbers." },
  { href: "/qualification-wizard", title: "Qualification Wizard", body: "Get an instant funding readiness score." },
];

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="How it works"
          title="From invoice to cash, start to finish."
          subtitle="Invoice factoring turns receivables you've already earned into working capital in as little as 24 hours. Here's exactly how the process works with FactorNexa."
          breadcrumbs={[{ href: "/how-it-works", label: "How Invoice Factoring Works" }]}
        />
        <HowItWorks />
        <ComparisonTable />

        <section className="bg-white py-16 md:py-24">
          <div className="container-xl">
            <Reveal>
              <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">Go deeper</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy max-w-xl">Explore how it works, step by step.</h2>
            </Reveal>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SUBPAGES.map((s) => (
                <Reveal key={s.href}>
                  <Link
                    href={s.href}
                    className="block h-full rounded-2xl border border-navy-100 p-7 hover:border-teal-300 hover:shadow-card transition-all"
                  >
                    <h3 className="font-display font-bold text-lg text-navy">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{s.body}</p>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-teal-600">
                      Learn more &rarr;
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
