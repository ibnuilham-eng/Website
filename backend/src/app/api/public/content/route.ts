import { corsPreflight, jsonWithCors } from "@/lib/cors";
import { storage } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function OPTIONS(request: Request) {
  return corsPreflight(request, "GET, OPTIONS");
}

export async function GET(request: Request) {
  try {
    const content = await storage.getContent();
    return jsonWithCors(request, { ok: true, data: content }, 200, "GET, OPTIONS");
  } catch {
    return jsonWithCors(
      request,
      { ok: false, message: "Gagal memuat konten portal." },
      500,
      "GET, OPTIONS"
    );
  }
}
