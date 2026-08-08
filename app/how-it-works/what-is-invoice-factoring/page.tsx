import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ArticleBody } from "@/components/ArticleBody";
import { CTASection } from "@/components/CTASection";
import { getArticleBySlug } from "@/lib/content/learningCenter";

const article = getArticleBySlug("what-is-invoice-factoring")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.metaDescription,
  alternates: { canonical: "/how-it-works/what-is-invoice-factoring" },
};

export default function WhatIsInvoiceFactoringPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="How it works"
          title={article.title}
          subtitle={article.dek}
          breadcrumbs={[
            { href: "/how-it-works", label: "How It Works" },
            { href: "/how-it-works/what-is-invoice-factoring", label: "What Is Invoice Factoring?" },
          ]}
          compact
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl max-w-3xl">
            <ArticleBody sections={article.sections} />
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
