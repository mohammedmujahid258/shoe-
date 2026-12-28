import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CRAFTSMANSHIP_LAYERS = [
  {
    id: "01",
    name: "FULL-GRAIN LEATHER UPPER",
    shortDesc: "Hand-burnished calfskin with cap-toe stitching & brass-knobbed tree",
    detail:
      "Cut from the tightest-fiber European calfskin, hand-burnished for deep espresso patina and lasted over a brass-knobbed cedar shoe tree.",
    material: "Full-Grain Burnished Calfskin",
    craftNote: "Closed-channel five-eyelet Oxford lacing",
    yPercent: 22,
    xPercent: 28,
  },
  {
    id: "02",
    name: "LEATHER INSOLE",
    shortDesc: "Vegetable-tanned full-grain leather for personalized molding",
    detail:
      "Thick oak-bark vegetable-tanned leather footbed that gradually contours to the wearer's exact footprint over time.",
    material: "Vegetable-Tanned Shoulder Leather",
    craftNote: "Naturally breathable & moisture-wicking",
    yPercent: 45,
    xPercent: 24,
  },
  {
    id: "03",
    name: "CORK BED FILLING",
    shortDesc: "Natural cork layer for adaptive, breathable comfort",
    detail:
      "Granulated natural Portuguese cork filling that cushions every stride while creating a custom thermal-insulating impression.",
    material: "Natural Granulated Cork Paste",
    craftNote: "Adaptive shock absorption",
    yPercent: 55,
    xPercent: 24,
  },
  {
    id: "04",
    name: "GOODYEAR WELT",
    shortDesc: "Traditional 360° welt stitch allowing multiple resolings",
    detail:
      "A 360-degree stitched leather perimeter rib locking upper, insole, and outsole together—built to be resoled for decades.",
    material: "Waxed Linen Thread & Storm Welt",
    craftNote: "Water-resistant perimeter seal",
    yPercent: 66,
    xPercent: 22,
  },
  {
    id: "05",
    name: "TEMPERED STEEL SHANK",
    shortDesc: "Engineered arch support and torsional stability",
    detail:
      "Ribbed, heat-tempered spring steel spine seated beneath the midfoot arch to prevent collapse and sustain all-day posture.",
    material: "Heat-Tempered Spring Steel",
    craftNote: "Precision torsional rigidity",
    yPercent: 76,
    xPercent: 26,
  },
  {
    id: "06",
    name: "STACKED LEATHER OUTSOLE & HEEL",
    shortDesc: "Closed-channel stitched leather sole with stacked heel",
    detail:
      "Bench-grade oak-bark leather outsole finished with concealed stitching channels and a hand-stacked leather heel block.",
    material: "Oak-Bark Tanned Bend Leather",
    craftNote: "Hand-burnished beveled waist",
    yPercent: 86,
    xPercent: 24,
  },
];

