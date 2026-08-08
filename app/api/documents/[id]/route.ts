import { NextResponse } from "next/server";
import path from "path";
import { readFile, unlink } from "fs/promises";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { UPLOAD_ROOT } from "@/lib/uploads";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const document = await prisma.document.findUnique({ where: { id } });

  if (!document || document.userId !== user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const filePath = path.join(UPLOAD_ROOT, document.userId, document.storedName);
    const data = await readFile(filePath);
    const body = new Uint8Array(data);
    return new NextResponse(body, {
      headers: {
        "Content-Type": document.mimeType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(document.filename)}"`,
        "Content-Length": String(document.size),
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found on disk." }, { status: 404 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const document = await prisma.document.findUnique({ where: { id } });

  if (!document || document.userId !== user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.document.delete({ where: { id } });

  try {
    await unlink(path.join(UPLOAD_ROOT, document.userId, document.storedName));
  } catch {
    // File already gone from disk — DB record removal is what matters for the user.
  }

  return NextResponse.json({ ok: true });
}
