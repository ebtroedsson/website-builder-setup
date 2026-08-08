export const BLOG_CATEGORIES = [
  "Cash Flow",
  "Small Business Finance",
  "Trucking Finance",
  "Construction Finance",
  "Healthcare Finance",
  "Manufacturing",
  "Working Capital",
  "Business Growth",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  date: string; // ISO
  readMinutes: number;
  paragraphs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "5-signs-your-business-has-a-cash-flow-gap-not-a-profit-problem",
    title: "5 Signs Your Business Has a Cash Flow Gap, Not a Profit Problem",
    category: "Cash Flow",
    excerpt: "Profitable on paper but broke in the bank account? Here's how to tell the difference and what to do about it.",
    date: "2026-07-14",
    readMinutes: 5,
    paragraphs: [
      "It's one of the most disorienting positions a business owner can be in: your P&L shows a healthy profit, but there's barely enough in the bank to cover next week's payroll. That disconnect almost always points to a cash flow gap, not a profitability problem — and the two require completely different fixes.",
      "Signal one: your revenue is growing but your bank balance isn't. Signal two: you're consistently paying suppliers and payroll before customers pay you. Signal three: a single slow-paying customer can throw off your whole month. Signal four: you're profitable on every job but still reaching for a credit card to cover overhead. Signal five: your accountant keeps telling you the numbers are fine, but it doesn't feel that way.",
      "If several of these sound familiar, the fix usually isn't cutting costs — it's shortening the gap between doing the work and getting paid for it. That's precisely the problem invoice factoring is built to solve: it converts invoices you've already earned into cash in a day or two instead of 30 to 90.",
    ],
  },
  {
    slug: "how-to-build-a-13-week-cash-flow-forecast",
    title: "How to Build a 13-Week Cash Flow Forecast (Free Template Logic)",
    category: "Cash Flow",
    excerpt: "A rolling 13-week forecast is the single most useful tool for catching a cash crunch before it happens.",
    date: "2026-06-02",
    readMinutes: 6,
    paragraphs: [
      "A 13-week (one quarter) rolling cash flow forecast strikes the right balance: long enough to see trouble coming, short enough to stay accurate. Start with your actual bank balance today, then build out weekly columns for the next 13 weeks.",
      "For each week, list expected cash in (customer payments by expected date, not invoice date) and expected cash out (payroll, rent, loan payments, supplier bills, taxes). The running balance at the bottom of each column is your early warning system.",
      "Update it weekly with actuals, not just at the start. The value of a 13-week forecast isn't the first version — it's watching how reality diverges from projection over time, which tells you exactly when and how large a funding gap is coming, and gives you weeks of runway to arrange factoring, a credit line, or other financing before it becomes an emergency.",
    ],
  },
  {
    slug: "sba-loan-timeline-what-nobody-tells-you",
    title: "SBA Loan Timelines: What Nobody Tells You Going In",
    category: "Small Business Finance",
    excerpt: "SBA loans can be excellent financing — if your business can survive the 60-to-90-day approval runway.",
    date: "2026-05-20",
    readMinutes: 5,
    paragraphs: [
      "SBA 7(a) and similar loans often carry the best long-term rates a small business can access — which is exactly why they're worth pursuing when the timeline works. The catch is the timeline itself: even a clean application typically takes 60 to 90 days from submission to funding once you account for lender underwriting, SBA processing, and closing.",
      "That runway is fine for planned expansion capital. It's the wrong tool entirely for a working capital gap that needs to close this month. Many businesses run both tracks in parallel — pursuing SBA financing for long-term growth capital while using invoice factoring to keep operations funded in the meantime.",
    ],
  },
  {
    slug: "how-to-read-your-own-ar-aging-report",
    title: "How to Read Your Own AR Aging Report Like an Underwriter Would",
    category: "Small Business Finance",
    excerpt: "Your accounts receivable aging report tells a story most owners never actually read.",
    date: "2026-04-11",
    readMinutes: 4,
    paragraphs: [
      "Most business owners glance at the total on their AR aging report and move on. Underwriters read it column by column: current, 30, 60, 90+ days past due. A healthy report has the bulk of the balance sitting in the current and 30-day buckets.",
      "If a meaningful chunk of your receivables sit in the 60+ or 90+ columns, that's not just a collections problem — it's a leading indicator of a future cash crunch, and it's exactly what a factoring underwriter (or a bank) will flag first. Pulling this report monthly and actually reading it is one of the highest-leverage five-minute habits an owner can build.",
    ],
  },
  {
    slug: "fuel-price-swings-and-carrier-cash-flow",
    title: "Fuel Price Swings and Carrier Cash Flow: Building a Buffer",
    category: "Trucking Finance",
    excerpt: "Diesel prices move faster than broker payment terms. Here's how carriers stay ahead of the gap.",
    date: "2026-07-01",
    readMinutes: 4,
    paragraphs: [
      "A carrier's biggest variable cost — fuel — can swing 10-20% in a matter of weeks, while broker payment terms stay fixed at 30, 45, or even 60 days. That mismatch is where a lot of otherwise well-run carriers get squeezed.",
      "Building a two-week fuel and maintenance buffer is the traditional advice, but it's slow to accumulate for growing fleets. The faster fix most carriers use today is factoring loads as they deliver, which converts freight bills into cash within a day — turning a 30-45 day exposure into a same-week one, regardless of what diesel is doing.",
    ],
  },
  {
    slug: "broker-credit-checks-before-you-haul",
    title: "Why You Should Credit-Check Every New Broker Before You Haul",
    category: "Trucking Finance",
    excerpt: "Not every load worth taking is worth the payment risk. Here's how to vet a new broker in minutes.",
    date: "2026-03-18",
    readMinutes: 3,
    paragraphs: [
      "A broker offering a great rate on a load board is only a good deal if they actually pay. Before hauling for a new broker, check their days-to-pay history and credit rating through a freight credit service — this takes minutes and can save weeks of chasing an unpaid invoice.",
      "Factoring companies do this vetting as part of underwriting every invoice, which is part of why carriers who factor tend to have fewer bad-broker surprises: a broker with weak credit typically won't be approved for funding in the first place, flagging the risk before you've even delivered the load.",
    ],
  },
  {
    slug: "retainage-explained-for-subcontractors",
    title: "Retainage, Explained: What Subs Need to Know",
    category: "Construction Finance",
    excerpt: "That 5-10% withheld on every draw isn't a fee — it's your money, held hostage until closeout.",
    date: "2026-06-25",
    readMinutes: 5,
    paragraphs: [
      "Retainage — typically 5% to 10% withheld from each progress payment until substantial completion — exists to protect owners and GCs against incomplete or defective work. For subcontractors, it means a meaningful share of every draw doesn't show up until the very end of a project, sometimes many months later.",
      "That's on top of the standard 30-60 day payment cycle for the non-retained portion. Construction factoring facilities are built with this in mind: advances are structured against the approved, billable portion of your pay application, so retainage timing doesn't have to freeze your operating cash while you wait for project closeout.",
    ],
  },
  {
    slug: "protecting-lien-rights-while-factoring",
    title: "Protecting Your Mechanic's Lien Rights While Factoring Invoices",
    category: "Construction Finance",
    excerpt: "Selling an invoice doesn't have to mean giving up your right to file a lien if it goes unpaid.",
    date: "2026-02-09",
    readMinutes: 4,
    paragraphs: [
      "One question we hear constantly from contractors considering factoring: does selling my invoice affect my mechanic's lien rights? In most structures, no — you retain the right to file preliminary notices and liens on the underlying project; the factoring agreement is a separate financial transaction layered on top.",
      "That said, it's worth confirming explicitly in your factoring agreement and continuing to file preliminary notices on schedule regardless of factoring status. A factoring partner experienced in construction should walk you through exactly how lien rights and the factoring relationship coexist on your specific state's rules.",
    ],
  },
  {
    slug: "why-payer-mix-matters-more-than-total-revenue",
    title: "Why Your Payer Mix Matters More Than Total Revenue",
    category: "Healthcare Finance",
    excerpt: "Two practices with identical revenue can have very different cash flow risk depending on who's paying.",
    date: "2026-05-07",
    readMinutes: 4,
    paragraphs: [
      "A practice billing primarily commercial insurance with a handful of high-paying payers looks very different, cash-flow-wise, from one heavily weighted toward Medicaid or slow-processing government payers — even at identical total revenue.",
      "Understanding your own payer mix — and each payer's typical days-to-reimburse — is the first step to forecasting cash flow accurately, and it's exactly what a healthcare factoring underwriter will ask about first when structuring an advance rate for your receivables.",
    ],
  },
  {
    slug: "denial-management-and-cash-flow",
    title: "How Claim Denials Quietly Wreck Practice Cash Flow",
    category: "Healthcare Finance",
    excerpt: "Denials aren't just a billing headache — they're one of the biggest hidden drags on healthcare cash flow.",
    date: "2026-01-22",
    readMinutes: 4,
    paragraphs: [
      "Industry estimates put initial claim denial rates in the 5-15% range for many practices, and each denial adds weeks of rework and resubmission before a payment ever lands — turning a 30-day expected reimbursement into a 60-90 day one.",
      "Tightening front-end documentation and coding reduces denials over time, but doesn't fix cash flow today. Factoring against your clean, submitted receivables lets you fund operations now while your billing team works denials in parallel, instead of your payroll waiting on the appeals process.",
    ],
  },
  {
    slug: "raw-material-cost-swings-and-working-capital",
    title: "Raw Material Cost Swings and the Working Capital Squeeze",
    category: "Manufacturing",
    excerpt: "When input costs rise faster than customer terms adjust, manufacturers absorb the gap in cash.",
    date: "2026-04-29",
    readMinutes: 4,
    paragraphs: [
      "When steel, resin, or component costs spike, manufacturers often can't pass the increase through to existing customer contracts immediately — but suppliers still expect payment on delivery. The result: more cash tied up per unit produced, right as margins compress.",
      "This is a classic working-capital-cycle problem, and it's why manufacturing is one of the largest users of both purchase order financing (to fund the material purchase) and invoice factoring (to accelerate collection once goods ship) — often used together to cover the full production-to-payment cycle.",
    ],
  },
  {
    slug: "should-you-factor-every-invoice-or-just-some",
    title: "Should You Factor Every Invoice, or Just Some?",
    category: "Working Capital",
    excerpt: "Selective (spot) factoring vs. whole-ledger factoring — the tradeoffs most applicants never ask about.",
    date: "2026-03-03",
    readMinutes: 5,
    paragraphs: [
      "Not every factoring facility requires you to sell 100% of your invoices. \"Spot factoring\" lets you choose specific invoices to factor — useful if you only need cash for certain slow-paying customers or specific large jobs.",
      "Whole-ledger facilities, where you factor your full portfolio, typically come with lower per-invoice fees and higher advance rates because the factor has more visibility and diversification. The right choice depends on how consistent your cash flow needs are: sporadic gaps favor spot factoring, ongoing growth funding favors a full facility.",
    ],
  },
  {
    slug: "working-capital-ratio-what-it-actually-tells-you",
    title: "Your Working Capital Ratio: What It Actually Tells You",
    category: "Working Capital",
    excerpt: "Current assets over current liabilities — a simple ratio that says a lot about your funding runway.",
    date: "2026-01-15",
    readMinutes: 3,
    paragraphs: [
      "Working capital ratio (current assets divided by current liabilities) is one of the simplest health checks in finance. Above 1.5 to 2.0 generally signals comfortable short-term liquidity; below 1.0 means your near-term obligations exceed your near-term assets — a warning sign.",
      "Unpaid invoices sit on the asset side of this ratio but don't help your actual bank balance until collected. Converting receivables into cash faster — via factoring — improves both your real liquidity and, often, the working capital ratio itself, since cash and receivables are both current assets but cash is immediately usable.",
    ],
  },
  {
    slug: "when-to-say-yes-to-a-contract-you-cant-yet-afford",
    title: "When to Say Yes to a Contract You Can't Yet Afford to Staff",
    category: "Business Growth",
    excerpt: "The best growth opportunities often arrive exactly when your cash flow can least absorb them.",
    date: "2026-06-10",
    readMinutes: 5,
    paragraphs: [
      "A new contract that would double your revenue is also, almost by definition, a contract that requires staffing, materials, or inventory investment before the first invoice is ever paid. Turning it down to protect cash flow is a common — and often costly — instinct.",
      "The businesses that scale fastest tend to separate the growth decision from the funding decision: evaluate whether the contract is good on its merits, then separately solve for the working capital gap it creates, whether through factoring, a credit line, or a blend. Don't let a solvable cash timing problem talk you out of a good opportunity.",
    ],
  },
  {
    slug: "hiring-ahead-of-revenue-the-staffing-firm-playbook",
    title: "Hiring Ahead of Revenue: The Staffing Firm Playbook",
    category: "Business Growth",
    excerpt: "Every new placement is a bet you make with your own cash weeks before the client pays.",
    date: "2026-02-27",
    readMinutes: 4,
    paragraphs: [
      "Staffing is a uniquely cash-intensive growth business: every new placement means immediate payroll obligations against a client invoice that won't be paid for weeks. Growth, in other words, temporarily worsens cash flow before it improves it.",
      "Firms that scale successfully typically line up a factoring facility before they need it, sized to their growth targets rather than their current volume — so that winning a large new client doesn't force a choice between the placement and payroll.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string | null): BlogPost[] {
  const sorted = [...BLOG_POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
  if (!category) return sorted;
  return sorted.filter((p) => p.category === category);
}
