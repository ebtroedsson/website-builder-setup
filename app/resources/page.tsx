import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { LEARNING_CENTER } from "@/lib/content/learningCenter";
import { BLOG_POSTS } from "@/lib/content/blog";
import { CASE_STUDIES } from "@/lib/content/caseStudies";
import { GUIDES } from "@/lib/content/guides";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides, checklists, the FactorNexa Learning Center, blog, and case studies — everything you need to understand and evaluate invoice factoring.",
  alternates: { canonical: "/resources" },
};

const HUBS = [
  {
    href: "/resources/learning-center",
    title: "Learning Center",
    body: `${LEARNING_CENTER.length} in-depth articles covering how factoring works, costs, comparisons, and qualification.`,
    icon: "📚",
  },
  {
    href: "/resources/blog",
    title: "Blog",
    body: `${BLOG_POSTS.length} articles on cash flow, working capital, and industry-specific finance topics.`,
    icon: "✍️",
  },
  {
    href: "/resources/case-studies",
    title: "Case Studies",
    body: `${CASE_STUDIES.length} real-world funding stories across trucking, staffing, construction, and more.`,
    icon: "📈",
  },
];

const TYPE_LABEL: Record<string, string> = { checklist: "Checklist", guide: "Guide", whitepaper: "White Paper" };

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Resources"
          title="Everything you need to evaluate factoring with confidence."
          subtitle="Guides, checklists, deep-dive articles, and real funding stories — no sales pressure, just the information to make a good decision."
          breadcrumbs={[{ href: "/resources", label: "Resources" }]}
        />

        <section className="bg-white py-16 md:py-20">
          <div className="container-xl">
            <div className="grid md:grid-cols-3 gap-6">
              {HUBS.map((h) => (
                <Reveal key={h.href}>
                  <Link href={h.href} className="block h-full rounded-2xl border border-navy-100 p-7 hover:border-teal-300 hover:shadow-card transition-all">
                    <span className="text-3xl">{h.icon}</span>
                    <h2 className="mt-4 font-display text-xl font-bold text-navy">{h.title}</h2>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{h.body}</p>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-teal-600">Browse &rarr;</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-24">
          <div className="container-xl">
            <Reveal>
              <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">Downloadable</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy max-w-xl">Guides &amp; checklists</h2>
              <p className="mt-3 text-muted max-w-xl">
                Free to read online and print — no email gate. Bookmark the ones you&apos;ll want when you apply.
              </p>
            </Reveal>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GUIDES.map((g) => (
                <Reveal key={g.slug}>
                  <Link
                    href={`/resources/guides/${g.slug}`}
                    className="block h-full rounded-2xl bg-white border border-navy-100 p-6 hover:border-teal-300 hover:shadow-card transition-all"
                  >
                    <span className="inline-flex items-center rounded-full bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1">
                      {TYPE_LABEL[g.type]}
                    </span>
                    <h3 className="mt-3 font-display font-bold text-navy">{g.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{g.description}</p>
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
