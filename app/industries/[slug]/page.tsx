import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { INDUSTRIES, getIndustryBySlug } from "@/lib/content/industries";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const testimonials = await prisma.testimonial.findMany({
    where: { industry: industry.name },
    orderBy: { featured: "desc" },
    take: 3,
  });

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${industry.name} Invoice Factoring`,
    provider: { "@type": "FinancialService", name: "FactorNexa", url: SITE_URL },
    areaServed: "US",
    description: industry.metaDescription,
  };

  return (
    <>
      <Navbar />
      <JsonLd data={serviceJsonLd} />
      <main>
        <PageHero
          eyebrow={`${industry.icon}  ${industry.name} Factoring`}
          title={industry.headline}
          subtitle={industry.subheadline}
          breadcrumbs={[
            { href: "/industries", label: "Industries" },
            { href: `/industries/${industry.slug}`, label: industry.name },
          ]}
        >
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/qualification-wizard"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-semibold text-navy-900 hover:bg-teal-400 transition-colors shadow-lift"
            >
              Check My Eligibility <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Talk to a Specialist
            </Link>
          </div>
        </PageHero>

        <section className="bg-navy-800 border-y border-navy-700 py-6">
          <div className="container-xl grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-display text-xl md:text-2xl font-bold text-teal-300">{industry.monthlyLimit}</p>
              <p className="text-xs text-navy-200 mt-1">Facility size</p>
            </div>
            <div>
              <p className="font-display text-xl md:text-2xl font-bold text-teal-300">{industry.advanceRate}</p>
              <p className="text-xs text-navy-200 mt-1">Advance rate</p>
            </div>
            <div>
              <p className="font-display text-xl md:text-2xl font-bold text-teal-300">{industry.feeRange}</p>
              <p className="text-xs text-navy-200 mt-1">Fee range</p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="container-xl">
            <Reveal>
              <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">The challenge</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy max-w-xl">
                Why {industry.name.toLowerCase()} companies turn to factoring.
              </h2>
            </Reveal>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {industry.painPoints.map((p) => (
                <Reveal key={p}>
                  <div className="h-full rounded-2xl bg-paper p-6">
                    <p className="text-sm text-navy-700 leading-relaxed">{p}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-24">
          <div className="container-xl">
            <Reveal>
              <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">Built for you</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy max-w-xl">
                How FactorNexa works for {industry.name.toLowerCase()}.
              </h2>
            </Reveal>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industry.benefits.map((b) => (
                <Reveal key={b.title}>
                  <div className="h-full rounded-2xl bg-white border border-navy-100 p-7 hover:shadow-card transition-shadow">
                    <h3 className="font-display font-bold text-lg text-navy">{b.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{b.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="container-xl grid md:grid-cols-2 gap-14">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-navy">Who we fund</h2>
              <ul className="mt-5 space-y-3">
                {industry.useCases.map((u) => (
                  <li key={u} className="flex items-center gap-3 text-navy-700">
                    <span className="text-teal-600">✓</span> {u}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-navy">Documents to get started</h2>
              <ul className="mt-5 space-y-3">
                {industry.documentsNeeded.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-navy-700">
                    <span className="text-teal-600">📄</span> {d}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl bg-teal-50 p-5">
                <p className="font-display text-2xl font-bold text-teal-800">{industry.stat.value}</p>
                <p className="text-sm text-teal-700 mt-1">{industry.stat.label}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="bg-navy-900 py-16 md:py-24">
            <div className="container-xl">
              <Reveal>
                <p className="text-teal-400 font-mono text-sm tracking-widest uppercase">What clients say</p>
                <h2 className="mt-3 font-display text-3xl font-bold text-white max-w-xl">
                  {industry.name} businesses we&apos;ve funded.
                </h2>
              </Reveal>
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((t) => (
                  <Reveal key={t.id}>
                    <div className="h-full rounded-2xl bg-white/5 border border-white/10 p-6">
                      <p className="text-sm text-navy-100 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                      <p className="mt-4 text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-navy-300">
                        {t.title}, {t.company}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <CTASection
          title={`Ready to see what your ${industry.name.toLowerCase()} invoices are worth today?`}
        />
      </main>
      <Footer />
    </>
  );
}
