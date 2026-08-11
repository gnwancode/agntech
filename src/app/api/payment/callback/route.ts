import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature, mapStatus } from "@/lib/xenithpay";
import { getTransactionByOrderId, updateTransaction } from "@/lib/db";

interface WebhookData {
  id?: string;
  referenceCode?: string;
  status?: string;
  paymentChannel?: string;
  paymentMethod?: string;
  errorCode?: string;
}

interface WebhookPayload {
  schemaVersion?: string;
  timestamp?: string;
  eventType?: string;
  data?: WebhookData;
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const urlPath = request.nextUrl.pathname;
  const timestamp = request.headers.get("x-xenith-timestamp") || "";
  const signature = request.headers.get("x-xenith-signature") || "";

  if (!verifyWebhookSignature(urlPath, rawBody, timestamp, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: WebhookPayload;
  try {
    payload = JSON.parse(rawBody) as WebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const data = payload.data || {};
  const referenceCode = data.referenceCode;
  if (!referenceCode) {
    return NextResponse.json({ error: "Missing referenceCode" }, { status: 400 });
  }

  try {
    const tx = await getTransactionByOrderId(referenceCode);
    if (!tx) {
      return NextResponse.json({ received: true });
    }

    const status = mapStatus(data.status || "");
    await updateTransaction(referenceCode, {
      status,
      transactionStatus: data.status,
      paymentType: data.paymentChannel || data.paymentMethod || tx.payment_type,
      providerTransactionId: data.id ?? tx.provider_transaction_id,
    });

    return NextResponse.json({ received: true });
  } catch (error: unknown) {
    console.error("Webhook handling error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}