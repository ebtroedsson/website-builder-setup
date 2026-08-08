import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: "Real feedback from FactorNexa clients across trucking, staffing, construction, healthcare, manufacturing, and more.",
  alternates: { canonical: "/testimonials" },
};

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ industry?: string }> }) {
  const { industry } = await searchParams;

  const [testimonials, industryRows] = await Promise.all([
    prisma.testimonial.findMany({
      where: industry ? { industry } : undefined,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    }),
    prisma.testimonial.findMany({ distinct: ["industry"], select: { industry: true }, orderBy: { industry: "asc" } }),
  ]);

  const industries = industryRows.map((r) => r.industry);

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Testimonials"
          title="Businesses that stopped waiting to get paid."
          subtitle="Real feedback from FactorNexa clients, filterable by industry."
          breadcrumbs={[{ href: "/testimonials", label: "Testimonials" }]}
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/testimonials"
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  !industry ? "bg-navy text-white" : "bg-paper text-navy-700 hover:bg-navy-50"
                }`}
              >
                All Industries
              </Link>
              {industries.map((ind) => (
                <Link
                  key={ind}
                  href={`/testimonials?industry=${encodeURIComponent(ind)}`}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    industry === ind ? "bg-navy text-white" : "bg-paper text-navy-700 hover:bg-navy-50"
                  }`}
                >
                  {ind}
                </Link>
              ))}
            </div>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="h-full rounded-2xl border border-navy-100 p-6">
                  <div className="flex gap-0.5 text-amber-400" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} aria-hidden="true">
                        {i < t.rating ? "★" : "☆"}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-navy-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-4 text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-muted">
                    {t.title}, {t.company} &middot; {t.industry}
                  </p>
                </div>
              ))}
            </div>
            {testimonials.length === 0 && <p className="mt-10 text-muted">No testimonials for this industry yet.</p>}
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
