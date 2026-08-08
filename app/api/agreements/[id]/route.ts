import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

const TYPE_BODY: Record<string, string> = {
  master_factoring_agreement:
    "This Master Factoring Agreement sets out the general terms under which FactorNexa's funding partner purchases eligible accounts receivable from your business, including representations, warranties, and repurchase obligations.",
  schedule: "Schedule A sets out your facility's specific terms: advance rate, fee structure, facility limit, and reserve requirements as agreed at signing.",
  notice_of_assignment: "This Notice of Assignment is the document sent to your customers directing them to remit payment on factored invoices directly to your funding partner.",
  rate_sheet: "Your current rate sheet lists the advance rate and fee tier applicable to your account as of the most recent review.",
};

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const agreement = await prisma.agreement.findUnique({ where: { id } });
  if (!agreement || agreement.userId !== user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = TYPE_BODY[agreement.type] ?? "Agreement document.";
  const content = [
    "FACTORNEXA",
    agreement.title,
    "".padEnd(40, "="),
    "",
    `Account holder: ${user.fullName}${user.businessName ? ` (${user.businessName})` : ""}`,
    `Status: ${agreement.signedAt ? `Signed ${new Date(agreement.signedAt).toLocaleDateString()}` : "Unsigned"}`,
    "",
    body,
    "",
    "This is a demo document generated for illustrative purposes.",
  ].join("\n");

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${agreement.title.replace(/[^a-z0-9]+/gi, "-")}.txt"`,
    },
  });
}
