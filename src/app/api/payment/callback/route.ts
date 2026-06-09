import { NextRequest, NextResponse } from "next/server";
import { handleNotification } from "@/lib/midtrans";
import { updateTransaction } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const statusResponse = await handleNotification(payload);

    const orderId = statusResponse.order_id as string;
    const transactionStatus = statusResponse.transaction_status as string;
    const fraudStatus = statusResponse.fraud_status as string;

    let status: "pending" | "success" | "failure" = "pending";

    if (transactionStatus === "capture") {
      status = fraudStatus === "accept" ? "success" : "pending";
    } else if (transactionStatus === "settlement") {
      status = "success";
    } else if (
      transactionStatus === "cancel" ||
      transactionStatus === "deny" ||
      transactionStatus === "expire"
    ) {
      status = "failure";
    }

    await updateTransaction(orderId, {
      status,
      paymentType: statusResponse.payment_type,
      transactionStatus,
      fraudStatus,
    });

    return NextResponse.json({ received: true });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Notification error" },
      { status: 500 }
    );
  }
}
