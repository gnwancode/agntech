import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated, verifyCsrf } from "@/lib/auth";
import { getAllProducts, createProduct, updateProduct, deleteProduct } from "@/lib/db";
import { Product } from "@/types";

function isPostgresDuplicateError(e: unknown): boolean {
  const err = e as { code?: string; message?: string };
  return (
    err.code === "23505" ||
    (err.message || "").includes("duplicate key value violates unique constraint")
  );
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const products = await getAllProducts();
    return NextResponse.json({ products });
  } catch (e) {
    console.error("Failed to fetch products:", e);
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await verifyCsrf(request))) {
    return NextResponse.json({ error: "Invalid request" }, { status: 403 });
  }

  const body = await request.json();
  const { name, price, description, imageUrl, downloadUrl, category } = body;

  if (!name || price === undefined) {
    return NextResponse.json({ error: "Name and price are required" }, { status: 400 });
  }

  const numericPrice = Number(price);
  if (isNaN(numericPrice) || numericPrice < 0) {
    return NextResponse.json({ error: "Price must be a non-negative number" }, { status: 400 });
  }

  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  try {
    const newProduct = await createProduct({
      slug,
      name,
      price: numericPrice,
      description: description || "",
      imageUrl: imageUrl || "",
      downloadUrl: downloadUrl || "",
      category: category || "tool",
      isFree: numericPrice === 0,
      isActive: true,
    });
    return NextResponse.json({ product: newProduct }, { status: 201 });
  } catch (error: unknown) {
    if (isPostgresDuplicateError(error)) {
      return NextResponse.json(
        { error: "Product with this slug already exists" },
        { status: 409 }
      );
    }
    console.error("Failed to create product:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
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
  const { slug, ...updates } = body;

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  if (updates.price !== undefined) {
    const p = Number(updates.price);
    if (isNaN(p) || p < 0) {
      return NextResponse.json({ error: "Price must be a non-negative number" }, { status: 400 });
    }
    updates.price = p;
    updates.isFree = p === 0;
  }

  try {
    const product = await updateProduct(slug, updates as Partial<Product>);
    return NextResponse.json({ product });
  } catch (error: unknown) {
    console.error("Failed to update product:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await verifyCsrf(request))) {
    return NextResponse.json({ error: "Invalid request" }, { status: 403 });
  }

  let slug: string;
  try {
    const body = await request.json();
    slug = body.slug;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  try {
    await deleteProduct(slug);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Failed to delete product:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
