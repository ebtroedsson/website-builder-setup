export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface LearningArticle {
  slug: string;
  title: string;
  metaDescription: string;
  dek: string;
  readMinutes: number;
  sections: ArticleSection[];
}

export const LEARNING_CENTER: LearningArticle[] = [
  {
    slug: "what-is-invoice-factoring",
    title: "What Is Invoice Factoring?",
    metaDescription:
      "A plain-English explanation of invoice factoring: what it is, who uses it, and how it turns unpaid invoices into same-day cash.",
    dek: "The fundamentals, in plain English — no finance degree required.",
    readMinutes: 5,
    sections: [
      {
        heading: "The short version",
        paragraphs: [
          "Invoice factoring is the sale of an unpaid invoice to a third party — a factoring company — at a small discount, in exchange for cash today instead of in 30, 60, or 90 days.",
          "You're not borrowing money. You already own the invoice as an asset; factoring simply converts that asset into cash faster than your customer would have paid it.",
        ],
      },
      {
        heading: "Who actually uses it",
        paragraphs: [
          "Factoring is most common in industries with long payment cycles and thin cash reserves: trucking, staffing, construction, manufacturing, and government contracting are the biggest users, but any B2B company invoicing other businesses can qualify.",
          "It's especially useful for fast-growing companies, since a factoring line scales automatically with invoice volume — unlike a fixed bank credit limit.",
        ],
      },
      {
        heading: "What makes it different from a loan",
        paragraphs: [
          "A loan is evaluated on your business's credit and repayment ability. Factoring is evaluated primarily on your customers' credit — the businesses who owe you money — because they're the ones who ultimately pay the invoice.",
          "That single difference is why newer businesses, or ones with limited credit history, can often qualify for factoring when a bank would decline them.",
        ],
      },
    ],
  },
  {
    slug: "how-does-factoring-work",
    title: "How Does Invoice Factoring Work?",
    metaDescription:
      "Step-by-step walkthrough of the invoice factoring process, from submitting an invoice to receiving your advance and final reserve payment.",
    dek: "From invoice to cash, in five concrete steps.",
    readMinutes: 4,
    sections: [
      {
        heading: "Step 1: You do the work and invoice as usual",
        paragraphs: [
          "Nothing changes about how you deliver goods or services. You complete the job and issue an invoice to your customer on your normal terms.",
        ],
      },
      {
        heading: "Step 2: You sell the invoice",
        paragraphs: [
          "You upload the invoice — along with supporting paperwork like a signed rate confirmation, bill of lading, or purchase order — through your factoring portal. The factor verifies it against the underlying work.",
        ],
      },
      {
        heading: "Step 3: You get an advance",
        paragraphs: [
          "Once verified, the factor advances a percentage of the invoice's face value — typically 70% to 97% depending on industry and customer credit — directly to your bank account, often within 24 hours.",
        ],
      },
      {
        heading: "Step 4: Your customer pays the factor",
        paragraphs: [
          "Your customer pays the invoice on their normal schedule — nothing changes for them except the payment now goes to the factor instead of directly to you.",
        ],
      },
      {
        heading: "Step 5: You get the reserve, minus the fee",
        paragraphs: [
          "Once payment clears, the factor releases the remaining balance — called the reserve — back to you, minus the agreed-upon factoring fee.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-factoring-cost",
    title: "How Much Does Invoice Factoring Cost?",
    metaDescription:
      "How factoring fees are calculated, typical fee ranges by industry, and what drives your rate up or down.",
    dek: "What drives the fee, and realistic ranges by industry.",
    readMinutes: 5,
    sections: [
      {
        heading: "How the fee is structured",
        paragraphs: [
          "Most factoring fees are quoted as a percentage of the invoice face value, charged either as a flat rate or on a tiered schedule that increases the longer the invoice stays unpaid.",
          "Typical fees range from about 1% to 5% per invoice, depending on your industry, your customers' credit quality, invoice size, and how quickly your customers historically pay.",
        ],
      },
      {
        heading: "What moves your rate",
        paragraphs: [
          "Stronger customer credit, shorter payment terms, larger invoice volume, and a clean payment history all push fees lower. Higher-risk industries, longer terms, and smaller or newer accounts tend to sit at the higher end of the range.",
        ],
      },
      {
        heading: "How to compare offers apples-to-apples",
        paragraphs: [
          "Ask every factor for the advance rate, the fee structure (flat vs. tiered), any monthly minimums, and whether there are additional fees for wire transfers, due diligence, or early termination. The all-in cost — not just the headline rate — is what matters.",
        ],
      },
    ],
  },
  {
    slug: "bank-loan-vs-factoring",
    title: "Bank Loan vs. Invoice Factoring",
    metaDescription:
      "Compare traditional bank loans to invoice factoring on approval speed, credit requirements, debt impact, and how each scales with your business.",
    dek: "Two very different tools for two very different problems.",
    readMinutes: 4,
    sections: [
      {
        heading: "Speed and approval",
        paragraphs: [
          "A bank loan or SBA line can take weeks to months to close, with extensive underwriting on your business's credit history, collateral, and financial statements. Factoring typically funds in 24-48 hours based largely on your customers' credit.",
        ],
      },
      {
        heading: "Debt and balance sheet impact",
        paragraphs: [
          "A loan adds a liability to your balance sheet and a fixed repayment obligation regardless of how your business performs. Factoring sells an existing asset — it doesn't create debt or a fixed monthly payment.",
        ],
      },
      {
        heading: "Which one fits",
        paragraphs: [
          "Bank financing is usually cheaper if you qualify and don't need cash urgently. Factoring is the better fit when you need speed, when your credit history is thin, or when your funding needs scale with revenue faster than a bank will re-underwrite a credit line.",
        ],
      },
    ],
  },
  {
    slug: "line-of-credit-vs-factoring",
    title: "Business Line of Credit vs. Factoring",
    metaDescription:
      "The differences between a revolving business line of credit and invoice factoring, including collateral, credit requirements, and how each scales.",
    dek: "Both are flexible — but they scale very differently.",
    readMinutes: 4,
    sections: [
      {
        heading: "How each is secured",
        paragraphs: [
          "A line of credit is typically secured by a blanket lien on business assets, sometimes with a personal guarantee. Factoring is secured specifically by the invoices being sold — nothing more.",
        ],
      },
      {
        heading: "How the limit is set",
        paragraphs: [
          "A bank sets a fixed credit limit based on your financials and reviews it periodically. A factoring facility's available funding grows automatically as your invoice volume grows, with no renegotiation needed.",
        ],
      },
      {
        heading: "Credit requirements",
        paragraphs: [
          "Lines of credit are underwritten on your business's (and often your personal) credit and financial history. Factoring underwriting centers on your customers' creditworthiness, making it accessible to businesses that wouldn't qualify for a traditional line.",
        ],
      },
    ],
  },
  {
    slug: "mca-vs-factoring",
    title: "Merchant Cash Advance vs. Factoring",
    metaDescription:
      "Why invoice factoring is typically far less expensive and less risky than a merchant cash advance (MCA) for B2B businesses with unpaid invoices.",
    dek: "MCAs and factoring get lumped together — they shouldn't be.",
    readMinutes: 4,
    sections: [
      {
        heading: "What an MCA actually is",
        paragraphs: [
          "A merchant cash advance is a purchase of future revenue, repaid via fixed daily or weekly debits from your bank account regardless of how your business is performing that week.",
        ],
      },
      {
        heading: "The real cost difference",
        paragraphs: [
          "MCAs are structured with a factor rate rather than an APR, but translated to an annual rate they often land between 40% and 150%+. Invoice factoring fees typically run 1% to 5% per invoice — a fraction of the effective cost.",
        ],
      },
      {
        heading: "Why the daily debit matters",
        paragraphs: [
          "MCA repayments are fixed and immediate, which can strain cash flow in a slow week. Factoring is repaid only when your customer pays the specific invoice you sold — it doesn't create a separate daily obligation on top of your existing bills.",
        ],
      },
    ],
  },
  {
    slug: "recourse-vs-non-recourse-factoring",
    title: "Recourse vs. Non-Recourse Factoring",
    metaDescription:
      "What recourse and non-recourse factoring mean, who bears the risk if a customer doesn't pay, and how to choose between them.",
    dek: "Who's on the hook if your customer never pays.",
    readMinutes: 4,
    sections: [
      {
        heading: "Recourse factoring",
        paragraphs: [
          "With recourse factoring, if your customer fails to pay the invoice (typically after a defined period, like 90 days), you're responsible for buying the invoice back or replacing it with another. It's the more common — and usually less expensive — structure.",
        ],
      },
      {
        heading: "Non-recourse factoring",
        paragraphs: [
          "Non-recourse factoring shifts the risk of customer non-payment due to insolvency to the factor, in exchange for a somewhat higher fee. It typically only covers non-payment due to your customer's bankruptcy or credit default — not disputes over the quality of your work.",
        ],
      },
      {
        heading: "Which to choose",
        paragraphs: [
          "If your customers are financially strong and well-diversified, recourse factoring at a lower fee is usually the more economical choice. If you're concentrated in a few customers with real credit risk, the extra protection of non-recourse can be worth the added cost.",
        ],
      },
    ],
  },
  {
    slug: "common-invoice-factoring-myths",
    title: "Common Invoice Factoring Myths, Debunked",
    metaDescription:
      "Debunking the most common misconceptions about invoice factoring — from 'it means my business is failing' to 'my customers will think less of me.'",
    dek: "What people get wrong about factoring — and the reality.",
    readMinutes: 5,
    sections: [
      {
        heading: "Myth: Factoring means my business is in trouble",
        paragraphs: [
          "Reality: fast-growing, healthy companies use factoring constantly — often specifically because they're growing faster than their cash conversion cycle can keep up with. It's a working capital tool, not a distress signal.",
        ],
      },
      {
        heading: "Myth: My customers will think less of me",
        paragraphs: [
          "Reality: notification factoring, where customers pay the factor directly, is completely standard in industries like freight, staffing, and government contracting. Most business customers have worked with factored vendors before.",
        ],
      },
      {
        heading: "Myth: It's the same as a payday loan for businesses",
        paragraphs: [
          "Reality: factoring sells an asset you already own at a modest discount; it doesn't create debt, compound interest, or a fixed repayment schedule the way a loan or cash advance does.",
        ],
      },
      {
        heading: "Myth: You need great business credit to qualify",
        paragraphs: [
          "Reality: approval hinges primarily on your customers' credit, not yours — which is exactly why newer or credit-challenged businesses often qualify for factoring when they can't get a bank loan.",
        ],
      },
    ],
  },
  {
    slug: "invoice-factoring-qualification-requirements",
    title: "Invoice Factoring Qualification Requirements",
    metaDescription:
      "What factoring companies actually look at when qualifying an applicant — customer credit, invoice quality, industry, and business fundamentals.",
    dek: "What underwriters actually look at.",
    readMinutes: 4,
    sections: [
      {
        heading: "Your customers' creditworthiness",
        paragraphs: [
          "This is the single biggest factor. Underwriting checks the credit and payment history of the businesses that owe you money, since they're the ones who will ultimately pay the invoice.",
        ],
      },
      {
        heading: "Invoice quality and verification",
        paragraphs: [
          "Invoices need to represent completed, undisputed work with no liens or prior assignments. Supporting documentation (signed PO, delivery confirmation, timesheets, etc.) speeds verification significantly.",
        ],
      },
      {
        heading: "Business fundamentals",
        paragraphs: [
          "You'll typically need to be a legally registered business, free of major unresolved tax liens, and not already have an unresolved dispute or judgment tied to the receivables you're looking to factor.",
        ],
      },
    ],
  },
  {
    slug: "documents-needed-for-invoice-factoring",
    title: "Documents You'll Need to Apply for Factoring",
    metaDescription:
      "The typical document checklist for an invoice factoring application: AR aging, sample invoices, incorporation certificate, voided check, and bank statements.",
    dek: "Gather these ahead of time and you can be funded in a day.",
    readMinutes: 3,
    sections: [
      {
        heading: "The core checklist",
        paragraphs: [
          "Accounts receivable aging report, a sample invoice (with supporting proof of work, like a signed rate confirmation or purchase order), certificate of incorporation, a voided business check, and 2-3 months of recent business bank statements.",
        ],
      },
      {
        heading: "Industry-specific extras",
        paragraphs: [
          "Trucking: signed rate confirmations and BOLs. Staffing: signed timesheets and client agreements. Construction: approved pay applications. Government contracting: awarded contract and Assignment of Claims documentation.",
        ],
      },
      {
        heading: "Where to send them",
        paragraphs: [
          "Everything can be uploaded securely through your client portal once you apply — no faxing, no emailing sensitive financials as unencrypted attachments.",
        ],
      },
    ],
  },
  {
    slug: "invoice-factoring-funding-timelines",
    title: "Invoice Factoring Funding Timelines",
    metaDescription:
      "How long invoice factoring actually takes — from initial application through your first funded invoice and ongoing funding turnaround.",
    dek: "What to actually expect, start to finish.",
    readMinutes: 3,
    sections: [
      {
        heading: "Initial application to approval",
        paragraphs: [
          "With a complete document set, initial approval typically takes 24-48 hours. Complex facilities (large limits, non-recourse structures, multiple customer concentrations) can take a few days longer.",
        ],
      },
      {
        heading: "First funded invoice",
        paragraphs: [
          "Most businesses receive their first advance within 24 hours of approval and their first verified invoice submission — often the same day for straightforward accounts.",
        ],
      },
      {
        heading: "Ongoing invoice turnaround",
        paragraphs: [
          "Once a facility is active, new invoices are typically verified and funded within hours, not days — many clients submit an invoice in the morning and see funds by afternoon.",
        ],
      },
    ],
  },
  {
    slug: "improving-your-factoring-approval-odds",
    title: "How to Improve Your Factoring Approval Odds",
    metaDescription:
      "Practical steps to strengthen a factoring application: clean invoices, diversified customers, complete documentation, and realistic funding requests.",
    dek: "Small preparation steps that materially change your outcome.",
    readMinutes: 4,
    sections: [
      {
        heading: "Keep your invoicing clean",
        paragraphs: [
          "Invoices with clear terms, no disputes, and supporting documentation (POs, signed confirmations, delivery proof) verify faster and inspire more underwriting confidence than bare invoices.",
        ],
      },
      {
        heading: "Know your customer concentration",
        paragraphs: [
          "Being able to speak clearly to your top five customers' credit quality and payment history — even if concentrated — helps underwriters move faster than vague or incomplete answers.",
        ],
      },
      {
        heading: "Come with documents ready",
        paragraphs: [
          "Applicants who submit AR aging, a sample invoice, incorporation documents, and bank statements upfront are typically approved and funded fastest — incomplete files are the number one cause of delay.",
        ],
      },
      {
        heading: "Request a realistic amount",
        paragraphs: [
          "Asking for a facility size in line with your actual monthly invoice volume — rather than a stretch number — leads to smoother underwriting and a facility you'll actually use.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): LearningArticle | undefined {
  return LEARNING_CENTER.find((a) => a.slug === slug);
}
