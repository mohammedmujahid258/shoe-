import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import GoldSilkLines from "./GoldSilkLines.jsx";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_NAV = [
  { id: "stage-01", num: "01", label: "Last Sculpting" },
  { id: "stage-02", num: "02", label: "Leather Grading" },
  { id: "stage-03", num: "03", label: "Goodyear Welt" },
  { id: "stage-04", num: "04", label: "Hand-Burnishing" },
];

function ManufacturingProgressBar({ activeNum }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0.65rem 1.5rem",
        paddingBottom: "1rem",
        borderBottom: "1px solid rgba(197, 160, 89, 0.2)",
      }}
    >
      {CHAPTER_NAV.map((ch) => {
        const isActive = ch.num === activeNum;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: isActive ? "#f0d5a4" : "#8a837a",
              borderBottom: isActive ? "1px solid #c5a059" : "1px solid transparent",
              paddingBottom: "0.25rem",
              transition: "color 0.2s ease, border-color 0.2s ease",
            }}
          >
            <span style={{ color: isActive ? "#c5a059" : "#6f6961", fontWeight: 700 }}>{ch.num}</span>
            <span>{ch.label}</span>
          </a>
        );
      })}
    </div>
  );
}

export default function ManufacturingChapters() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".mfg-parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.08, y: -14 },
          {
            scale: 1.0,
            y: 14,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest("section"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} style={{ background: "#000000", color: "#f5ead6" }}>
      {/* PAGE 2 — 01 LAST SCULPTING & SHAPING */}
      <section
        id="stage-01"
        aria-labelledby="stage-01-title"
        style={{
          position: "relative",
          minBlockSize: "100dvh",
          display: "grid",
          alignItems: "center",
          paddingBlock: "clamp(5rem, 3.5rem + 4vw, 7rem)",
          background: "#000000",
          borderTop: "1px solid rgba(197, 160, 89, 0.16)",
          overflow: "hidden",
        }}
      >
        <GoldSilkLines variant="a" />
        <div className="container" style={{ position: "relative", zIndex: 2, display: "grid", gap: "2.5rem" }}>
          <ManufacturingProgressBar activeNum="01" />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
              gap: "clamp(2rem, 1.5rem + 2.5vw, 4rem)",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "grid", gap: "1.2rem", justifyItems: "start" }}
            >
              <span className="section-index">01 / 04 // LAST SCULPTING &amp; SHAPING</span>
              <h2
                id="stage-01-title"
                style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 1.5rem + 2.8vw, 3.8rem)", lineHeight: 1.04 }}
              >
                The Foundation of Fit
              </h2>
              <p style={{ margin: 0, color: "#d4cec4", fontSize: "0.98rem", lineHeight: 1.7 }}>
                Every pair begins with anatomical last creation—hand-sculpted beechwood blocks shaped for custom arch
                support, balanced high-instep proportioning, and a refined almond cap-toe contour.
              </p>

              <ul style={{ width: "100%", margin: 0, padding: 0, listStyle: "none" }}>
                {[
                  "Anatomical Last No. 04 Creation",
                  "Custom Arch Support Geometry",
                  "High-Instep Proportioning",
                  "24-Hour Form Maturation Over Wood",
                ].map((spec) => (
                  <li
                    key={spec}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      paddingBlock: "0.7rem",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.88rem",
                      color: "#e6dfd5",
                    }}
                  >
                    <span style={{ color: "#c5a059" }}>•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <a href="#stage-02" className="mfg-discover-btn">
                <span>NEXT: 02 LEATHER GRADING</span>
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </motion.div>

            <div style={{ padding: "0.65rem", border: "1px solid rgba(197, 160, 89, 0.35)", background: "#050506", overflow: "hidden" }}>
              <img
                src="/images/stage-last-carving.jpg"
                alt="Master craftsman carving a wooden shoe last with chisel and wood shavings"
                className="mfg-parallax-img"
                style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 3 — 02 CLICKING & LEATHER GRADING (Reversed Composition) */}
      <section
        id="stage-02"
        aria-labelledby="stage-02-title"
        style={{
          position: "relative",
          minBlockSize: "100dvh",
          display: "grid",
          alignItems: "center",
          paddingBlock: "clamp(5rem, 3.5rem + 4vw, 7rem)",
          background: "#000000",
          borderTop: "1px solid rgba(197, 160, 89, 0.14)",
          overflow: "hidden",
        }}
      >
        <GoldSilkLines variant="b" />
        <div className="container" style={{ position: "relative", zIndex: 2, display: "grid", gap: "2.5rem" }}>
          <ManufacturingProgressBar activeNum="02" />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
              gap: "clamp(2rem, 1.5rem + 2.5vw, 4rem)",
              alignItems: "center",
            }}
          >
            <div style={{ padding: "0.65rem", border: "1px solid rgba(197, 160, 89, 0.35)", background: "#050506", overflow: "hidden" }}>
              <img
                src="/images/stage-clicking-cutting.jpg"
                alt="Master cutter grading and hand-clicking full-grain Tuscan calfskin leather"
                className="mfg-parallax-img"
                loading="lazy"
                style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "grid", gap: "1.2rem", justifyItems: "start" }}
            >
              <span className="section-index">02 / 04 // CLICKING &amp; LEATHER GRADING</span>
              <h2
                id="stage-02-title"
                style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 1.5rem + 2.8vw, 3.8rem)", lineHeight: 1.04 }}
              >
                Precision in Every Cut
              </h2>
              <p style={{ margin: 0, color: "#d4cec4", fontSize: "0.98rem", lineHeight: 1.7 }}>
                Only the top 15% of select Tuscan full-grain calfskin passes inspection. Every panel is hand-clicked
                along the natural stretch of the hide for zero-flaw uniformity and clean flexing.
              </p>

              <ul style={{ width: "100%", margin: 0, padding: 0, listStyle: "none" }}>
                {[
                  "Premium Tuscan Full-Grain Calfskin",
                  "Directional Grain & Quality Inspection",
                  "Hand-Clicking Knife Precision",
                  "Zero-Flaw Leather Panel Selection",
                ].map((spec) => (
                  <li
                    key={spec}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      paddingBlock: "0.7rem",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.88rem",
                      color: "#e6dfd5",
                    }}
                  >
                    <span style={{ color: "#c5a059" }}>•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <a href="#stage-03" className="mfg-discover-btn">
                <span>NEXT: 03 GOODYEAR WELT</span>
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PAGE 4 — 03 GOODYEAR WELT & CORK FILLING (Atmospheric Split + Blueprint) */}
      <section
        id="stage-03"
        aria-labelledby="stage-03-title"
        style={{
          position: "relative",
          minBlockSize: "100dvh",
          display: "grid",
          alignItems: "center",
          paddingBlock: "clamp(5rem, 3.5rem + 4vw, 7rem)",
          background: "#000000",
          borderTop: "1px solid rgba(197, 160, 89, 0.14)",
          overflow: "hidden",
        }}
      >
        <GoldSilkLines variant="c" />
        <div className="container" style={{ position: "relative", zIndex: 2, display: "grid", gap: "2.5rem" }}>
          <ManufacturingProgressBar activeNum="03" />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
              gap: "clamp(2rem, 1.5rem + 2.5vw, 4rem)",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "grid", gap: "1.2rem", justifyItems: "start" }}
            >
              <span className="section-index">03 / 04 // GOODYEAR WELT &amp; CORK FILLING</span>
              <h2
                id="stage-03-title"
                style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 1.5rem + 2.8vw, 3.8rem)", lineHeight: 1.04 }}
              >
                Built for Generations
              </h2>
              <p style={{ margin: 0, color: "#d4cec4", fontSize: "0.98rem", lineHeight: 1.7 }}>
                A continuous 360-degree lock-stitched Goodyear welt unites upper, insole, and oak-bark outsole around
                a natural cork cushioning bed and tempered steel shank for lifelong structural durability.
              </p>

              <ul style={{ width: "100%", margin: 0, padding: 0, listStyle: "none" }}>
                {[
                  "360° Lock-Stitched Goodyear Welt",
                  "Natural Granulated Cork Cushioning",
                  "Tempered Steel Arch Support Shank",
                  "Resoleable Oak-Bark Outsole Attachment",
                ].map((spec) => (
                  <li
                    key={spec}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      paddingBlock: "0.7rem",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.88rem",
                      color: "#e6dfd5",
                    }}
                  >
                    <span style={{ color: "#c5a059" }}>•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <a href="#stage-04" className="mfg-discover-btn">
                <span>NEXT: 04 HAND-BURNISHING</span>
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </motion.div>

            <div style={{ display: "grid", gap: "1rem" }}>
              <div style={{ padding: "0.65rem", border: "1px solid rgba(197, 160, 89, 0.35)", background: "#050506", overflow: "hidden" }}>
                <img
                  src="/images/stage-master-assembly.jpg"
                  alt="Master cobbler stitching Goodyear welt on vintage machine"
                  className="mfg-parallax-img"
                  loading="lazy"
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{ padding: "0.5rem", border: "1px solid rgba(197, 160, 89, 0.22)", background: "#050506" }}>
                <img
                  src="/images/aurelius-blueprint.jpg"
                  alt="Exploded cross-section of Goodyear welt, cork filling, and stacked heel"
                  loading="lazy"
                  style={{ width: "100%", aspectRatio: "21 / 9", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 5 — 04 HAND-BURNISHING & PATINA (Editorial Finale) */}
      <section
        id="stage-04"
        aria-labelledby="stage-04-title"
        style={{
          position: "relative",
          minBlockSize: "100dvh",
          display: "grid",
          alignItems: "center",
          paddingBlock: "clamp(5rem, 3.5rem + 4vw, 7rem) 3rem",
          background: "#000000",
          borderTop: "1px solid rgba(197, 160, 89, 0.14)",
          overflow: "hidden",
        }}
      >
        <GoldSilkLines variant="d" />
        <div className="container" style={{ position: "relative", zIndex: 2, display: "grid", gap: "2.5rem" }}>
          <ManufacturingProgressBar activeNum="04" />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
              gap: "clamp(2rem, 1.5rem + 2.5vw, 4rem)",
              alignItems: "center",
            }}
          >
            <div style={{ display: "grid", gap: "1rem" }}>
              <div style={{ padding: "0.65rem", border: "1px solid rgba(197, 160, 89, 0.35)", background: "#050506", overflow: "hidden" }}>
                <img
                  src="/images/stage-patina-finishing.jpg"
                  alt="Master artisan hand-burnishing cognac leather Oxford with carnauba wax"
                  className="mfg-parallax-img"
                  loading="lazy"
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{ padding: "0.5rem", border: "1px solid rgba(197, 160, 89, 0.22)", background: "#050506" }}>
                <img
                  src="/images/macro-laces.jpg"
                  alt="Close-up of finished burnished leather patina and fine stitching"
                  loading="lazy"
                  style={{ width: "100%", aspectRatio: "21 / 9", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "grid", gap: "1.2rem", justifyItems: "start" }}
            >
              <span className="section-index">04 / 04 // HAND-BURNISHING &amp; PATINA</span>
              <h2
                id="stage-04-title"
                style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 1.5rem + 2.8vw, 3.8rem)", lineHeight: 1.04 }}
              >
                The Art of the Patina
              </h2>
              <p style={{ margin: 0, color: "#d4cec4", fontSize: "0.98rem", lineHeight: 1.7 }}>
                Artisan hands apply layered dyes, natural oils, and a carnauba and beeswax seal—building a deep
                cognac-to-espresso patina and a mirror-gloss toe cap before final bench inspection.
              </p>

              <ul style={{ width: "100%", margin: 0, padding: 0, listStyle: "none" }}>
                {[
                  "Hand-Rubbed Multi-Layer Patina",
                  "Carnauba & Beeswax Protection Seal",
                  "Mirror-Gloss Burnished Toe Cap",
                  "Final Bench Polishing & Detailing",
                ].map((spec) => (
                  <li
                    key={spec}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      paddingBlock: "0.7rem",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.88rem",
                      color: "#e6dfd5",
                    }}
                  >
                    <span style={{ color: "#c5a059" }}>•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <a href="#hero" className="aurelius-cta" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <span>BACK TO HERO</span>
                <ArrowUp size={14} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
