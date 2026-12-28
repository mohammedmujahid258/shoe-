import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, Layers, Shield, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const LAYERS = [
  {
    id: "01",
    name: "PREMIUM BROWN LEATHER UPPER",
    shortTitle: "Burnished Calfskin Upper",
    summary: "Hand-burnished dark brown full-grain calfskin with cap-toe stitching, closed laces, and brass-knobbed shoe tree.",
    tech: "Micro-Perforated Breathable Lining & Precision Lasting",
    benefit: "Adaptive forefoot flex without creasing fatigue",
    yPercent: 22,
    xPercent: 28,
  },
  {
    id: "02",
    name: "CONTOURED LEATHER INSOLE",
    shortTitle: "Anatomical Footbed",
    summary: "Vegetable-tanned full-grain leather deck bonded to a high-recovery bio-mechanical foam core.",
    tech: "Dual-Density Pressure Mapping",
    benefit: "Distributes heel-to-toe plantar load evenly",
    yPercent: 45,
    xPercent: 24,
  },
  {
    id: "03",
    name: "ADAPTIVE CORK & GEL CORE",
    shortTitle: "Impact-Damping Matrix",
    summary: "Natural granulated cork bed infused with shock-absorbing elastomer cells for custom footprint molding.",
    tech: "Kinetic Energy Return Bed",
    benefit: "Reduces vertical heel-strike shockwaves",
    yPercent: 55,
    xPercent: 24,
  },
  {
    id: "04",
    name: "360° GOODYEAR STORM WELT",
    shortTitle: "Perimeter Stabilizer",
    summary: "Precision-stitched leather welt anchoring upper to sole with water-resistant perimeter reinforcement.",
    tech: "360° Structural Lock-Stitch",
    benefit: "Prevents lateral roll and enables lifetime resoling",
    yPercent: 66,
    xPercent: 22,
  },
  {
    id: "05",
    name: "TEMPERED STEEL ARCH SHANK",
    shortTitle: "Torsional Chassis",
    summary: "Ergonomically contoured tempered steel bridge spanning the midfoot arch.",
    tech: "Spring-Steel Torsional Spine",
    benefit: "Eliminates midfoot collapse during 12+ hour wear",
    yPercent: 76,
    xPercent: 26,
  },
  {
    id: "06",
    name: "STACKED OUTSOLE & HEEL",
    shortTitle: "Traction & Heel Strike",
    summary: "Closed-channel stitched leather outsole with layered shock-damping heel stack.",
    tech: "Multi-Layer Heel Attenuation",
    benefit: "Balanced grip and quiet, cushioned stride",
    yPercent: 86,
    xPercent: 24,
  },
];

