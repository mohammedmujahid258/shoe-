import { motion } from "framer-motion";

const SPECS = [
  "Multi-Layer Hand-Applied Patina Dyeing",
  "Natural Carnauba & Beeswax Protection Seal",
  "Mirror-Gloss Burnished Toe Cap & Counter",
  "120-Hour Hand-Crafted Masterpiece Completion",
];

export default function Page5MasterAssembly() {
  return (
    <section
      id="master-assembly"
      aria-labelledby="master-assembly-heading"
      style={{
        background: "#000000",
        color: "#f5ead6",
        borderTop: "1px solid rgba(197, 160, 89, 0.22)",
        borderBottom: "1px solid rgba(197, 160, 89, 0.22)",
      }}
    >
      {/* Top Stage Indicator Bar */}
      <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)", paddingBlock: "0.95rem" }}>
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
          <span
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "0.74rem",
              letterSpacing: "0.2em",
              color: "#d4cec4",
            }}
          >
            PAGE 04 / 04 // HAND-BURNISHING &amp; FINISHING
          </span>

          <div style={{ display: "flex", gap: "0.45rem" }} aria-hidden="true">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                style={{
                  inlineSize: "2.4rem",
                  blockSize: "2px",
                  background: step === 4 ? "#c5a059" : "rgba(255, 255, 255, 0.16)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Split-Screen Content */}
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
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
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
            OUR CRAFT • STAGE 04 / 04 • FINAL PAGE
          </span>

          <h2
            id="master-assembly-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.2rem, 1.5rem + 2.8vw, 3.6rem)",
              lineHeight: 1.05,
              color: "#f5ead6",
            }}
          >
            The Art of the Patina
          </h2>

          <p style={{ margin: 0, color: "#d4cec4", fontSize: "0.98rem", lineHeight: 1.68, maxWidth: "34rem" }}>
            The defining final stage where artisan hands apply layered spirit dyes, natural oils, and carnauba wax to
            create a deep, lustrous cognac-to-espresso liquid patina.
          </p>

          <ul style={{ width: "100%", maxWidth: "34rem", margin: 0, padding: 0, listStyle: "none" }}>
            {SPECS.map((spec) => (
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
              fontSize: "0.64rem",
              letterSpacing: "0.14em",
              color: "#c5a059",
              lineHeight: 1.6,
            }}
          >
            • HAND-BURNISHED FINISH • CARNAUBA WAX • 120 HOURS TOTAL • BATCH COMPLETED
          </p>

          <div style={{ display: "grid", gap: "0.65rem", justifyItems: "start", marginTop: "0.25rem" }}>
            <a href="#aurelius" className="aurelius-cta" style={{ textDecoration: "none" }}>
              COMPLETE: EXPLORE THE OXFORD // No. 04 →
            </a>
            <a
              href="#craft-stages"
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.14em",
                color: "#a69f95",
              }}
            >
              ← PREV: 03 GOODYEAR WELTING &amp; STITCHING
            </a>
          </div>
        </motion.div>

        {/* Right Column: Hand-Burnishing Workshop Photo */}
        <div
          style={{
            padding: "0.65rem",
            border: "1px solid rgba(197, 160, 89, 0.35)",
            background: "#070708",
          }}
        >
          <img
            src="/images/stage-patina-finishing.jpg"
            alt="Master cobbler hand-burnishing a cognac Oxford shoe with carnauba wax and cloth"
            loading="lazy"
            style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
          />
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingBlock: "0.9rem" }}>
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
          <span>STAGE 04: HAND-BURNISHING &amp; FINISHING • 120 HOURS TOTAL BUILD TIME • BATCH NO. 047 COMPLETED</span>
        </div>
      </div>
    </section>
  );
}
