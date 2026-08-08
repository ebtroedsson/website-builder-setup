import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { applicationSchema } from "@/lib/validations";
import { qualifyApplication, TIER_LABELS, TIER_DESCRIPTIONS } from "@/lib/qualify";
import { getCurrentUser } from "@/lib/session";
import { rateLimit } from "@/lib/rateLimit";
import { notifySalesTeam, sendApplicantConfirmation, tagLeadByIndustry, assignPipelineStage } from "@/lib/notifications";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!rateLimit(`apply:${ip}`, 8, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const qualification = qualifyApplication(data);
  const user = await getCurrentUser();

  const application = await prisma.application.create({
    data: {
      userId: user?.id,
      firstName: data.firstName,
      lastName: data.lastName,
      businessName: data.businessName,
      email: data.email,
      phone: data.phone,
      industry: data.industry,
      yearsInBusiness: data.yearsInBusiness,
      amountToFactor: data.amountToFactor,
      monthlyVolume: data.monthlyVolume ?? null,
      paymentTerms: data.paymentTerms,
      notes: data.notes ?? null,
      qualificationScore: qualification.score,
      qualificationTier: qualification.tier,
      qualificationReasons: JSON.stringify(qualification.reasons),
    },
  });

  tagLeadByIndustry(data.industry, application.id);
  assignPipelineStage(application.id, qualification.tier === "strong" || qualification.tier === "likely" ? "qualified" : "review");
  notifySalesTeam(`New application: ${data.businessName}`, {
    id: application.id,
    tier: qualification.tier,
    score: qualification.score,
    amountToFactor: data.amountToFactor,
    contact: { name: `${data.firstName} ${data.lastName}`, email: data.email, phone: data.phone },
  });
  sendApplicantConfirmation(
    data.email,
    "Your FactorNexa application",
    `Hi ${data.firstName}, we received your application (${TIER_LABELS[qualification.tier]}). A funding specialist will follow up shortly.`
  );

  return NextResponse.json({
    id: application.id,
    tier: qualification.tier,
    tierLabel: TIER_LABELS[qualification.tier],
    tierDescription: TIER_DESCRIPTIONS[qualification.tier],
  });
}
