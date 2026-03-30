import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Footer } from "../components/Footer";
import { ProductCard } from "../components/ProductCard";
import type { FrontendProduct } from "../data/products";
import { CATEGORIES } from "../data/products";
import { useReveal } from "../hooks/useReveal";

interface ShopPageProps {
  products: FrontendProduct[];
  onViewProduct: (product: FrontendProduct) => void;
  initialSearch?: string;
}

export function ShopPage({
  products,
  onViewProduct,
  initialSearch = "",
}: ShopPageProps) {
  const [search, setSearch] = useState(initialSearch);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBadge, setActiveBadge] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const ref = useReveal();

  const BADGES = ["", "trending", "bestseller", "limited", "new"];
  const BADGE_LABELS: Record<string, string> = {
    "": "All",
    trending: "🔥 Trending",
    bestseller: "🏆 Bestseller",
    limited: "⚡ Limited",
    new: "✨ New",
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (search)
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.tags.some((t) => t.includes(search.toLowerCase())),
      );
    if (activeCategory !== "All")
      result = result.filter((p) => p.category === activeCategory);
    if (activeBadge) result = result.filter((p) => p.badge === activeBadge);
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [products, search, activeCategory, activeBadge, sortBy]);

  return (
    <main style={{ paddingTop: "64px" }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="mb-8">
          <h1 className="font-display font-extrabold text-white uppercase text-4xl md:text-5xl tracking-tight">
            SHOP ALL
          </h1>
          <p className="text-muted-foreground mt-2">
            {filtered.length} pieces • All killer, no filler.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or vibe..."
              className="w-full bg-drip-card border border-drip-border rounded-full pl-10 pr-10 py-3 text-sm text-white placeholder:text-muted-foreground outline-none focus:border-neon-green transition-colors"
              data-ocid="shop.search_input"
            />
            {search && (
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white"
                onClick={() => setSearch("")}
                data-ocid="shop.cancel_button"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-drip-card border border-drip-border rounded-full px-4 py-3 text-sm text-white outline-none focus:border-neon-green transition-colors cursor-pointer"
              data-ocid="shop.select"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-4">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? "bg-neon-green text-drip-bg"
                  : "bg-drip-card border border-drip-border text-muted-foreground hover:border-neon-green hover:text-white"
              }`}
              data-ocid="shop.tab"
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap mb-8">
          {BADGES.map((badge) => (
            <button
              type="button"
              key={badge || "all"}
              onClick={() => setActiveBadge(badge)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeBadge === badge
                  ? badge === "limited"
                    ? "bg-neon-pink text-white"
                    : badge === "trending"
                      ? "bg-neon-green text-drip-bg"
                      : badge === "bestseller"
                        ? "border-2 border-neon-cyan text-neon-cyan"
                        : badge === "new"
                          ? "bg-yellow-400 text-drip-bg"
                          : "bg-neon-green text-drip-bg"
                  : "bg-drip-card border border-drip-border text-muted-foreground hover:text-white"
              }`}
              data-ocid="shop.tab"
            >
              {BADGE_LABELS[badge]}
            </button>
          ))}
        </div>

        <div ref={ref}>
          {filtered.length === 0 ? (
            <div className="text-center py-20" data-ocid="shop.empty_state">
              <p className="text-muted-foreground text-lg">
                No vibes found for "{search}" 😢
              </p>
              <button
                type="button"
                className="btn-neon mt-4"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                  setActiveBadge("");
                }}
                data-ocid="shop.primary_button"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filtered.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewProduct={onViewProduct}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
