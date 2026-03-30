import { ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import type { FrontendProduct } from "../data/products";
import { formatPrice } from "../data/products";
import { useReveal } from "../hooks/useReveal";
import { BadgePill } from "./BadgePill";
import { SectionHeader } from "./SectionHeader";

interface BestSellersSectionProps {
  products: FrontendProduct[];
  onViewProduct: (product: FrontendProduct) => void;
}

export function BestSellersSection({
  products,
  onViewProduct,
}: BestSellersSectionProps) {
  const ref = useReveal();
  const { addItem } = useCart();
  const bestsellers = products
    .filter((p) => p.badge === "bestseller")
    .slice(0, 3);

  return (
    <section ref={ref} className="py-16 px-4" style={{ background: "#0F1115" }}>
      <div className="max-w-7xl mx-auto">
        <div className="reveal text-center mb-10">
          <SectionHeader
            number="02"
            title="Best Sellers"
            emoji="🏆"
            subtitle="The crowd favorites. The certified drip."
            align="center"
            accentColor="cyan"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {bestsellers.map((product, i) => (
            <button
              type="button"
              key={product.id}
              className={`reveal reveal-delay-${i + 1} relative rounded-2xl overflow-hidden cursor-pointer group text-left w-full`}
              style={{ minHeight: "400px" }}
              onClick={() => onViewProduct(product)}
              data-ocid={`bestsellers.item.${i + 1}`}
            >
              {/* Background image */}
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,13,16,0.95) 30%, rgba(11,13,16,0.2) 70%, transparent 100%)",
                }}
              />

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <BadgePill badge={product.badge} />
              </div>

              {/* Content bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-1.5 mb-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-yellow-400 font-bold">
                    {product.rating}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({product.reviewCount})
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-white uppercase text-xl tracking-tight">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-bold text-white text-lg">
                    {formatPrice(product.price)}
                  </span>
                  <button
                    type="button"
                    className="btn-neon text-xs px-5 py-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem(product, product.sizes[1] ?? product.sizes[0]);
                      toast.success(`${product.name} added!`, {
                        style: {
                          background: "#171A20",
                          border: "1px solid #2A2F3A",
                          color: "white",
                        },
                      });
                    }}
                    data-ocid={`bestsellers.add_button.${i + 1}`}
                  >
                    <ShoppingCart className="w-3.5 h-3.5 mr-1 inline" />
                    ADD
                  </button>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
