import type { WizardInput } from "./validations";
import { getIndustryBySlug } from "./content/industries";

export interface WizardQualification {
  score: number;
  fundingReadiness: "Ready Now" | "Needs Preparation" | "Not Ready Yet";
  estimatedAdvanceRateLow: number;
  estimatedAdvanceRateHigh: number;
  estimatedFundingAmount: number;
  riskScore: number;
  approvalProbability: number;
  recommendedProgram: string;
  requiredDocuments: string[];
  nextSteps: string[];
  reasons: string[];
}

const ELIGIBLE_INDUSTRIES = new Set([
  "Freight & Trucking",
  "Staffing Agencies",
  "Construction",
  "Government Contractors",
  "Manufacturing",
  "Healthcare",
  "IT Services",
  "Agriculture",
]);

// Maps the application-form industry labels (lib/validations INDUSTRIES) to an
// /industries/[slug] content entry, used only to borrow its document checklist.
const INDUSTRY_SLUG_MAP: Record<string, string> = {
  "Freight & Trucking": "trucking",
  "Staffing Agencies": "staffing",
  Construction: "construction",
  "Government Contractors": "government-contractors",
  Manufacturing: "manufacturing",
  Healthcare: "healthcare",
  "IT Services": "technology-consultants",
};

function dsoDays(band: string): number {
  switch (band) {
    case "Under 30 days":
      return 25;
    case "30-45 days":
      return 38;
    case "45-60 days":
      return 52;
    case "60-90 days":
      return 75;
    default:
      return 100;
  }
}

function concentrationPct(band: string): number {
  switch (band) {
    case "Under 20%":
      return 15;
    case "20-40%":
      return 30;
    case "40-60%":
      return 50;
    default:
      return 70;
  }
}

