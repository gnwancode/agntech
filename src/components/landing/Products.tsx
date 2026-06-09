import { Product } from "@/types";
import ProductCard from "./ProductCard";

interface ProductsProps {
  products: Product[];
}

export default function Products({ products }: ProductsProps) {
  const activeProducts = products.filter((p) => p.isActive);

  return (
    <section id="products" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
          Digital <span className="text-[var(--color-primary)]">Products</span>
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-lg mx-auto">
          Tools dan resource buat tech enthusiast. Bayar sekali, pakai selamanya.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
