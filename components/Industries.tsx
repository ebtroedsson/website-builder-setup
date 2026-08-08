import Link from "next/link";
import { Reveal } from "./Reveal";
import { INDUSTRIES } from "@/lib/content/industries";

export function Industries() {
  return (
    <section id="industries" className="bg-white py-20 md:py-28">
      <div className="container-xl">
        <Reveal>
          <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">Industries served</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-navy max-w-xl">
            Deep experience where cash flow gaps hurt most.
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES.slice(0, 8).map((ind) => (
            <Reveal key={ind.slug}>
              <Link
                href={`/industries/${ind.slug}`}
                className="block rounded-2xl border border-navy-100 p-6 text-center hover:border-teal-300 hover:shadow-card transition-all"
              >
                <span className="text-3xl">{ind.icon}</span>
                <h3 className="mt-3 font-display font-bold text-navy">{ind.name}</h3>
                <p className="mt-1 text-xs font-medium text-teal-600">{ind.monthlyLimit}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/industries" className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors">
            View all 12 industries we serve &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
