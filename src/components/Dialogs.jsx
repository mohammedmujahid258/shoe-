import { useEffect, useState } from "react";

const SEARCH_ITEMS = [
  { href: "#hero", label: "Timeless Elegance — Hero Film" },
  { href: "#anatomy", label: "Anatomy of Craftsmanship — 6-Layer Breakdown" },
  { href: "#journey", label: "The Wearer's Journey — Patina, Passport & Care" },
  { href: "#collection", label: "The Collection — Kensington, Diplomat & Oxford No. 04" },
  { href: "#atelier", label: "The Virtual Atelier — 360° Bespoke Lab" },
  { href: "#aurelius", label: "Aurelius / Atelier — The Oxford No. 04 ($365)" },
];

function useLightDismissFallback(dialogRef) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return undefined;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [dialogRef]);
}

export function SearchDialog({ dialogRef }) {
  const [query, setQuery] = useState("");
  useLightDismissFallback(dialogRef);

  const q = query.trim().toLowerCase();
  const filtered = q ? SEARCH_ITEMS.filter((i) => i.label.toLowerCase().includes(q)) : SEARCH_ITEMS;

  return (
    <dialog ref={dialogRef} id="search-dialog" className="luxury-dialog" closedby="any" aria-labelledby="search-title">
      <div className="dialog-head">
        <h1 id="search-title">Search VALOR</h1>
        <form method="dialog">
          <button type="submit" className="dialog-close" aria-label="Close search">
            ✕
          </button>
        </form>
      </div>
      <div className="dialog-body">
        <label className="sr-only" htmlFor="search-input">
          Search sections or product
        </label>
        <input
          id="search-input"
          type="search"
          className="dialog-input"
          placeholder="Search Kensington, Diplomat, sizing..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
        <ul className="search-links">
          {filtered.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => dialogRef.current?.close()}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}

export function CheckoutDialog({ dialogRef, items }) {
  useLightDismissFallback(dialogRef);
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <dialog ref={dialogRef} id="checkout-dialog" className="luxury-dialog" closedby="any" aria-labelledby="checkout-title">
      <div className="dialog-head">
        <h1 id="checkout-title">Order Summary</h1>
        <form method="dialog">
          <button type="submit" className="dialog-close" aria-label="Close order summary">
            ✕
          </button>
        </form>
      </div>
      <div className="dialog-body">
        {items.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div className="cart-item-meta">
              <h2>{item.title}</h2>
              <p>
                {item.variant} • Qty {item.qty} • ${(item.price * item.qty).toLocaleString("en-US")} USD
              </p>
            </div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBlock: "0.25rem" }}>
          <span style={{ color: "var(--text-muted)" }}>Order Total</span>
          <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--gold-light)" }}>
            ${total.toLocaleString("en-US")} USD
          </span>
        </div>
        <form method="dialog">
          <button type="submit" className="btn-gold btn-full">
            Confirm Order
          </button>
        </form>
      </div>
    </dialog>
  );
}
