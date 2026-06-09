"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Script from "next/script";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";

interface CheckoutProduct {
  name: string;
  price: number;
  slug: string;
  description: string;
  isFree: boolean;
}

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [snapToken, setSnapToken] = useState("");
  const [orderId, setOrderId] = useState("");
  const [product, setProduct] = useState<CheckoutProduct | null>(null);
  const [productLoading, setProductLoading] = useState(true);
  const [agreedTnC, setAgreedTnC] = useState(false);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products/${slug}`);
      if (!res.ok) {
        if (res.status === 404) {
          setError("Produk tidak ditemukan. Cek kembali URL produk.");
        } else if (res.status === 503) {
          setError("Server sedang maintenance. Coba lagi dalam beberapa menit.");
        } else {
          setError("Gagal memuat produk. Periksa koneksi internet kamu.");
        }
        setProductLoading(false);
        return;
      }
      const data = await res.json();
      if (data.product) {
        if (data.product.isFree) {
          router.push("/");
          return;
        }
        setProduct(data.product);
      } else {
        setError("Produk tidak ditemukan.");
      }
    } catch {
      setError("Gagal terhubung ke server. Periksa koneksi internet kamu.");
    } finally {
      setProductLoading(false);
    }
  };

  useState(() => {
    fetchProduct();
  });

  const formatPrice = (price: number) => {
    return `IDR ${price.toLocaleString("id-ID")}`;
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please fill in all fields");
      return;
    }
    if (!agreedTnC) {
      setError("You must agree to the Terms & Conditions");
      return;
    }
    if (!product) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug: product.slug,
          customerName: name.trim(),
          customerEmail: email.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Payment failed");
        return;
      }
      if (data.token) {
        setSnapToken(data.token);
        setOrderId(data.orderId);
      } else {
        setError(data.error || "Payment failed");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const openSnap = () => {
    const snapWindow = window as unknown as {
      snap?: { pay: (token: string, opts: Record<string, unknown>) => void };
    };
    if (!snapToken || !snapWindow.snap) return;

    snapWindow.snap.pay(snapToken, {
      onSuccess: (result: Record<string, unknown>) => {
        router.push(`/payment/success?order_id=${result.order_id}`);
      },
      onPending: (result: Record<string, unknown>) => {
        const oid = result.order_id || orderId;
        router.push(`/payment/success?order_id=${oid}&status=pending`);
      },
      onError: () => {
        setError("Payment failed. Please try again.");
        setSnapToken("");
        setOrderId("");
      },
      onClose: () => {
        setSnapToken("");
      },
    });
  };

  if (productLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)]">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="mt-4 font-bold">Loading product...</p>
        </div>
      </div>
    );
  }

  if (snapToken) {
    return (
      <>
        <Script
          src={
            process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL ||
            "https://app.sandbox.midtrans.com/snap/snap.js"
          }
          data-client-key={
            process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "SB-Mid-client-xxxx"
          }
          strategy="afterInteractive"
          onLoad={() => {
            setTimeout(openSnap, 500);
          }}
        />
        <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)] p-4">
          <Card className="text-center">
            <Spinner size="lg" />
            <p className="mt-4 font-bold">Opening payment gateway...</p>
            <button
              onClick={openSnap}
              className="mt-4 neo-btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 font-bold"
            >
              Click here if popup doesn&apos;t open
            </button>
          </Card>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-surface)]">
      <div className="max-w-lg mx-auto px-4 py-16">
        <a
          href="/"
          className="text-sm font-bold hover:text-[var(--color-secondary)] transition-colors"
        >
          &larr; Back to Home
        </a>

        <Card className="mt-6">
          <h1 className="text-2xl font-black tracking-tight mb-6">Checkout</h1>

          {error && (
            <div className="neo-card bg-[var(--color-danger)] text-white p-4 mb-4 font-bold text-sm">
              {error}
            </div>
          )}

          {product ? (
            <>
              <div className="neo-card bg-[var(--color-primary)] p-4 mb-6">
                <p className="font-bold text-sm uppercase tracking-wide">
                  Product
                </p>
                <p className="text-xl font-black mt-1">{product.name}</p>
                <p className="text-2xl font-black mt-2">
                  {formatPrice(product.price)}
                </p>
              </div>

              <form onSubmit={handlePay} className="flex flex-col gap-4">
                <Input
                  label="Nama"
                  name="name"
                  placeholder="Masukkan nama kamu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedTnC}
                    onChange={(e) => setAgreedTnC(e.target.checked)}
                    className="neo-border w-5 h-5 mt-0.5 accent-[var(--color-primary)]"
                  />
                  <span className="text-sm text-[var(--color-text-muted)]">
                    Saya setuju dengan{" "}
                    <a href="/terms" target="_blank" className="text-[var(--color-secondary)] font-bold underline">
                      Terms &amp; Conditions
                    </a>{" "}
                    dan kebijakan refund.
                  </span>
                </label>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={loading || !agreedTnC}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Spinner size="sm" /> Processing...
                    </span>
                  ) : (
                    `Bayar ${formatPrice(product.price)}`
                  )}
                </Button>
              </form>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[var(--color-text-muted)]">
                <span>🔒</span>
                <span>Pembayaran aman via Midtrans</span>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="font-bold text-[var(--color-danger)]">
                Product not found
              </p>
              <a href="/" className="text-sm font-bold mt-2 inline-block">
                Back to Home
              </a>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
