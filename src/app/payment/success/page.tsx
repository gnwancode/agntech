"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";

function SuccessContent() {
  const searchParams = useSearchParams();
  const statusParam = searchParams.get("status");
  const orderId = searchParams.get("order_id") || "";
  const needsCheck = !!orderId && statusParam !== "pending";
  const [status, setStatus] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(needsCheck);

  useEffect(() => {
    if (!needsCheck) return;
    let active = true;
    fetch(`/api/payment/status?order_id=${orderId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Status check failed");
        return res.json();
      })
      .then((data) => {
        if (active) setStatus(data);
      })
      .catch((err) => {
        console.error(err);
        if (active) setStatus({ transaction_status: "unknown" });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [needsCheck, orderId]);

  if (!orderId) {
    return (
      <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center p-4">
        <Card className="text-center max-w-md w-full">
          <div className="text-6xl mb-4">🤔</div>
          <h1 className="text-3xl font-black">Tidak Ada Transaksi</h1>
          <p className="mt-4 text-[var(--color-text-muted)]">
            Kamu belum melakukan transaksi. Yuk lihat produk kami!
          </p>
          <div className="mt-8">
            <Button href="/" variant="primary" className="w-full">
              Lihat Produk
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center p-4">
      <Card className="text-center max-w-md w-full">
        {loading ? (
          <div className="flex flex-col items-center gap-4 py-8">
            <Spinner size="lg" />
            <p className="font-bold">Memeriksa status pembayaran...</p>
          </div>
        ) : (
          <>
            <div className="text-6xl mb-4">
              {statusParam === "pending" ? "⏳" : "🎉"}
            </div>
            <h1 className="text-3xl font-black">
              {statusParam === "pending" ? "Pembayaran Tertunda" : "Pembayaran Sukses!"}
            </h1>
            <p className="mt-4 text-[var(--color-text-muted)]">
              {statusParam === "pending"
                ? "Pembayaran kamu sedang diproses. Kami akan mengirimkan notifikasi jika sudah selesai."
                : "Terima kasih sudah membeli. Produk kamu siap di-download."}
            </p>

            <div className="neo-card bg-[var(--color-gray)] p-4 mt-6 text-left">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-muted)]">
                Order ID
              </p>
              <p className="font-mono text-sm mt-1 break-all">{orderId}</p>
              {status && !status.error && (
                <p className="text-xs mt-2 font-bold text-[var(--color-success)]">
                  Status: {String(status.transaction_status || "processing")}
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Button href="/" variant="primary" className="w-full">
                Kembali ke Home
              </Button>
              <p className="text-xs text-[var(--color-text-muted)]">
                Ada masalah?{" "}
                <a
                  href="mailto:adityagnwan@proton.me"
                  className="text-[var(--color-secondary)] font-bold"
                >
                  adityagnwan@proton.me
                </a>
              </p>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Spinner size="lg" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
