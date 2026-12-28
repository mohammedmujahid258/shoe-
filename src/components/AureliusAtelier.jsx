import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

const ANGLES = [
  { id: "threequarter", label: "3/4 Floating", src: "/images/aurelius-stone-hero.jpg", thumb: "/images/aurelius-stone-hero.jpg", transform: "rotateY(0deg)" },
  { id: "side", label: "Side Profile", src: "/images/aurelius-side-studio.jpg", thumb: "/images/aurelius-side-studio.jpg", transform: "rotateY(0deg)" },
  { id: "macro", label: "Brogue Macro", src: "/images/aurelius-craft-macro.jpg", thumb: "/images/aurelius-craft-macro.jpg", transform: "rotateY(0deg)" },
  { id: "heel", label: "Reverse Profile", src: "/images/aurelius-side-studio.jpg", thumb: "/images/aurelius-thumb-heel.jpg", transform: "scaleX(-1)" },
];

const SIZES = ["US 7", "7.5", "US 8", "8.5", "US 9", "9.5", "10", "10.5", "11", "12.5", "13"];

const COLORWAYS = [
  { id: "cognac", label: "Cognac Brown", hex: "#8e4a22", filter: "none" },
  { id: "espresso", label: "Dark Espresso", hex: "#3d2317", filter: "brightness(0.78) contrast(1.15) saturate(0.85)" },
  { id: "tan", label: "Antique Tan", hex: "#b5763a", filter: "brightness(1.12) saturate(1.15)" },
];

