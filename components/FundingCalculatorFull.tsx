"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
  minLabel,
  maxLabel,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
  minLabel: string;
  maxLabel: string;
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <label htmlFor={id} className="text-sm font-medium text-navy-100">
          {label}
        </label>
        <span className="font-display font-bold text-teal-300 text-lg">{format(value)}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <div className="flex justify-between text-xs text-navy-400 mt-1">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

export function FundingCalculatorFull() {
  const [monthlyReceivables, setMonthlyReceivables] = useState(200_000);
  const [averageInvoice, setAverageInvoice] = useState(15_000);
  const [advanceRate, setAdvanceRate] = useState(88);
  const [feeRate, setFeeRate] = useState(2.5);

  const reservePct = 100 - advanceRate;

  const { cashToday, reserveAmount, fee, totalFundingCapacity, invoiceCount, ultimateReceive } = useMemo(() => {
    const cashToday = monthlyReceivables * (advanceRate / 100);
    const reserveAmount = monthlyReceivables * (reservePct / 100);
    const fee = monthlyReceivables * (feeRate / 100);
    const totalFundingCapacity = monthlyReceivables;
    const invoiceCount = averageInvoice > 0 ? Math.round(monthlyReceivables / averageInvoice) : 0;
    const ultimateReceive = monthlyReceivables - fee;
    return { cashToday, reserveAmount, fee, totalFundingCapacity, invoiceCount, ultimateReceive };
  }, [monthlyReceivables, averageInvoice, advanceRate, feeRate, reservePct]);

  return (
    <div className="rounded-2xl bg-navy-900 border border-white/10 p-6 sm:p-10">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-8">
          <Slider
            id="monthlyReceivables"
            label="Monthly Receivables"
            value={monthlyReceivables}
            min={10_000}
            max={2_000_000}
            step={5_000}
            format={currency}
            onChange={setMonthlyReceivables}
            minLabel="$10K"
            maxLabel="$2M"
          />
          <Slider
            id="averageInvoice"
            label="Average Invoice"
            value={averageInvoice}
            min={500}
            max={200_000}
            step={500}
            format={currency}
            onChange={setAverageInvoice}
            minLabel="$500"
            maxLabel="$200K"
          />
          <Slider
            id="advanceRate"
            label="Advance Rate"
            value={advanceRate}
            min={70}
            max={97}
            step={1}
            format={(n) => `${n}%`}
            onChange={setAdvanceRate}
            minLabel="70%"
            maxLabel="97%"
          />
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-sm font-medium text-navy-100">Reserve Percentage</span>
              <span className="font-display font-bold text-teal-300 text-lg">{reservePct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-navy-700 overflow-hidden">
              <div className="h-full bg-teal-500" style={{ width: `${reservePct}%` }} />
            </div>
            <p className="text-xs text-navy-400 mt-1">Automatically 100% minus your advance rate.</p>
          </div>
          <Slider
            id="feeRate"
            label="Factoring Fee"
            value={feeRate}
            min={1}
            max={5}
            step={0.1}
            format={(n) => `${n.toFixed(1)}%`}
            onChange={setFeeRate}
            minLabel="1%"
            maxLabel="5%"
          />
          <p className="text-xs text-navy-400">
            Modeling roughly {invoiceCount.toLocaleString()} invoice{invoiceCount === 1 ? "" : "s"}/month at this average invoice size.
          </p>
        </div>

        <div className="rounded-2xl bg-navy-950 border border-white/10 p-7">
          <div className="rounded-xl bg-teal-500 text-navy-900 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-900/70">Estimated cash today</p>
            <p className="font-display text-3xl font-extrabold mt-1">{currency(cashToday)}</p>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-navy-200">Reserve</dt>
              <dd className="font-medium text-white">{currency(reserveAmount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-navy-200">Estimated factoring fee</dt>
              <dd className="font-medium text-white">{currency(fee)}</dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-white/10">
              <dt className="text-navy-100 font-medium">Total funding capacity</dt>
              <dd className="font-display font-bold text-teal-300">{currency(totalFundingCapacity)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-navy-200">You ultimately receive (after fee)</dt>
              <dd className="font-medium text-white">{currency(ultimateReceive)}</dd>
            </div>
          </dl>

          <p className="mt-5 text-xs text-navy-400 leading-relaxed">
            Estimate only. Actual advance rates and fees depend on your industry, customer credit, and invoice terms
            and are confirmed during underwriting.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <Link
              href="/qualification-wizard"
              className="flex-1 inline-flex items-center justify-center rounded-full bg-white text-navy-900 font-semibold px-6 py-3 hover:bg-teal-50 transition-colors"
            >
              Check My Eligibility
            </Link>
            <Link
              href="/apply"
              className="flex-1 inline-flex items-center justify-center rounded-full border border-white/25 text-white font-semibold px-6 py-3 hover:bg-white/10 transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
