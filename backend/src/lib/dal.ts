import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, SessionPayload, verifySessionToken } from "./auth";

/**
 * Data Access Layer (DAL) — Defense-in-Depth!
 * Selalu verifikasi ulang sesi di dalam Server Component & API Route Handler,
 * tidak hanya mengandalkan middleware.ts (pembelajaran CVE-2025-29927).
 */
export const getAdminSession = cache(async (): Promise<SessionPayload | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
});

export const verifyAdminSession = cache(async (): Promise<SessionPayload> => {
  const session = await getAdminSession();
  if (!session) {
    redirect("/login");
  }
  return session;
});

export function requireAdminRequest(request: NextRequest): SessionPayload | null {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
