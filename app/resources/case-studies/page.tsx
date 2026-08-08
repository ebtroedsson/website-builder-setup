import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { CASE_STUDIES } from "@/lib/content/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real funding stories from trucking, staffing, construction, healthcare, manufacturing, and government contracting businesses we've helped fund.",
  alternates: { canonical: "/resources/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Resources"
          title="Real businesses. Real funding outcomes."
          subtitle="A look at how factoring solved specific cash flow problems for businesses across our core industries."
          breadcrumbs={[
            { href: "/resources", label: "Resources" },
            { href: "/resources/case-studies", label: "Case Studies" },
          ]}
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl">
            <div className="grid sm:grid-cols-2 gap-6">
              {CASE_STUDIES.map((c) => (
                <Reveal key={c.slug}>
                  <Link href={`/resources/case-studies/${c.slug}`} className="block h-full rounded-2xl border border-navy-100 p-7 hover:border-teal-300 hover:shadow-card transition-all">
                    <span className="inline-flex items-center rounded-full bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1">
                      {c.industry}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-bold text-navy leading-snug">{c.headline}</h2>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{c.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-4">
                      {c.results.slice(0, 2).map((r) => (
                        <div key={r.label}>
                          <p className="font-display font-bold text-teal-700">{r.value}</p>
                          <p className="text-xs text-muted">{r.label}</p>
                        </div>
                      ))}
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
