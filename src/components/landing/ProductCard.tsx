import Link from "next/link";
import { Product } from "@/types";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    if (price === 0) return "Free";
    return `IDR ${price.toLocaleString("id-ID")}`;
  };

  return (
    <Card className="flex flex-col">
      {/* Image */}
      <div className="neo-border overflow-hidden mb-4 aspect-video bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Badge */}
      <div className="flex items-center gap-2 mb-3">
        <Badge variant={product.isFree ? "success" : "primary"}>
          {product.isFree ? "FREE" : "PAID"}
        </Badge>
        <span className="font-bold text-lg ml-auto">
          {formatPrice(product.price)}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-bold text-xl leading-tight mb-2">{product.name}</h3>

      {/* Description */}
      <p className="text-sm text-[var(--color-text)]/60 leading-relaxed mb-4 flex-1">
        {product.description}
      </p>

      {/* Action */}
      {product.isFree ? (
        <Button
          href={product.downloadUrl || "#"}
          variant="outline"
          size="sm"
          className="w-full text-center"
        >
          Download Gratis
        </Button>
      ) : (
        <Link
          href={`/checkout/${product.slug}`}
          className="neo-btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-4 py-3 text-sm font-bold text-center block"
        >
          Beli - {formatPrice(product.price)}
        </Link>
      )}
    </Card>
  );
}
