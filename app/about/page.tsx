import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About FactorNexa",
  description:
    "FactorNexa is an invoice factoring brokerage built to get growing B2B businesses paid fast, without new debt. Learn who we are and how we work.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { title: "Transparent, always", body: "No hidden fees, no fine-print surprises. Every quote shows the advance rate, fee, and reserve in plain numbers." },
  { title: "Fast by design", body: "Our process is built around speed — most applicants are funded within 24 to 48 hours of a complete application." },
  { title: "Educators first", body: "We'd rather you understand factoring fully and choose it deliberately than sign something you don't understand." },
  { title: "Partners, not just a vendor", body: "Our funding specialists stay with your account, not just your application." },
];

const STATS = [
  { value: "$2.4B+", label: "Funded through our partner network" },
  { value: "4,200+", label: "Businesses served" },
  { value: "24 hrs", label: "Average time to first funding" },
  { value: "12", label: "Industries with dedicated programs" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="About FactorNexa"
          title="We built the factoring broker we wished existed."
          subtitle="FactorNexa connects growing B2B businesses with the right factoring partner — fast, transparent, and matched to your industry, not a one-size-fits-all rate sheet."
          breadcrumbs={[{ href: "/about", label: "About Us" }]}
        />

        <section className="bg-white py-16 md:py-24">
          <div className="container-xl max-w-3xl">
            <Reveal>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy">Why we started FactorNexa</h2>
              <div className="mt-6 space-y-5 text-muted leading-relaxed">
                <p>
                  Most business owners discover invoice factoring at the worst possible moment — mid cash-flow crisis,
                  comparing confusing quotes from unfamiliar companies under time pressure. We started FactorNexa to
                  change that: a brokerage that explains factoring clearly, matches businesses to the right funding
                  partner for their industry, and moves fast enough that a cash crunch never has to become a crisis.
                </p>
                <p>
                  As a brokerage, we work with a network of vetted factoring companies rather than underwriting every
                  deal ourselves — which means we can match your specific industry, customer concentration, and risk
                  profile to the partner best equipped to fund it, instead of forcing every applicant through a single
                  rigid program.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-navy-900 py-16 md:py-24">
          <div className="container-xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STATS.map((s) => (
                <Reveal key={s.label}>
                  <div className="text-center">
                    <p className="font-display text-3xl md:text-4xl font-extrabold text-teal-300">{s.value}</p>
                    <p className="mt-2 text-sm text-navy-200">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-24">
          <div className="container-xl">
            <Reveal>
              <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">What we stand for</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy max-w-xl">Our operating principles</h2>
            </Reveal>
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {VALUES.map((v) => (
                <Reveal key={v.title}>
                  <div className="h-full rounded-2xl bg-white border border-navy-100 p-7 hover:shadow-card transition-shadow">
                    <h3 className="font-display font-bold text-lg text-navy">{v.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{v.body}</p>
                  </div>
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
