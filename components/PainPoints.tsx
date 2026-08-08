import { Reveal } from "./Reveal";

const POINTS = [
  {
    icon: "⏳",
    title: "Net-30, 60, even 90-day terms",
    body: "Your customers take months to pay while your payroll, fuel, and materials bills are due every week.",
  },
  {
    icon: "🏦",
    title: "Banks keep saying no",
    body: "Thin credit history or a few lean months and traditional lenders close the door — even to profitable companies.",
  },
  {
    icon: "📉",
    title: "Growth stalls out",
    body: "You have the contracts and the demand, but not the cash on hand to take the next job or the next client.",
  },
  {
    icon: "😰",
    title: "Payroll anxiety",
    body: "Making payroll shouldn't depend on whether a customer's accounts payable team gets around to you this week.",
  },
];

export function PainPoints() {
  return (
    <section className="bg-navy-900 py-20 md:py-28">
      <div className="container-xl">
        <Reveal>
          <p className="text-teal-400 font-mono text-sm tracking-widest uppercase">The cash flow gap</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-white max-w-xl">
            Sound familiar?
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} className={`delay-${i}`}>
              <div className="h-full rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/[0.08] transition-colors">
                <span className="text-3xl">{p.icon}</span>
                <h3 className="mt-4 font-display font-bold text-lg text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-navy-200 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
