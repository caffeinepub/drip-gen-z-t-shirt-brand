import { BestSellersSection } from "../components/BestSellersSection";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { LimitedDropsSection } from "../components/LimitedDropsSection";
import { TrendingSection } from "../components/TrendingSection";
import { TrustBar } from "../components/TrustBar";
import type { FrontendProduct } from "../data/products";

interface HomePageProps {
  products: FrontendProduct[];
  onShopAll: () => void;
  onViewProduct: (product: FrontendProduct) => void;
}

export function HomePage({
  products,
  onShopAll,
  onViewProduct,
}: HomePageProps) {
  return (
    <main>
      <Hero onShopNow={onShopAll} />
      <TrustBar />
      <TrendingSection
        products={products}
        onViewProduct={onViewProduct}
        onShopAll={onShopAll}
      />
      <BestSellersSection products={products} onViewProduct={onViewProduct} />
      <LimitedDropsSection
        products={products}
        onViewProduct={onViewProduct}
        onShopAll={onShopAll}
      />
      <Footer />
    </main>
  );
}
