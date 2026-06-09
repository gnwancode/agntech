import midtransClient from "midtrans-client";

const isProduction = process.env.MIDTRANS_PRODUCTION === "true";
const serverKey = process.env.MIDTRANS_SERVER_KEY;
const clientKey = process.env.MIDTRANS_CLIENT_KEY;

if (!serverKey || !clientKey) {
  console.error(
    "MIDTRANS_SERVER_KEY or MIDTRANS_CLIENT_KEY not set. Payment features will fail."
  );
}

export const snap = new midtransClient.Snap({
  isProduction,
  serverKey: serverKey || "SB-Mid-server-undefined",
  clientKey: clientKey || "SB-Mid-client-undefined",
});

export interface SnapParameter {
  transaction_details: {
    order_id: string;
    gross_amount: number;
  };
  customer_details?: {
    first_name: string;
    email?: string;
  };
  item_details?: Array<{
    id: string;
    price: number;
    quantity: number;
    name: string;
  }>;
}

export async function createTransaction(parameter: SnapParameter) {
  const transaction = await snap.createTransaction(parameter);
  return {
    token: transaction.token,
    redirectUrl: transaction.redirect_url,
  };
}

export async function getTransactionStatus(orderId: string) {
  const status = await snap.transaction.status(orderId);
  return status;
}

export async function handleNotification(payload: Record<string, unknown>) {
  const statusResponse = await snap.transaction.notification(payload);
  return statusResponse;
}
