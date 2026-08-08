import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ArticleBody } from "@/components/ArticleBody";
import { CTASection } from "@/components/CTASection";
import { PrintButton } from "@/components/PrintButton";
import { GUIDES, getGuideBySlug } from "@/lib/content/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/resources/guides/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Guides & Downloads"
          title={guide.title}
          subtitle={guide.description}
          breadcrumbs={[
            { href: "/resources", label: "Resources" },
            { href: `/resources/guides/${guide.slug}`, label: guide.title },
          ]}
          compact
        />
        <section className="bg-white py-16 md:py-24 print:py-4">
          <div className="container-xl max-w-3xl">
            <div className="flex justify-end mb-6 print:hidden">
              <PrintButton />
            </div>
            {guide.type === "checklist" ? (
              <ul className="space-y-3">
                {guide.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-paper p-4">
                    <span className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-teal-500" aria-hidden="true" />
                    <span className="text-sm text-navy-700">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <ArticleBody sections={guide.sections} />
            )}
          </div>
        </section>
        <div className="print:hidden">
          <CTASection />
        </div>
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}