export default function AnatomyOfCraftsmanship() {
  const sectionRef = useRef(null);
  const [activeLayerId, setActiveLayerId] = useState("01");
  const activeLayer = CRAFTSMANSHIP_LAYERS.find((l) => l.id === activeLayerId) || CRAFTSMANSHIP_LAYERS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".anatomy-header > *", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".anatomy-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".anatomy-stage", {
        y: 30,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".anatomy-stage",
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
      id="anatomy"
      className="section-bg-1"
      aria-labelledby="anatomy-heading"
      style={{
        position: "relative",
        minBlockSize: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingBlock: "clamp(4.5rem, 3rem + 4vw, 6.5rem)",
        background: "#121316",
        overflow: "hidden",
      }}
    >
      {/* Subtle glowing copper & warm brass studio ambient light */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(200, 125, 85, 0.09), transparent 56%), radial-gradient(circle at 80% 30%, rgba(197, 160, 89, 0.07), transparent 48%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <motion.div
          className="anatomy-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "clamp(2rem, 1.5rem + 2vw, 3.5rem)" }}
        >
          <h2
            id="anatomy-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 500,
              fontSize: "clamp(2rem, 1.3rem + 3vw, 3.75rem)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              background: "linear-gradient(95deg, #f5ead6 0%, #e4be7e 50%, #c87d55 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 40px rgba(212, 175, 114, 0.18)",
            }}
          >
            ANATOMY OF CRAFTSMANSHIP
          </h2>

          <p
            style={{
              margin: "0.75rem auto 0",
              maxWidth: "42rem",
              color: "#d4cec4",
              fontSize: "0.98rem",
              fontWeight: 300,
            }}
          >
            A masterclass in bench-grade construction. Tap each layer to inspect the art of shoemaking.
          </p>
        </motion.div>

        {/* 3-Column Exploded-View Stage */}
        <div
          className="anatomy-stage"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          {/* Left: 6 Craftsmanship Callout Layers */}
          <div style={{ display: "grid", gap: "0.65rem" }} role="tablist" aria-label="Shoemaking layers">
            {CRAFTSMANSHIP_LAYERS.map((layer) => {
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
                    padding: "0.85rem 1rem",
                    borderRadius: "0.75rem",
                    border: isActive
                      ? "1px solid rgba(228, 190, 126, 0.65)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    background: isActive
                      ? "linear-gradient(135deg, rgba(212, 175, 114, 0.14), rgba(200, 125, 85, 0.1))"
                      : "rgba(18, 20, 24, 0.68)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    display: "grid",
                    gap: "0.2rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.14em",
                        color: isActive ? "#f0d5a4" : "#c89b62",
                      }}
                    >
                      {layer.id} / {layer.name}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        inlineSize: "0.48rem",
                        blockSize: "0.48rem",
                        borderRadius: "50%",
                        background: isActive ? "#f0d5a4" : "rgba(255,255,255,0.2)",
                        boxShadow: isActive ? "0 0 10px rgba(240, 213, 164, 0.85)" : "none",
                      }}
                    />
                  </div>
                  <span style={{ fontSize: "0.8rem", color: isActive ? "#f5f1ea" : "#a69f95", lineHeight: 1.4 }}>
                    {layer.shortDesc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center: Exploded-View 6-Layer Shoe with Interactive Brass/Copper Hotspots */}
          <div
            style={{
              position: "relative",
              inlineSize: "100%",
              maxWidth: "28rem",
              marginInline: "auto",
              borderRadius: "1.25rem",
              overflow: "hidden",
              background: "#14171c",
              border: "1px solid rgba(212, 175, 114, 0.22)",
              boxShadow: "0 28px 80px rgba(0, 0, 0, 0.72)",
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

            {CRAFTSMANSHIP_LAYERS.map((layer) => {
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
                    border: isActive ? "2px solid #f0d5a4" : "1.5px solid rgba(200, 125, 85, 0.85)",
                    background: isActive ? "rgba(212, 175, 114, 0.32)" : "rgba(18, 20, 24, 0.8)",
                    color: "#f8fafc",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                    boxShadow: isActive ? "0 0 18px rgba(240, 213, 164, 0.8)" : "0 2px 8px rgba(0,0,0,0.65)",
                    transition: "all 0.25s ease",
                  }}
                >
                  {layer.id}
                </button>
              );
            })}
          </div>

          {/* Right: Masterwork Specifications & Selected Layer Inspector */}
          <div
            style={{
              padding: "1.75rem",
              borderRadius: "1rem",
              border: "1px solid rgba(212, 175, 114, 0.32)",
              background: "rgba(18, 20, 24, 0.88)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.55)",
              display: "grid",
              gap: "1.25rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "0.85rem",
                borderBottom: "1px solid rgba(212, 175, 114, 0.2)",
              }}
            >
              <span style={{ fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.2em", color: "#e4be7e" }}>
                MASTERWORK SPECIFICATIONS
              </span>
              <Layers size={16} style={{ color: "#c87d55" }} aria-hidden="true" />
            </div>

            {/* Active Layer Detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                style={{
                  padding: "1rem",
                  borderRadius: "0.75rem",
                  background: "rgba(212, 175, 114, 0.07)",
                  border: "1px solid rgba(212, 175, 114, 0.25)",
                  display: "grid",
                  gap: "0.5rem",
                }}
              >
                <span style={{ fontSize: "0.68rem", letterSpacing: "0.18em", color: "#e4be7e", fontWeight: 600 }}>
                  LAYER {activeLayer.id} — {activeLayer.name}
                </span>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "#f5f1ea", lineHeight: 1.55 }}>
                  {activeLayer.detail}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", paddingTop: "0.35rem", fontSize: "0.76rem", color: "#c89b62" }}>
                  <span>{activeLayer.material}</span>
                  <span>• {activeLayer.craftNote}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bench-Grade Spec Summary */}
            <dl style={{ margin: 0, display: "grid", gap: "0.75rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "0.55rem" }}>
                <dt style={{ fontSize: "0.8rem", color: "#a69f95" }}>Construction</dt>
                <dd style={{ margin: 0, fontSize: "0.86rem", fontWeight: 600, color: "#f5f1ea" }}>Hand-Welted Goodyear</dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "0.55rem" }}>
                <dt style={{ fontSize: "0.8rem", color: "#a69f95" }}>Leather</dt>
                <dd style={{ margin: 0, fontSize: "0.86rem", fontWeight: 600, color: "#f5f1ea" }}>Full-Grain Calfskin</dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "0.55rem" }}>
                <dt style={{ fontSize: "0.8rem", color: "#a69f95" }}>Hours of Craft</dt>
                <dd style={{ margin: 0, fontSize: "0.86rem", fontWeight: 600, color: "#f5f1ea" }}>48+ Hours</dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <dt style={{ fontSize: "0.8rem", color: "#a69f95" }}>Resoleable</dt>
                <dd style={{ margin: 0, fontSize: "0.86rem", fontWeight: 600, color: "#f0d5a4" }}>Indefinitely</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
