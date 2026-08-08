import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

const profileSchema = z.object({
  fullName: z.string().trim().min(1, "Name is required").max(160),
  businessName: z.string().trim().max(160).optional().nullable(),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9()+\-.\s]{7,20}$/, "Enter a valid phone number")
    .optional()
    .nullable(),
});

export async function PATCH(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      fullName: parsed.data.fullName,
      businessName: parsed.data.businessName || null,
      phone: parsed.data.phone || null,
    },
  });

  return NextResponse.json({
    fullName: updated.fullName,
    businessName: updated.businessName,
    phone: updated.phone,
  });
}
