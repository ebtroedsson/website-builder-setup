import { Reveal } from "./Reveal";

const ADVANTAGES = [
  { icon: "📊", title: "No debt on your balance sheet", body: "Factoring sells an asset you already own — it's not a loan, so it doesn't add liabilities." },
  { icon: "✅", title: "Approval based on your customers", body: "Underwriting looks at your customers' credit, not yours — a lifeline for newer or credit-challenged businesses." },
  { icon: "📈", title: "Scales with revenue automatically", body: "Your funding line grows as your invoice volume grows — no renegotiating a credit limit." },
  { icon: "🧩", title: "No equity dilution", body: "Keep 100% ownership. You're financing invoices, not giving away a piece of your company." },
  { icon: "⚡", title: "Same-day to 24-hour funding", body: "Once approved, new invoices typically fund within hours, not the weeks a bank loan takes." },
  { icon: "🗂️", title: "Built-in collections management", body: "We handle invoice tracking and follow-up, freeing your team from chasing payments." },
];

export function Advantages() {
  return (
    <section id="advantages" className="bg-white py-20 md:py-28">
      <div className="container-xl">
        <Reveal>
          <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">Why factor</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-navy max-w-xl">
            Built for businesses the banks overlook.
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((a) => (
            <Reveal key={a.title}>
              <div className="h-full rounded-2xl border border-navy-100 p-7 hover:shadow-card transition-shadow">
                <span className="text-3xl">{a.icon}</span>
                <h3 className="mt-4 font-display font-bold text-lg text-navy">{a.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
