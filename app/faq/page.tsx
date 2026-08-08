import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { FaqSearch } from "@/components/FaqSearch";
import { JsonLd } from "@/components/JsonLd";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Searchable answers to the most common invoice factoring questions — costs, terms, documents, and the client portal.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const faqs = await prisma.faqItem.findMany({ orderBy: [{ category: "asc" }, { sortOrder: "asc" }] });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <Navbar />
      <JsonLd data={faqJsonLd} />
      <main>
        <PageHero
          eyebrow="FAQ"
          title="Frequently asked questions."
          subtitle="Search or browse by category. Can't find your answer? A funding specialist can walk you through the specifics of your account."
          breadcrumbs={[{ href: "/faq", label: "FAQ" }]}
          compact
        />
        <section className="bg-paper py-16 md:py-24">
          <div className="container-xl max-w-3xl">
            <FaqSearch items={faqs} />
          </div>
        </section>
        <CTASection secondaryHref="/contact" secondaryLabel="Ask a Question" />
      </main>
      <Footer />
    </>
  );
}
