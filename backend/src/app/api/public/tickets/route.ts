import { corsPreflight, jsonWithCors } from "@/lib/cors";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { CreateTicketSchema } from "@/lib/schemas";
import { storage } from "@/lib/storage";

export const runtime = "nodejs";

export async function OPTIONS(request: Request) {
  return corsPreflight(request, "POST, OPTIONS");
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`ticket:${ip}`, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return jsonWithCors(
      request,
      { ok: false, message: "Terlalu banyak pengajuan. Silakan coba beberapa menit lagi." },
      429,
      "POST, OPTIONS",
      { "Retry-After": String(limit.retryAfterSec) }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonWithCors(request, { ok: false, message: "Format JSON tidak valid." }, 400, "POST, OPTIONS");
  }

  const parsed = CreateTicketSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonWithCors(
      request,
      { ok: false, message: parsed.error.issues[0]?.message ?? "Data tiket tidak valid." },
      400,
      "POST, OPTIONS"
    );
  }

  try {
    const ticket = await storage.createTicket(parsed.data);
    // Hanya kembalikan tanda terima nomor tiket, jangan pernah daftar tiket publik
    return jsonWithCors(
      request,
      {
        ok: true,
        ticket: {
          ticketId: ticket.ticketId,
          jenis: ticket.jenis,
          status: ticket.status,
          createdAt: ticket.createdAt
        }
      },
      201,
      "POST, OPTIONS"
    );
  } catch {
    return jsonWithCors(
      request,
      { ok: false, message: "Gagal menyimpan pengajuan tiket." },
      500,
      "POST, OPTIONS"
    );
  }
}
