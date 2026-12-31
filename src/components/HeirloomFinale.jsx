import { useState } from "react";
import { motion } from "framer-motion";

export default function HeirloomFinale({ onProceedCheckout }) {
  const [conciergeRequested, setConciergeRequested] = useState(false);

  return (
    <section
      id="heirloom-finale"
      aria-labelledby="heirloom-heading"
      style={{
        background: "#000000",
        color: "#f5ead6",
        borderTop: "1px solid rgba(197, 160, 89, 0.22)",
        paddingTop: "clamp(4.5rem, 3rem + 4vw, 6.5rem)",
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
          gap: "clamp(2rem, 1.5rem + 3vw, 4rem)",
          alignItems: "center",
          paddingBottom: "clamp(3.5rem, 2.5rem + 3vw, 5.5rem)",
        }}
      >
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "grid", gap: "1.25rem", justifyItems: "start" }}
        >
          <span className="aurelius-badge">YOUR ATELIER SELECTION • COMPLETED</span>

          <h2
            id="heirloom-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.4rem, 1.6rem + 3vw, 4rem)",
              lineHeight: 1.02,
              color: "#f5ead6",
            }}
          >
            An Heirloom
            <br />
            <span style={{ color: "#d6b276" }}>In the Making</span>
          </h2>

          <p style={{ margin: 0, color: "#cbc4b9", fontSize: "0.96rem", lineHeight: 1.68, maxWidth: "35rem" }}>
            Your pair of The Monk Strap // No. 07 is prepared, hand-lasted, and finished to your exact size in our
            Marche atelier.
          </p>

          {/* Summary Card */}
          <div
            style={{
              width: "100%",
              padding: "1.15rem 1.25rem",
              borderRadius: "0.55rem",
              border: "1px solid rgba(197, 160, 89, 0.28)",
              background: "rgba(14, 14, 16, 0.9)",
              display: "grid",
              gap: "0.55rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#f5ead6" }}>
                THE MONK STRAP // No. 07 <span style={{ color: "#9e968c", fontWeight: 400 }}>• Deep Chestnut Full-Grain • US 8</span>
              </span>
              <span style={{ fontSize: "0.98rem", fontWeight: 700, color: "#e4be7e" }}>$385 USD</span>
            </div>

            <p style={{ margin: 0, fontSize: "0.76rem", color: "#b8b1a7", lineHeight: 1.55 }}>
              ✓ Goodyear Welt Construction • ✓ Dual Solid Brass Buckles • ✓ Complimentary Bespoke Monogramming [A.R.]
            </p>
            <p style={{ margin: 0, fontSize: "0.74rem", color: "#9e968c" }}>
              Includes Luxury Presentation Box, Dual Flannel Dust Bags, &amp; Solid Brass Shoe Horn
            </p>
            <p
              style={{
                margin: "0.2rem 0 0",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.64rem",
                letterSpacing: "0.14em",
                color: "#c5a059",
              }}
            >
              • BATCH NO. 047 / 250 • HAND-FINISHED TO ORDER
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", alignItems: "center" }}>
            <button
              type="button"
              className="aurelius-cta"
              onClick={onProceedCheckout}
            >
              PROCEED TO PRIVATE CHECKOUT →
            </button>
            <a href="#popular-products" className="mfg-discover-btn">
              ← RETURN TO ATELIER COLLECTION
            </a>
          </div>

          <button
            type="button"
            onClick={() => setConciergeRequested((v) => !v)}
            style={{
              border: 0,
              background: "transparent",
              padding: 0,
              color: conciergeRequested ? "#e4be7e" : "#a69f95",
              fontSize: "0.8rem",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            {conciergeRequested
              ? "Private Concierge Consultation Requested ✓ (24/7 Atelier Desk)"
              : "Schedule a Private Concierge Consultation"}
          </button>
        </motion.div>

        {/* Right Column: Framed Heirloom Presentation Photo */}
        <div
          style={{
            padding: "0.65rem",
            borderRadius: "0.75rem",
            border: "1px solid rgba(197, 160, 89, 0.35)",
            background: "#070708",
          }}
        >
          <img
            src="/images/heirloom-finale.jpg"
            alt="The Monk Strap No. 07 with Official Certificate of Authenticity, V-monogrammed dust bags, and brass shoehorn"
            loading="lazy"
            style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "0.45rem", display: "block" }}
          />
        </div>
      </div>

      {/* Final Footer Bar */}
      <footer style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingBlock: "1.1rem" }}>
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: "0.64rem",
            letterSpacing: "0.18em",
            color: "#8f887f",
          }}
        >
          <span>THE VALOR ATELIER • BENCH-MADE IN ITALY</span>
          <span>160 STEPS • 120 HOURS • LIFETIME RESOLABLE</span>
          <span>VALOR PRIVATE CONCIERGE &amp; CARE • 24/7 SUPPORT</span>
        </div>
      </footer>
    </section>
  );
}
