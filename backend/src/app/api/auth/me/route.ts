import { NextRequest, NextResponse } from "next/server";
import { requireAdminRequest } from "@/lib/dal";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    authenticated: true,
    user: { username: session.username, role: session.role }
  });
}
