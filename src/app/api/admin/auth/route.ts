import { NextRequest, NextResponse } from "next/server";
import { createSession, isAuthenticated, destroySession, verifyPassword } from "@/lib/auth";

const RATE_LIMIT_MAP = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_MAP_SIZE = 10000;

function evictOldEntries(now: number): void {
  if (RATE_LIMIT_MAP.size < MAX_MAP_SIZE) return;
  for (const [key, entry] of RATE_LIMIT_MAP) {
    if (now > entry.resetAt) RATE_LIMIT_MAP.delete(key);
  }
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  evictOldEntries(now);
  const entry = RATE_LIMIT_MAP.get(ip);
  if (!entry || now > entry.resetAt) {
    if (RATE_LIMIT_MAP.size >= MAX_MAP_SIZE) return false;
    RATE_LIMIT_MAP.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_ATTEMPTS) return false;
  entry.count++;
  return true;
}

function getClientIp(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      { status: 429 }
    );
  }

  const body = await request.json();
  const { password } = body;

  if (!password || !verifyPassword(password)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await createSession();
  return NextResponse.json({ success: true });
}

export async function GET() {
  if (await isAuthenticated()) {
    return NextResponse.json({ authenticated: true });
  }
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function DELETE() {
  await destroySession();
  return NextResponse.json({ success: true });
}
