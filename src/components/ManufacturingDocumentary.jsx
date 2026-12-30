import { motion } from "framer-motion";

const STAGES = [
  {
    num: "01",
    section: "MATERIAL SELECTION",
    headline: "IT ALL STARTS WITH QUALITY.",
    copy: "Before a single cut is made, full-grain hides, breathable linings, and dense outsole bends are examined under directional light for grain tightness, suppleness, and structural uniformity.",
    image: "/images/macro-laces.jpg",
    alt: "Close-up of full-grain leather grain and texture selection",
  },
  {
    num: "02",
    section: "DESIGN & PATTERN MAKING",
    headline: "BORN FROM AN IDEA.",
    copy: "Shoemaking begins on paper and last geometry—translating three-dimensional foot proportions into flat pattern templates that balance toe spring, arch curve, and heel pitch.",
    image: "/images/aurelius-blueprint.jpg",
    alt: "Technical shoe design pattern and construction blueprint",
  },
  {
    num: "03",
    section: "CUTTING THE MATERIAL",
    headline: "PRECISION IN EVERY CUT.",
    copy: "Skilled cutters align each pattern along the natural direction of stretch in the hide, ensuring vamp, quarters, and cap-toe panels flex evenly without premature creasing.",
    image: "/images/aurelius-craft-macro.jpg",
    alt: "Precision cut leather panels and brogue detailing",
  },
  {
    num: "04",
    section: "STITCHING & UPPER ASSEMBLY",
    headline: "CRAFTED BY SKILLED HANDS.",
    copy: "Individual leather pieces and linings are skived at the edges, folded, and stitched together in tight, even rows to form a cohesive three-dimensional upper.",
    image: "/images/studio-profile.jpg",
    alt: "Assembled leather upper with fine closed-lacing stitching",
  },
  {
    num: "05",
    section: "LASTING & SHAPING",
    headline: "WHERE FORM TAKES SHAPE.",
    copy: "The stitched upper is pulled taut over a sculpted shoe last and conditioned so the leather settles into its permanent anatomical contour around the toe, instep, and heel.",
    image: "/images/anti-fatigue-exploded.jpg",
    alt: "Lasted shoe upper aligned above internal construction layers",
  },
  {
    num: "06",
    section: "SOLE ATTACHMENT",
    headline: "BUILT FROM THE GROUND UP.",
    copy: "A perimeter welt joins the lasted upper and insole to the outsole, creating a durable, weather-resistant foundation that can be cleanly resoled over the life of the shoe.",
    image: "/images/marble-threequarter.jpg",
    alt: "Joined leather upper and welted sole on dark marble",
  },
  {
    num: "07",
    section: "FINISHING & POLISHING",
    headline: "PERFECTION IS IN THE DETAILS.",
    copy: "Artisans trim and burnish the sole edges, apply layered creams and natural waxes by hand, and buff the toe and heel to a deep, warm luster.",
    image: "/images/atelier-cobbler.jpg",
    alt: "Craftsman hands polishing and finishing dark brown leather shoe",
  },
  {
    num: "08",
    section: "QUALITY INSPECTION",
    headline: "QUALITY IN EVERY STEP.",
    copy: "Every completed pair undergoes final inspection—verifying stitch symmetry, last balance, patina depth, and heel alignment before leaving the bench.",
    image: "/images/plinth-hero.jpg",
    alt: "Finished Oxford shoe inspected under studio lighting",
  },
];

export default function ManufacturingDocumentary() {
  return (
    <section
      id="manufacturing"
      aria-labelledby="mfg-title"
      style={{
        position: "relative",
        background: "linear-gradient(180deg, #090706 0%, #150e0a 45%, #080707 100%)",
        color: "#f5ead6",
        paddingBlock: "clamp(5rem, 3.5rem + 5vw, 8rem)",
        borderTop: "1px solid rgba(197, 160, 89, 0.2)",
        overflow: "hidden",
      }}
    >
      <div className="container" style={{ display: "grid", gap: "clamp(3.5rem, 2.5rem + 4vw, 6rem)" }}>
        {/* Page 2 Documentary Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", maxWidth: "48rem", marginInline: "auto", display: "grid", gap: "1rem" }}
        >
          <span className="section-index">PAGE 02 // MANUFACTURING DOCUMENTARY</span>
          <h2
            id="mfg-title"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.2rem, 1.4rem + 3.4vw, 4.25rem)",
              lineHeight: 1.02,
              letterSpacing: "0.06em",
              color: "#f5ead6",
            }}
          >
            FROM RAW MATERIALS TO{" "}
            <span style={{ color: "#c5a059" }}>MASTERPIECE</span>
          </h2>
          <p style={{ margin: 0, color: "#cbc4b9", fontSize: "clamp(0.98rem, 0.9rem + 0.4vw, 1.15rem)", fontWeight: 300 }}>
            Every great shoe begins with an idea, skilled hands and a passion for perfection.
          </p>
        </motion.div>

        {/* Sections 1 - 8 Alternating Documentary Chapters */}
        <div style={{ display: "grid", gap: "clamp(3rem, 2rem + 4vw, 5.5rem)" }}>
          {STAGES.map((stage, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={stage.num}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))",
                  gap: "clamp(1.75rem, 1rem + 2.5vw, 3.5rem)",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    order: reverse ? 2 : 1,
                    borderRadius: "0.85rem",
                    overflow: "hidden",
                    border: "1px solid rgba(197, 160, 89, 0.28)",
                    background: "#0d0a08",
                  }}
                >
                  <img
                    src={stage.image}
                    alt={stage.alt}
                    loading="lazy"
                    style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }}
                  />
                </div>

                <div style={{ order: reverse ? 1 : 2, display: "grid", gap: "0.85rem" }}>
                  <span className="section-index">
                    {stage.num} // {stage.section}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(1.85rem, 1.3rem + 2.2vw, 3rem)",
                      lineHeight: 1.06,
                      color: "#f5ead6",
                    }}
                  >
                    {stage.headline}
                  </h3>
                  <p style={{ margin: 0, color: "#cbc4b9", fontSize: "0.98rem", lineHeight: 1.7 }}>
                    {stage.copy}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* SECTION 9 — THE FINAL MASTERPIECE */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "relative",
            borderRadius: "1rem",
            overflow: "hidden",
            border: "1px solid rgba(197, 160, 89, 0.35)",
            minBlockSize: "62dvh",
            display: "grid",
            alignItems: "end",
            padding: "clamp(2rem, 1.5rem + 3vw, 4rem)",
            background: "#080707",
          }}
        >
          <video
            src="/videos/hero-shoes.mp4"
            poster="/images/plinth-hero.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.55,
              pointerEvents: "none",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(8, 7, 7, 0.94) 10%, rgba(8, 7, 7, 0.35) 60%, rgba(8, 7, 7, 0.65) 100%)",
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", zIndex: 2, display: "grid", gap: "0.9rem", maxWidth: "44rem" }}>
            <span className="section-index">09 // THE FINAL MASTERPIECE</span>
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.1rem, 1.4rem + 2.8vw, 3.8rem)",
                lineHeight: 1.04,
                color: "#f5ead6",
              }}
            >
              FROM RAW MATERIALS. TO TIMELESS ELEGANCE.
            </h3>
            <p style={{ margin: 0, color: "#e4be7e", fontSize: "1.05rem", fontWeight: 300 }}>
              Every detail matters. Every step has a purpose.
            </p>
            <div style={{ marginTop: "0.5rem" }}>
              <a href="#collection" className="aurelius-cta" style={{ display: "inline-block", textDecoration: "none" }}>
                EXPLORE THE COLLECTION →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
