import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { uploadFile, deleteFile } from "@/lib/db";

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const bucket = formData.get("bucket") as string;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (!bucket || !["product-images", "product-files"].includes(bucket)) {
    return NextResponse.json(
      { error: "Invalid bucket. Use 'product-images' or 'product-files'" },
      { status: 400 }
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const timestamp = Date.now();
    const ext = file.name.split(".").pop() || "bin";
    const filePath = `${timestamp}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

    const publicUrl = await uploadFile(
      bucket,
      filePath,
      buffer,
      file.type || "application/octet-stream"
    );

    return NextResponse.json({ url: publicUrl, path: filePath });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

  try {
    await deleteFile(bucket, path);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Delete failed" },
      { status: 500 }
    );
  }
}
