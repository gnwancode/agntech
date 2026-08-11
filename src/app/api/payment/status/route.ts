import { NextRequest, NextResponse } from "next/server";
import { getPaymentLink } from "@/lib/xenithpay";
import { getTransactionByOrderId } from "@/lib/db";

export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get("order_id");
  if (!orderId) {
    return NextResponse.json({ error: "Missing order_id" }, { status: 400 });
  }

  try {
    const tx = await getTransactionByOrderId(orderId);
    const providerId = tx?.provider_transaction_id as string | undefined;

    if (!providerId) {
      return NextResponse.json({ transaction_status: "pending" });
    }

    const link = await getPaymentLink(providerId);
    return NextResponse.json({
      transaction_status: link.status,
      status: link.status,
      referenceCode: link.referenceCode,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to verify payment status. Please check your email or contact support." },
      { status: 502 }
    );
  }
}