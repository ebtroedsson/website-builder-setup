"use client";

import { useMemo, useState } from "react";
import { Reveal } from "./Reveal";

function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function Calculator() {
  const [amount, setAmount] = useState(50000);
  const [advanceRate, setAdvanceRate] = useState(85);
  const [feeRate, setFeeRate] = useState(2.5);

  const { advanceToday, fee, reserve, ultimateReceive } = useMemo(() => {
    const advanceToday = amount * (advanceRate / 100);
    const fee = amount * (feeRate / 100);
    const reserve = amount - advanceToday;
    const ultimateReceive = advanceToday + reserve - fee;
    return { advanceToday, fee, reserve, ultimateReceive };
  }, [amount, advanceRate, feeRate]);

  return (
    <section id="calculator" className="bg-navy-900 py-20 md:py-28">
      <div className="container-xl">
        <Reveal>
          <p className="text-teal-400 font-mono text-sm tracking-widest uppercase">Live calculator</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-white max-w-xl">
            See your cash today.
          </h2>
          <p className="mt-3 text-navy-200 max-w-xl">
            Drag the sliders to model your own invoice. Numbers update instantly — no signup required.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-7 space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <label htmlFor="amount" className="text-sm font-medium text-navy-100">Invoice Amount</label>
                  <span className="font-display font-bold text-teal-300 text-lg">{currency(amount)}</span>
                </div>
                <input
                  id="amount"
                  type="range"
                  min={5000}
                  max={500000}
                  step={1000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
                <div className="flex justify-between text-xs text-navy-400 mt-1">
                  <span>$5K</span>
                  <span>$500K</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <label htmlFor="advance" className="text-sm font-medium text-navy-100">Advance Rate</label>
                  <span className="font-display font-bold text-teal-300 text-lg">{advanceRate}%</span>
                </div>
                <input
                  id="advance"
                  type="range"
                  min={70}
                  max={95}
                  step={1}
                  value={advanceRate}
                  onChange={(e) => setAdvanceRate(Number(e.target.value))}
                />
                <div className="flex justify-between text-xs text-navy-400 mt-1">
                  <span>70%</span>
                  <span>95%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <label htmlFor="fee" className="text-sm font-medium text-navy-100">Factoring Fee Rate</label>
                  <span className="font-display font-bold text-teal-300 text-lg">{feeRate.toFixed(1)}%</span>
                </div>
                <input
                  id="fee"
                  type="range"
                  min={1}
                  max={5}
                  step={0.1}
                  value={feeRate}
                  onChange={(e) => setFeeRate(Number(e.target.value))}
                />
                <div className="flex justify-between text-xs text-navy-400 mt-1">
                  <span>1%</span>
                  <span>5%</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-950 border border-white/10 p-7">
              <div className="rounded-xl bg-teal-500 text-navy-900 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-navy-900/70">You receive today</p>
                <p className="font-display text-3xl font-extrabold mt-1">{currency(advanceToday)}</p>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-navy-200">Total factoring fee</dt>
                  <dd className="font-medium text-white">{currency(fee)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-navy-200">Reserve (released on payment)</dt>
                  <dd className="font-medium text-white">{currency(reserve)}</dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-white/10">
                  <dt className="text-navy-100 font-medium">You ultimately receive</dt>
                  <dd className="font-display font-bold text-teal-300">{currency(ultimateReceive)}</dd>
                </div>
              </dl>

              <p className="mt-5 text-xs text-navy-400 leading-relaxed">
                Estimate only. Actual advance rates and fees depend on your industry, customer credit, and invoice
                terms and are confirmed during underwriting.
              </p>

              <a
                href="#apply"
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white text-navy-900 font-semibold px-6 py-3 hover:bg-teal-50 transition-colors"
              >
                Get My Free Quote &rarr;
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
