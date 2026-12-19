import "server-only";
import { NextResponse } from "next/server";

function getAllowedOrigins(): string[] {
  const raw = process.env.ALLOWED_ORIGINS ?? "http://localhost:5500,http://127.0.0.1:5500";
  return raw
    .split(",")
    .map((s) => s.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

export function buildCorsHeaders(request: Request, methods: string): HeadersInit {
  const origin = (request.headers.get("origin") ?? "").replace(/\/+$/, "");
  const allowed = getAllowedOrigins();
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Vary": "Origin"
  };

  const isLocalDevOrigin =
    process.env.NODE_ENV !== "production" &&
    (origin === "null" || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin));

  if (origin && (allowed.includes(origin) || isLocalDevOrigin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

export function corsPreflight(request: Request, methods: string) {
  return new NextResponse(null, {
    status: 204,
    headers: buildCorsHeaders(request, methods)
  });
}

export function jsonWithCors(
  request: Request,
  body: unknown,
  status: number,
  methods: string,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...buildCorsHeaders(request, methods),
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}
