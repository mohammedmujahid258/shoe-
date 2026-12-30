import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Maximize2, RotateCcw, RotateCw, ZoomIn } from "lucide-react";

const COLORWAYS = [
  { id: "cognac", label: "Cognac Brown", hex: "#8e4a22", filter: "none" },
  { id: "espresso", label: "Dark Espresso", hex: "#3d2317", filter: "brightness(0.78) contrast(1.15) saturate(0.85)" },
  { id: "tan", label: "Antique Tan", hex: "#b5763a", filter: "brightness(1.12) saturate(1.15)" },
];

const SIZES = ["US 7", "US 7.5", "US 8", "US 8.5", "US 9", "US 9.5", "US 10", "US 10.5", "US 11", "US 12", "US 13"];

const VIEW_ANGLES = [
  { id: "side", label: "SIDE", sub: "0°", angle: 0, src: "/images/aurelius-side-studio.jpg" },
  { id: "threequarter", label: "3/4 VIEW", sub: "45°", angle: 142, src: "/images/journey-ripple-shoe.jpg" },
  { id: "front", label: "FRONT", sub: "90°", angle: 90, src: "/images/aurelius-craft-macro.jpg" },
  { id: "top", label: "TOP", sub: "180°", angle: 180, src: "/images/aurelius-thumb-top.jpg" },
  { id: "heel", label: "HEEL", sub: "270°", angle: 270, src: "/images/aurelius-thumb-heel.jpg" },
  { id: "sole", label: "SOLE", sub: "", angle: 315, src: "/images/aurelius-thumb-sole.jpg" },
];

