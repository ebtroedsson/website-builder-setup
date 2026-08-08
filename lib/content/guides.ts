export interface ChecklistGuide {
  slug: string;
  title: string;
  description: string;
  type: "checklist";
  items: string[];
}

export interface ReadGuide {
  slug: string;
  title: string;
  description: string;
  type: "guide" | "whitepaper";
  sections: { heading: string; paragraphs: string[] }[];
}

export type Guide = ChecklistGuide | ReadGuide;

export const GUIDES: Guide[] = [
  {
    slug: "funding-checklist",
    title: "The Funding Readiness Checklist",
    description: "Everything to confirm before you apply so your application moves straight to approval.",
    type: "checklist",
    items: [
      "Know your total monthly invoice volume (last 3 months)",
      "Identify your top 5 customers and estimate their credit quality",
      "Confirm no existing lien or prior assignment on the invoices you want to factor",
      "Have your AR aging report ready and current",
      "Know your typical payment terms (Net 15/30/45/60/90)",
      "Decide how much funding you actually need — not the maximum you could ask for",
      "Confirm you're a legally registered business entity",
      "Flag any existing bank loan, line of credit, or MCA balance to disclose upfront",
    ],
  },
  {
    slug: "required-documents-checklist",
    title: "Required Documents Checklist",
    description: "The exact documents to have ready before you start an application.",
    type: "checklist",
    items: [
      "Accounts receivable aging report",
      "One sample invoice with supporting proof (PO, rate confirmation, signed timesheet, or BOL)",
      "Certificate of incorporation / business formation documents",
      "Voided business bank check",
      "2-3 months of recent business bank statements",
      "Government contractors: SAM.gov registration and Assignment of Claims documentation",
      "Construction: most recent approved pay application",
      "Healthcare: payer remittance advice / EOB sample",
    ],
  },
  {
    slug: "complete-factoring-guide",
    title: "The Complete Guide to Invoice Factoring",
    description: "A start-to-finish walkthrough of factoring — how it works, what it costs, and how to choose a partner.",
    type: "guide",
    sections: [
      {
        heading: "What factoring solves",
        paragraphs: [
          "Invoice factoring exists to close one specific gap: the time between doing billable work and actually being paid for it. For B2B companies with net-30 to net-90 customers, that gap can be the difference between taking the next contract and turning it down.",
        ],
      },
      {
        heading: "How the mechanics work",
        paragraphs: [
          "You submit a completed, verifiable invoice. The factor advances a percentage of its face value — usually 70-97% depending on industry and customer credit — within 24 hours. When your customer pays, the factor releases the remaining reserve, minus its fee.",
        ],
      },
      {
        heading: "Choosing a factoring partner",
        paragraphs: [
          "Look past the headline advance rate. Ask about fee structure (flat vs. tiered), contract length, monthly minimums, recourse vs. non-recourse terms, and how quickly they actually fund once an invoice is verified — the fine print is where facilities differ most.",
        ],
      },
    ],
  },
  {
    slug: "cash-flow-management-guide",
    title: "The Business Owner's Cash Flow Management Guide",
    description: "Practical habits and tools for staying ahead of cash flow gaps before they become emergencies.",
    type: "guide",
    sections: [
      {
        heading: "Forecast before you need to",
        paragraphs: [
          "A rolling 13-week cash flow forecast, updated weekly, is the single highest-leverage habit for catching a gap weeks before it becomes urgent.",
        ],
      },
      {
        heading: "Separate profit from cash",
        paragraphs: [
          "A profitable month on your P&L can still be a negative cash month if receivables are slow. Track both numbers separately, every month, without exception.",
        ],
      },
      {
        heading: "Build funding relationships before you need them",
        paragraphs: [
          "Whether it's a bank line, a factoring facility, or both, the best time to set up financing is before an urgent need forces a rushed decision.",
        ],
      },
    ],
  },
  {
    slug: "invoice-factoring-glossary",
    title: "Invoice Factoring Glossary",
    description: "Every factoring term you'll encounter, defined in plain English.",
    type: "guide",
    sections: [
      {
        heading: "Core terms",
        paragraphs: [
          "Advance Rate: the percentage of an invoice's face value paid to you upfront, typically 70-97%.",
          "Reserve: the remaining balance held by the factor until your customer pays, then released to you minus the fee.",
          "Factoring Fee: the discount charged by the factor, usually quoted as a percentage of invoice face value.",
          "Notification Factoring: your customer pays the factor directly, the most common structure.",
          "Non-Notification Factoring: your customer is unaware and continues paying you, who then remits to the factor.",
        ],
      },
      {
        heading: "Risk & structure terms",
        paragraphs: [
          "Recourse: you're responsible for buying back an invoice your customer doesn't pay.",
          "Non-Recourse: the factor absorbs the loss if your customer becomes insolvent (with limitations).",
          "Concentration: the share of your total receivables tied to a single customer.",
          "Assignment of Claims Act: the federal law governing how government receivables can be factored.",
          "DSO (Days Sales Outstanding): the average number of days it takes to collect payment after a sale.",
        ],
      },
    ],
  },
  {
    slug: "b2b-financing-landscape-whitepaper",
    title: "White Paper: The B2B Alternative Financing Landscape",
    description: "How factoring compares to bank loans, lines of credit, and MCAs across cost, speed, and risk.",
    type: "whitepaper",
    sections: [
      {
        heading: "Executive summary",
        paragraphs: [
          "As bank underwriting has tightened for small and mid-sized businesses, alternative financing — factoring, MCAs, revenue-based financing, and non-bank lines of credit — has grown to fill the gap. Not all alternatives are equal in cost or risk.",
        ],
      },
      {
        heading: "Comparative cost analysis",
        paragraphs: [
          "Across a sample of B2B financing products, invoice factoring consistently shows the lowest effective annualized cost among options accessible to businesses with limited credit history, driven by the fact that risk is priced against customer credit rather than the applicant's.",
        ],
      },
      {
        heading: "Implications for growing businesses",
        paragraphs: [
          "For businesses with strong B2B customer bases but limited credit history of their own, factoring offers a materially lower-cost path to working capital than MCAs or non-bank lines, without the balance-sheet impact of traditional debt.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
