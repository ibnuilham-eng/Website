import { NextRequest, NextResponse } from "next/server";
import { requireAdminRequest } from "@/lib/dal";
import { storage } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }
  const applications = await storage.listApplications();
  return NextResponse.json({ ok: true, data: applications }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const regId = request.nextUrl.searchParams.get("id")?.trim();
  if (!regId) {
    return NextResponse.json({ ok: false, message: "Parameter id pendaftaran wajib disertakan." }, { status: 400 });
  }

  const deleted = await storage.deleteApplication(regId);
  if (!deleted) {
    return NextResponse.json({ ok: false, message: "Data pendaftaran tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
