import "server-only";
import crypto from "crypto";

export const SESSION_COOKIE_NAME = "samasta_admin_session";
export const SESSION_MAX_AGE_SEC = 60 * 60 * 8; // 8 jam

export interface SessionPayload {
  username: string;
  role: "admin";
  iat: number;
  exp: number;
}

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET ?? "";
  if (secret.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SESSION_SECRET wajib diisi minimal 32 karakter pada mode produksi.");
    }
    return "dev-only-fallback-secret-change-me-in-env-32bytes";
  }
  return secret;
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function hashPasswordScrypt(password: string, salt?: string): string {
  const usedSalt = salt ?? crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, usedSalt, 64).toString("hex");
  return `scrypt$${usedSalt}$${derived}`;
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const envUser = (process.env.ADMIN_USERNAME ?? "").trim();
  const envPass = process.env.ADMIN_PASSWORD ?? "";

  if (!envUser || !envPass) {
    return false;
  }

  const userOk = safeEqualString(username.trim(), envUser);
  let passOk = false;

  if (envPass.startsWith("scrypt$")) {
    const parts = envPass.split("$");
    if (parts.length === 3 && parts[1] && parts[2]) {
      const candidate = crypto.scryptSync(password, parts[1], 64);
      const expected = Buffer.from(parts[2], "hex");
      if (candidate.length === expected.length) {
        passOk = crypto.timingSafeEqual(candidate, expected);
      }
    }
  } else {
    // Derive scrypt hash per comparison using fixed server salt derived from SESSION_SECRET
    const salt = crypto.createHash("sha256").update(getSessionSecret()).digest("hex").slice(0, 32);
    const candidate = crypto.scryptSync(password, salt, 64);
    const expected = crypto.scryptSync(envPass, salt, 64);
    passOk = crypto.timingSafeEqual(candidate, expected);
  }

  return userOk && passOk;
}

function signData(data: string): string {
  return crypto.createHmac("sha256", getSessionSecret()).update(data).digest("base64url");
}

export function createSessionToken(username: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    username,
    role: "admin",
    iat: nowSec,
    exp: nowSec + SESSION_MAX_AGE_SEC
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signData(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = signData(encoded);
  if (!safeEqualString(sig, expectedSig)) return null;

  try {
    const raw = Buffer.from(encoded, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as SessionPayload;
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      !parsed ||
      parsed.role !== "admin" ||
      typeof parsed.username !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= nowSec
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC
  };
}
