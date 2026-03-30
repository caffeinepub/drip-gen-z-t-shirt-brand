import { Timer, Zap } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import type { FrontendProduct } from "../data/products";
import { formatPrice } from "../data/products";
import { useReveal } from "../hooks/useReveal";
import { BadgePill } from "./BadgePill";
import { SectionHeader } from "./SectionHeader";

interface LimitedDropsSectionProps {
  products: FrontendProduct[];
  onViewProduct: (product: FrontendProduct) => void;
  onShopAll: () => void;
}

export function LimitedDropsSection({
  products,
  onViewProduct,
  onShopAll,
}: LimitedDropsSectionProps) {
  const ref = useReveal();
  const { addItem } = useCart();
  const limited = products.filter((p) => p.badge === "limited");

  return (
    <section ref={ref} className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="reveal flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <SectionHeader
            number="03"
            title="Limited Drops"
            emoji="⚡"
            subtitle="Once it's gone, it's gone. For real."
            accentColor="pink"
          />
          <button
            type="button"
            className="btn-neon text-xs px-6 py-2.5 whitespace-nowrap flex-shrink-0"
            style={{
              color: "var(--neon-pink)",
              borderColor: "var(--neon-pink)",
              boxShadow: "0 0 12px oklch(0.65 0.28 320 / 0.3)",
            }}
            onClick={onShopAll}
            data-ocid="limited.primary_button"
          >
            SEE ALL DROPS
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {limited.slice(0, 3).map((product, i) => (
            <button
              type="button"
              key={product.id}
              className={`reveal reveal-delay-${i + 1} product-card cursor-pointer text-left w-full`}
              onClick={() => onViewProduct(product)}
              data-ocid={`limited.item.${i + 1}`}
            >
              <div className="zoom-container aspect-[3/4] w-full">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <BadgePill badge={product.badge} />
                <h3 className="font-display font-bold text-white uppercase text-sm mt-2 tracking-wide">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-bold text-white">
                    {formatPrice(product.price)}
                  </span>
                  <button
                    type="button"
                    className="text-xs font-bold text-neon-pink hover:text-white transition-colors uppercase tracking-wider"
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem(product, product.sizes[0]);
                      toast.success(`${product.name} added!`, {
                        style: {
                          background: "#171A20",
                          border: "1px solid #2A2F3A",
                          color: "white",
                        },
                      });
                    }}
                    data-ocid={`limited.add_button.${i + 1}`}
                  >
                    GRAB IT
                  </button>
                </div>
              </div>
            </button>
          ))}

          {/* Promo tile */}
          <button
            type="button"
            className="reveal reveal-delay-4 rounded-2xl p-6 flex flex-col justify-between cursor-pointer hover:scale-[1.02] transition-transform duration-300 text-left w-full"
            style={{
              background: "linear-gradient(135deg, #1C2028 0%, #0B0D10 100%)",
              border: "2px solid var(--neon-pink)",
              boxShadow: "0 0 24px oklch(0.65 0.28 320 / 0.25)",
            }}
            onClick={onShopAll}
            data-ocid="limited.card"
          >
            <div>
              <Zap className="w-8 h-8 text-neon-pink mb-3" />
              <h3 className="font-display font-extrabold text-white uppercase text-xl leading-tight tracking-tight">
                DON'T SLEEP ON THESE
              </h3>
              <p className="text-muted-foreground text-sm mt-2">
                Limited pieces. Real hype. No restocks. No excuses.
              </p>
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-4">
                <Timer className="w-4 h-4 text-neon-pink" />
                <span className="text-neon-pink text-xs font-bold uppercase tracking-widest">
                  Selling Fast
                </span>
              </div>
              <div
                className="btn-neon w-full text-xs py-2.5 text-center"
                style={{
                  color: "var(--neon-pink)",
                  borderColor: "var(--neon-pink)",
                }}
              >
                VIEW ALL DROPS
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
