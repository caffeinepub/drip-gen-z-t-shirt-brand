import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shield,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BadgePill } from "../components/BadgePill";
import { Footer } from "../components/Footer";
import { useCart } from "../context/CartContext";
import type { FrontendProduct } from "../data/products";
import { FAKE_REVIEWS, MOCK_PRODUCTS, formatPrice } from "../data/products";

interface ProductDetailPageProps {
  product: FrontendProduct;
  onBack: () => void;
  onViewProduct: (product: FrontendProduct) => void;
}

export function ProductDetailPage({
  product,
  onBack,
  onViewProduct,
}: ProductDetailPageProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const { addItem } = useCart();

  const related = MOCK_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.badge === product.badge),
  ).slice(0, 4);
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  const thumbnails = [
    product.image,
    ...MOCK_PRODUCTS.filter((p) => p.image !== product.image).map(
      (p) => p.image,
    ),
  ].slice(0, 4);

  // Deduplicate thumbnails
  const uniqueThumbs = thumbnails.filter(
    (img, idx) => thumbnails.indexOf(img) === idx,
  );

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Pick a size first!", {
        style: {
          background: "#171A20",
          border: "1px solid #2A2F3A",
          color: "white",
        },
      });
      return;
    }
    for (let i = 0; i < qty; i++) addItem(product, selectedSize);
    toast.success(`${product.name} (${selectedSize}) added to cart!`, {
      style: {
        background: "#171A20",
        border: "1px solid var(--neon-green)",
        color: "white",
      },
    });
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      toast.error("Pick a size first!", {
        style: {
          background: "#171A20",
          border: "1px solid #2A2F3A",
          color: "white",
        },
      });
      return;
    }
    for (let i = 0; i < qty; i++) addItem(product, selectedSize);
    toast.success("Added to cart — checkout ready!", {
      style: {
        background: "#171A20",
        border: "1px solid var(--neon-green)",
        color: "white",
      },
    });
  };

  return (
    <main style={{ paddingTop: "64px" }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <button
          type="button"
          className="flex items-center gap-2 text-muted-foreground hover:text-neon-green transition-colors text-sm font-medium mb-8"
          onClick={onBack}
          data-ocid="product.secondary_button"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </button>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <div className="space-y-4">
            <div
              className="zoom-container rounded-2xl overflow-hidden"
              style={{
                background: "var(--drip-card)",
                border: "1px solid var(--drip-border)",
              }}
              data-ocid="product.canvas_target"
            >
              <img
                src={uniqueThumbs[activeImg] ?? product.image}
                alt={product.name}
                className="w-full object-cover"
                style={{ maxHeight: "70vh" }}
              />
            </div>
            <div className="flex gap-3">
              {uniqueThumbs.map((img, i) => (
                <button
                  type="button"
                  key={img}
                  onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    i === activeImg
                      ? "border-neon-green"
                      : "border-drip-border hover:border-muted-foreground"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <BadgePill badge={product.badge} />
              <h1 className="font-display font-extrabold text-white uppercase text-3xl md:text-4xl tracking-tight mt-3">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-white">
                  {product.rating}
                </span>
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-display font-extrabold text-white text-4xl">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-muted-foreground line-through text-lg">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="bg-destructive text-white text-sm font-bold px-2.5 py-1 rounded-full">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="font-bold text-white text-sm uppercase tracking-wide">
                  Select Size
                </p>
                <button
                  type="button"
                  className="text-xs text-neon-green underline hover:no-underline"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2" data-ocid="product.toggle">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl border-2 font-bold text-sm transition-all ${
                      selectedSize === size
                        ? "border-neon-green text-neon-green bg-drip-card"
                        : "border-drip-border text-muted-foreground hover:border-muted-foreground"
                    }`}
                    data-ocid="product.toggle"
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-xs text-muted-foreground mt-2">
                  👆 Pick a size to continue
                </p>
              )}
            </div>

            <div className="flex items-center gap-4">
              <p className="font-bold text-white text-sm uppercase tracking-wide">
                Qty
              </p>
              <div className="flex items-center gap-3 bg-drip-card border border-drip-border rounded-full px-4 py-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-white hover:text-neon-green transition-colors"
                  data-ocid="product.secondary_button"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-bold text-white w-6 text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="text-white hover:text-neon-green transition-colors"
                  data-ocid="product.secondary_button"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                className="btn-neon-filled flex-1 py-4 text-base"
                onClick={handleBuyNow}
                data-ocid="product.primary_button"
              >
                <Zap className="w-4 h-4 mr-2 inline" />
                BUY NOW
              </button>
              <button
                type="button"
                className="btn-neon flex-1 py-4 text-base"
                onClick={handleAddToCart}
                data-ocid="product.add_button"
              >
                <ShoppingCart className="w-4 h-4 mr-2 inline" />
                ADD TO CART
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Truck, text: "Ships in 24hrs" },
                { icon: RotateCcw, text: "7-Day Returns" },
                { icon: Shield, text: "100% Authentic" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex flex-col items-center text-center gap-1.5 p-3 bg-drip-card rounded-xl border border-drip-border"
                >
                  <Icon className="w-4 h-4 text-neon-green" />
                  <span className="text-xs text-muted-foreground leading-tight">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-drip-card border border-drip-border rounded-full text-xs text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="font-display font-extrabold text-white uppercase text-2xl md:text-3xl tracking-tight mb-8">
            What They Said 💬
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FAKE_REVIEWS.map((review, i) => (
              <div
                key={review.name}
                className="bg-drip-card border border-drip-border rounded-2xl p-5 space-y-3"
                data-ocid={`reviews.item.${i + 1}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-drip-card-alt border border-drip-border flex items-center justify-center font-bold text-neon-green">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">
                      {review.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {review.date}
                    </p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${s <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display font-extrabold text-white uppercase text-2xl md:text-3xl tracking-tight mb-8">
              You Might Also Vibe With
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p, i) => {
                const relDiscount = Math.round(
                  ((p.originalPrice - p.price) / p.originalPrice) * 100,
                );
                return (
                  <button
                    type="button"
                    key={p.id}
                    className="product-card cursor-pointer text-left w-full"
                    onClick={() => onViewProduct(p)}
                    data-ocid={`related.item.${i + 1}`}
                  >
                    <div className="zoom-container aspect-[3/4]">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3">
                      <h4 className="font-display font-bold text-white uppercase text-xs tracking-wide">
                        {p.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="font-bold text-white text-sm">
                          {formatPrice(p.price)}
                        </span>
                        {relDiscount > 0 && (
                          <span className="text-xs text-muted-foreground line-through">
                            {formatPrice(p.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </main>
  );
}
