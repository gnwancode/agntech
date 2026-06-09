import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const product = await getProductBySlug(slug);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({
      product: {
        name: product.name,
        price: product.price,
        slug: product.slug,
        description: product.description,
        isFree: product.isFree,
      },
    });
  } catch (e) {
    console.error("Failed to fetch product:", e);
    return NextResponse.json(
      { error: "Database not configured. Please set up Supabase." },
      { status: 503 }
    );
  }
}
