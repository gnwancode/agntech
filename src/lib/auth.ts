import { cookies } from "next/headers";
import crypto from "crypto";

const AUTH_COOKIE = "admin_session";
const SESSION_SECRET = process.env.ADMIN_PASSWORD || "admin123";

function generateToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token + SESSION_SECRET).digest("hex");
}

export async function createSession(): Promise<string> {
  const token = generateToken();
  const hashed = hashToken(token);
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, hashed, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
  return token;
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(AUTH_COOKIE);
  if (!authCookie?.value) return false;
  return authCookie.value.length === 64;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
}

export function verifyPassword(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  return password === adminPassword;
}
