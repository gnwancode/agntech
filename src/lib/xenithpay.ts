import crypto from "node:crypto";

// ============================================
// Xenithpay client (uses Node runtime only)
// Docs: https://docs.xenithpay.com/reference/getting-started-with-your-api
// ============================================

const isProduction = process.env.XENITH_PRODUCTION === "true";
const accessKey = process.env.XENITH_ACCESS_KEY;
const secretKey = process.env.XENITH_SECRET_KEY;

if (!accessKey || !secretKey) {
  console.error("XENITH_ACCESS_KEY or XENITH_SECRET_KEY not set. Payment features will fail.");
}

const BASE_URL = isProduction
  ? "https://openapi.xenithpay.com"
  : "https://openapi.sandbox.xenithpay.com";

export interface CreatePaymentLinkParams {
  amount: number;
  currency: string;
  referenceCode: string;
  customerReference: string;
  customerName: string;
  customerPhoneNumber?: string;
  redirectUrl: string;
  paymentLinkCallbackUrl?: string;
  payinCallbackUrl?: string;
  expiredTime?: string;
  paymentChannels?: string[];
}

export interface PaymentLink {
  id: string;
  paymentLinkUrl: string;
  status: "ACTIVE" | "COMPLETED" | "EXPIRED";
  amount: number;
  currency: string;
  referenceCode: string;
  customerReference?: string;
  customerName?: string;
  redirectUrl?: string;
  createdTime?: string;
  expiredTime?: string;
  payinIds?: string[];
}

type PayInMethod = "POST" | "GET";

/**
 * Builds the Xenith HMAC-SHA256 signature (base64) for a request.
 * payload = `{METHOD}\n{URI}\n{TIMESTAMP}\n{BODY}`
 */
export function buildSignature(
  method: PayInMethod,
  uri: string,
  timestamp: string,
  body: string
): string {
  const payload = `${method}\n${uri}\n${timestamp}\n${body}`;
  return crypto.createHmac("sha256", secretKey || "").update(payload).digest("base64");
}

async function xenithRequest<T>(
  method: PayInMethod,
  uri: string,
  body?: Record<string, unknown>,
  idempotencyKey?: string
): Promise<T> {
  const timestamp = new Date().toISOString();
  const bodyString = body ? JSON.stringify(body) : "";
  const signature = buildSignature(method, uri, timestamp, bodyString);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Xenith-Api-Key": accessKey || "",
    "Xenith-Request-Timestamp": timestamp,
    "Xenith-Request-Signature": signature,
  };
  if (idempotencyKey) headers["X-Idempotency-Key"] = idempotencyKey;

  const res = await fetch(`${BASE_URL}${uri}`, {
    method,
    headers,
    body: method === "POST" && bodyString ? bodyString : undefined,
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = data as { code?: string; message?: string } | null;
    throw new Error(
      `Xenith ${method} ${uri} failed (${res.status}): ${err?.message || err?.code || res.statusText}`
    );
  }
  return data as T;
}

/**
 * Creates a hosted Payment Link. The customer is redirected to `paymentLinkUrl`
 * to complete payment on Xenith's checkout page.
 */
export async function createPaymentLink(
  params: CreatePaymentLinkParams
): Promise<PaymentLink> {
  const res = await xenithRequest<PaymentLink>(
    "POST",
    "/v1/payment-links",
    {
      amount: params.amount,
      currency: params.currency,
      referenceCode: params.referenceCode,
      customerReference: params.customerReference,
      customerName: params.customerName,
      ...(params.customerPhoneNumber ? { customerPhoneNumber: params.customerPhoneNumber } : {}),
      redirectUrl: params.redirectUrl,
      ...(params.paymentLinkCallbackUrl ? { paymentLinkCallbackUrl: params.paymentLinkCallbackUrl } : {}),
      ...(params.payinCallbackUrl ? { payinCallbackUrl: params.payinCallbackUrl } : {}),
      ...(params.expiredTime ? { expiredTime: params.expiredTime } : {}),
      ...(params.paymentChannels ? { paymentChannels: params.paymentChannels } : {}),
    },
    params.referenceCode
  );
  return res;
}

/** Fetches a Payment Link's detail (status: ACTIVE / COMPLETED / EXPIRED). */
export async function getPaymentLink(id: string): Promise<PaymentLink> {
  return xenithRequest<PaymentLink>("GET", `/v1/payment-links/${encodeURIComponent(id)}`);
}

/**
 * Verifies an incoming Xenith webhook signature.
 * payload = `POST\n{URL_PATH}\n{REQUEST_BODY}\n{X-Xenith-Timestamp}`
 * The raw request body must be used verbatim (never re-serialized).
 */
export function verifyWebhookSignature(
  urlPath: string,
  rawBody: string,
  timestamp: string,
  signature: string
): boolean {
  const webhookSecret = process.env.XENITH_WEBHOOK_SECRET;
  if (!webhookSecret) return false;
  const payload = `POST\n${urlPath}\n${rawBody}\n${timestamp}`;
  const expected = crypto.createHmac("sha256", webhookSecret).update(payload).digest("base64");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** Maps a Xenith status to our internal transaction status. */
export function mapStatus(xenithStatus: string): "pending" | "success" | "failure" {
  switch (xenithStatus) {
    case "SUCCESS":
    case "COMPLETED":
      return "success";
    case "PENDING":
    case "ACTIVE":
      return "pending";
    case "EXPIRED":
    case "FAILED":
    case "REFUNDED":
      return "failure";
    default:
      return "pending";
  }
}