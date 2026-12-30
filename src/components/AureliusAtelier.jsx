import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

const PRESET_VIEWS = [
  { id: "side", label: "SIDE 0°", angle: 0, src: "/images/aurelius-side-studio.jpg" },
  { id: "threequarter", label: "3/4 ANGLE 45°", angle: 142, src: "/images/webgl-shoe-wireframe.jpg" },
  { id: "wireframe", label: "WIREFRAME", angle: 142, src: "/images/webgl-shoe-wireframe.jpg" },
];

const COLORWAYS = [
  { id: "cognac", label: "Cognac Brown", hex: "#8e4a22", filter: "none" },
  { id: "espresso", label: "Dark Espresso", hex: "#3d2317", filter: "brightness(0.76) contrast(1.16) saturate(0.84)" },
  { id: "tan", label: "Antique Tan", hex: "#b5763a", filter: "brightness(1.12) saturate(1.15)" },
];

const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];

export default function AureliusAtelier({ cartCount, onOpenCart, onAddItem }) {
  const [activePreset, setActivePreset] = useState("threequarter");
  const [angle, setAngle] = useState(142);
  const [autoSpin, setAutoSpin] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [activeColor, setActiveColor] = useState("cognac");
  const [selectedSize, setSelectedSize] = useState("UK 8");

  const dragStartX = useRef(0);
  const dragStartAngle = useRef(142);

  useEffect(() => {
    if (!autoSpin) return undefined;
    let rafId = 0;
    const tick = () => {
      setAngle((a) => (a + 0.45) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin]);

  const displayAngle = Math.round(((angle % 360) + 360) % 360);
  const perspectiveDeg = ((displayAngle - 142) % 360) * 0.25;

  const presetObj = PRESET_VIEWS.find((v) => v.id === activePreset) || PRESET_VIEWS[1];
  const colorObj = COLORWAYS.find((c) => c.id === activeColor) || COLORWAYS[0];

  const combinedFilter =
    activePreset === "wireframe"
      ? `${colorObj.filter === "none" ? "" : colorObj.filter} contrast(1.26) sepia(0.45) brightness(0.94)`.trim()
      : colorObj.filter;

  return (
    <section
      id="aurelius"
      aria-labelledby="aurelius-heading"
      className="aurelius-section"
      style={{ background: "#000000" }}
    >
      {/* Top Navigation Bar */}
      <div className="aurelius-topbar">
        <div className="aurelius-brand">
          <span>AURELIUS</span>
          <span style={{ color: "#c5a059", marginInline: "0.45rem" }}>/</span>
          <span style={{ color: "#c5a059" }}>ATELIER</span>
        </div>

        <nav className="aurelius-nav" aria-label="Aurelius navigation">
          <a href="#aurelius">THE ATELIER</a>
          <a href="#collection">OXFORDS</a>
          <a href="#popular-products">DERBIES</a>
          <a href="#brown-formal-series">LOAFERS</a>
          <a href="#anatomy">CRAFT</a>
          <button type="button" onClick={onOpenCart} className="aurelius-cart-link">
            CART ({cartCount})
          </button>
        </nav>
      </div>

      {/* Main 3-Column Stage */}
      <div className="aurelius-container" style={{ paddingBlock: "clamp(2.5rem, 2rem + 2.5vw, 4.5rem)" }}>
        <div className="aurelius-hero-grid">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="aurelius-left"
          >
            <span className="aurelius-badge">ARTISAN EDITION // READY TO WEAR</span>

            <h2 id="aurelius-heading" className="aurelius-title">
              THE OXFORD
              <br />
              <span style={{ color: "#c5a059", fontWeight: 400 }}>//</span> No. 04
            </h2>

            <p className="aurelius-mono-sub">HAND-BURNISHED COGNAC CALFSKIN</p>

            <p className="aurelius-specs">
              GOODYEAR WELTED • ITALIAN FULL-GRAIN LEATHER • HAND-FINISHED PATINA
            </p>

            <div className="aurelius-price" style={{ paddingBlock: "0.45rem" }}>
              <span style={{ fontSize: "1.65rem", fontWeight: 500, color: "#f5ead6", letterSpacing: "0.04em" }}>
                ₹29,500
              </span>
              <span style={{ fontSize: "1.15rem", color: "#8e867c", marginInline: "0.55rem" }}>/</span>
              <span style={{ fontSize: "1.45rem", fontWeight: 500, color: "#c5a059" }}>$365</span>
            </div>

            <button
              type="button"
              className="aurelius-cta"
              onClick={() =>
                onAddItem({
                  id: `aurelius-oxford-04-${activeColor}-${selectedSize}`,
                  title: "THE OXFORD // No. 04",
                  variant: `${colorObj.label} • ${selectedSize}`,
                  price: 365,
                  image: "/images/aurelius-side-studio.jpg",
                })
              }
            >
              ADD TO COLLECTION →
            </button>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.64rem",
                letterSpacing: "0.18em",
                color: "#c5a059",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  inlineSize: "0.45rem",
                  blockSize: "0.45rem",
                  borderRadius: "50%",
                  background: "#c5a059",
                  boxShadow: "0 0 8px #c5a059",
                }}
              />
              <span>ACTIVE 3D INSPECTION MODE</span>
            </div>
          </motion.div>

          {/* Center Stage: 3D Interactive Oxford No. 04 */}
          <div className="aurelius-center" style={{ gap: "1rem" }}>
            <div className="aurelius-spotlight" aria-hidden="true" />

            {/* Above-Shoe HUD Row */}
            <div
              style={{
                position: "relative",
                zIndex: 3,
                inlineSize: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  padding: "0.3rem 0.65rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(197,160,89,0.28)",
                  background: "rgba(12,12,14,0.85)",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "0.58rem",
                  letterSpacing: "0.12em",
                  color: "#b8b1a7",
                }}
              >
                • LIVE 3D INTERACTIVE MODEL // WEBGL 2.0 • 184,200 POLYGONS • HIGH-RES PBR
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  padding: "0.28rem 0.6rem",
                  borderRadius: "0.4rem",
                  border: "1px solid rgba(197,160,89,0.22)",
                  background: "rgba(12,12,14,0.85)",
                }}
              >
                <svg viewBox="0 0 54 54" width="32" height="32" aria-hidden="true">
                  <line x1="27" y1="27" x2="27" y2="6" stroke="#4ade80" strokeWidth="1.4" />
                  <line x1="27" y1="27" x2="8" y2="40" stroke="#60a5fa" strokeWidth="1.4" />
                  <line x1="27" y1="27" x2="46" y2="40" stroke="#f87171" strokeWidth="1.4" />
                  <polygon points="27,14 38,20 27,26 16,20" fill="rgba(197,160,89,0.25)" stroke="#c5a059" strokeWidth="1" />
                  <polygon points="16,20 27,26 27,38 16,32" fill="rgba(18,19,22,0.9)" stroke="#c5a059" strokeWidth="1" />
                  <polygon points="38,20 27,26 27,38 38,32" fill="rgba(12,13,16,0.95)" stroke="#c5a059" strokeWidth="1" />
                </svg>
                <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: "0.56rem", color: "#a69f95" }}>
                  <div style={{ color: "#e4be7e" }}>TOP • SIDE</div>
                  <div>X: {displayAngle}.5° • Y: -12.8° • Z: 0.0°</div>
                </div>
              </div>
            </div>

            {/* Draggable 3D Shoe */}
            <div
              onPointerDown={(e) => {
                setDragging(true);
                setAutoSpin(false);
                dragStartX.current = e.clientX;
                dragStartAngle.current = angle;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                setAngle(dragStartAngle.current + (e.clientX - dragStartX.current) * 0.55);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              style={{
                position: "relative",
                zIndex: 2,
                inlineSize: "min(100%, 30rem)",
                cursor: dragging ? "grabbing" : "grab",
                userSelect: "none",
                touchAction: "none",
                display: "grid",
                justifyItems: "center",
              }}
            >
              <img
                src={presetObj.src}
                alt={`THE OXFORD No. 04 3D model — ${presetObj.label} in ${colorObj.label}`}
                draggable={false}
                style={{
                  inlineSize: "100%",
                  aspectRatio: "16 / 10",
                  objectFit: "cover",
                  filter: combinedFilter,
                  transform: `perspective(1000px) rotateY(${Math.max(-24, Math.min(24, perspectiveDeg))}deg)`,
                  transition: dragging ? "none" : "transform 0.35s ease, filter 0.3s ease",
                  maskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
                  WebkitMaskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
                }}
              />

              <div
                style={{
                  marginTop: "0.35rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "0.66rem",
                  letterSpacing: "0.16em",
                  color: "#e4be7e",
                }}
              >
                <RotateCw size={12} />
                <span>{displayAngle}° / 360° • DRAG TO ROTATE 3D MODEL</span>
              </div>
            </div>

            {/* Sleek Dark Glass Pill-Bar Controls Beneath Shoe */}
            <div className="aurelius-view-bar" role="tablist" aria-label="3D model view controls">
              {PRESET_VIEWS.map((v) => {
                const isActive = v.id === activePreset && !autoSpin;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setAutoSpin(false);
                      setActivePreset(v.id);
                      setAngle(v.angle);
                    }}
                    className={`aurelius-view-pill${isActive ? " is-active" : ""}`}
                  >
                    {v.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setAutoSpin((s) => !s)}
                className={`aurelius-view-pill${autoSpin ? " is-active" : ""}`}
              >
                360° TURNTABLE
              </button>
            </div>
          </div>

          {/* Right Side: Compact Controls */}
          <div className="aurelius-right">
            <div className="aurelius-panel">
              <div className="aurelius-panel-label">COLORWAY</div>
              <div style={{ display: "grid", gap: "0.45rem" }}>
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
                          borderRadius: "50%",
                          background: c.hex,
                          border: "1px solid rgba(255,255,255,0.28)",
                        }}
                      />
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="aurelius-panel">
              <div className="aurelius-panel-label">SIZE (UK)</div>
              <div className="aurelius-size-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
