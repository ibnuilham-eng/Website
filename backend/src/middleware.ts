import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE_NAME = "samasta_admin_session";

/**
 * Lapis UX redirect saja (fast-path).
 * Verifikasi kriptografi tetap wajib dilakukan di DAL (src/lib/dal.ts)
 * pada setiap Server Component dan Route Handler /api/admin/*.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasCookie = Boolean(request.cookies.get(SESSION_COOKIE_NAME)?.value);

  if (pathname.startsWith("/admin") && !hasCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
