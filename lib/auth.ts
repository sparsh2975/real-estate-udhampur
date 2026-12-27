import crypto from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "reu_admin_session";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

/**
 * This is intentionally simple: one shared admin password, one HMAC-signed
 * cookie, no user accounts or roles. That's enough for a small site with a
 * single admin, but set a strong, unique ADMIN_SESSION_SECRET and
 * ADMIN_PASSWORD in `.env.local` (never commit that file), and put the
 * site behind HTTPS in production.
 */
function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (!secret) {
    throw new Error(
      "Set ADMIN_SESSION_SECRET (or at least ADMIN_PASSWORD) in your .env.local file."
    );
  }
  return secret;
}

export function createSessionToken(): string {
  const issuedAt = Date.now().toString();
  const sig = crypto.createHmac("sha256", getSecret()).update(issuedAt).digest("hex");
  return `${issuedAt}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const [issuedAt, sig] = token.split(".");
  if (!issuedAt || !sig) return false;

  let expectedSig: string;
  try {
    expectedSig = crypto.createHmac("sha256", getSecret()).update(issuedAt).digest("hex");
  } catch {
    return false;
  }

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  const age = Date.now() - Number(issuedAt);
  return Number.isFinite(age) && age >= 0 && age <= MAX_AGE_MS;
}

export function checkPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !password) return false;
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Use inside Server Components and Route Handlers only. */
export function isAuthed(): boolean {
  try {
    const token = cookies().get(SESSION_COOKIE)?.value;
    return verifySessionToken(token);
  } catch {
    return false;
  }
}
