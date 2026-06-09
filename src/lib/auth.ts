import { cookies } from "next/headers";
import crypto from "crypto";

const AUTH_COOKIE = "admin_session";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
if (!ADMIN_PASSWORD) {
  console.error("ADMIN_PASSWORD environment variable is not set. Admin panel will be inaccessible.");
}

function getSigningKey(): string {
  return ADMIN_PASSWORD || crypto.randomBytes(32).toString("hex");
}

function signPayload(payload: string): string {
  const hmac = crypto.createHmac("sha256", getSigningKey());
  hmac.update(payload);
  return hmac.digest("hex");
}

function createSignedToken(token: string): string {
  const sig = signPayload(token);
  return `${token}${sig}`;
}

function verifySignedToken(signed: string): { valid: boolean; token: string } {
  if (signed.length < 65) return { valid: false, token: "" };
  const token = signed.slice(0, 64);
  const expectedSig = signed.slice(64);
  const actualSig = signPayload(token);
  return { valid: crypto.timingSafeEqual(Buffer.from(expectedSig), Buffer.from(actualSig)), token };
}

export async function createSession(): Promise<void> {
  const token = crypto.randomBytes(32).toString("hex");
  const signed = createSignedToken(token);
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, signed, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(AUTH_COOKIE);
  if (!authCookie?.value) return false;
  return verifySignedToken(authCookie.value).valid;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
}

export function verifyPassword(password: string): boolean {
  if (!ADMIN_PASSWORD) return false;
  return crypto.timingSafeEqual(Buffer.from(password), Buffer.from(ADMIN_PASSWORD));
}
