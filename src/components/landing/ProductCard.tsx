"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

interface ProductCardProps {
  product: Product;
}

const BADGE_MAP: Record<string, { label: string; variant: "success" | "primary" | "secondary" | "warning" }> = {
  support: { label: "☕ Support", variant: "warning" },
  ai: { label: "✨ AI", variant: "secondary" },
  tool: { label: "🔧 Tool", variant: "primary" },
  resource: { label: "📚 Resource", variant: "success" },
};

export default function ProductCard({ product }: ProductCardProps) {
  const [showModal, setShowModal] = useState(false);
  const [imgError, setImgError] = useState(false);

  const formatPrice = (price: number) => {
    if (price === 0) return "Free";
    return `IDR ${price.toLocaleString("id-ID")}`;
  };

  const badge = BADGE_MAP[product.category] || { label: product.category, variant: "primary" as const };

  const handleFreeDownload = () => {
    if (product.downloadUrl) {
      window.open(product.downloadUrl, "_blank");
    } else {
      setShowModal(true);
    }
  };

  return (
    <>
      <Card className="flex flex-col">
        <div className="neo-border overflow-hidden mb-4 aspect-video bg-[var(--color-gray)]">
          {product.imageUrl && !imgError ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full img-placeholder text-2xl">
              {product.name.slice(0, 2)}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <Badge variant={product.isFree ? "success" : badge.variant}>
            {product.isFree ? "FREE" : badge.label}
          </Badge>
          <span className="font-bold text-lg ml-auto">
            {formatPrice(product.price)}
          </span>
        </div>

        <h3 className="font-bold text-xl leading-tight mb-2">{product.name}</h3>

        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {product.isFree ? (
          <button
            onClick={handleFreeDownload}
            className="neo-btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-4 py-3 text-sm font-bold text-center w-full"
          >
            Download Gratis
          </button>
        ) : (
          <Link
            href={`/checkout/${product.slug}`}
            className="neo-btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-4 py-3 text-sm font-bold text-center block"
          >
            Beli - {formatPrice(product.price)}
          </Link>
        )}
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Download Belum Tersedia">
        <div className="text-center">
          <div className="text-5xl mb-4">📦</div>
          <p className="text-[var(--color-text-muted)] mb-6">
            File download untuk <strong>{product.name}</strong> belum di-upload.
            Hubungi kreator via Telegram atau email untuk request akses.
          </p>
          <div className="flex flex-col gap-2">
            <a
              href="https://t.me/adityagnwan"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn bg-[var(--color-secondary)] text-white px-4 py-3 font-bold inline-block"
            >
              ✈️ Telegram: @adityagnwan
            </a>
            <a
              href="mailto:adityagnwan@proton.me"
              className="neo-btn bg-[var(--color-primary)] px-4 py-3 font-bold"
            >
              📧 adityagnwan@proton.me
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
}
