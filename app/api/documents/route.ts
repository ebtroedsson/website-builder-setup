import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "crypto";
import path from "path";
import { writeFile } from "fs/promises";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { ALLOWED_MIME_TYPES, maxUploadBytes, userUploadDir } from "@/lib/uploads";
import { DOCUMENT_CATEGORIES } from "@/lib/validations";
import { rateLimit } from "@/lib/rateLimit";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const documents = await prisma.document.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, filename: true, category: true, mimeType: true, size: true, createdAt: true },
  });

  return NextResponse.json({ documents });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!rateLimit(`upload:${user.id}`, 30, 60_000)) {
    return NextResponse.json({ error: "Too many uploads. Please slow down." }, { status: 429 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const category = String(formData.get("category") ?? "other");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  if (!DOCUMENT_CATEGORIES.includes(category as (typeof DOCUMENT_CATEGORIES)[number])) {
    return NextResponse.json({ error: "Invalid document category." }, { status: 400 });
  }

  const extension = ALLOWED_MIME_TYPES[file.type];
  if (!extension) {
    return NextResponse.json(
      { error: "Unsupported file type. Allowed: PDF, PNG, JPG, WEBP, DOC, DOCX, XLS, XLSX." },
      { status: 400 }
    );
  }

  const maxBytes = maxUploadBytes();
  if (file.size > maxBytes) {
    return NextResponse.json({ error: `File is too large. Max size is ${Math.round(maxBytes / 1024 / 1024)}MB.` }, { status: 400 });
  }

  const storedName = `${randomUUID()}.${extension}`;
  const dir = await userUploadDir(user.id);
  const buffer = Buffer.from(await file.arrayBuffer());
  // Rooted at process.cwd()/uploads (see lib/uploads.ts) — user.id and storedName
  // are server-generated (cuid / randomUUID), never client-supplied path segments.
  await writeFile(path.join(/* turbopackIgnore: true */ dir, storedName), buffer);

  const document = await prisma.document.create({
    data: {
      userId: user.id,
      filename: file.name.slice(0, 200),
      storedName,
      mimeType: file.type,
      size: file.size,
      category,
    },
    select: { id: true, filename: true, category: true, mimeType: true, size: true, createdAt: true },
  });

  return NextResponse.json({ document });
}
