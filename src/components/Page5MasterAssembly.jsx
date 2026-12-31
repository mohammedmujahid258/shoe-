import { motion } from "framer-motion";

const SPECS = [
  "360° Lock-Stitched Goodyear Welt Construction",
  "Natural Cork Midsole Cushioning & Molding Layer",
  "Tempered Steel Shank Structural Arch Support",
  "Heavy Waxed Linen Thread & Lock-Stitched Sole",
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
            03 / 04 // GOODYEAR WELTING &amp; STITCHING
          </span>

          <div style={{ display: "flex", gap: "0.45rem" }} aria-hidden="true">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                style={{
                  inlineSize: "2.4rem",
                  blockSize: "2px",
                  background: step === 3 ? "#c5a059" : "rgba(255, 255, 255, 0.16)",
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
            OUR CRAFT • STAGE 03 / 04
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
            The Master Assembly
          </h2>

          <p style={{ margin: 0, color: "#d4cec4", fontSize: "0.98rem", lineHeight: 1.68, maxWidth: "34rem" }}>
            A continuous 360° lock-stitch Goodyear welt joining upper, insole, and outsole with natural cork filling
            and a tempered steel shank for lifelong resolability.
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
            • 160-STEP BENCH ASSEMBLY • LIFETIME RESOLABLE • HAND-LASTED • MARCHIGIANA ATELIER
          </p>

          <div style={{ display: "grid", gap: "0.65rem", justifyItems: "start", marginTop: "0.25rem" }}>
            <a href="#bespoke-edition" className="mfg-discover-btn">
              <span>NEXT: 04 HAND-BURNISHING &amp; FINISHING →</span>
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
              ← PREV: 02 CLICKING &amp; GRADING
            </a>
          </div>
        </motion.div>

        {/* Right Column: Vintage Stitching Machine Workshop Photo */}
        <div
          style={{
            padding: "0.65rem",
            border: "1px solid rgba(197, 160, 89, 0.35)",
            background: "#070708",
          }}
        >
          <img
            src="/images/stage-master-assembly.jpg"
            alt="Master shoemaker stitching a cognac Oxford shoe on a vintage Goodyear welt machine"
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
          <span>STAGE 03: GOODYEAR WELTING • 120 HOURS TOTAL BUILD TIME • BATCH NO. 047</span>
        </div>
      </div>
    </section>
  );
}
