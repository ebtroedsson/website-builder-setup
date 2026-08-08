import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "You complete the work and issue an invoice",
    body: "Deliver the job or the service as usual and send your customer a standard invoice on your normal terms.",
  },
  {
    n: "02",
    title: "You sell that invoice to FactorNexa",
    body: "Upload the invoice through your secure portal. We verify it against the underlying work in minutes, not weeks.",
    badge: "5-minute submission",
  },
  {
    n: "03",
    title: "We advance 80–90% within 24 hours",
    body: "Funds land in your business bank account — no waiting on your customer's payment cycle.",
    badge: "Funded in 24 hrs",
  },
  {
    n: "04",
    title: "Your customer pays on their normal schedule",
    body: "They pay the invoice directly to FactorNexa on the terms you already agreed to. Nothing changes for them.",
  },
  {
    n: "05",
    title: "We release your reserve, minus our fee",
    body: "Once payment clears, we send you the remaining balance — the reserve — after our transparent factoring fee.",
    badge: "No hidden fees",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper py-20 md:py-28">
      <div className="container-xl">
        <Reveal>
          <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">How it works</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-navy max-w-xl">
            From invoice to cash in five simple steps.
          </h2>
        </Reveal>

        <div className="mt-14 divide-y divide-navy-100">
          {STEPS.map((step) => (
            <Reveal key={step.n}>
              <div className="grid sm:grid-cols-[auto,1fr] gap-4 sm:gap-10 py-8 items-start">
                <span className="font-display text-4xl sm:text-5xl font-bold text-navy-200">{step.n}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-muted leading-relaxed max-w-2xl">{step.body}</p>
                  {step.badge && (
                    <span className="mt-3 inline-flex items-center rounded-full bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1">
                      {step.badge}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
