import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rateLimit";
import { notifySalesTeam, sendApplicantConfirmation, tagLeadByIndustry, assignPipelineStage } from "@/lib/notifications";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!rateLimit(`contact:${ip}`, 8, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const lead = await prisma.lead.create({
    data: {
      name: data.name,
      businessName: data.businessName,
      email: data.email,
      phone: data.phone,
      industry: data.industry,
      monthlyInvoices: data.monthlyInvoices ?? null,
      fundingNeeded: data.fundingNeeded ?? null,
      message: data.message ?? null,
      consent: data.consent,
    },
  });

  tagLeadByIndustry(data.industry, lead.id);
  assignPipelineStage(lead.id, "new");
  notifySalesTeam(`New contact form submission: ${data.businessName}`, {
    id: lead.id,
    contact: { name: data.name, email: data.email, phone: data.phone },
    industry: data.industry,
  });
  sendApplicantConfirmation(
    data.email,
    "We received your message",
    `Hi ${data.name}, thanks for reaching out to FactorNexa. A funding specialist will follow up within 1 business day.`
  );

  return NextResponse.json({ id: lead.id });
}
