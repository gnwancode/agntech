import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated, verifyCsrf } from "@/lib/auth";
import { getSiteConfig, updateSiteConfig } from "@/lib/db";
import { SiteConfig } from "@/types";

const ALLOWED_SITE_FIELDS: (keyof SiteConfig)[] = [
  "username", "displayName", "bio", "profileImageUrl", "bannerImageUrl", "socialLinks",
];

function validateSiteUpdate(body: Record<string, unknown>): Partial<SiteConfig> {
  const validated: Record<string, unknown> = {};
  for (const key of ALLOWED_SITE_FIELDS) {
    if (key in body) {
      const val = body[key];
      if (typeof val === "string" && val.length > 2000) continue;
      validated[key] = val;
    }
  }
  return validated as Partial<SiteConfig>;
}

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
  if (!(await verifyCsrf(request))) {
    return NextResponse.json({ error: "Invalid request" }, { status: 403 });
  }

  const body = await request.json();
  const validated = validateSiteUpdate(body);

  if (Object.keys(validated).length === 0) {
    return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
  }

  try {
    const site = await updateSiteConfig(validated);
    return NextResponse.json({ site });
  } catch (error: unknown) {
    console.error("Failed to update site config:", error);
    return NextResponse.json({ error: "Failed to update site config" }, { status: 500 });
  }
}
