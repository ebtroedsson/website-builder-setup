import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { wizardSchema } from "@/lib/validations";
import { qualifyWizard } from "@/lib/qualifyWizard";
import { getCurrentUser } from "@/lib/session";
import { rateLimit } from "@/lib/rateLimit";
import { notifySalesTeam, sendApplicantConfirmation, tagLeadByIndustry, assignPipelineStage } from "@/lib/notifications";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!rateLimit(`qualify:${ip}`, 6, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = wizardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const result = qualifyWizard(data);
  const user = await getCurrentUser();

  const record = await prisma.qualificationResult.create({
    data: {
      userId: user?.id,
      companyName: data.companyName,
      industry: data.industry,
      state: data.state,
      email: data.email,
      phone: data.phone,
      answers: JSON.stringify(data),
      score: result.score,
      fundingReadiness: result.fundingReadiness,
      estimatedAdvanceRateLow: result.estimatedAdvanceRateLow,
      estimatedAdvanceRateHigh: result.estimatedAdvanceRateHigh,
      estimatedFundingAmount: result.estimatedFundingAmount,
      riskScore: result.riskScore,
      approvalProbability: result.approvalProbability,
      recommendedProgram: result.recommendedProgram,
      requiredDocuments: JSON.stringify(result.requiredDocuments),
      nextSteps: JSON.stringify(result.nextSteps),
      reasons: JSON.stringify(result.reasons),
    },
  });

  tagLeadByIndustry(data.industry, record.id);
  assignPipelineStage(record.id, result.fundingReadiness === "Ready Now" ? "qualified" : "nurture");
  notifySalesTeam(`New Qualification Wizard submission: ${data.companyName}`, {
    id: record.id,
    score: result.score,
    fundingReadiness: result.fundingReadiness,
    estimatedFundingAmount: result.estimatedFundingAmount,
    contact: { name: data.fullName, email: data.email, phone: data.phone },
  });
  sendApplicantConfirmation(
    data.email,
    "Your FactorNexa funding readiness results",
    `Hi ${data.fullName}, your qualification score was ${result.score}/100 (${result.fundingReadiness}). A funding specialist will follow up shortly.`
  );

  return NextResponse.json({
    id: record.id,
    ...result,
  });
}
