import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

export function CartSidebar() {
  const {
    items,
    removeItem,
    updateQty,
    totalPrice,
    totalItems,
    isOpen,
    setIsOpen,
    clearCart,
  } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/60"
        onClick={() => setIsOpen(false)}
        onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
        role="button"
        tabIndex={-1}
        aria-label="Close cart"
        data-ocid="cart.modal"
      />

      {/* Sidebar */}
      <aside
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm flex flex-col"
        style={{ background: "#0B0D10", borderLeft: "1px solid #2A2F3A" }}
        data-ocid="cart.panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-drip-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-neon-green" />
            <h2 className="font-display font-bold text-white uppercase tracking-wide">
              Your Cart
            </h2>
            {totalItems > 0 && (
              <span className="bg-neon-green text-drip-bg text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="text-muted-foreground hover:text-white p-1"
            data-ocid="cart.close_button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-full gap-4 text-center"
              data-ocid="cart.empty_state"
            >
              <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
              <p className="text-muted-foreground font-medium">
                Your cart is empty.
              </p>
              <p className="text-sm text-muted-foreground">
                Drop something in. You know you want to.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex gap-3"
                data-ocid={`cart.item.${idx + 1}`}
              >
                <div className="w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-drip-card">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Size: {item.size}
                  </p>
                  <p className="text-neon-green font-bold text-sm mt-1">
                    {formatPrice(item.product.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      className="w-6 h-6 rounded-full border border-drip-border flex items-center justify-center text-white hover:border-neon-green transition-colors"
                      onClick={() =>
                        updateQty(item.product.id, item.quantity - 1)
                      }
                      data-ocid={`cart.secondary_button.${idx + 1}`}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-white font-bold text-sm w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="w-6 h-6 rounded-full border border-drip-border flex items-center justify-center text-white hover:border-neon-green transition-colors"
                      onClick={() =>
                        updateQty(item.product.id, item.quantity + 1)
                      }
                      data-ocid={`cart.secondary_button.${idx + 1}`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      className="ml-auto text-muted-foreground hover:text-destructive transition-colors"
                      onClick={() => removeItem(item.product.id)}
                      data-ocid={`cart.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-drip-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground font-medium">
                Subtotal
              </span>
              <span className="font-bold text-white text-lg">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Shipping calculated at checkout. COD available.
            </p>
            <button
              type="button"
              className="btn-neon-filled w-full py-3"
              data-ocid="cart.primary_button"
            >
              CHECKOUT NOW
            </button>
            <button
              type="button"
              className="w-full text-xs text-muted-foreground hover:text-white uppercase tracking-wider transition-colors"
              onClick={clearCart}
              data-ocid="cart.delete_button"
            >
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
