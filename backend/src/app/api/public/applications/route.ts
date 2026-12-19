import { corsPreflight, jsonWithCors } from "@/lib/cors";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { CreateApplicationSchema } from "@/lib/schemas";
import { storage } from "@/lib/storage";

export const runtime = "nodejs";

export async function OPTIONS(request: Request) {
  return corsPreflight(request, "POST, OPTIONS");
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`oprec:${ip}`, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return jsonWithCors(
      request,
      { ok: false, message: "Terlalu banyak pengiriman formulir. Silakan coba lagi nanti." },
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

  const parsed = CreateApplicationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonWithCors(
      request,
      { ok: false, message: parsed.error.issues[0]?.message ?? "Data pendaftaran tidak valid." },
      400,
      "POST, OPTIONS"
    );
  }

  try {
    const record = await storage.createApplication(parsed.data);
    return jsonWithCors(
      request,
      {
        ok: true,
        application: {
          regId: record.regId,
          nama: record.nama,
          pilihan1: record.pilihan1,
          createdAt: record.createdAt
        }
      },
      201,
      "POST, OPTIONS"
    );
  } catch {
    return jsonWithCors(
      request,
      { ok: false, message: "Gagal menyimpan pendaftaran." },
      500,
      "POST, OPTIONS"
    );
  }
}
