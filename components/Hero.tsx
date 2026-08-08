export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-navy-900">
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-teal-700/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-navy-600/40 blur-3xl" />
      </div>

      <div className="container-xl relative grid md:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-medium text-teal-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
            </span>
            Working capital for growing businesses
          </div>

          <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-white">
            Stop <span className="italic text-teal-300">waiting</span> 60 days to get paid.
          </h1>

          <p className="mt-6 text-lg text-navy-100 max-w-lg leading-relaxed">
            FactorNexa advances up to 90% of your invoice value within 24 hours — no new debt, no credit check on
            you, no monthly minimums. Your customers pay on their schedule; you get paid on yours.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-semibold text-navy-900 hover:bg-teal-400 transition-colors shadow-lift"
            >
              Apply in 5 Minutes <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl bg-white text-ink shadow-lift p-6 max-w-sm ml-auto rotate-1">
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="font-mono">INV-2921</span>
              <span className="font-mono text-red-500">Due in 47 days</span>
            </div>
            <div className="mt-3">
              <p className="text-sm text-muted">Northline Freight LLC</p>
              <p className="font-display text-3xl font-bold text-navy">$48,200.00</p>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1">
                90% Advance &middot; $43,380
              </span>
              <span className="inline-flex items-center rounded-full bg-navy-50 text-navy-700 text-xs font-semibold px-3 py-1">
                Funded
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-teal-500 text-navy-900 shadow-lift p-5 max-w-xs mt-6 -rotate-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-900/70">Turnaround</p>
            <p className="font-display text-xl font-bold mt-1">Approval in hours. Money in 24 hrs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