export function qualifyWizard(input: WizardInput): WizardQualification {
  let score = 0;
  let risk = 0;
  const reasons: string[] = [];

  // Time in business (0-15)
  const yibPoints: Record<string, number> = { "5+": 15, "2-5": 12, "1-2": 8, "<1": 4 };
  score += yibPoints[input.yearsInBusiness] ?? 4;
  reasons.push(
    input.yearsInBusiness === "5+" || input.yearsInBusiness === "2-5"
      ? `${input.yearsInBusiness} years in business is a strong, established track record.`
      : `${input.yearsInBusiness} years in business is workable, though newer companies get extra scrutiny on customer credit.`
  );

  // Industry eligibility (0-12)
  if (ELIGIBLE_INDUSTRIES.has(input.industry)) {
    score += 12;
    reasons.push(`${input.industry} is one of our core, well-served factoring industries.`);
  } else {
    score += 5;
    reasons.push(`${input.industry} is reviewed case-by-case — still fundable, just less standardized.`);
  }

  // Payment terms (0-10)
  const termsPoints: Record<string, number> = { "Net 15": 5, "Net 30": 10, "Net 45": 10, "Net 60": 9, "Net 90": 6 };
  score += termsPoints[input.paymentTerms] ?? 6;
  reasons.push(`${input.paymentTerms} payment terms create a funding gap that's squarely what factoring is built to close.`);

  // DSO (0-12, lower is better) + risk contribution
  const dso = dsoDays(input.averageDSO);
  if (dso <= 35) {
    score += 12;
    reasons.push("Your average days-sales-outstanding is fast, which supports strong advance rates.");
  } else if (dso <= 55) {
    score += 9;
  } else if (dso <= 80) {
    score += 6;
    risk += 10;
  } else {
    score += 2;
    risk += 20;
    reasons.push("Your average DSO is on the slower side, which factors into a higher reserve and closer monitoring.");
  }

  // Customer credit quality (0-15) + risk
  const creditPoints: Record<string, number> = { Excellent: 15, Good: 12, Fair: 7, Poor: 1, "Not sure": 6 };
  const creditRisk: Record<string, number> = { Excellent: 0, Good: 5, Fair: 15, Poor: 30, "Not sure": 15 };
  score += creditPoints[input.creditQuality] ?? 6;
  risk += creditRisk[input.creditQuality] ?? 15;
  if (input.creditQuality === "Excellent" || input.creditQuality === "Good") {
    reasons.push("Your customers' credit quality is a major strength — underwriting leans on this more than your own credit.");
  } else if (input.creditQuality === "Poor") {
    reasons.push("Weaker customer credit quality will likely mean a lower advance rate or non-recourse terms.");
  }

  // Customer concentration (0-10) + risk
  const concentration = concentrationPct(input.largestCustomerConcentration);
  if (concentration <= 20) {
    score += 10;
  } else if (concentration <= 40) {
    score += 8;
    risk += 8;
  } else if (concentration <= 60) {
    score += 5;
    risk += 18;
    reasons.push("Your largest customer makes up a meaningful share of receivables — expect extra underwriting on that account specifically.");
  } else {
    score += 2;
    risk += 28;
    reasons.push("High customer concentration is a real risk factor; approval will hinge heavily on that one customer's credit.");
  }

  // Bad debt / slow payers (0-8) + risk
  if (input.badDebtHistory === "No") {
    score += 8;
  } else {
    score += 2;
    risk += 15;
    reasons.push("Prior bad debt will be reviewed closely — non-recourse terms may be recommended to limit your exposure.");
  }
  if (input.slowPayingCustomers === "Yes") {
    risk += 8;
  }

  // Government invoices (0-8) — generally a strength, reliable payer
  if (input.governmentInvoices === "Yes") {
    score += 8;
    reasons.push("Government invoices are backed by reliable, if sometimes slow, agency payment — a plus for underwriting.");
  } else {
    score += 4;
  }

  // Consumer invoices — factoring is a B2B tool; heavy consumer mix hurts fit
  if (input.consumerInvoices === "Yes") {
    score -= 10;
    risk += 10;
    reasons.push("Factoring is built around business-to-business invoices — a significant consumer invoice mix may limit what can be factored.");
  }

  // Requested amount vs. stated volume (0-10)
  const monthlyVolumeEstimate = input.monthlyInvoiceCount * input.averageInvoiceAmount;
  if (monthlyVolumeEstimate > 0) {
    const ratio = input.amountRequested / monthlyVolumeEstimate;
    if (ratio <= 1.1) {
      score += 10;
      reasons.push("Your requested amount lines up well with your actual monthly invoice volume.");
    } else if (ratio <= 2) {
      score += 6;
    } else {
      score += 2;
      risk += 10;
      reasons.push("Your requested amount is high relative to your stated monthly invoice volume — expect it to be phased in as volume grows.");
    }
  } else {
    score += 4;
  }

  // Existing financing (0-10) — existing factor is neutral-negative (buyout needed), heavy existing debt is a mild negative
  let financingPoints = 10;
  if (input.currentFactor === "Yes") {
    financingPoints -= 4;
    reasons.push("An existing factoring relationship usually means a straightforward buyout of your current facility, not a blocker.");
  }
  if (input.existingBankLoan === "Yes") financingPoints -= 2;
  if (input.existingLineOfCredit === "Yes") financingPoints -= 2;
  score += Math.max(0, financingPoints);

  score = Math.max(0, Math.min(100, Math.round(score)));
  risk = Math.max(0, Math.min(100, Math.round(risk)));

  const approvalProbability = Math.max(5, Math.min(97, Math.round(score * 0.9 - risk * 0.25 + 10)));

  let fundingReadiness: WizardQualification["fundingReadiness"];
  if (score >= 70 && risk <= 35) fundingReadiness = "Ready Now";
  else if (score >= 45) fundingReadiness = "Needs Preparation";
  else fundingReadiness = "Not Ready Yet";

  // Advance rate band
  let advanceLow = 70;
  let advanceHigh = 80;
  if (input.creditQuality === "Excellent" && concentration <= 40) {
    advanceLow = 90;
    advanceHigh = 97;
  } else if (input.creditQuality === "Good" || (input.creditQuality === "Excellent" && concentration > 40)) {
    advanceLow = 85;
    advanceHigh = 92;
  } else if (input.creditQuality === "Fair") {
    advanceLow = 78;
    advanceHigh = 88;
  } else {
    advanceLow = 70;
    advanceHigh = 80;
  }
  if (input.governmentInvoices === "Yes") {
    advanceHigh = Math.min(97, advanceHigh + 3);
  }

  const estimatedFundingAmount = Math.round(
    Math.min(input.amountRequested, Math.max(monthlyVolumeEstimate, input.amountRequested * 0.6)) * (advanceLow / 100)
  );

  // Recommended program
  let recommendedProgram = "Standard Recourse Factoring";
  if (input.consumerInvoices === "Yes" && concentrationPct(input.largestCustomerConcentration) < 40) {
    recommendedProgram = "Not a fit for traditional invoice factoring — a business line of credit or MCA may suit consumer receivables better";
  } else if (input.governmentInvoices === "Yes") {
    recommendedProgram = "Government Receivables Factoring (Assignment of Claims Act)";
  } else if (input.badDebtHistory === "Yes" || input.creditQuality === "Poor" || concentration > 60) {
    recommendedProgram = "Non-Recourse Factoring";
  } else if (input.fundingFrequency === "As needed" || input.fundingFrequency === "One-time") {
    recommendedProgram = "Spot Factoring (invoice-by-invoice)";
  } else {
    recommendedProgram = "Whole-Ledger Recourse Factoring";
  }

  // Required documents — base checklist + industry-specific additions
  const requiredDocuments = new Set<string>([
    "Accounts receivable aging report",
    "Sample invoice with supporting proof of work",
    "Certificate of incorporation / business formation documents",
    "Voided business bank check",
    "2-3 months of recent business bank statements",
  ]);
  const slug = INDUSTRY_SLUG_MAP[input.industry];
  const industryContent = slug ? getIndustryBySlug(slug) : undefined;
  industryContent?.documentsNeeded.forEach((d) => requiredDocuments.add(d));
  if (input.governmentInvoices === "Yes") {
    requiredDocuments.add("SAM.gov registration and Assignment of Claims documentation");
  }
  if (input.currentFactor === "Yes") {
    requiredDocuments.add("Payoff letter from your current factoring company");
  }

  // Next steps by readiness tier
  const nextSteps: string[] =
    fundingReadiness === "Ready Now"
      ? [
          "A funding specialist will call you within 1 business day with indicative terms.",
          "Create your secure client portal and upload the documents listed below.",
          "Sign your facility agreement and fund your first invoice — often within 24-48 hours.",
        ]
      : fundingReadiness === "Needs Preparation"
      ? [
          "A funding specialist will review your specific customer concentration and credit details.",
          "Gather the documents below so underwriting can move quickly once you're ready.",
          "We may recommend a smaller starting facility that scales as your file strengthens.",
        ]
      : [
          "A funding specialist will follow up to understand your situation in more detail — requirements vary by partner.",
          "Consider whether a portion of your invoices (e.g., only your strongest customers) could be spot-factored instead.",
          "Revisit in 3-6 months if the blocker is time-in-business or a resolving credit issue.",
        ];

  return {
    score,
    fundingReadiness,
    estimatedAdvanceRateLow: advanceLow,
    estimatedAdvanceRateHigh: advanceHigh,
    estimatedFundingAmount,
    riskScore: risk,
    approvalProbability,
    recommendedProgram,
    requiredDocuments: Array.from(requiredDocuments),
    nextSteps,
    reasons,
  };
}