export default function AntiFatigueArchitecture() {
  const sectionRef = useRef(null);
  const [activeLayerId, setActiveLayerId] = useState("01");
  const activeLayer = LAYERS.find((l) => l.id === activeLayerId) || LAYERS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".af-header > *", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".af-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".af-stage", {
        y: 30,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".af-stage",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="architecture"
      aria-labelledby="af-heading"
      style={{
        position: "relative",
        paddingBlock: "clamp(4.5rem, 3rem + 5vw, 7.5rem)",
        background: "linear-gradient(180deg, #121418 0%, #181B20 55%, #121418 100%)",
        borderBlock: "1px solid rgba(45, 212, 191, 0.14)",
        overflow: "hidden",
      }}
    >
      {/* Subtle high-tech teal + copper ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 25% 30%, rgba(45, 212, 191, 0.08), transparent 50%), radial-gradient(circle at 75% 65%, rgba(217, 119, 69, 0.08), transparent 52%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="af-header" style={{ textAlign: "center", marginBottom: "clamp(2.5rem, 2rem + 2vw, 4rem)" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#5eead4",
              marginBottom: "0.75rem",
            }}
          >
            <Activity size={14} aria-hidden="true" />
            <span>BIO-MECHANICAL ENGINEERING</span>
          </span>

          <h2
            id="af-heading"
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              fontSize: "clamp(1.85rem, 1.2rem + 2.6vw, 3.1rem)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              background: "linear-gradient(95deg, #f8fafc 0%, #f0c39a 48%, #5eead4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 36px rgba(94, 234, 212, 0.14)",
            }}
          >
            ANTI-FATIGUE ARCHITECTURE
          </h2>

          <p
            style={{
              margin: "0.85rem auto 0",
              maxWidth: "40rem",
              color: "#cbd5e1",
              fontSize: "0.98rem",
              fontWeight: 300,
            }}
          >
            Six layers of bio-mechanical impact reduction. Tap each layer to inspect the anti-fatigue technology.
          </p>
        </div>

        {/* 3-Column Interactive Architecture Stage */}
        <div
          className="af-stage"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          {/* Left: Interactive 6-Layer Selector List */}
          <div style={{ display: "grid", gap: "0.65rem" }} role="tablist" aria-label="Shoe architecture layers">
            {LAYERS.map((layer) => {
              const isActive = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveLayerId(layer.id)}
                  style={{
                    textAlign: "left",
                    padding: "0.9rem 1.05rem",
                    borderRadius: "0.75rem",
                    border: isActive
                      ? "1px solid rgba(94, 234, 212, 0.55)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    background: isActive
                      ? "linear-gradient(135deg, rgba(45, 212, 191, 0.12), rgba(217, 119, 69, 0.1))"
                      : "rgba(18, 20, 24, 0.65)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    display: "grid",
                    gap: "0.2rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span
                      style={{
                        fontSize: "0.74rem",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: isActive ? "#5eead4" : "#d99b66",
                      }}
                    >
                      {layer.id} / {layer.name}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        inlineSize: "0.5rem",
                        blockSize: "0.5rem",
                        borderRadius: "50%",
                        background: isActive ? "#5eead4" : "rgba(255,255,255,0.2)",
                        boxShadow: isActive ? "0 0 10px #5eead4" : "none",
                      }}
                    />
                  </div>
                  <span style={{ fontSize: "0.82rem", color: isActive ? "#f1f5f9" : "#94a3b8" }}>
                    {layer.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center: Exploded-View 6-Layer Shoe with Interactive Hotspots */}
          <div
            style={{
              position: "relative",
              inlineSize: "100%",
              maxWidth: "28rem",
              marginInline: "auto",
              borderRadius: "1.25rem",
              overflow: "hidden",
              background: "#14171c",
              border: "1px solid rgba(94, 234, 212, 0.16)",
              boxShadow: "0 24px 70px rgba(0, 0, 0, 0.65)",
            }}
          >
            <img
              src="/images/anti-fatigue-exploded.jpg"
              alt="Exploded-view 6-layer breakdown of VALOR dark brown burnished calfskin Oxford shoe with brass-knobbed shoe tree"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                maskImage: "radial-gradient(ellipse 94% 94% at 50% 50%, #000 72%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 94% 94% at 50% 50%, #000 72%, transparent 100%)",
              }}
            />

            {LAYERS.map((layer) => {
              const isActive = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  aria-label={`Inspect Layer ${layer.id}: ${layer.name}`}
                  style={{
                    position: "absolute",
                    top: `${layer.yPercent}%`,
                    left: `${layer.xPercent}%`,
                    transform: "translate(-50%, -50%)",
                    inlineSize: isActive ? "1.65rem" : "1.25rem",
                    blockSize: isActive ? "1.65rem" : "1.25rem",
                    borderRadius: "50%",
                    border: isActive ? "2px solid #5eead4" : "1.5px solid rgba(217, 155, 102, 0.85)",
                    background: isActive ? "rgba(20, 184, 166, 0.35)" : "rgba(18, 20, 24, 0.78)",
                    color: "#f8fafc",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                    boxShadow: isActive ? "0 0 18px rgba(94, 234, 212, 0.75)" : "0 2px 8px rgba(0,0,0,0.6)",
                    transition: "all 0.25s ease",
                  }}
                >
                  {layer.id}
                </button>
              );
            })}
          </div>

          {/* Right: Live Layer Telemetry & Bio-Mechanical Spec Card */}
          <div
            style={{
              padding: "1.75rem",
              borderRadius: "1rem",
              border: "1px solid rgba(217, 155, 102, 0.3)",
              background: "rgba(18, 20, 24, 0.88)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "0.9rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: "1.1rem",
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.2em", color: "#d99b66" }}>
                LAYER {activeLayer.id} TELEMETRY
              </span>
              <Layers size={17} style={{ color: "#5eead4" }} aria-hidden="true" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                style={{ display: "grid", gap: "1.1rem" }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "#f8fafc",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {activeLayer.name}
                  </h3>
                  <p style={{ margin: "0.45rem 0 0", fontSize: "0.9rem", color: "#cbd5e1", lineHeight: 1.55 }}>
                    {activeLayer.summary}
                  </p>
                </div>

                <div
                  style={{
                    padding: "0.85rem 1rem",
                    borderRadius: "0.65rem",
                    background: "rgba(45, 212, 191, 0.07)",
                    border: "1px solid rgba(94, 234, 212, 0.22)",
                    display: "flex",
                    gap: "0.65rem",
                    alignItems: "flex-start",
                  }}
                >
                  <Sparkles size={17} style={{ color: "#5eead4", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
                  <div>
                    <span style={{ display: "block", fontSize: "0.7rem", letterSpacing: "0.14em", color: "#5eead4" }}>
                      SYSTEM TECHNOLOGY
                    </span>
                    <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#f8fafc" }}>{activeLayer.tech}</span>
                  </div>
                </div>

                <div
                  style={{
                    padding: "0.85rem 1rem",
                    borderRadius: "0.65rem",
                    background: "rgba(217, 119, 69, 0.08)",
                    border: "1px solid rgba(217, 155, 102, 0.25)",
                    display: "flex",
                    gap: "0.65rem",
                    alignItems: "flex-start",
                  }}
                >
                  <Shield size={17} style={{ color: "#d99b66", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
                  <div>
                    <span style={{ display: "block", fontSize: "0.7rem", letterSpacing: "0.14em", color: "#d99b66" }}>
                      ANTI-FATIGUE BENEFIT
                    </span>
                    <span style={{ fontSize: "0.88rem", fontWeight: 500, color: "#f8fafc" }}>{activeLayer.benefit}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
