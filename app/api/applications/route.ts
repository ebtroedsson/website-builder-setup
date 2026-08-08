import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { applicationSchema } from "@/lib/validations";
import { qualifyApplication, TIER_LABELS, TIER_DESCRIPTIONS } from "@/lib/qualify";
import { getCurrentUser } from "@/lib/session";
import { rateLimit } from "@/lib/rateLimit";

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

  return NextResponse.json({
    id: application.id,
    tier: qualification.tier,
    tierLabel: TIER_LABELS[qualification.tier],
    tierDescription: TIER_DESCRIPTIONS[qualification.tier],
  });
}
