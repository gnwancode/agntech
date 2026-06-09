import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSiteConfig, updateSiteConfig } from "@/lib/db";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const site = await getSiteConfig();
    return NextResponse.json({ site });
  } catch (e) {
    console.error("Failed to fetch site config:", e);
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  try {
    const site = await updateSiteConfig(body);
    return NextResponse.json({ site });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update site config" },
      { status: 500 }
    );
  }
}
