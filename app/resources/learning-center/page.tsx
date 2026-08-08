import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { LEARNING_CENTER } from "@/lib/content/learningCenter";

export const metadata: Metadata = {
  title: "Learning Center",
  description:
    "Learn how invoice factoring works, what it costs, how it compares to bank loans and MCAs, and how to qualify — in plain English.",
  alternates: { canonical: "/resources/learning-center" },
};

export default function LearningCenterPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Resources"
          title="The FactorNexa Learning Center"
          subtitle="Straightforward answers to the questions we hear most, from what factoring is to how to improve your approval odds."
          breadcrumbs={[
            { href: "/resources", label: "Resources" },
            { href: "/resources/learning-center", label: "Learning Center" },
          ]}
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LEARNING_CENTER.map((a) => (
                <Reveal key={a.slug}>
                  <Link
                    href={`/resources/learning-center/${a.slug}`}
                    className="block h-full rounded-2xl border border-navy-100 p-6 hover:border-teal-300 hover:shadow-card transition-all"
                  >
                    <h2 className="font-display font-bold text-navy">{a.title}</h2>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{a.dek}</p>
                    <p className="mt-4 text-xs font-semibold text-teal-600">{a.readMinutes} min read</p>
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
