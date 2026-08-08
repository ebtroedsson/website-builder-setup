import path from "path";
import { mkdir } from "fs/promises";

// Defaults to ./uploads for local dev. In production (Docker/VPS), set
// UPLOAD_DIR to a path on a persistent volume — the app directory itself
// may be replaced wholesale on every deploy.
export const UPLOAD_ROOT = process.env.UPLOAD_DIR
  ? path.resolve(process.env.UPLOAD_DIR)
  : path.join(process.cwd(), "uploads");

export const ALLOWED_MIME_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
  "application/msword": "doc",
  "application/vnd.ms-excel": "xls",
};

export function maxUploadBytes(): number {
  const raw = process.env.MAX_UPLOAD_BYTES;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 15 * 1024 * 1024;
}

export async function userUploadDir(userId: string): Promise<string> {
  // userId comes from an authenticated session (cuid, no path separators possible),
  // never from client-supplied input, so it's safe to use directly in the path.
  const dir = path.join(UPLOAD_ROOT, userId);
  await mkdir(dir, { recursive: true });
  return dir;
}
