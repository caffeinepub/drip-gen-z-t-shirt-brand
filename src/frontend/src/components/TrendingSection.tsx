import type { FrontendProduct } from "../data/products";
import { useReveal } from "../hooks/useReveal";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./SectionHeader";

interface TrendingSectionProps {
  products: FrontendProduct[];
  onViewProduct: (product: FrontendProduct) => void;
  onShopAll: () => void;
}

export function TrendingSection({
  products,
  onViewProduct,
  onShopAll,
}: TrendingSectionProps) {
  const ref = useReveal();
  const trending = products.filter((p) => p.badge === "trending").slice(0, 4);

  return (
    <section ref={ref} className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="reveal flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <SectionHeader
            number="01"
            title="Trending Now"
            emoji="🔥"
            subtitle="What's hot on the streets right now"
            accentColor="green"
          />
          <button
            type="button"
            className="btn-neon text-xs px-6 py-2.5 whitespace-nowrap flex-shrink-0"
            onClick={onShopAll}
            data-ocid="trending.primary_button"
          >
            SEE ALL
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {trending.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewProduct={onViewProduct}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
