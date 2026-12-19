import { NextRequest, NextResponse } from "next/server";
import { requireAdminRequest } from "@/lib/dal";
import { UpdateContentSchema } from "@/lib/schemas";
import { storage } from "@/lib/storage";
import type { PortalContent } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }
  const content = await storage.getContent();
  return NextResponse.json({ ok: true, data: content }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: NextRequest) {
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

  const parsed = UpdateContentSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? "Payload konten tidak valid." },
      { status: 400 }
    );
  }

  const updated = await storage.saveContent(parsed.data as unknown as Partial<PortalContent>);
  return NextResponse.json({ ok: true, data: updated });
}

export async function POST(request: NextRequest) {
  const session = requireAdminRequest(request);
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }
  const fresh = await storage.resetContent();
  return NextResponse.json({ ok: true, data: fresh });
}
