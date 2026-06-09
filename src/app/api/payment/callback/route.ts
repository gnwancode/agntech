import { NextRequest, NextResponse } from "next/server";
import { handleNotification } from "@/lib/midtrans";
import { updateTransaction } from "@/lib/db";

const SUCCESS_STATUSES = ["settlement"];
const CAPTURE_STATUSES = ["capture"];
const FAILURE_STATUSES = ["cancel", "deny", "expire", "refund", "partial_refund"];

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const statusResponse = await handleNotification(payload);

    const orderId = statusResponse.order_id as string;
    const transactionStatus = statusResponse.transaction_status as string;
    const fraudStatus = statusResponse.fraud_status as string;

    let status: "pending" | "success" | "failure" = "pending";

    if (SUCCESS_STATUSES.includes(transactionStatus)) {
      status = "success";
    } else if (CAPTURE_STATUSES.includes(transactionStatus)) {
      status = fraudStatus === "accept" ? "success" : "pending";
    } else if (FAILURE_STATUSES.includes(transactionStatus)) {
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
    console.error("Callback error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
