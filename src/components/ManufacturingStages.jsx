import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CRAFT_STAGES = [
  {
    num: "01",
    indicator: "01 / 04 // LAST SCULPTING & SHAPING",
    category: "OUR CRAFT • STAGE 01",
    headline: "The Foundation of Fit",
    copy: "Hand-sculpted wooden lasts tailored for anatomical arch support, balanced instep distribution, and a sleek almond cap-toe contour.",
    specs: [
      "Anatomical Last No. 04",
      "Custom Arch Support Geometry",
      "High-Instep Proportioning",
    ],
    techNote: "• SCULPTED IN MARCHIGIANA ATELIER • BEECHWOOD BLOCKS • 24-HOUR MATURATION",
    nextLabel: "NEXT: 02 CLICKING & GRADING →",
    image: "/images/stage-last-carving.jpg",
    alt: "Master shoemaker carving a beechwood shoe last with chisel and wood shavings under warm pendant light",
  },
  {
    num: "02",
    indicator: "02 / 04 // CLICKING & LEATHER GRADING",
    category: "OUR CRAFT • STAGE 02",
    headline: "Precision in Every Cut",
    copy: "Only the top 15% of select full-grain Tuscan calfskin is used. Every panel is hand-cut along the natural stretch of the hide to ensure zero wrinkling.",
    specs: [
      "Full-Grain Tuscan Calfskin",
      "Hand-Clicking Knife Precision",
      "Natural Stretch Grain Alignment",
    ],
    techNote: "• 100% VEGETABLE-TANNED • ZERO-FLAW SELECTION • HAND-GRADED",
    nextLabel: "NEXT: 03 GOODYEAR WELTING →",
    image: "/images/stage-clicking-cutting.jpg",
    alt: "Master artisan hand-cutting full-grain Tuscan calfskin leather with a clicking knife",
  },
  {
    num: "03",
    indicator: "03 / 04 // GOODYEAR WELTING",
    category: "OUR CRAFT • STAGE 03",
    headline: "Built for Generations",
    copy: "A 360-degree waxed linen welt locks the lasted upper, leather insole, and oak-bark outsole together around a natural cork bed.",
    specs: [
      "360° Hand-Welted Construction",
      "Granulated Portuguese Cork Bed",
      "Tempered Spring Steel Arch Shank",
    ],
    techNote: "• 8 STITCHES PER INCH • WATER-RESISTANT STORM SEAL • RESOLEABLE INDEFINITELY",
    nextLabel: "NEXT: 04 PATINA & FINISHING →",
    image: "/images/anti-fatigue-exploded.jpg",
    alt: "Exploded cross-section of Goodyear welt, cork bed, steel shank, and leather sole",
  },
  {
    num: "04",
    indicator: "PAGE 04 / 04 // HAND-BURNISHING & FINISHING",
    category: "OUR CRAFT • STAGE 04 / 04 • FINAL PAGE",
    headline: "The Art of the Patina",
    copy: "The defining final stage where artisan hands apply layered spirit dyes, natural oils, and carnauba wax to create a deep, lustrous cognac-to-espresso liquid patina.",
    specs: [
      "Multi-Layer Hand-Applied Patina Dyeing",
      "Natural Carnauba & Beeswax Protection Seal",
      "Mirror-Gloss Burnished Toe Cap & Counter",
      "120-Hour Hand-Crafted Masterpiece Completion",
    ],
    techNote: "• HAND-BURNISHED FINISH • CARNAUBA WAX • 120 HOURS TOTAL • BATCH COMPLETED",
    nextLabel: "COMPLETE: EXPLORE THE OXFORD // No. 04 →",
    prevLabel: "← PREV: 03 GOODYEAR WELTING & STITCHING",
    image: "/images/stage-patina-finishing.jpg",
    alt: "Craftsman hands polishing and burnishing dark brown leather Oxford shoe",
  },
];

