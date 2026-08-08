import type { ApplicationInput } from "./validations";

export type QualificationTier = "strong" | "likely" | "manual_review" | "not_qualified";

export interface QualificationResult {
  score: number;
  tier: QualificationTier;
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

/**
 * Rules-based pre-qualification score. Factoring underwriting leans on the
 * creditworthiness of the *customer's customers*, not the applicant's credit,
 * so this only screens for the signals a broker can see pre-underwriting.
 */
export function qualifyApplication(input: ApplicationInput): QualificationResult {
  let score = 0;
  const reasons: string[] = [];

  // Amount to factor: sweet spot for most factoring lines is $10k-$1M/mo.
  if (input.amountToFactor >= 10_000 && input.amountToFactor <= 1_000_000) {
    score += 30;
    reasons.push("Requested amount is within typical factoring line size");
  } else if (input.amountToFactor > 1_000_000) {
    score += 22;
    reasons.push("Large facility size — routed for senior underwriting review");
  } else {
    score += 12;
    reasons.push("Requested amount is below typical minimums — may need bundling");
  }

  // Time in business.
  switch (input.yearsInBusiness) {
    case "5+":
      score += 25;
      reasons.push("5+ years in business strengthens approval odds");
      break;
    case "2-5":
      score += 20;
      reasons.push("2-5 years in business is a solid track record");
      break;
    case "1-2":
      score += 14;
      reasons.push("1-2 years in business is workable for most factors");
      break;
    default:
      score += 6;
      reasons.push("Under 1 year in business — startup-friendly factors only");
  }

  // Industry eligibility.
  if (ELIGIBLE_INDUSTRIES.has(input.industry)) {
    score += 20;
    reasons.push(`${input.industry} is a well-served factoring industry`);
  } else {
    score += 8;
    reasons.push("Industry reviewed case-by-case");
  }

  // Payment terms: factoring exists to bridge net terms; longer terms are the target.
  switch (input.paymentTerms) {
    case "Net 30":
    case "Net 45":
    case "Net 60":
      score += 15;
      reasons.push(`${input.paymentTerms} terms are an ideal fit for factoring`);
      break;
    case "Net 90":
      score += 12;
      reasons.push("Net 90 terms qualify, longer cycle may affect fee tier");
      break;
    default:
      score += 8;
      reasons.push("Shorter payment terms reduce the funding gap factoring solves");
  }

  // Monthly volume consistency, if provided.
  if (input.monthlyVolume && input.monthlyVolume > 0) {
    if (input.monthlyVolume >= input.amountToFactor) {
      score += 10;
      reasons.push("Monthly invoice volume supports the requested amount");
    } else {
      score += 4;
      reasons.push("Requested amount is high relative to stated monthly volume");
    }
  }

  score = Math.max(0, Math.min(100, score));

  let tier: QualificationTier;
  if (score >= 75) tier = "strong";
  else if (score >= 55) tier = "likely";
  else if (score >= 30) tier = "manual_review";
  else tier = "not_qualified";

  return { score, tier, reasons };
}

export const TIER_LABELS: Record<QualificationTier, string> = {
  strong: "Strong Match",
  likely: "Likely to Qualify",
  manual_review: "Needs Manual Review",
  not_qualified: "Not a Fit Right Now",
};

export const TIER_DESCRIPTIONS: Record<QualificationTier, string> = {
  strong: "Your profile lines up well with our factoring partners. A funding specialist will reach out shortly with next steps.",
  likely: "You're a good candidate for factoring. We may ask a few follow-up questions before sending your term sheet.",
  manual_review: "Your application needs a closer look from our underwriting team before we can quote terms.",
  not_qualified: "Based on what you've shared, factoring may not be the best fit today — but requirements vary by partner, so a specialist will still follow up.",
};
