const INITIALS = ["A", "R", "P", "D"];
const TICKER_ITEMS = [1, 2, 3, 4, 5, 6, 7, 8];

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: "64px" }}
    >
      {/* Deep cinematic backdrop — layered radial + directional gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 65% 45%, oklch(0.82 0.22 152 / 0.13) 0%, transparent 65%), " +
            "radial-gradient(ellipse 35% 50% at 85% 15%, oklch(0.82 0.16 205 / 0.1) 0%, transparent 55%), " +
            "radial-gradient(ellipse 40% 40% at 10% 80%, oklch(0.65 0.28 320 / 0.07) 0%, transparent 60%)",
        }}
      />

      {/* Subtle diagonal grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(0.96 0.005 240) 0px, oklch(0.96 0.005 240) 1px, transparent 1px, transparent 60px), " +
            "repeating-linear-gradient(-45deg, oklch(0.96 0.005 240) 0px, oklch(0.96 0.005 240) 1px, transparent 1px, transparent 60px)",
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-4 md:px-6 grid md:grid-cols-5 gap-8 md:gap-12 items-center py-12">
        {/* Product image column */}
        <div className="md:col-span-3 order-1 md:order-2 relative">
          <div className="relative max-w-lg mx-auto md:ml-0 animate-float">
            {/* Large glow orb behind image — more intense */}
            <div
              className="absolute -inset-8 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse at center, oklch(0.82 0.22 152 / 0.22) 0%, oklch(0.82 0.16 205 / 0.08) 45%, transparent 70%)",
                filter: "blur(32px)",
              }}
            />
            <img
              src="/assets/generated/tshirt-hero.dim_800x900.jpg"
              alt="DRIP Hero Tee"
              className="relative w-full object-cover rounded-3xl"
              style={{
                maxHeight: "70vh",
                objectFit: "cover",
                boxShadow:
                  "0 0 0 1px oklch(0.82 0.22 152 / 0.15), 0 32px 80px oklch(0 0 0 / 0.6), 0 0 60px oklch(0.82 0.22 152 / 0.12)",
              }}
            />
            <div className="absolute -bottom-4 -left-4 md:-left-8 bg-drip-card neon-border rounded-2xl px-4 py-3 shadow-xl">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                New Drop
              </p>
              <p className="font-display font-extrabold text-neon-green text-lg uppercase">
                CHAOS MODE
              </p>
              <p className="text-white font-bold">₹799 only</p>
            </div>
            <div
              className="absolute -top-4 -right-4 md:-right-6 bg-drip-card rounded-2xl px-4 py-3 shadow-xl"
              style={{ border: "1px solid oklch(0.82 0.16 205 / 0.5)" }}
            >
              <p className="text-xs font-bold text-neon-cyan">
                ⚡ Ships in 24hrs
              </p>
              <p className="text-xs text-muted-foreground">All over India</p>
            </div>
          </div>
        </div>

        {/* Copy column */}
        <div className="md:col-span-2 order-2 md:order-1 space-y-6">
          <div className="inline-flex items-center gap-2 bg-drip-card border border-drip-border rounded-full px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-xs font-bold text-neon-green uppercase tracking-widest">
              New Drops Every Friday
            </span>
          </div>

          {/* Gradient headline — "VIBE." gets the neon-green→cyan gradient */}
          <h1 className="font-display font-extrabold text-white uppercase leading-none tracking-tight">
            <span className="block text-5xl md:text-6xl lg:text-7xl">
              REP THE
            </span>
            <span
              className="block text-5xl md:text-6xl lg:text-7xl"
              style={{
                background:
                  "linear-gradient(105deg, oklch(0.82 0.22 152) 0%, oklch(0.88 0.18 175) 50%, oklch(0.82 0.16 205) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 20px oklch(0.82 0.22 152 / 0.5))",
              }}
            >
              VIBE.
            </span>
            <span className="block text-4xl md:text-5xl lg:text-6xl text-white/80">
              BOLDLY INDIA.
            </span>
          </h1>

          <p className="text-muted-foreground text-base md:text-lg max-w-sm">
            Your drip. Your identity. No cap. 🔥<br />
            <span className="text-white font-medium">
              Premium streetwear made for the culture.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              className="btn-neon animate-glow-pulse text-base px-10 py-4"
              onClick={onShopNow}
              data-ocid="hero.primary_button"
            >
              SHOP THE DROP
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-white transition-colors py-4"
              onClick={onShopNow}
              data-ocid="hero.secondary_button"
            >
              Browse All →
            </button>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <div className="flex -space-x-2">
              {INITIALS.map((l) => (
                <div
                  key={l}
                  className="w-8 h-8 rounded-full bg-drip-card-alt border-2 flex items-center justify-center text-xs font-bold text-neon-green"
                  style={{ borderColor: "#2A2F3A" }}
                >
                  {l}
                </div>
              ))}
            </div>
            <div>
              <p className="text-white font-bold text-sm">
                50,000+ happy customers
              </p>
              <p className="text-muted-foreground text-xs">
                ⭐⭐⭐⭐⭐ 4.8 avg rating
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 py-3 overflow-hidden"
        style={{ background: "#19FF7A" }}
      >
        <div
          className="animate-ticker flex gap-12 whitespace-nowrap"
          style={{ width: "max-content" }}
        >
          {TICKER_ITEMS.map((n) => (
            <span
              key={n}
              className="text-drip-bg font-display font-extrabold text-sm uppercase tracking-widest"
            >
              🔥 NEW DROP — FREE SHIPPING OVER ₹999 — COD AVAILABLE — TRENDY
              FITS ONLY — USE CODE DRIP10 FOR 10% OFF &nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