export default function AureliusAtelier({ cartCount, onOpenCart, onAddItem }) {
  const [activeAngle, setActiveAngle] = useState("threequarter");
  const [selectedSize, setSelectedSize] = useState("US 8");
  const [activeColor, setActiveColor] = useState("cognac");
  const [spinCount, setSpinCount] = useState(0);

  const angleObj = ANGLES.find((a) => a.id === activeAngle) || ANGLES[0];
  const colorObj = COLORWAYS.find((c) => c.id === activeColor) || COLORWAYS[0];

  return (
    <section id="aurelius" aria-labelledby="aurelius-heading" className="aurelius-section section-bg-1">
      {/* Aurelius Top Header Bar */}
      <div className="aurelius-topbar">
        <div className="aurelius-brand">
          <span>AURELIUS</span>
          <span style={{ color: "#c5a059", marginInline: "0.45rem" }}>/</span>
          <span style={{ color: "#c5a059" }}>ATELIER</span>
        </div>

        <nav className="aurelius-nav" aria-label="Aurelius navigation">
          <a href="#aurelius">THE ATELIER</a>
          <a href="#collection">OXFORDS</a>
          <a href="#aurelius">DERBIES</a>
          <a href="#aurelius">LOAFERS</a>
          <a href="#anatomy">CRAFT</a>
          <button type="button" onClick={onOpenCart} className="aurelius-cart-link">
            CART ({cartCount})
          </button>
        </nav>
      </div>

      <div className="aurelius-container">
        {/* Main 3-Column Hero Stage */}
        <div className="aurelius-hero-grid">
          {/* Left Column: Product Title, Specs, Price & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="aurelius-left"
          >
            <span className="aurelius-badge">ARTISAN EDITION // READY TO WEAR</span>

            <h2 id="aurelius-heading" className="aurelius-title">
              THE OXFORD <span style={{ color: "#c5a059", fontWeight: 400 }}>//</span> No. 04
            </h2>

            <p className="aurelius-mono-sub">HAND-BURNISHED COGNAC CALFSKIN</p>

            <p className="aurelius-specs">
              GOODYEAR WELTED • ITALIAN FULL-GRAIN LEATHER • HAND-FINISHED PATINA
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
                  id: `aurelius-oxford-04-${activeColor}-${selectedSize}`,
                  title: "Aurelius — The Oxford No. 04",
                  variant: `${colorObj.label} • ${selectedSize}`,
                  price: 365,
                  image: "/images/aurelius-hero-shoe.jpg",
                })
              }
            >
              ADD TO COLLECTION
            </button>
          </motion.div>

          {/* Center Column: Floating Cognac Oxford on Radial Amber-Gold Spotlight */}
          <div className="aurelius-center">
            <div className="aurelius-spotlight" aria-hidden="true" />
            <img
              src={angleObj.src}
              alt={`The Oxford No. 04 in ${colorObj.label} — ${angleObj.label}`}
              style={{
                position: "relative",
                zIndex: 2,
                inlineSize: "min(100%, 24rem)",
                aspectRatio: "3 / 4",
                objectFit: "cover",
                filter: colorObj.filter,
                transform: `perspective(900px) ${angleObj.transform} rotateY(${spinCount * 18}deg)`,
                transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease",
                maskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
              }}
            />
          </div>

          {/* Right Column: 3 Stacked Interactive Panels */}
          <div className="aurelius-right">
            {/* Panel 1: 360° Interactive View */}
            <div className="aurelius-panel">
              <div className="aurelius-panel-label">360° INTERACTIVE VIEW</div>
              <div className="aurelius-thumbs">
                {ANGLES.map((ang) => {
                  const active = ang.id === activeAngle;
                  return (
                    <button
                      key={ang.id}
                      type="button"
                      onClick={() => setActiveAngle(ang.id)}
                      aria-label={`View ${ang.label}`}
                      className={`aurelius-thumb-btn${active ? " is-active" : ""}`}
                    >
                      <img src={ang.thumb} alt={ang.label} />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setSpinCount((s) => (s + 1) % 4)}
                className="aurelius-rotate-btn"
              >
                <RotateCw size={13} aria-hidden="true" />
                <span>360° INTERACTIVE VIEW ({angleObj.label.toUpperCase()})</span>
              </button>
            </div>

            {/* Panel 2: Size & Fit */}
            <div className="aurelius-panel">
              <div className="aurelius-panel-label">SIZE &amp; FIT</div>
              <div className="aurelius-size-grid">
                {SIZES.map((sz) => {
                  const active = sz === selectedSize;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`aurelius-size-btn${active ? " is-active" : ""}`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: "#8f887f", marginTop: "0.55rem" }}>
                FIT GUIDE: TRUE TO SIZE
              </div>
            </div>

            {/* Panel 3: Colorway */}
            <div className="aurelius-panel">
              <div className="aurelius-panel-label">COLORWAY</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {COLORWAYS.map((c) => {
                  const active = c.id === activeColor;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveColor(c.id)}
                      className={`aurelius-color-btn${active ? " is-active" : ""}`}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          inlineSize: "0.85rem",
                          blockSize: "0.85rem",
                          borderRadius: "2px",
                          background: c.hex,
                          border: "1px solid rgba(255,255,255,0.25)",
                        }}
                      />
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Card Bento Grid */}
        <div className="aurelius-bento">
          <article className="aurelius-bento-card">
            <div className="aurelius-bento-img">
              <img src="/images/aurelius-craft-macro.jpg" alt="Macro brogue perforations and burnished toe cap" />
            </div>
            <div className="aurelius-bento-caption">THE CRAFT // 120-STEP HAND-FINISHING</div>
          </article>

          <article className="aurelius-bento-card">
            <div className="aurelius-bento-img">
              <img src="/images/aurelius-blueprint.jpg" alt="Goodyear welt exploded cross-section blueprint" />
            </div>
            <div className="aurelius-bento-caption">CONSTRUCTION // GOODYEAR WELTED</div>
          </article>

          <article className="aurelius-bento-card">
            <div className="aurelius-bento-img">
              <img src="/images/aurelius-lifestyle.jpg" alt="Brown Oxford shoes with navy tailored trousers on herringbone floor" />
            </div>
            <div className="aurelius-bento-caption">THE LOOK // HERITAGE TAILORING</div>
          </article>
        </div>
      </div>
    </section>
  );
}
