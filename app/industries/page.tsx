import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { INDUSTRIES } from "@/lib/content/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "FactorNexa serves trucking, staffing, healthcare, manufacturing, wholesale, government contractors, construction, security, janitorial, oil & gas, technology consultants, and professional services.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesIndexPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Industries served"
          title="Deep experience where cash flow gaps hurt most."
          subtitle="Every industry factors invoices a little differently. We match you with a program and a partner who already understands yours."
          breadcrumbs={[{ href: "/industries", label: "Industries" }]}
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {INDUSTRIES.map((ind) => (
                <Reveal key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="block h-full rounded-2xl border border-navy-100 p-7 hover:border-teal-300 hover:shadow-card transition-all"
                  >
                    <span className="text-3xl">{ind.icon}</span>
                    <h3 className="mt-4 font-display font-bold text-lg text-navy">{ind.name}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{ind.subheadline}</p>
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="font-semibold text-teal-600">{ind.monthlyLimit}</span>
                      <span className="font-semibold text-navy-700">{ind.advanceRate} advance</span>
                    </div>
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
