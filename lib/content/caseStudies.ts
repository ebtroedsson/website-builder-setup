export interface CaseStudy {
  slug: string;
  company: string;
  industry: string;
  headline: string;
  summary: string;
  challenge: string[];
  solution: string[];
  results: { label: string; value: string }[];
  quote: { text: string; name: string; title: string };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "midwest-freight-line-fuel-crunch",
    company: "Midwest Freight Line (name changed for privacy)",
    industry: "Trucking",
    headline: "A 40-truck carrier turned a fuel-cost crunch into a fleet expansion.",
    summary:
      "A regional dry van carrier was declining loads it couldn't afford to fuel while waiting 45 days on broker payments. A factoring facility funded against signed rate confirmations closed the gap within a week.",
    challenge: [
      "Broker payment terms averaged 45 days while fuel and driver payroll were due weekly.",
      "The carrier was turning down profitable loads simply because it couldn't front the fuel cost.",
      "A regional bank had declined a credit line due to thin two-year financials.",
    ],
    solution: [
      "Set up a $250,000 factoring facility advancing 92% of invoice value within 24 hours of BOL submission.",
      "Layered a factoring-linked fuel card so drivers could fuel directly against pending invoices.",
      "Ran broker credit checks on two new lanes before the carrier accepted the loads.",
    ],
    results: [
      { label: "New trucks added", value: "12" },
      { label: "Time to first funding", value: "22 hours" },
      { label: "Loads no longer declined", value: "100%" },
    ],
    quote: {
      text: "We went from turning down loads to adding trucks in about four months. The fuel card tied to our factoring line changed everything week to week.",
      name: "Fleet Owner",
      title: "Midwest Freight Line",
    },
  },
  {
    slug: "regional-staffing-firm-scales-headcount",
    company: "Regional Staffing Partners (name changed for privacy)",
    industry: "Staffing",
    headline: "A staffing firm tripled placements without missing a single payroll run.",
    summary:
      "Winning a large light-industrial contract meant staffing 60 new temps before the client's first invoice was due. A staffing-specific factoring facility funded payroll from week one.",
    challenge: [
      "A new client contract required staffing 60 temps immediately against net-30 billing terms.",
      "Weekly payroll obligations outpaced the firm's cash reserves within the first pay period.",
      "The firm's bank line was already near capacity from existing client volume.",
    ],
    solution: [
      "Structured a $1.2M factoring facility funding against signed weekly timesheets.",
      "Advances timed to land a day ahead of the firm's payroll processing date.",
      "Consolidated reporting across the firm's full client roster in one portal.",
    ],
    results: [
      { label: "Headcount growth", value: "3x in 6 months" },
      { label: "Missed payroll runs", value: "0" },
      { label: "New clients onboarded", value: "4" },
    ],
    quote: {
      text: "Payroll anxiety used to keep me up at night before every big contract. Now growth is just a math problem, not a cash flow crisis.",
      name: "Managing Partner",
      title: "Regional Staffing Partners",
    },
  },
  {
    slug: "specialty-contractor-bridges-retainage-gap",
    company: "Apex Mechanical Contracting (name changed for privacy)",
    industry: "Construction",
    headline: "A mechanical subcontractor kept three crews staffed through a slow-paying GC.",
    summary:
      "A general contractor's 60-day payment cycle and 10% retainage were straining a mechanical sub's ability to cover payroll and materials on an active hospital build.",
    challenge: [
      "The GC's payment terms stretched to 60 days, with 10% retainage held until project closeout.",
      "Materials for the next phase required upfront payment before the current phase was billed.",
      "The contractor needed to keep three crews fully staffed to hold the project schedule.",
    ],
    solution: [
      "Advanced 85% of each approved pay application within 24 hours of submission.",
      "Structured the facility around the project's draw schedule and documented retainage terms.",
      "Provided lien-notice guidance to keep the contractor's legal protections intact.",
    ],
    results: [
      { label: "Crews kept fully staffed", value: "3 of 3" },
      { label: "Project schedule", value: "On time" },
      { label: "Avg. advance turnaround", value: "18 hours" },
    ],
    quote: {
      text: "We stopped worrying about the GC's payment cycle and just focused on finishing the job right.",
      name: "Owner",
      title: "Apex Mechanical Contracting",
    },
  },
  {
    slug: "home-health-agency-smooths-reimbursement-lag",
    company: "Caring Hands Home Health (name changed for privacy)",
    industry: "Healthcare",
    headline: "A home health agency stabilized cash flow across a mixed Medicare and commercial payer base.",
    summary:
      "Medicare and commercial insurance reimbursements were arriving 45-90 days apart, creating unpredictable payroll coverage for the agency's home health aides.",
    challenge: [
      "Payer mix spanned Medicare, three commercial insurers, and private pay with wildly different reimbursement timelines.",
      "Aide payroll ran biweekly regardless of when claims were reimbursed.",
      "The agency's growth was outpacing its cash reserves.",
    ],
    solution: [
      "Built a facility advancing against verified, submitted claims across the full payer mix.",
      "Structured HIPAA-aware document handling to keep patient data out of the underwriting flow.",
      "Provided a rolling reserve release schedule matched to typical payer processing times.",
    ],
    results: [
      { label: "Payroll coverage", value: "100% on schedule" },
      { label: "Aides added", value: "18" },
      { label: "Avg. days to cash", value: "1.5" },
    ],
    quote: {
      text: "Our billing team still fights the payers on timing — but our operations don't have to wait on that fight anymore.",
      name: "Administrator",
      title: "Caring Hands Home Health",
    },
  },
  {
    slug: "contract-manufacturer-funds-large-order",
    company: "Precision Components Mfg. (name changed for privacy)",
    industry: "Manufacturing",
    headline: "A contract manufacturer funded a career-defining order without diluting ownership.",
    summary:
      "A new customer's largest-ever purchase order required a major raw material buy the manufacturer couldn't front from cash on hand — without giving up equity to an investor.",
    challenge: [
      "The order was 3x the manufacturer's typical monthly volume.",
      "Raw materials needed to be purchased and paid for before production, let alone invoicing, could begin.",
      "The owner wanted to avoid giving up equity to fund a one-time opportunity.",
    ],
    solution: [
      "Paired purchase order financing for materials with an invoice factoring facility for the finished-goods invoice.",
      "Structured progress billing against production milestones.",
      "Scaled the facility limit specifically for the size of the new order.",
    ],
    results: [
      { label: "Order fulfilled on time", value: "Yes" },
      { label: "Equity given up", value: "0%" },
      { label: "Repeat orders since", value: "6" },
    ],
    quote: {
      text: "We took the biggest order of our company's history without handing over a piece of the company to do it.",
      name: "CEO",
      title: "Precision Components Mfg.",
    },
  },
  {
    slug: "government-subcontractor-navigates-assignment-of-claims",
    company: "Summit Federal Services (name changed for privacy)",
    industry: "Government Contractors",
    headline: "A small federal subcontractor unlocked funding despite thin balance-sheet history.",
    summary:
      "A newly awarded federal task order came with reliable but slow agency payment cycles — and the young business didn't yet have the balance sheet a bank would lend against.",
    challenge: [
      "The awarded contract required staffing and mobilization costs before the first invoice could be submitted.",
      "Agency payment processing routinely stretched past 60 days.",
      "The company's two-year financial history didn't meet typical bank underwriting thresholds.",
    ],
    solution: [
      "Structured the facility with proper Assignment of Claims Act notice and documentation.",
      "Advanced 90% of invoice value based on the strength of the federal agency's payment history, not the contractor's balance sheet.",
      "Coordinated with the contractor's bonding relationship to avoid conflicts.",
    ],
    results: [
      { label: "Facility size approved", value: "$3.2M" },
      { label: "Time to first advance", value: "36 hours" },
      { label: "Contract fully staffed", value: "Yes" },
    ],
    quote: {
      text: "Being new didn't matter to them the way it mattered to every bank we talked to. They looked at who was paying us, not just us.",
      name: "President",
      title: "Summit Federal Services",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
