import { useState } from "react";
import { motion } from "framer-motion";
import { resolveDetailProduct } from "./ProductDetailView.jsx";

const SERIES_ITEMS = [
  { num: "01", title: "THE OXFORD", color: "COGNAC", price: 365, img: "/images/pop-oxford.jpg" },
  { num: "02", title: "THE DOUBLE MONK", color: "CHESTNUT", price: 385, img: "/images/pop-monk.jpg" },
  { num: "03", title: "THE WHOLECUT", color: "WALNUT", price: 420, img: "/images/pop-wholecut.jpg" },
  { num: "04", title: "THE BROGUE", color: "ESPRESSO", price: 355, img: "/images/pop-derby.jpg" },
  { num: "05", title: "THE LOAFER", color: "AMBER", price: 325, img: "/images/pop-loafer.jpg" },
  { num: "06", title: "THE CHELSEA", color: "MAHOGANY", price: 440, img: "/images/collection-oxford04.jpg" },
];

export default function BrownFormalSeries({ onAddItem, onOpenStory }) {
  const [activeNum, setActiveNum] = useState("01");
  const activeItem = SERIES_ITEMS.find((i) => i.num === activeNum) || SERIES_ITEMS[0];

  return (
    <section
      id="brown-formal-series"
      aria-labelledby="p6-heading"
      style={{
        background: "#000000",
        color: "#f5ead6",
        paddingBlock: "clamp(4rem, 3rem + 4vw, 6.5rem)",
        borderTop: "1px solid rgba(197, 160, 89, 0.18)",
      }}
    >
      <div className="container" style={{ display: "grid", gap: "2rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center" }}
        >
          <p
            id="p6-heading"
            style={{
              margin: 0,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "0.78rem",
              letterSpacing: "0.26em",
              color: "#c5a059",
            }}
          >
            THE ATELIER COLLECTION // THE BROWN FORMAL SERIES
          </p>
        </motion.div>

        <div
          style={{
            borderRadius: "0.75rem",
            overflow: "hidden",
            border: "1px solid rgba(197, 160, 89, 0.2)",
            background: "#070708",
          }}
        >
          <img
            src="/images/brown-formal-series.jpg"
            alt="The Atelier Collection — Six brown formal leather shoe silhouettes on dark slate"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        {/* 6 Interactive Silhouette Labels */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 10.5rem), 1fr))",
            gap: "0.75rem",
          }}
        >
          {SERIES_ITEMS.map((item) => {
            const active = item.num === activeNum;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveNum(item.num)}
                style={{
                  textAlign: "center",
                  padding: "0.85rem 0.65rem",
                  borderRadius: "0.45rem",
                  border: active ? "1px solid #c5a059" : "1px solid rgba(255,255,255,0.08)",
                  background: active ? "rgba(197, 160, 89, 0.12)" : "rgba(14, 14, 16, 0.75)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.14em", color: "#c5a059" }}>
                  {item.num} //
                </div>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.1em", color: active ? "#f5ead6" : "#b8b1a7", marginTop: "0.2rem" }}>
                  {item.title} • {item.color}
                </div>
              </button>
            );
          })}
        </div>

        {/* Quick Action for Selected Silhouette */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", justifyContent: "center" }}>
          <button
            type="button"
            className="btn-ghost"
            style={{ borderRadius: "0.25rem" }}
            onClick={() => onOpenStory?.(resolveDetailProduct(activeItem))}
          >
            READ {activeItem.title} STORY →
          </button>
          <button
            type="button"
            className="aurelius-cta"
            onClick={() =>
              onAddItem({
                id: `series-${activeItem.num}-${activeItem.color.toLowerCase()}`,
                title: `${activeItem.title} (${activeItem.color})`,
                variant: `Brown Formal Series • ${activeItem.num}`,
                price: activeItem.price,
                image: activeItem.img,
              })
            }
          >
            ADD {activeItem.title} ({activeItem.color}) — ${activeItem.price} →
          </button>
        </div>
      </div>
    </section>
  );
}
