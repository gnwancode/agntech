import { NextRequest, NextResponse } from "next/server";
import { getTransactionStatus } from "@/lib/midtrans";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const orderId = searchParams.get("order_id");

  if (!orderId) {
    return NextResponse.json({ error: "Missing order_id" }, { status: 400 });
  }

  try {
    const status = await getTransactionStatus(orderId);
    return NextResponse.json(status);
  } catch {
    return NextResponse.json(
      { error: "Unable to verify payment status. Please check your email or contact support." },
      { status: 502 }
    );
  }
}
