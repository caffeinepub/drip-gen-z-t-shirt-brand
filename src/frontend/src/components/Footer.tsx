import { Instagram, Send, Twitter, Youtube, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { actor } = useActor();

  const handleSubscribe = async () => {
    if (!email || !email.includes("@")) {
      toast.error("Enter a valid email", {
        style: {
          background: "#171A20",
          border: "1px solid #2A2F3A",
          color: "white",
        },
      });
      return;
    }
    setLoading(true);
    try {
      if (actor) await actor.subscribe(email);
      toast.success("You're in the crew! 🔥", {
        style: {
          background: "#171A20",
          border: "1px solid var(--neon-green)",
          color: "white",
        },
      });
      setEmail("");
    } catch {
      toast.error("Couldn't subscribe. Try again!", {
        style: {
          background: "#171A20",
          border: "1px solid #2A2F3A",
          color: "white",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const SHOP_LINKS = [
    "New Arrivals",
    "Trending",
    "Best Sellers",
    "Limited Drops",
    "Oversized",
    "Graphic Tees",
  ];
  const INFO_LINKS = [
    "About DRIP",
    "Size Guide",
    "Shipping Info",
    "Returns & Refunds",
    "FAQs",
    "Contact Us",
  ];
  const SOCIAL = [
    { icon: Instagram, label: "Instagram" },
    { icon: Twitter, label: "Twitter" },
    { icon: Youtube, label: "YouTube" },
  ];

  return (
    <footer style={{ background: "#0B0D0E", borderTop: "1px solid #2A2F3A" }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-1.5 mb-4">
              <Zap className="w-5 h-5 text-neon-green" />
              <span className="font-display font-extrabold text-2xl text-neon-green">
                DRIP
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Wear what you feel.
              <br />
              Drop what's real. 🔥
            </p>
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL.map(({ icon: Icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-drip-card border border-drip-border flex items-center justify-center text-muted-foreground hover:text-neon-green hover:border-neon-green transition-all"
                  data-ocid="footer.link"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    className="text-muted-foreground text-sm hover:text-neon-green transition-colors"
                    data-ocid="footer.link"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-4">
              Info
            </h4>
            <ul className="space-y-2.5">
              {INFO_LINKS.map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    className="text-muted-foreground text-sm hover:text-neon-green transition-colors"
                    data-ocid="footer.link"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-2">
              JOIN THE CREW
            </h4>
            <p className="text-muted-foreground text-sm mb-4">
              No spam. Just drops. 🙏
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-drip-card border border-drip-border rounded-full px-4 py-2.5 text-sm text-white placeholder:text-muted-foreground outline-none focus:border-neon-green transition-colors min-w-0"
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                data-ocid="footer.input"
              />
              <button
                type="button"
                onClick={handleSubscribe}
                disabled={loading}
                className="btn-neon-filled px-4 py-2.5 rounded-full flex-shrink-0"
                data-ocid="footer.submit_button"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Join 50k+ drip-seekers. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-drip-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} DRIP India. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-green hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
