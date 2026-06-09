import { NextRequest, NextResponse } from "next/server";
import { createSession, isAuthenticated, destroySession, verifyPassword } from "@/lib/auth";

export async function POST(request: NextRequest) {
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