export default function Page5BespokeEdition({ onAddItem }) {
  const viewerFrameRef = useRef(null);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(142);

  const [colorId, setColorId] = useState("cognac");
  const [size, setSize] = useState("US 8");
  const [activeView, setActiveView] = useState("threequarter");
  const [angle, setAngle] = useState(142);
  const [autoRotate, setAutoRotate] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [monogramEnabled, setMonogramEnabled] = useState(true);
  const [initials, setInitials] = useState("A.R.");

  useEffect(() => {
    if (!autoRotate) return undefined;
    let rafId = 0;
    const tick = () => {
      setAngle((a) => (a + 0.45) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate]);

  const displayAngle = Math.round(((angle % 360) + 360) % 360);
  const perspectiveDeg = ((displayAngle - 142) % 360) * 0.25;

  const colorObj = COLORWAYS.find((c) => c.id === colorId) || COLORWAYS[0];
  const viewObj = VIEW_ANGLES.find((v) => v.id === activeView) || VIEW_ANGLES[1];

  const handleReset = () => {
    setAutoRotate(false);
    setZoomed(false);
    setActiveView("threequarter");
    setAngle(142);
  };

  const handleFullscreen = () => {
    const el = viewerFrameRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      el.requestFullscreen?.();
    }
  };

  return (
    <section id="bespoke-edition" aria-labelledby="p5-heading" className="aurelius-section">
      <div className="aurelius-container">
        <div className="aurelius-hero-grid">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="aurelius-left"
          >
            <h2 id="p5-heading" className="aurelius-title">
              THE OXFORD
              <br />
              <span style={{ color: "#c5a059", fontWeight: 400 }}>//</span> No. 04
            </h2>

            <p className="aurelius-mono-sub">HAND-BURNISHED COGNAC CALFSKIN</p>

            <p className="aurelius-specs">
              GOODYEAR WELTED • ITALIAN FULL-GRAIN LEATHER • LIQUID-FINISHED PATINA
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
                  id: `p5-oxford-04-${colorId}-${size}-${monogramEnabled ? initials : "plain"}`,
                  title: "The Oxford // No. 04 (Batch 047/250)",
                  variant: `${colorObj.label} • ${size}${monogramEnabled && initials ? ` • Monogram: ${initials}` : ""}`,
                  price: 365,
                  image: "/images/journey-ripple-shoe.jpg",
                })
              }
            >
              ADD TO COLLECTION →
            </button>

            <span className="aurelius-badge">ARTISAN EDITION // READY TO SHIP</span>
          </motion.div>

          {/* Center Column: Framed 360° Interactive Viewer */}
          <div style={{ display: "grid", gap: "0.75rem", justifyItems: "center" }}>
            <div
              ref={viewerFrameRef}
              onPointerDown={(e) => {
                setDragging(true);
                setAutoRotate(false);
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
                inlineSize: "100%",
                borderRadius: "0.85rem",
                border: "1px solid rgba(197, 160, 89, 0.35)",
                background: "#050506",
                overflow: "hidden",
                padding: "1.25rem 1rem 1rem",
                cursor: dragging ? "grabbing" : "grab",
                userSelect: "none",
                touchAction: "none",
                display: "grid",
                justifyItems: "center",
              }}
            >
              {/* Top-Right 360° Interactive View Pill */}
              <div
                style={{
                  position: "absolute",
                  top: "0.75rem",
                  right: "0.75rem",
                  zIndex: 3,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.32rem 0.7rem",
                  borderRadius: "0.4rem",
                  border: "1px solid rgba(197, 160, 89, 0.45)",
                  background: "rgba(18, 17, 14, 0.88)",
                  color: "#e4be7e",
                  fontSize: "0.64rem",
                  letterSpacing: "0.14em",
                  pointerEvents: "none",
                }}
              >
                <RotateCw size={12} />
                <span>360° INTERACTIVE VIEW</span>
              </div>

              <img
                src={viewObj.src}
                alt={`The Oxford No. 04 — ${viewObj.label} in ${colorObj.label}`}
                draggable={false}
                style={{
                  inlineSize: "min(100%, 26rem)",
                  aspectRatio: "4 / 3",
                  objectFit: "cover",
                  filter: colorObj.filter,
                  transform: `perspective(1000px) rotateY(${Math.max(-24, Math.min(24, perspectiveDeg))}deg) scale(${zoomed ? 1.24 : 1})`,
                  transition: dragging ? "none" : "transform 0.35s ease, filter 0.3s ease",
                }}
              />

              <div
                style={{
                  marginTop: "0.4rem",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "0.64rem",
                  letterSpacing: "0.14em",
                  color: "#e4be7e",
                  textAlign: "center",
                }}
              >
                {displayAngle}° / 360° &nbsp;•&nbsp; ← DRAG TO ROTATE 360° →
              </div>
            </div>

            {/* Angle Preset Pill Bar */}
            <div className="aurelius-view-bar" role="tablist" aria-label="Shoe angle presets">
              {VIEW_ANGLES.map((v) => {
                const active = v.id === activeView && !autoRotate;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setAutoRotate(false);
                      setActiveView(v.id);
                      setAngle(v.angle);
                    }}
                    className={`aurelius-view-pill${active ? " is-active" : ""}`}
                    style={{ padding: "0.35rem 0.65rem", fontSize: "0.62rem" }}
                  >
                    {v.label} {v.sub}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                className={`aurelius-view-pill${autoRotate ? " is-active" : ""}`}
                style={{ padding: "0.35rem 0.65rem", fontSize: "0.62rem" }}
              >
                360° AUTO
              </button>
            </div>

            {/* Utility Controls Row */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", justifyContent: "center" }}>
              <button type="button" onClick={() => setAutoRotate((r) => !r)} className="aurelius-mini-util">
                <RotateCw size={12} /> Auto-Rotate
              </button>
              <button type="button" onClick={() => setZoomed((z) => !z)} className="aurelius-mini-util">
                <ZoomIn size={12} /> {zoomed ? "Zoom 1x" : "Zoom"}
              </button>
              <button type="button" onClick={handleReset} className="aurelius-mini-util">
                <RotateCcw size={12} /> Reset View
              </button>
              <button type="button" onClick={handleFullscreen} className="aurelius-mini-util">
                <Maximize2 size={12} /> Full Screen
              </button>
            </div>
          </div>

          {/* Right Column: Colorway, Size, 360° Interactive View */}
          <div className="aurelius-right">
            <div className="aurelius-panel">
              <div className="aurelius-panel-label">COLORWAY</div>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {COLORWAYS.map((c) => {
                  const active = c.id === colorId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColorId(c.id)}
                      className={`aurelius-color-btn${active ? " is-active" : ""}`}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          inlineSize: "0.9rem",
                          blockSize: "0.9rem",
                          borderRadius: "50%",
                          background: c.hex,
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      />
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="aurelius-panel">
              <div className="aurelius-panel-label">SELECT SIZE</div>
              <div className="aurelius-size-grid">
                {SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`aurelius-size-btn${sz === size ? " is-active" : ""}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: "0.66rem", letterSpacing: "0.14em", color: "#8f887f", marginTop: "0.55rem" }}>
                SIZE &amp; FIT GUIDE
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className="aurelius-panel"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.55rem",
                cursor: "pointer",
                color: "#e4be7e",
                fontSize: "0.72rem",
                letterSpacing: "0.16em",
              }}
            >
              <RotateCw size={14} aria-hidden="true" />
              <span>360° INTERACTIVE VIEW</span>
            </button>
          </div>
        </div>

        {/* Bottom 3 Cards */}
        <div className="aurelius-bento">
          {/* Card 1: Limited Allocation */}
          <article className="p5-info-card">
            <div style={{ display: "grid", gap: "0.55rem" }}>
              <div className="p5-card-title">LIMITED ALLOCATION // 01 OF 250</div>
              <span className="p5-pill">No. 047 / 250</span>
              <div className="p5-card-sub">EXCLUSIVE BATCH • CERTIFIED AUTHENTICITY</div>
            </div>
            <img src="/images/p5-seal.jpg" alt="Certified gold wax seal" className="p5-card-thumb" />
          </article>

          {/* Card 2: Bespoke Monogramming */}
          <article className="p5-info-card">
            <div style={{ display: "grid", gap: "0.55rem" }}>
              <div className="p5-card-title">BESPOKE MONOGRAMMING</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() => setMonogramEnabled((v) => !v)}
                  className="p5-pill"
                  style={{ cursor: "pointer", borderColor: monogramEnabled ? "#c5a059" : "rgba(255,255,255,0.2)" }}
                >
                  CUSTOMIZE INITIALS: {monogramEnabled ? "ON" : "OFF"}
                </button>
                {monogramEnabled && (
                  <input
                    type="text"
                    maxLength={4}
                    value={initials}
                    onChange={(e) => setInitials(e.target.value.toUpperCase())}
                    aria-label="Monogram initials"
                    style={{
                      inlineSize: "3.4rem",
                      padding: "0.22rem 0.4rem",
                      borderRadius: "0.25rem",
                      border: "1px solid rgba(197,160,89,0.5)",
                      background: "#0b0b0c",
                      color: "#f5ead6",
                      fontSize: "0.72rem",
                      textAlign: "center",
                    }}
                  />
                )}
              </div>
            </div>
            <img src="/images/p5-monogram.jpg" alt="Gold-foil monogrammed heel" className="p5-card-thumb" />
          </article>

          {/* Card 3: Private Concierge & Care */}
          <article className="p5-info-card">
            <div style={{ display: "grid", gap: "0.55rem" }}>
              <div className="p5-card-title">PRIVATE CONCIERGE &amp; CARE</div>
              <div className="p5-card-sub">
                LIFETIME RE-CRAFTING • EXPRESS DISPATCH • 24/7 CONCIERGE
              </div>
            </div>
            <img src="/images/p5-concierge.jpg" alt="Aurelius dust bag and brass shoehorn" className="p5-card-thumb" />
          </article>
        </div>
      </div>
    </section>
  );
}
