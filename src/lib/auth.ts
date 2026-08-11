import { cookies } from "next/headers";
import crypto from "crypto";

const AUTH_COOKIE = "admin_session";
const CSRF_COOKIE = "csrf_token";
const CSRF_HEADER = "x-csrf-token";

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
  const a = Buffer.from(expectedSig);
  const b = Buffer.from(actualSig);
  if (a.length !== b.length) return { valid: false, token: "" };
  return { valid: crypto.timingSafeEqual(a, b), token };
}

export async function createSession(): Promise<void> {
  const token = crypto.randomBytes(32).toString("hex");
  const signed = createSignedToken(token);
  const csrfToken = crypto.randomBytes(32).toString("hex");

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, signed, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  cookieStore.set(CSRF_COOKIE, csrfToken, {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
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
  cookieStore.delete(CSRF_COOKIE);
}

export async function verifyCsrf(request: { headers: Headers }): Promise<boolean> {
  const cookieStore = await cookies();
  const csrfCookie = cookieStore.get(CSRF_COOKIE);
  if (!csrfCookie?.value) return false;
  const headerToken = request.headers.get(CSRF_HEADER);
  if (!headerToken) return false;
  const a = Buffer.from(csrfCookie.value);
  const b = Buffer.from(headerToken);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function hashPassword(pw: string): string {
  return crypto.createHash("sha256").update(pw).digest("hex");
}

export function verifyPassword(password: string): boolean {
  if (!ADMIN_PASSWORD) return false;
  const a = Buffer.from(hashPassword(password));
  const b = Buffer.from(hashPassword(ADMIN_PASSWORD));
  return crypto.timingSafeEqual(a, b);
}
