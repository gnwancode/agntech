import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated, verifyCsrf } from "@/lib/auth";
import { uploadFile, deleteFile } from "@/lib/db";

const ALLOWED_BUCKETS = ["product-images", "product-files"];
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await verifyCsrf(request))) {
    return NextResponse.json({ error: "Invalid request" }, { status: 403 });
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const bucket = formData.get("bucket") as string;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (!bucket || !ALLOWED_BUCKETS.includes(bucket)) {
    return NextResponse.json(
      { error: `Invalid bucket. Use ${ALLOWED_BUCKETS.join(" or ")}` },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: `File too large. Maximum size is ${MAX_FILE_SIZE / 1024 / 1024}MB` },
      { status: 400 }
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const timestamp = Date.now();
    const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9._-]/g, "_");
    const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
    const filePath = `${timestamp}-${baseName}.${ext}`;

    const publicUrl = await uploadFile(
      bucket,
      filePath,
      buffer,
      file.type || "application/octet-stream"
    );

    return NextResponse.json({ url: publicUrl, path: filePath });
  } catch (error: unknown) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await verifyCsrf(request))) {
    return NextResponse.json({ error: "Invalid request" }, { status: 403 });
  }

  const searchParams = request.nextUrl.searchParams;
  const bucket = searchParams.get("bucket");
  const path = searchParams.get("path");

  if (!bucket || !path) {
    return NextResponse.json(
      { error: "Missing bucket or path" },
      { status: 400 }
    );
  }

  if (!ALLOWED_BUCKETS.includes(bucket)) {
    return NextResponse.json(
      { error: `Invalid bucket. Use ${ALLOWED_BUCKETS.join(" or ")}` },
      { status: 400 }
    );
  }

  try {
    await deleteFile(bucket, path);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Delete error:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
