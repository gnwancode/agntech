import { NextRequest, NextResponse } from "next/server";
import { createPaymentLink } from "@/lib/xenithpay";
import { getProductBySlug, createTransaction } from "@/lib/db";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PUBLIC_BASE_URL = (
  process.env.PUBLIC_BASE_URL || "http://localhost:3000"
).replace(/\/$/, "");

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

    const callbackUrl = `${PUBLIC_BASE_URL}/api/payment/callback`;
    const redirectUrl = `${PUBLIC_BASE_URL}/payment/success?order_id=${orderId}`;

    let paymentLink;
    try {
      paymentLink = await createPaymentLink({
        amount: product.price,
        currency: "IDR",
        referenceCode: orderId,
        customerReference: customerEmail,
        customerName,
        redirectUrl,
        paymentLinkCallbackUrl: callbackUrl,
        payinCallbackUrl: callbackUrl,
      });
    } catch {
      return NextResponse.json(
        { error: "Payment service unavailable. Please try again." },
        { status: 502 }
      );
    }

    // Insert a pending transaction record so admins can track it.
    await createTransaction({
      orderId,
      productSlug: product.slug,
      customerName,
      customerEmail,
      grossAmount: product.price,
      status: "pending",
      providerTransactionId: paymentLink.id,
    });

    return NextResponse.json({
      paymentLinkUrl: paymentLink.paymentLinkUrl,
      paymentLinkId: paymentLink.id,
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