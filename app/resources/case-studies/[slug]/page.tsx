import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/content/caseStudies";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return {
    title: `${study.company} Case Study`,
    description: study.summary,
    alternates: { canonical: `/resources/case-studies/${study.slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={study.industry}
          title={study.headline}
          subtitle={study.summary}
          breadcrumbs={[
            { href: "/resources", label: "Resources" },
            { href: "/resources/case-studies", label: "Case Studies" },
            { href: `/resources/case-studies/${study.slug}`, label: study.company },
          ]}
          compact
        />

        <section className="bg-navy-800 border-y border-navy-700 py-8">
          <div className="container-xl grid grid-cols-3 gap-4 text-center">
            {study.results.map((r) => (
              <div key={r.label}>
                <p className="font-display text-xl md:text-2xl font-bold text-teal-300">{r.value}</p>
                <p className="text-xs text-navy-200 mt-1">{r.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="container-xl grid md:grid-cols-2 gap-14 max-w-4xl mx-auto">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">The challenge</h2>
              <ul className="mt-4 space-y-3">
                {study.challenge.map((c) => (
                  <li key={c} className="text-sm text-muted leading-relaxed flex gap-2">
                    <span className="text-navy-300 mt-0.5">—</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy">The solution</h2>
              <ul className="mt-4 space-y-3">
                {study.solution.map((s) => (
                  <li key={s} className="text-sm text-muted leading-relaxed flex gap-2">
                    <span className="text-teal-600 mt-0.5">✓</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-20">
          <div className="container-xl max-w-3xl">
            <blockquote className="rounded-2xl bg-white border border-navy-100 p-8">
              <p className="font-display text-xl text-navy leading-relaxed">&ldquo;{study.quote.text}&rdquo;</p>
              <footer className="mt-4 text-sm text-muted">
                — {study.quote.name}, {study.quote.title}
              </footer>
            </blockquote>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
