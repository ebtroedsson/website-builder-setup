import Link from "next/link";

export function CTASection({
  title = "Ready to see what your invoices are worth today?",
  subtitle = "Get a free, no-obligation quote in minutes — no credit pull on your business required.",
  primaryHref = "/apply",
  primaryLabel = "Apply Now",
  secondaryHref = "/qualification-wizard",
  secondaryLabel = "Check My Eligibility",
}: {
  title?: string;
  subtitle?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="bg-navy-900 py-16 md:py-20">
      <div className="container-xl text-center">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white max-w-2xl mx-auto">{title}</h2>
        <p className="mt-3 text-navy-200 max-w-xl mx-auto">{subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-semibold text-navy-900 hover:bg-teal-400 transition-colors shadow-lift"
          >
            {primaryLabel} <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
