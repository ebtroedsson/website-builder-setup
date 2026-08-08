import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Advantages } from "@/components/Advantages";
import { ComparisonTable } from "@/components/ComparisonTable";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Benefits of Invoice Factoring",
  description:
    "Why growing B2B businesses choose invoice factoring over bank loans, lines of credit, and merchant cash advances — no debt, approval based on customer credit, and funding that scales with revenue.",
  alternates: { canonical: "/how-it-works/benefits" },
};

export default function BenefitsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="How it works"
          title="Built for businesses the banks overlook."
          subtitle="Factoring solves the specific problem growing B2B companies face: work is done, invoices are out, but cash isn't in the bank yet. Here's why it's often the better tool."
          breadcrumbs={[
            { href: "/how-it-works", label: "How It Works" },
            { href: "/how-it-works/benefits", label: "Benefits" },
          ]}
          compact
        />
        <Advantages />
        <ComparisonTable />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
