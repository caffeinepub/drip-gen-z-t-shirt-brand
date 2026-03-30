import { IndianRupee, RotateCcw, Shirt, Truck } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Ships in 24hrs",
    sub: "All over India",
    color: "text-neon-green",
  },
  {
    icon: RotateCcw,
    title: "7-Day Returns",
    sub: "No questions asked",
    color: "text-neon-cyan",
  },
  {
    icon: Shirt,
    title: "100% Premium Cotton",
    sub: "Certified quality",
    color: "text-neon-pink",
  },
  {
    icon: IndianRupee,
    title: "COD Available",
    sub: "Pay on delivery",
    color: "text-yellow-400",
  },
];

export function TrustBar() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      className="py-12 px-4"
      style={{
        background: "#0F1115",
        borderTop: "1px solid #2A2F3A",
        borderBottom: "1px solid #2A2F3A",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {TRUST_ITEMS.map((item, i) => (
          <div
            key={item.title}
            className={`reveal reveal-delay-${i + 1} flex flex-col items-center text-center gap-3`}
          >
            <div className="w-12 h-12 rounded-2xl bg-drip-card border border-drip-border flex items-center justify-center">
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <div>
              <p className="font-bold text-white text-sm uppercase tracking-wide">
                {item.title}
              </p>
              <p className="text-muted-foreground text-xs mt-0.5">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
