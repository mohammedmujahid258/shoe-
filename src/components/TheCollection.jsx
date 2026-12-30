import { useState } from "react";
import { motion } from "framer-motion";
import { Check, RotateCw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { findStoryByTitle } from "../data/productStories.js";

const FINISHES = [
  { id: "espresso", label: "Espresso Calf", hex: "#3d2317", filter: "none" },
  { id: "cognac", label: "Cognac Burnished", hex: "#8e4a22", filter: "sepia(0.28) saturate(1.45) brightness(1.08)" },
  { id: "oxblood", label: "Oxblood", hex: "#54191e", filter: "hue-rotate(-14deg) saturate(1.25) brightness(0.96)" },
];

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function TheCollection({ onAddItem, onSelectSpec, onOpenStory }) {
  const [finishId, setFinishId] = useState("espresso");
  const [c1Size, setC1Size] = useState("UK 8");
  const [c2Size, setC2Size] = useState("US 9");
  const [c3Size, setC3Size] = useState("US 10");
  const [c4Size, setC4Size] = useState("US 9.5");
  const [rotated360, setRotated360] = useState(false);

  const activeFinish = FINISHES.find((f) => f.id === finishId) || FINISHES[0];

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const selectFinish = (f) => {
    setFinishId(f.id);
    onSelectSpec?.({ title: "Batch No. 04 Bespoke Oxford", finishLabel: f.label, size: c1Size, price: 395 });
  };

  const selectC1Size = (sz) => {
    setC1Size(sz);
    onSelectSpec?.({ title: "Batch No. 04 Bespoke Oxford", finishLabel: activeFinish.label, size: sz, price: 395 });
  };

  return (
    <section
      id="collection"
      className="section-bg-1"
      aria-labelledby="collection-heading"
      style={{
        position: "relative",
        paddingBlock: "clamp(4.5rem, 3rem + 5vw, 7rem)",
        background: "#121316",
      }}
    >
      <div className="container">
        <motion.div
          className="collection-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "clamp(2.25rem, 1.5rem + 2vw, 3.5rem)" }}
        >
          <span
            style={{
              display: "block",
              fontSize: "0.72rem",
              letterSpacing: "0.24em",
              color: "#a69f95",
              marginBottom: "0.65rem",
            }}
          >
            PAGE 04 / 05 &nbsp;•&nbsp; BESPOKE ACQUISITION
          </span>
          <h2
            id="collection-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 500,
              fontSize: "clamp(2rem, 1.35rem + 3vw, 3.6rem)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#f5ead6",
            }}
          >
            THE COLLECTION
          </h2>
          <div
            aria-hidden="true"
            style={{
              inlineSize: "5.5rem",
              blockSize: "1px",
              margin: "0.85rem auto",
              background: "linear-gradient(90deg, transparent, #c5a059, transparent)",
            }}
          />
          <p style={{ margin: "0 auto", maxWidth: "40rem", color: "#cbc4b9", fontSize: "0.96rem", fontWeight: 300 }}>
            Hand-welted Goodyear construction. Select your finish, size, or curated set.
          </p>
        </motion.div>

        <motion.div
          className="collection-grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* CARD 1: Finish Swatch & Quick-Size Card */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="collection-card spotlight-card">
            <div
              className="collection-img-wrap"
              onClick={() => onOpenStory?.(findStoryByTitle("oxford"))}
              style={{ cursor: "pointer" }}
            >
              <img
                src="/images/collection-kensington.jpg"
                alt={`The Kensington Cap-Toe Oxford in ${activeFinish.label}`}
                style={{ filter: activeFinish.filter, transition: "filter 0.35s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
              <span className="collection-pill" style={{ top: "0.85rem", left: "0.85rem" }}>
                BATCH 04 • HANDCRAFTED
              </span>
            </div>

            <div className="collection-body">
              <div>
                <span className="collection-eyebrow">THE HERITAGE COLLECTION</span>
                <h3 className="collection-title">The Kensington Cap-Toe Oxford</h3>
                <p className="collection-sub">Hand-Burnished Full-Grain Calfskin | Goodyear Welted</p>
              </div>

              <div className="collection-rating">
                <Star size={14} fill="#c5a059" stroke="#c5a059" />
                <span>4.9 (248 Reviews) • True to Size</span>
              </div>

              <div style={{ borderBlock: "1px solid rgba(255,255,255,0.08)", paddingBlock: "0.75rem" }}>
                <div style={{ fontSize: "1.45rem", fontWeight: 700, color: "#f5ead6" }}>$395 USD</div>
                <div style={{ fontSize: "0.76rem", color: "#a69f95" }}>4 interest-free payments of $98.75</div>
              </div>

              <div>
                <span className="collection-label">FINISH: {activeFinish.label.toUpperCase()}</span>
                <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap", marginTop: "0.45rem" }}>
                  {FINISHES.map((f) => {
                    const active = f.id === finishId;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => selectFinish(f)}
                        className={`swatch-pill${active ? " is-active" : ""}`}
                        style={{ position: "relative" }}
                      >
                        {active && (
                          <motion.span
                            layoutId="collection-finish-ring"
                            transition={{ type: "spring", stiffness: 380, damping: 28 }}
                            style={{
                              position: "absolute",
                              inset: 0,
                              borderRadius: "999px",
                              border: "1px solid #c5a059",
                              background: "rgba(197, 160, 89, 0.14)",
                              pointerEvents: "none",
                            }}
                          />
                        )}
                        <span
                          aria-hidden="true"
                          style={{
                            position: "relative",
                            zIndex: 1,
                            inlineSize: "0.9rem",
                            blockSize: "0.9rem",
                            borderRadius: "50%",
                            background: f.hex,
                            border: "1px solid rgba(255,255,255,0.3)",
                          }}
                        />
                        <span style={{ position: "relative", zIndex: 1 }}>{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="collection-label">SELECT SIZE (UK):</span>
                <div className="size-pills-row">
                  {["UK 7", "UK 8", "UK 9", "UK 10"].map((sz) => {
                    const active = c1Size === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => selectC1Size(sz)}
                        className={`coll-size-btn${active ? " is-active" : ""}`}
                        style={{ position: "relative" }}
                      >
                        {active && (
                          <motion.span
                            layoutId="c1-size-ring"
                            transition={{ type: "spring", stiffness: 380, damping: 28 }}
                            style={{
                              position: "absolute",
                              inset: 0,
                              borderRadius: "999px",
                              border: "1px solid #c5a059",
                              background: "rgba(197, 160, 89, 0.2)",
                              pointerEvents: "none",
                            }}
                          />
                        )}
                        <span style={{ position: "relative", zIndex: 1 }}>{sz}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                className="btn-brass-outline"
                onClick={() =>
                  onAddItem({
                    id: `kensington-${finishId}-${c1Size}`,
                    title: "The Kensington Cap-Toe Oxford",
                    variant: `${activeFinish.label} • ${c1Size}`,
                    price: 395,
                    image: "/images/collection-kensington.jpg",
                  })
                }
              >
                <ShoppingBag size={16} aria-hidden="true" />
                <span>ADD TO CART</span>
              </button>

              <p className="collection-trust">Complimentary Cedar Shoe Trees Included • Free Global Shipping</p>
            </div>
          </motion.article>

          {/* CARD 2: Curated Bundle Card */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="collection-card spotlight-card">
            <div
              className="collection-img-wrap"
              onClick={() => onOpenStory?.(findStoryByTitle("diplomat"))}
              style={{ cursor: "pointer" }}
            >
              <img
                src="/images/collection-diplomat.jpg"
                alt="The Diplomat Bundle — Oxford shoe, full-grain belt, and cedar shoe trees"
              />
              <span className="collection-pill-solid" style={{ top: "0.85rem", left: "0.85rem" }}>
                CURATED SET • SAVE 15%
              </span>
            </div>

            <div className="collection-body">
              <div>
                <span className="collection-eyebrow">LIMITED BATCH • HANDCRAFTED</span>
                <h3 className="collection-title">The Diplomat Bundle</h3>
                <p className="collection-sub">Oxford Dress Shoe, Matching Full-Grain Belt &amp; Cedar Shoe Trees</p>
              </div>

              <ul style={{ display: "grid", gap: "0.35rem", fontSize: "0.82rem", color: "#d4cec4" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <Check size={14} style={{ color: "#c5a059" }} /> Hand-Burnished Oxford Shoe
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <Check size={14} style={{ color: "#c5a059" }} /> Full-Grain Leather Dress Belt
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <Check size={14} style={{ color: "#c5a059" }} /> Brass-Knobbed Cedar Shoe Trees
                </li>
              </ul>

              <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", borderBlock: "1px solid rgba(255,255,255,0.08)", paddingBlock: "0.75rem" }}>
                <span style={{ fontSize: "1.05rem", textDecoration: "line-through", color: "#8a837a" }}>$575</span>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: "#f5ead6" }}>$488</span>
                <span style={{ fontSize: "0.78rem", color: "#c5a059", fontWeight: 600 }}>Save $87</span>
              </div>

              <div>
                <span className="collection-label">SELECT SIZE (US):</span>
                <div className="size-pills-row">
                  {["US 8", "US 8.5", "US 9", "US 9.5", "US 10", "US 11"].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setC2Size(sz);
                        onSelectSpec?.({ title: "The Diplomat Bundle", finishLabel: activeFinish.label, size: sz, price: 488 });
                      }}
                      className={`coll-size-btn${c2Size === sz ? " is-active" : ""}`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn-gold btn-full"
                style={{ borderRadius: "0.65rem" }}
                onClick={() =>
                  onAddItem({
                    id: `diplomat-bundle-${c2Size}`,
                    title: "The Diplomat Bundle",
                    variant: `Complete 3-Piece Set • ${c2Size}`,
                    price: 488,
                    image: "/images/collection-diplomat.jpg",
                  })
                }
              >
                ADD COMPLETE SET — $488 →
              </button>

              <p className="collection-trust">Free Shipping &amp; 30-Day Sizing Guarantee</p>
            </div>
          </motion.article>

          {/* CARD 3: Limited Batch Collector Card */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="collection-card spotlight-card">
            <div
              className="collection-img-wrap"
              onClick={() => onOpenStory?.(findStoryByTitle("oxford"))}
              style={{ cursor: "pointer" }}
            >
              <img src="/images/collection-oxford04.jpg" alt="The Oxford No. 04 Limited Edition" />
              <span className="collection-pill-solid" style={{ top: "0.85rem", left: "0.85rem" }}>
                BATCH NO. 04 • ONLY 7 PAIRS LEFT
              </span>
            </div>

            <div className="collection-body">
              <div>
                <span className="collection-eyebrow">LIMITED EDITION • 04 OF 50</span>
                <h3 className="collection-title">The Oxford No. 04</h3>
                <p className="collection-sub">Hand-Burnished Calfskin • Goodyear Welted</p>
              </div>

              <div className="collection-rating">
                <Star size={14} fill="#c5a059" stroke="#c5a059" />
                <span>4.9 (124 Verified Collectors)</span>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.45rem" }}>
                  <span style={{ fontSize: "1.45rem", fontWeight: 700, color: "#f5ead6" }}>$495 USD</span>
                  <span style={{ fontSize: "0.78rem", color: "#e4be7e", fontWeight: 600 }}>43 / 50 Claimed</span>
                </div>
                <div style={{ blockSize: "0.45rem", borderRadius: "999px", background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                  <div
                    style={{
                      inlineSize: "86%",
                      blockSize: "100%",
                      borderRadius: "999px",
                      background: "linear-gradient(90deg, #9c7944, #f0d5a4)",
                    }}
                  />
                </div>
              </div>

              <div>
                <span className="collection-label">SELECT SIZE (US):</span>
                <div className="size-pills-row">
                  {["US 8", "US 9", "US 10", "US 11", "US 12"].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setC3Size(sz);
                        onSelectSpec?.({ title: "The Oxford No. 04", finishLabel: activeFinish.label, size: sz, price: 495 });
                      }}
                      className={`coll-size-btn${c3Size === sz ? " is-active" : ""}`}
                    >
                      {sz === "US 10" ? "US 10 (Low Stock)" : sz}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn-brass-outline"
                onClick={() =>
                  onAddItem({
                    id: `oxford-04-${c3Size}`,
                    title: "The Oxford No. 04",
                    variant: `Batch No. 04 • ${c3Size}`,
                    price: 495,
                    image: "/images/collection-oxford04.jpg",
                  })
                }
              >
                RESERVE YOUR SIZE →
              </button>

              <p className="collection-trust">Secure Checkout • Free Express Shipping &amp; Fitting Guarantee</p>
            </div>
          </motion.article>

          {/* CARD 4: Fit Confidence & Try-On Card */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="collection-card spotlight-card">
            <div
              className="collection-img-wrap"
              onClick={() => onOpenStory?.(findStoryByTitle("oxford"))}
              style={{ cursor: "pointer" }}
            >
              <img
                src="/images/collection-kensington360.jpg"
                alt="The Kensington Oxford 360 degree view"
                style={{
                  transform: rotated360 ? "scaleX(-1)" : "scaleX(1)",
                  transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
              <button
                type="button"
                onClick={() => setRotated360((r) => !r)}
                className="collection-pill"
                style={{ bottom: "0.85rem", right: "0.85rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
              >
                <RotateCw size={12} aria-hidden="true" />
                <span>360° VIEW • TAP TO ROTATE</span>
              </button>
            </div>

            <div className="collection-body">
              <div>
                <span className="collection-eyebrow">THE HERITAGE COLLECTION</span>
                <h3 className="collection-title">The Kensington Oxford</h3>
                <p className="collection-sub">Dark Burnished Mahogany • Full-Grain Calfskin</p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                <span style={{ fontSize: "1.45rem", fontWeight: 700, color: "#f5ead6" }}>$395 USD</span>
                <span className="collection-pill">Includes Custom Cedar Trees ($65 value)</span>
              </div>

              <div style={{ display: "grid", gap: "0.4rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", color: "#cbc4b9" }}>
                  <span>FIT CONFIDENCE: TRUE TO SIZE</span>
                  <span style={{ color: "#e4be7e", fontWeight: 600 }}>98% True to Size</span>
                </div>
                <div style={{ position: "relative", blockSize: "0.4rem", borderRadius: "999px", background: "rgba(255,255,255,0.12)" }}>
                  <div style={{ inlineSize: "100%", blockSize: "100%", borderRadius: "999px", background: "linear-gradient(90deg, transparent, #c5a059, transparent)" }} />
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      inlineSize: "0.75rem",
                      blockSize: "0.75rem",
                      borderRadius: "50%",
                      background: "#f0d5a4",
                      border: "2px solid #121316",
                    }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", color: "#8a837a" }}>
                  <span>Runs Small</span>
                  <span>Runs Large</span>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                <span className="trust-chip">
                  <ShieldCheck size={12} /> 30-Day Home Try-On
                </span>
                <span className="trust-chip">
                  <Check size={12} /> Complimentary Cedar Trees
                </span>
                <span className="trust-chip">
                  <Truck size={12} /> Free Express Delivery
                </span>
              </div>

              <div>
                <span className="collection-label">SIZE SELECTOR:</span>
                <div className="size-pills-row">
                  {["US 8", "US 9", "US 9.5", "US 10", "US 11"].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setC4Size(sz);
                        onSelectSpec?.({ title: "The Kensington Oxford", finishLabel: activeFinish.label, size: sz, price: 395 });
                      }}
                      className={`coll-size-btn${c4Size === sz ? " is-active" : ""}`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn-brass-outline"
                onClick={() =>
                  onAddItem({
                    id: `kensington-360-${c4Size}`,
                    title: "The Kensington Oxford",
                    variant: `Dark Burnished Mahogany • ${c4Size}`,
                    price: 395,
                    image: "/images/collection-kensington360.jpg",
                  })
                }
              >
                SHOP NOW — RESERVE YOUR PAIR →
              </button>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
