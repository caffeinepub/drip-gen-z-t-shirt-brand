import { Menu, Search, ShoppingCart, X, Zap } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

type Page = "home" | "shop" | "product";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const { totalItems, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { label: "SHOP", page: "shop" as Page },
    { label: "TRENDING", page: "shop" as Page },
    { label: "BESTSELLERS", page: "shop" as Page },
    { label: "LIMITED DROPS", page: "shop" as Page },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16"
      style={{
        background: "rgba(11,13,16,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #2A2F3A",
      }}
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-4">
        <button
          type="button"
          className="font-display font-extrabold text-2xl tracking-tighter text-neon-green flex items-center gap-1 hover:opacity-80 transition-opacity"
          onClick={() => {
            onNavigate("home");
            setMenuOpen(false);
          }}
          data-ocid="nav.link"
        >
          <Zap className="w-5 h-5" />
          DRIP
        </button>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => onNavigate(link.page)}
              className={`text-xs font-bold uppercase tracking-widest transition-colors hover:text-neon-green ${
                currentPage === link.page
                  ? "text-neon-green"
                  : "text-muted-foreground"
              }`}
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center">
            {searchOpen ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    onNavigate("shop");
                  }}
                  placeholder="Search drops..."
                  className="bg-drip-card border border-drip-border rounded-full px-4 py-1.5 text-sm text-white placeholder:text-muted-foreground outline-none focus:border-neon-green transition-colors w-48"
                  data-ocid="nav.search_input"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    onSearchChange("");
                  }}
                  className="text-muted-foreground hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="text-muted-foreground hover:text-neon-green transition-colors p-2"
                data-ocid="nav.search_input"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative text-muted-foreground hover:text-neon-green transition-colors p-2"
            data-ocid="cart.open_modal_button"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-neon-green text-drip-bg text-xs font-bold rounded-full flex items-center justify-center min-w-[18px] min-h-[18px] px-0.5">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            className="md:hidden text-muted-foreground hover:text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="md:hidden border-t border-drip-border"
          style={{ background: "rgba(11,13,16,0.98)" }}
        >
          <div className="px-4 py-4 flex flex-col gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onNavigate("shop");
              }}
              placeholder="Search drops..."
              className="bg-drip-card border border-drip-border rounded-full px-4 py-2 text-sm text-white placeholder:text-muted-foreground outline-none focus:border-neon-green w-full"
              data-ocid="nav.search_input"
            />
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => {
                  onNavigate(link.page);
                  setMenuOpen(false);
                }}
                className="text-sm font-bold uppercase tracking-widest text-left text-muted-foreground hover:text-neon-green transition-colors py-2 border-b border-drip-border"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
