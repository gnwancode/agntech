import { NextRequest, NextResponse } from "next/server";
import { createTransaction as createSnapTransaction } from "@/lib/midtrans";
import { getProductBySlug, createTransaction } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productSlug, customerName, customerEmail } = body;

    if (!productSlug || !customerName || !customerEmail) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const product = await getProductBySlug(productSlug);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (product.price === 0) {
      return NextResponse.json(
        { error: "Free product, no payment needed" },
        { status: 400 }
      );
    }

    const orderId = `AGN-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: product.price,
      },
      customer_details: {
        first_name: customerName,
        email: customerEmail,
      },
      item_details: [
        {
          id: product.slug,
          price: product.price,
          quantity: 1,
          name: product.name,
        },
      ],
    };

    const result = await createSnapTransaction(parameter);

    await createTransaction({
      orderId,
      productSlug: product.slug,
      customerName,
      customerEmail,
      grossAmount: product.price,
      status: "pending",
    });

    return NextResponse.json({
      token: result.token,
      redirectUrl: result.redirectUrl,
      orderId,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Payment error" },
      { status: 500 }
    );
  }
}