export default function ManufacturingStages() {
  const [stageIdx, setStageIdx] = useState(1);
  const stage = CRAFT_STAGES[stageIdx];

  const handleNext = () => {
    setStageIdx((i) => (i + 1) % CRAFT_STAGES.length);
  };

  return (
    <section
      id="craft-stages"
      aria-labelledby="stages-heading"
      style={{
        background: "#000000",
        color: "#f5ead6",
        borderTop: "1px solid rgba(197, 160, 89, 0.22)",
        borderBottom: "1px solid rgba(197, 160, 89, 0.22)",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBlock: "1.15rem",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", letterSpacing: "0.22em", color: "#f5ead6" }}>
              <span style={{ color: "#c5a059" }}>V</span> VALOR
            </span>
            <span style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.72rem", letterSpacing: "0.16em", color: "#9e968c" }}>
              — THE OXFORD // No. 04
            </span>
          </div>

          <div style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.68rem", letterSpacing: "0.18em", color: "#a69f95" }}>
            THE ATELIER &nbsp;•&nbsp; MANUFACTURING PROCESS
          </div>
        </div>
      </div>

      {/* Stage Indicator Sub-Bar */}
      <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)", paddingBlock: "0.85rem" }}>
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <div style={{ display: "grid", gap: "0.35rem" }}>
            <span
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                color: "#d4cec4",
              }}
            >
              {stage.indicator}
            </span>
            <div style={{ display: "flex", gap: "0.35rem" }} aria-hidden="true">
              {CRAFT_STAGES.map((s, idx) => (
                <span
                  key={s.num}
                  style={{
                    inlineSize: "1.8rem",
                    blockSize: "2px",
                    background: idx <= stageIdx ? "#c5a059" : "rgba(255, 255, 255, 0.16)",
                    transition: "background-color 0.25s ease",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Interactive Stage Step Pills */}
          <div style={{ display: "flex", gap: "0.4rem" }} role="tablist" aria-label="Manufacturing stages">
            {CRAFT_STAGES.map((s, idx) => (
              <button
                key={s.num}
                type="button"
                role="tab"
                aria-selected={idx === stageIdx}
                onClick={() => setStageIdx(idx)}
                className={`aurelius-view-pill${idx === stageIdx ? " is-active" : ""}`}
                style={{ padding: "0.28rem 0.65rem", fontSize: "0.64rem" }}
              >
                {s.num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Split Editorial Layout */}
      <div
        className="container"
        style={{
          paddingBlock: "clamp(2.5rem, 2rem + 3vw, 4.5rem)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
          gap: "clamp(2rem, 1.5rem + 2.5vw, 4rem)",
          alignItems: "center",
        }}
      >
        {/* Left Side */}
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.num}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "grid", gap: "1.25rem", justifyItems: "start" }}
          >
            <span
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.22em",
                color: "#c5a059",
              }}
            >
              {stage.category}
            </span>

            <h2
              id="stages-heading"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.2rem, 1.5rem + 2.8vw, 3.6rem)",
                lineHeight: 1.05,
                color: "#f5ead6",
              }}
            >
              {stage.headline}
            </h2>

            <p style={{ margin: 0, color: "#d4cec4", fontSize: "0.98rem", lineHeight: 1.68, maxWidth: "34rem" }}>
              {stage.copy}
            </p>

            {/* Specifications List with 1px Hairline Dividers */}
            <ul style={{ width: "100%", maxWidth: "32rem", margin: 0, padding: 0, listStyle: "none" }}>
              {stage.specs.map((spec) => (
                <li
                  key={spec}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                    paddingBlock: "0.75rem",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    fontSize: "0.88rem",
                    color: "#e6dfd5",
                  }}
                >
                  <span style={{ color: "#c5a059", fontSize: "0.75rem" }} aria-hidden="true">
                    •
                  </span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <p
              style={{
                margin: 0,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.66rem",
                letterSpacing: "0.14em",
                color: "#c5a059",
                lineHeight: 1.6,
              }}
            >
              {stage.techNote}
            </p>

            {stageIdx === CRAFT_STAGES.length - 1 ? (
              <div style={{ display: "grid", gap: "0.75rem", justifyItems: "start", marginTop: "0.35rem" }}>
                <a href="#aurelius" className="aurelius-cta" style={{ textDecoration: "none" }}>
                  {stage.nextLabel}
                </a>
                <button
                  type="button"
                  onClick={() => setStageIdx(2)}
                  style={{
                    border: 0,
                    background: "transparent",
                    padding: 0,
                    color: "#a69f95",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: "0.68rem",
                    letterSpacing: "0.14em",
                    cursor: "pointer",
                  }}
                >
                  {stage.prevLabel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="mfg-discover-btn"
                style={{ marginTop: "0.35rem" }}
              >
                {stage.nextLabel}
              </button>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Right Side: 1px Champagne-Gold Framed Photograph */}
        <div
          style={{
            padding: "0.65rem",
            border: "1px solid rgba(197, 160, 89, 0.35)",
            background: "#070708",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={stage.image}
              src={stage.image}
              alt={stage.alt}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.35 }}
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                display: "block",
              }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
