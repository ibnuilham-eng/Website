import { NextRequest, NextResponse } from "next/server";
import { requireAdminRequest } from "@/lib/dal";
import { UpdateTicketSchema } from "@/lib/schemas";
import { storage } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }
  const tickets = await storage.listTickets();
  return NextResponse.json({ ok: true, data: tickets }, { headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Format JSON tidak valid." }, { status: 400 });
  }

  const parsed = UpdateTicketSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? "Data pembaruan tiket tidak valid." },
      { status: 400 }
    );
  }

  const updated = await storage.updateTicketStatus(parsed.data.ticketId, parsed.data.status);
  if (!updated) {
    return NextResponse.json({ ok: false, message: "Tiket tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, data: updated });
}

export async function DELETE(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const ticketId = request.nextUrl.searchParams.get("id")?.trim();
  if (!ticketId) {
    return NextResponse.json({ ok: false, message: "Parameter id tiket wajib disertakan." }, { status: 400 });
  }

  const deleted = await storage.deleteTicket(ticketId);
  if (!deleted) {
    return NextResponse.json({ ok: false, message: "Tiket tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
