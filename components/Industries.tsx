import { Reveal } from "./Reveal";

const INDUSTRIES = [
  { icon: "🚛", name: "Freight & Trucking", limit: "Up to $500K/mo" },
  { icon: "👥", name: "Staffing Agencies", limit: "Up to $2M/mo" },
  { icon: "🏗️", name: "Construction", limit: "Up to $1M/mo" },
  { icon: "🏛️", name: "Government Contractors", limit: "Up to $5M/mo" },
  { icon: "⚙️", name: "Manufacturing", limit: "Up to $3M/mo" },
  { icon: "🏥", name: "Healthcare", limit: "Up to $1M/mo" },
  { icon: "🖥️", name: "IT Services", limit: "Up to $500K/mo" },
  { icon: "🌾", name: "Agriculture", limit: "Up to $2M/mo" },
];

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
          {INDUSTRIES.map((ind) => (
            <Reveal key={ind.name}>
              <div className="rounded-2xl border border-navy-100 p-6 text-center hover:border-teal-300 hover:shadow-card transition-all">
                <span className="text-3xl">{ind.icon}</span>
                <h3 className="mt-3 font-display font-bold text-navy">{ind.name}</h3>
                <p className="mt-1 text-xs font-medium text-teal-600">{ind.limit}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
