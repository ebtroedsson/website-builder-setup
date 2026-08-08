export interface IndustryContent {
  slug: string;
  name: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  subheadline: string;
  monthlyLimit: string;
  advanceRate: string;
  feeRange: string;
  painPoints: string[];
  benefits: { title: string; body: string }[];
  useCases: string[];
  documentsNeeded: string[];
  stat: { value: string; label: string };
}

export const INDUSTRIES: IndustryContent[] = [
  {
    slug: "trucking",
    name: "Trucking",
    icon: "🚛",
    metaTitle: "Trucking & Freight Factoring | FactorNexa",
    metaDescription:
      "Fuel, maintenance, and driver payroll don't wait for broker payments. Get paid within 24 hours of delivery with freight factoring built for carriers and owner-operators.",
    headline: "Fuel your trucks before the broker pays your invoice.",
    subheadline:
      "Freight factoring built for carriers, owner-operators, and fleets tired of 30-90 day broker payment terms.",
    monthlyLimit: "Up to $500K/mo",
    advanceRate: "90–97%",
    feeRange: "1.5–3.5% per invoice",
    painPoints: [
      "Fuel cards and maintenance bills are due weekly — broker payments land in 30 to 90 days.",
      "Growing your fleet means taking on loads you can't afford to wait on.",
      "One slow-paying broker can freeze your whole operation's cash flow.",
    ],
    benefits: [
      { title: "Same-day fuel advances", body: "Many carriers set up a fuel card tied directly to their factoring line for cash before the load even delivers." },
      { title: "Broker & shipper credit checks included", body: "We vet new brokers' payment history before you haul for them, so you're not left holding an unpaid invoice." },
      { title: "No long-term contracts", body: "Factor every load or just the ones you choose — spot-factor without being locked into full-portfolio agreements." },
    ],
    useCases: ["Owner-operators", "Regional and long-haul fleets", "Reefer, flatbed, and dry van carriers", "Freight brokers extending carrier funding"],
    documentsNeeded: ["Signed rate confirmation", "Bill of lading (BOL)", "Carrier packet / W-9", "Certificate of insurance"],
    stat: { value: "24 hrs", label: "Average time from BOL upload to funding" },
  },
  {
    slug: "staffing",
    name: "Staffing",
    icon: "👥",
    metaTitle: "Staffing Agency Payroll Factoring | FactorNexa",
    metaDescription:
      "Cover payroll every week even when client invoices run net-30 to net-60. Staffing and recruiting factoring lines that scale automatically with placements.",
    headline: "Make payroll every Friday — no matter when clients pay.",
    subheadline:
      "Weekly payroll obligations don't align with net-30 to net-60 client terms. Staffing factoring closes the gap automatically.",
    monthlyLimit: "Up to $2M/mo",
    advanceRate: "85–92%",
    feeRange: "1.5–3% per invoice",
    painPoints: [
      "Payroll runs weekly; client invoices are collected monthly or slower.",
      "Winning a large new contract means fronting payroll for dozens of temps before the first invoice is paid.",
      "Traditional lenders don't understand payroll-funding gaps and decline staffing firms often.",
    ],
    benefits: [
      { title: "Funding scales with headcount", body: "As your placements grow, your available funding line grows with it — no need to renegotiate a credit limit." },
      { title: "Payroll & tax funding available", body: "Advances can be structured to cover gross payroll, employer taxes, and workers' comp, not just net invoice value." },
      { title: "Handles multiple clients at once", body: "Factor invoices across your entire client roster under a single facility with consolidated reporting." },
    ],
    useCases: ["Light industrial staffing", "Clerical & administrative staffing", "IT and professional staffing", "Healthcare staffing agencies"],
    documentsNeeded: ["Signed timesheets", "Client purchase order / staffing agreement", "Payroll register", "AR aging report"],
    stat: { value: "48 hrs", label: "Typical time from application to first funding" },
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "🏥",
    metaTitle: "Healthcare & Medical Receivables Factoring | FactorNexa",
    metaDescription:
      "Insurance and Medicare/Medicaid reimbursements can take 30–120 days. Healthcare factoring turns approved claims and receivables into working capital now.",
    headline: "Stop waiting on insurance to run your practice.",
    subheadline:
      "Medical and healthcare receivables factoring for practices, home health, DME, and staffing providers waiting on payers.",
    monthlyLimit: "Up to $1M/mo",
    advanceRate: "70–85%",
    feeRange: "2–4% per invoice cycle",
    painPoints: [
      "Insurance and government payers routinely take 30 to 120 days to reimburse claims.",
      "Staffing, supplies, and rent are due regardless of payer processing speed.",
      "Denials and partial payments make cash flow forecasting nearly impossible.",
    ],
    benefits: [
      { title: "HIPAA-aware document handling", body: "Our intake and portal processes are built to keep patient-identifying data out of underwriting review." },
      { title: "Handles complex payer mixes", body: "We work with practices billing commercial insurance, Medicare, Medicaid, and private pay simultaneously." },
      { title: "Non-recourse options available", body: "Qualifying accounts can shift claim denial risk off your books entirely." },
    ],
    useCases: ["Physician & specialty practices", "Home health & hospice agencies", "Durable medical equipment (DME) providers", "Healthcare staffing firms"],
    documentsNeeded: ["Payer remittance advice / EOBs", "Accounts receivable aging by payer", "Provider agreements", "Recent bank statements"],
    stat: { value: "70+", label: "Payer types our underwriting team has funded against" },
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "⚙️",
    metaTitle: "Manufacturing Invoice Factoring | FactorNexa",
    metaDescription:
      "Turn purchase orders and shipped invoices into working capital for raw materials, labor, and equipment — without waiting on 30-60 day customer terms.",
    headline: "Buy your next raw material order without waiting on last month's invoice.",
    subheadline:
      "Manufacturing factoring bridges the gap between production costs and net-30 to net-60 customer payment terms.",
    monthlyLimit: "Up to $3M/mo",
    advanceRate: "80–90%",
    feeRange: "1.5–3% per invoice",
    painPoints: [
      "Raw materials and labor are paid up front; finished-goods invoices are collected weeks later.",
      "A large new order can strain working capital before it ever becomes revenue.",
      "Seasonal demand swings make a fixed bank credit line the wrong tool.",
    ],
    benefits: [
      { title: "PO financing pairs with factoring", body: "Combine purchase order financing for materials with invoice factoring on the back end for full production-cycle coverage." },
      { title: "Handles progress billing", body: "Facilities can be structured around milestone or progress invoices common in custom and contract manufacturing." },
      { title: "Equipment-friendly underwriting", body: "Existing equipment financing doesn't disqualify you — we factor around it." },
    ],
    useCases: ["Contract & custom manufacturers", "Industrial parts suppliers", "Food & beverage producers", "Textile and apparel manufacturers"],
    documentsNeeded: ["Purchase orders", "Shipped/delivered invoices", "AR aging report", "Equipment financing statements (if any)"],
    stat: { value: "$3M", label: "Maximum monthly facility size available" },
  },
  {
    slug: "wholesale",
    name: "Wholesale & Distribution",
    icon: "📦",
    metaTitle: "Wholesale & Distribution Factoring | FactorNexa",
    metaDescription:
      "Restock inventory faster than customers pay their invoices. Wholesale distribution factoring for importers, distributors, and B2B resellers.",
    headline: "Reorder inventory before your last invoice clears.",
    subheadline:
      "Distributors carry the cost of inventory and freight while customers pay on their own schedule — factoring closes that gap.",
    monthlyLimit: "Up to $2M/mo",
    advanceRate: "80–90%",
    feeRange: "1.5–3% per invoice",
    painPoints: [
      "Inventory has to be bought and shipped before a single invoice is paid.",
      "Big-box and enterprise customers dictate long payment terms you can't negotiate.",
      "Seasonal buying cycles create cash crunches right before your busiest months.",
    ],
    benefits: [
      { title: "Import/export friendly", body: "We're comfortable underwriting distributors with international suppliers and letters of credit in the mix." },
      { title: "Concentration-aware underwriting", body: "Even if one retail customer is a large share of revenue, we structure around customer credit quality, not just diversification." },
      { title: "Frees up your existing credit line", body: "Use factoring for receivables and preserve your bank line for other capital needs." },
    ],
    useCases: ["Wholesale distributors", "Importers & exporters", "B2B resellers", "Consumer goods distributors"],
    documentsNeeded: ["Customer purchase orders", "Proof of delivery / packing slips", "AR aging report", "Supplier agreements"],
    stat: { value: "90%", label: "Typical advance rate on verified invoices" },
  },
  {
    slug: "government-contractors",
    name: "Government Contractors",
    icon: "🏛️",
    metaTitle: "Government Contractor Factoring (FAR/DFAS) | FactorNexa",
    metaDescription:
      "Federal, state, and municipal contracts pay reliably — just slowly. Government contractor factoring, including Assignment of Claims Act support, funds you now.",
    headline: "Government contracts pay reliably. We make them pay fast.",
    subheadline:
      "Factoring for prime and subcontractors billing federal, state, and municipal agencies — including Assignment of Claims Act support.",
    monthlyLimit: "Up to $5M/mo",
    advanceRate: "85–95%",
    feeRange: "1.5–2.5% per invoice",
    painPoints: [
      "Agencies are reliable payers but processing cycles routinely stretch 45-90 days.",
      "Bonding and compliance requirements eat into working capital before you ever bill.",
      "Small businesses on GSA and set-aside contracts often lack the balance sheet banks want.",
    ],
    benefits: [
      { title: "Assignment of Claims Act experience", body: "We handle the federal notice and assignment paperwork required to factor government receivables correctly." },
      { title: "Backed by agency credit, not yours", body: "Federal, state, and municipal payers are viewed as strong credit risk, which supports higher advance rates." },
      { title: "Works alongside bonding", body: "Structured to complement — not conflict with — your surety bonding relationships." },
    ],
    useCases: ["GSA schedule holders", "Federal prime & subcontractors", "State and municipal contractors", "8(a), SDVOSB, and other set-aside businesses"],
    documentsNeeded: ["Awarded contract / task order", "Invoice with agency acceptance", "SAM.gov registration", "Assignment of Claims documentation"],
    stat: { value: "$5M", label: "Maximum monthly facility size for qualified contractors" },
  },
  {
    slug: "construction",
    name: "Construction",
    icon: "🏗️",
    metaTitle: "Construction & Subcontractor Factoring | FactorNexa",
    metaDescription:
      "Cover payroll, materials, and equipment between draw payments. Construction factoring for general contractors and subs, including progress billing.",
    headline: "Keep crews paid between draw payments.",
    subheadline:
      "Construction and subcontractor factoring built around progress billing, retainage, and slow-paying GCs.",
    monthlyLimit: "Up to $1M/mo",
    advanceRate: "75–90%",
    feeRange: "2–4% per invoice",
    painPoints: [
      "Draw schedules and retainage tie up 5-10% of every invoice until project close-out.",
      "Payroll, materials, and equipment rental are due weekly regardless of draw timing.",
      "GCs and developers routinely stretch payment terms on subcontractors.",
    ],
    benefits: [
      { title: "Progress billing structures available", body: "Facilities can advance against approved pay applications, not just final invoices." },
      { title: "Retainage-aware underwriting", body: "We factor in retainage terms upfront so there are no surprises when the reserve is released." },
      { title: "Lien and notice support", body: "Guidance on preserving mechanic's lien rights so factoring doesn't compromise your legal protections." },
    ],
    useCases: ["General contractors", "Electrical, plumbing, and mechanical subs", "Specialty trade contractors", "Site work & excavation contractors"],
    documentsNeeded: ["Approved pay application / AIA billing", "Signed subcontract or PO", "AR aging report", "Certificate of insurance"],
    stat: { value: "85%", label: "Typical advance rate before retainage" },
  },
  {
    slug: "security",
    name: "Security Services",
    icon: "🛡️",
    metaTitle: "Security Company Payroll Factoring | FactorNexa",
    metaDescription:
      "Guard payroll runs weekly whether or not your commercial and government clients have paid. Security services factoring keeps contracts staffed.",
    headline: "Staff every post — payroll doesn't wait on client invoices.",
    subheadline:
      "Factoring for security guard, patrol, and investigation firms carrying weekly payroll against net-30+ commercial and government contracts.",
    monthlyLimit: "Up to $750K/mo",
    advanceRate: "85–92%",
    feeRange: "1.75–3.5% per invoice",
    painPoints: [
      "Licensed guards are paid weekly; commercial and government clients pay on net terms.",
      "Winning a new site or contract means staffing up before the first invoice is collected.",
      "Thin margins make even a single late-paying client a real cash flow threat.",
    ],
    benefits: [
      { title: "Government and commercial mix supported", body: "Facilities are structured around your actual client base, whether that's retail, corporate campuses, or public sector contracts." },
      { title: "Payroll-first advance structuring", body: "Advances can be timed to land ahead of your weekly or biweekly payroll runs." },
      { title: "Scales with new contracts", body: "Bring on a new site or client and your funding line grows with the added billing." },
    ],
    useCases: ["Uniformed guard services", "Mobile patrol & alarm response", "Executive & event security", "Investigation & consulting firms"],
    documentsNeeded: ["Client service agreement", "Signed post orders / timesheets", "AR aging report", "Payroll register"],
    stat: { value: "92%", label: "Top-tier advance rate for qualified accounts" },
  },
  {
    slug: "janitorial",
    name: "Janitorial & Facilities",
    icon: "🧹",
    metaTitle: "Janitorial & Facilities Services Factoring | FactorNexa",
    metaDescription:
      "Cleaning crews, supplies, and payroll don't wait on net-30 commercial contracts. Janitorial and facilities services factoring keeps operations running.",
    headline: "Cover crews and supplies before commercial clients pay.",
    subheadline:
      "Factoring for janitorial, facilities maintenance, and commercial cleaning companies billing on net-30 to net-60 contracts.",
    monthlyLimit: "Up to $500K/mo",
    advanceRate: "85–92%",
    feeRange: "1.75–3.5% per invoice",
    painPoints: [
      "Cleaning supplies and hourly labor are recurring weekly costs against monthly billing.",
      "Adding a new commercial account means staffing up before revenue arrives.",
      "Property management and commercial clients often pay slowly and inconsistently.",
    ],
    benefits: [
      { title: "Recurring contract friendly", body: "Monthly service contracts are ideal factoring collateral — predictable, recurring, and easy to underwrite." },
      { title: "Multi-site consolidation", body: "Factor invoices across dozens of sites and clients under one facility with a single reporting view." },
      { title: "Fast onboarding for new contracts", body: "Add a newly won account to your facility quickly so staffing isn't delayed by cash flow." },
    ],
    useCases: ["Commercial cleaning companies", "Facilities maintenance providers", "Property services contractors", "Specialty (medical, industrial) cleaning firms"],
    documentsNeeded: ["Signed service agreement", "Monthly service invoice", "AR aging report", "Payroll register"],
    stat: { value: "24–48 hrs", label: "Typical time to first funding after approval" },
  },
  {
    slug: "oil-gas",
    name: "Oil & Gas Services",
    icon: "🛢️",
    metaTitle: "Oil & Gas Services Factoring | FactorNexa",
    metaDescription:
      "Operators pay on their own schedule. Oil and gas oilfield services factoring gets equipment, crews, and vendors paid without waiting.",
    headline: "Get paid on your schedule, not the operator's.",
    subheadline:
      "Factoring for oilfield service companies, haulers, and equipment providers billing E&P operators on extended terms.",
    monthlyLimit: "Up to $2M/mo",
    advanceRate: "80–90%",
    feeRange: "2–4% per invoice",
    painPoints: [
      "Operators can take 45-90+ days to process and pay field service invoices.",
      "Equipment, fuel, and crew costs are due immediately regardless of payment cycles.",
      "Commodity price swings make bank lenders hesitant even for well-run service companies.",
    ],
    benefits: [
      { title: "Understands operator payment practices", body: "Underwriting is built around how E&P operators and midstream companies actually pay, not generic B2B assumptions." },
      { title: "Handles ticket-based billing", body: "Facilities work with field ticket and job-based invoicing common in oilfield services." },
      { title: "Not tied to commodity price swings", body: "Approval is based on your customers' payment history, not oil and gas price volatility." },
    ],
    useCases: ["Oilfield service & equipment companies", "Trucking & hauling for E&P operators", "Well servicing & workover crews", "Midstream service providers"],
    documentsNeeded: ["Signed field tickets", "Master service agreement (MSA)", "AR aging report", "Certificate of insurance"],
    stat: { value: "90%", label: "Advance rate available on top-tier operator invoices" },
  },
  {
    slug: "technology-consultants",
    name: "Technology Consultants",
    icon: "🖥️",
    metaTitle: "IT & Technology Consulting Factoring | FactorNexa",
    metaDescription:
      "Bridge payroll for consultants and developers while enterprise clients pay on net-45 to net-60 terms. Technology consulting factoring built for growth.",
    headline: "Fund your bench while enterprise clients pay on their own clock.",
    subheadline:
      "Factoring for IT staffing, software consultancies, and managed service providers billing net-45 to net-60 enterprise clients.",
    monthlyLimit: "Up to $1M/mo",
    advanceRate: "85–92%",
    feeRange: "1.5–3% per invoice",
    painPoints: [
      "Consultant and developer payroll runs biweekly against much slower enterprise billing cycles.",
      "Landing a large enterprise client is a cash flow event before it's a growth event.",
      "Recurring MSP contracts and one-off project invoices need different funding treatment.",
    ],
    benefits: [
      { title: "Enterprise client credit strength", body: "Fortune 1000 and mid-market enterprise clients typically support strong advance rates and lower fees." },
      { title: "Time & materials and fixed-fee support", body: "We factor both T&M billing and milestone-based project invoices." },
      { title: "Fast facility scaling", body: "Add new enterprise clients to your facility as you land them, without a full re-underwrite." },
    ],
    useCases: ["IT staffing & consulting firms", "Software development shops", "Managed service providers (MSPs)", "Cybersecurity consultancies"],
    documentsNeeded: ["Signed statement of work / MSA", "Approved timesheets or milestone sign-off", "AR aging report", "Recent bank statements"],
    stat: { value: "92%", label: "Top advance rate on enterprise-billed invoices" },
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: "💼",
    metaTitle: "Professional Services Firm Factoring | FactorNexa",
    metaDescription:
      "Marketing agencies, consulting firms, and B2B service providers use factoring to bridge net-30 to net-90 client terms without giving up equity.",
    headline: "Fund payroll and operations while clients pay on their terms.",
    subheadline:
      "Factoring for agencies, consulting firms, and B2B professional service businesses with net-30 to net-90 clients.",
    monthlyLimit: "Up to $1M/mo",
    advanceRate: "80–90%",
    feeRange: "1.75–3.5% per invoice",
    painPoints: [
      "Payroll and overhead are fixed monthly costs against variable, often slow, client payment terms.",
      "Retainer and project-based billing create uneven cash flow throughout the year.",
      "Banks often view service firms as \"asset-light\" and hard to lend against.",
    ],
    benefits: [
      { title: "Retainer and project billing supported", body: "Facilities flex around recurring retainers as well as one-time project invoices." },
      { title: "No equity given up", body: "Fund growth by selling receivables, not by giving investors a stake in your firm." },
      { title: "Fast approval for service firms", body: "Underwriting focuses on client credit quality, which service firms with strong client rosters usually have plenty of." },
    ],
    useCases: ["Marketing & advertising agencies", "Management & business consultants", "Engineering & architecture firms", "B2B professional service providers"],
    documentsNeeded: ["Signed engagement letter / SOW", "Approved invoice or milestone sign-off", "AR aging report", "Recent bank statements"],
    stat: { value: "1–3 days", label: "Typical time from application to funded account" },
  },
];

export function getIndustryBySlug(slug: string): IndustryContent | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
