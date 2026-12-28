import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

const COLORWAYS = [
  { id: "cognac", label: "Cognac Brown", hex: "#8e4a22", filter: "none" },
  { id: "espresso", label: "Dark Espresso", hex: "#3d2317", filter: "brightness(0.78) contrast(1.15) saturate(0.85)" },
  { id: "tan", label: "Antique Tan", hex: "#b5763a", filter: "brightness(1.12) saturate(1.15)" },
];

const SIZES = ["US 7", "US 7.5", "US 8", "US 8.5", "US 9", "US 9.5", "US 10", "US 10.5", "US 11", "US 12", "US 13"];

export default function Page5BespokeEdition({ onAddItem }) {
  const [colorId, setColorId] = useState("cognac");
  const [size, setSize] = useState("US 8");
  const [rotated, setRotated] = useState(false);
  const [monogramEnabled, setMonogramEnabled] = useState(true);
  const [initials, setInitials] = useState("A.R.");

  const colorObj = COLORWAYS.find((c) => c.id === colorId) || COLORWAYS[0];

  return (
    <section id="bespoke-edition" aria-labelledby="p5-heading" className="aurelius-section">
      <div className="aurelius-container">
        <div className="aurelius-hero-grid">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="aurelius-left"
          >
            <h2 id="p5-heading" className="aurelius-title">
              THE OXFORD
              <br />
              <span style={{ color: "#c5a059", fontWeight: 400 }}>//</span> No. 04
            </h2>

            <p className="aurelius-mono-sub">HAND-BURNISHED COGNAC CALFSKIN</p>

            <p className="aurelius-specs">
              GOODYEAR WELTED • ITALIAN FULL-GRAIN LEATHER • LIQUID-FINISHED PATINA
            </p>

            <div className="aurelius-price">
              <span style={{ fontSize: "2rem", fontWeight: 600, color: "#f5ead6" }}>$365</span>
              <span style={{ fontSize: "0.9rem", letterSpacing: "0.14em", color: "#a69f95", marginLeft: "0.45rem" }}>
                USD
              </span>
            </div>

            <button
              type="button"
              className="aurelius-cta"
              onClick={() =>
                onAddItem({
                  id: `p5-oxford-04-${colorId}-${size}-${monogramEnabled ? initials : "plain"}`,
                  title: "The Oxford // No. 04 (Batch 047/250)",
                  variant: `${colorObj.label} • ${size}${monogramEnabled && initials ? ` • Monogram: ${initials}` : ""}`,
                  price: 365,
                  image: "/images/journey-ripple-shoe.jpg",
                })
              }
            >
              ADD TO COLLECTION →
            </button>

            <span className="aurelius-badge">ARTISAN EDITION // READY TO SHIP</span>
          </motion.div>

          {/* Center Column: Golden-Ripple Floating Oxford */}
          <div className="aurelius-center">
            <div className="aurelius-spotlight" aria-hidden="true" />
            <img
              src="/images/journey-ripple-shoe.jpg"
              alt={`The Oxford No. 04 in ${colorObj.label} over golden ripples`}
              style={{
                position: "relative",
                zIndex: 2,
                inlineSize: "min(100%, 30rem)",
                height: "auto",
                filter: colorObj.filter,
                transform: rotated ? "scaleX(-1)" : "scaleX(1)",
                transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease",
                maskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
              }}
            />
          </div>

          {/* Right Column: Colorway, Size, 360° Interactive View */}
          <div className="aurelius-right">
            <div className="aurelius-panel">
              <div className="aurelius-panel-label">COLORWAY</div>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {COLORWAYS.map((c) => {
                  const active = c.id === colorId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColorId(c.id)}
                      className={`aurelius-color-btn${active ? " is-active" : ""}`}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          inlineSize: "0.9rem",
                          blockSize: "0.9rem",
                          borderRadius: "50%",
                          background: c.hex,
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      />
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="aurelius-panel">
              <div className="aurelius-panel-label">SELECT SIZE</div>
              <div className="aurelius-size-grid">
                {SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`aurelius-size-btn${sz === size ? " is-active" : ""}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: "0.66rem", letterSpacing: "0.14em", color: "#8f887f", marginTop: "0.55rem" }}>
                SIZE &amp; FIT GUIDE
              </div>
            </div>

            <button
              type="button"
              onClick={() => setRotated((r) => !r)}
              className="aurelius-panel"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.55rem",
                cursor: "pointer",
                color: "#e4be7e",
                fontSize: "0.72rem",
                letterSpacing: "0.16em",
              }}
            >
              <RotateCw size={14} aria-hidden="true" />
              <span>360° INTERACTIVE VIEW</span>
            </button>
          </div>
        </div>

        {/* Bottom 3 Cards */}
        <div className="aurelius-bento">
          {/* Card 1: Limited Allocation */}
          <article className="p5-info-card">
            <div style={{ display: "grid", gap: "0.55rem" }}>
              <div className="p5-card-title">LIMITED ALLOCATION // 01 OF 250</div>
              <span className="p5-pill">No. 047 / 250</span>
              <div className="p5-card-sub">EXCLUSIVE BATCH • CERTIFIED AUTHENTICITY</div>
            </div>
            <img src="/images/p5-seal.jpg" alt="Certified gold wax seal" className="p5-card-thumb" />
          </article>

          {/* Card 2: Bespoke Monogramming */}
          <article className="p5-info-card">
            <div style={{ display: "grid", gap: "0.55rem" }}>
              <div className="p5-card-title">BESPOKE MONOGRAMMING</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() => setMonogramEnabled((v) => !v)}
                  className="p5-pill"
                  style={{ cursor: "pointer", borderColor: monogramEnabled ? "#c5a059" : "rgba(255,255,255,0.2)" }}
                >
                  CUSTOMIZE INITIALS: {monogramEnabled ? "ON" : "OFF"}
                </button>
                {monogramEnabled && (
                  <input
                    type="text"
                    maxLength={4}
                    value={initials}
                    onChange={(e) => setInitials(e.target.value.toUpperCase())}
                    aria-label="Monogram initials"
                    style={{
                      inlineSize: "3.4rem",
                      padding: "0.22rem 0.4rem",
                      borderRadius: "0.25rem",
                      border: "1px solid rgba(197,160,89,0.5)",
                      background: "#0b0b0c",
                      color: "#f5ead6",
                      fontSize: "0.72rem",
                      textAlign: "center",
                    }}
                  />
                )}
              </div>
            </div>
            <img src="/images/p5-monogram.jpg" alt="Gold-foil monogrammed heel" className="p5-card-thumb" />
          </article>

          {/* Card 3: Private Concierge & Care */}
          <article className="p5-info-card">
            <div style={{ display: "grid", gap: "0.55rem" }}>
              <div className="p5-card-title">PRIVATE CONCIERGE &amp; CARE</div>
              <div className="p5-card-sub">
                LIFETIME RE-CRAFTING • EXPRESS DISPATCH • 24/7 CONCIERGE
              </div>
            </div>
            <img src="/images/p5-concierge.jpg" alt="Aurelius dust bag and brass shoehorn" className="p5-card-thumb" />
          </article>
        </div>
      </div>
    </section>
  );
}
