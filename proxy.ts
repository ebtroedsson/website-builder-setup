import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, validateToken } from "./lib/session";

// Next.js 16 "proxy" (formerly middleware) always runs on the Node.js
// runtime, so unlike edge middleware it's safe to hit Prisma/SQLite here
// and do the real authorization check, not just a cookie-presence check.
const PUBLIC_PORTAL_PATHS = ["/portal/login", "/portal/register"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/portal") && !PUBLIC_PORTAL_PATHS.includes(pathname)) {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const user = await validateToken(token);
    if (!user) {
      const loginUrl = new URL("/portal/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/portal/:path*"],
};
