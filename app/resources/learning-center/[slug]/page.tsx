import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ArticleBody } from "@/components/ArticleBody";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { LEARNING_CENTER, getArticleBySlug } from "@/lib/content/learningCenter";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return LEARNING_CENTER.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: `/resources/learning-center/${article.slug}` },
  };
}

export default async function LearningArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = LEARNING_CENTER.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    url: `${SITE_URL}/resources/learning-center/${article.slug}`,
    publisher: { "@type": "Organization", name: "FactorNexa" },
  };

  return (
    <>
      <Navbar />
      <JsonLd data={articleJsonLd} />
      <main>
        <PageHero
          eyebrow="Learning Center"
          title={article.title}
          subtitle={article.dek}
          breadcrumbs={[
            { href: "/resources", label: "Resources" },
            { href: "/resources/learning-center", label: "Learning Center" },
            { href: `/resources/learning-center/${article.slug}`, label: article.title },
          ]}
          compact
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{article.readMinutes} min read</p>
            <div className="mt-6">
              <ArticleBody sections={article.sections} />
            </div>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-20">
          <div className="container-xl">
            <h2 className="font-display text-xl font-bold text-navy">Keep reading</h2>
            <div className="mt-6 grid sm:grid-cols-3 gap-5">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  href={`/resources/learning-center/${a.slug}`}
                  className="block rounded-xl bg-white border border-navy-100 p-5 hover:border-teal-300 transition-colors"
                >
                  <p className="font-display font-bold text-navy text-sm">{a.title}</p>
                  <p className="mt-1 text-xs text-muted">{a.readMinutes} min read</p>
                </Link>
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
