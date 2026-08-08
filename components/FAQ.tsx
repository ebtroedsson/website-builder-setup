"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "Is invoice factoring a loan?",
    a: "No. Factoring is the sale of an asset — your unpaid invoice — at a discount for immediate cash. Because you're selling a receivable rather than borrowing, it doesn't create debt or interest expense on your books.",
  },
  {
    q: "What if my customer doesn't pay?",
    a: "Most facilities are non-recourse or partial-recourse depending on your customer's credit profile — we'll walk you through the specifics for your account during underwriting so there are no surprises.",
  },
  {
    q: "Will my customers know I'm using a factoring company?",
    a: "Typically yes — your customer pays the factor directly, which is standard practice across freight, staffing, construction, and similar B2B industries. Non-notification options exist in some cases.",
  },
  {
    q: "How quickly can I get set up?",
    a: "Most businesses are approved and funding their first invoice within 24-48 hours of submitting a complete application and required documents.",
  },
  {
    q: "Is there a minimum or maximum I can factor?",
    a: "Facilities typically start around $10,000/month and scale up to several million, depending on your industry and customer credit quality.",
  },
  {
    q: "My business is new. Can I still qualify?",
    a: "Often, yes. Because approval leans heavily on your customers' creditworthiness rather than your business's credit history, factoring is accessible to newer companies that banks would decline.",
  },
  {
    q: "What documents do I need to apply?",
    a: "Typically: an accounts receivable aging report, a sample invoice, your certificate of incorporation, a voided check, and a recent bank statement. You can upload all of these securely in your client portal after applying.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper py-20 md:py-28">
      <div className="container-xl max-w-3xl">
        <Reveal>
          <p className="text-teal-600 font-mono text-sm tracking-widest uppercase">FAQ</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-navy">Common questions</h2>
        </Reveal>

        <div className="mt-10 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white overflow-hidden">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-semibold text-navy">{item.q}</span>
                  <span
                    className={`shrink-0 text-teal-600 text-xl leading-none transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-muted leading-relaxed">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
