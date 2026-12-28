import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty, onCheckout }) {
  const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          style={{ position: "fixed", inset: 0, zIndex: 90, display: "flex", justifyContent: "flex-end" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(5, 5, 7, 0.72)",
              backdropFilter: "blur(6px)",
            }}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative",
              zIndex: 1,
              width: "min(92vw, 27rem)",
              height: "100%",
              background: "var(--bg-elevated)",
              borderLeft: "1px solid var(--border-gold)",
              display: "flex",
              flexDirection: "column",
              color: "var(--text-ivory)",
              boxShadow: "-24px 0 70px rgba(0,0,0,0.8)",
            }}
          >
            <div className="dialog-head">
              <h1 id="drawer-title" style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <ShoppingBag size={20} style={{ color: "var(--gold)" }} aria-hidden="true" />
                <span>Your Bag ({totalQty})</span>
              </h1>
              <button type="button" className="dialog-close" onClick={onClose} aria-label="Close shopping bag">
                <X size={16} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", display: "grid", gap: "1rem", alignContent: "start" }}>
              {cartItems.length === 0 ? (
                <p className="cart-empty-msg">Your shopping bag is currently empty.</p>
              ) : (
                cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.title} />
                    <div className="cart-item-meta">
                      <h2>{item.title}</h2>
                      <p>
                        {item.variant} • ${(item.price * item.qty).toLocaleString("en-US")} USD
                      </p>
                    </div>
                    <div className="qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        {item.qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div
                style={{
                  padding: "1.25rem 1.5rem",
                  borderTop: "1px solid var(--border-subtle)",
                  display: "grid",
                  gap: "1rem",
                  background: "rgba(9, 9, 11, 0.55)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>Subtotal</span>
                  <span style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--gold-light)" }}>
                    ${subtotal.toLocaleString("en-US")} USD
                  </span>
                </div>
                <button type="button" className="btn-gold btn-full" onClick={onCheckout}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
