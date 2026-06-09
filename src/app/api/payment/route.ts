import { NextRequest, NextResponse } from "next/server";
import { createTransaction as createSnapTransaction } from "@/lib/midtrans";
import { getProductBySlug, createTransaction } from "@/lib/db";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

    if (typeof customerName !== "string" || customerName.length < 1 || customerName.length > 200) {
      return NextResponse.json(
        { error: "Name must be 1-200 characters" },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(String(customerEmail))) {
      return NextResponse.json(
        { error: "Invalid email format" },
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

    // Insert into DB FIRST before creating Midtrans transaction
    await createTransaction({
      orderId,
      productSlug: product.slug,
      customerName,
      customerEmail,
      grossAmount: product.price,
      status: "pending",
    });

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

    let result;
    try {
      result = await createSnapTransaction(parameter);
    } catch {
      return NextResponse.json(
        { error: "Payment service unavailable. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      token: result.token,
      redirectUrl: result.redirectUrl,
      orderId,
    });
  } catch (error: unknown) {
    console.error("Payment error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
