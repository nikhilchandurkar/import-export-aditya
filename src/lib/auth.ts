import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "asha_admin_session";

function getSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    "asha-infinity-global-session-secret-2026"
  );
}

export function getAdminUsername(): string {
  return (process.env.ADMIN_USERNAME || "admin@ashainfinityglobal.com").trim();
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "asha-admin-2026";
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
}

export function createSessionToken(): string {
  const issuedAt = Date.now().toString();
  const sig = signPayload(issuedAt);
  return `${issuedAt}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [issuedAt, sig] = parts;
  if (!issuedAt || !sig) return false;

  const ageMs = Date.now() - Number(issuedAt);
  if (Number.isNaN(ageMs) || ageMs < 0 || ageMs > 7 * 24 * 60 * 60 * 1000) {
    return false;
  }

  const expected = signPayload(issuedAt);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
