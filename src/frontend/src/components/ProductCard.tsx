import { Eye, ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import type { FrontendProduct } from "../data/products";
import { formatPrice } from "../data/products";
import { BadgePill } from "./BadgePill";

interface ProductCardProps {
  product: FrontendProduct;
  onViewProduct: (product: FrontendProduct) => void;
  index?: number;
}

export function ProductCard({
  product,
  onViewProduct,
  index = 0,
}: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, product.sizes[2] ?? product.sizes[0]);
    toast.success(`${product.name} added to cart!`, {
      style: {
        background: "#171A20",
        border: "1px solid #2A2F3A",
        color: "white",
      },
    });
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  return (
    <button
      type="button"
      className="product-card reveal w-full text-left group"
      style={{ transitionDelay: `${index * 0.1}s` }}
      onClick={() => onViewProduct(product)}
      data-ocid={`product.item.${index + 1}`}
    >
      {/* Image + hover overlay */}
      <div className="zoom-container aspect-[3/4] w-full relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Badge top-left */}
        <div className="absolute top-3 left-3 z-10">
          <BadgePill badge={product.badge} />
        </div>

        {/* Discount top-right */}
        {discount > 0 && (
          <div className="absolute top-3 right-3 z-10 bg-destructive text-white text-xs font-bold px-2 py-0.5 rounded-full">
            -{discount}%
          </div>
        )}

        {/* Hover reveal overlay — slides up from bottom */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2 p-4"
          style={{
            background:
              "linear-gradient(to top, rgba(11,13,16,0.96) 0%, rgba(11,13,16,0.7) 55%, transparent 100%)",
            transform: "translateY(100%)",
            transition: "transform 0.32s cubic-bezier(0.33, 1, 0.68, 1)",
          }}
          // biome-ignore lint: group-hover handled via global CSS
          ref={(el) => {
            if (el) {
              const parent = el.closest(".group");
              if (parent) {
                parent.addEventListener("mouseenter", () => {
                  el.style.transform = "translateY(0%)";
                });
                parent.addEventListener("mouseleave", () => {
                  el.style.transform = "translateY(100%)";
                });
              }
            }
          }}
        >
          <p className="font-display font-bold text-white uppercase tracking-wide text-sm leading-tight">
            {product.name}
          </p>
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-base">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <div className="flex gap-2 mt-1">
            <button
              type="button"
              className="btn-neon-filled flex-1 text-xs py-2"
              onClick={handleAddToCart}
              data-ocid={`product.add_button.${index + 1}`}
            >
              <ShoppingCart className="w-3.5 h-3.5 mr-1.5 inline" />
              ADD TO CART
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-drip-card-alt border border-drip-border flex items-center justify-center hover:border-neon-green transition-colors flex-shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                onViewProduct(product);
              }}
              aria-label="Quick view"
            >
              <Eye className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Info strip — minimal, clean */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="min-w-0">
          <h3 className="font-display font-bold text-white uppercase tracking-wide text-xs truncate">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mt-0.5">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 flex-shrink-0" />
            <span className="text-xs text-muted-foreground">
              {product.rating}
            </span>
          </div>
        </div>
        <span className="font-bold text-white text-sm ml-3 flex-shrink-0">
          {formatPrice(product.price)}
        </span>
      </div>
    </button>
  );
}
