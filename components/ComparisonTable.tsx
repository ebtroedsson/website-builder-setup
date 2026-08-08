import { Reveal } from "./Reveal";

const ROWS: [string, string, string, string, string][] = [
  ["Time to funding", "24–48 hours", "2–8 weeks", "1–3 days", "1–3 days"],
  ["Credit requirement", "Customer's credit", "Strong personal + business", "Fair to good", "Poor to fair"],
  ["Adds debt?", "No", "Yes", "Yes", "Yes"],
  ["Scales with revenue?", "Yes, automatically", "No, fixed limit", "No, fixed limit", "Sometimes"],
  ["Collateral required?", "Invoices only", "Often required", "Personal guarantee", "Future receivables"],
  ["Effective cost", "1–5% per invoice", "6–12% APR", "18–29% APR", "40–150%+ APR"],
  ["Collections included?", "Yes", "No", "No", "No"],
];

const COLS = ["FactorNexa", "Bank Loan / SBA", "Business Credit Card", "Merchant Cash Advance"];

export function ComparisonTable() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="container-xl">
        <Reveal>
          <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">The comparison</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-navy max-w-xl">
            How factoring stacks up.
          </h2>
        </Reveal>

        <Reveal className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white">
            <table className="w-full text-sm min-w-[720px]">
              <thead>
                <tr className="border-b border-navy-100">
                  <th className="text-left font-semibold text-navy p-4 w-48">&nbsp;</th>
                  {COLS.map((col, i) => (
                    <th
                      key={col}
                      className={`text-left p-4 font-display font-bold ${
                        i === 0 ? "bg-teal-50 text-teal-800 rounded-t-xl" : "text-navy-700"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, ri) => (
                  <tr key={row[0]} className={ri !== ROWS.length - 1 ? "border-b border-navy-50" : ""}>
                    <td className="p-4 font-medium text-muted">{row[0]}</td>
                    {row.slice(1).map((cell, ci) => (
                      <td
                        key={ci}
                        className={`p-4 ${ci === 0 ? "bg-teal-50/60 text-teal-900 font-semibold" : "text-navy-700"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
