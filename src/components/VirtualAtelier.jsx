import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUp, Calendar, Cpu, Pause, Play, Ruler, Volume2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MATERIALS = [
  { id: "calfskin", label: "Calfskin", swatch: "#472518", note: "Tuscan Full-Grain Box Calfskin" },
  { id: "lining", label: "Lining", swatch: "#b88a5a", note: "Supple Vegetable-Tanned Kidskin" },
  { id: "sole", label: "Sole Tread", swatch: "#291a14", note: "Oak-Bark Closed-Channel Bend" },
  { id: "monogram", label: "Monogram", swatch: "#c5a059", note: "24k Brass-Foil Insole Stamp" },
];

const TIMELINE_STEPS = [
  { id: 1, title: "Sourcing", meta: "Tuscany, Italy", detail: "Full-grain calfskin hides graded for tightest pore density." },
  { id: 2, title: "Hand-Lasting", meta: "14 Hours", detail: "Tensioned by hand over Last No. 082 for anatomical arch contour." },
  { id: 3, title: "Goodyear Welt Stitch", meta: "8 Hours", detail: "360° waxed linen lock-stitch at 8 stitches per inch." },
  { id: 4, title: "Hand-Burnishing & Patina", meta: "6 Hours", detail: "Layered carnauba wax and natural pigments rubbed to depth." },
];

export default function VirtualAtelier({ onReserveBatch, selectedSpec }) {
  const sectionRef = useRef(null);
  const benchRef = useRef(null);
  const audioCtxRef = useRef(null);

  const [rotationDeg, setRotationDeg] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartDeg = useRef(0);

  const [activeMaterial, setActiveMaterial] = useState("calfskin");
  const [activeTimeline, setActiveTimeline] = useState(4);
  const [isPlayingTap, setIsPlayingTap] = useState(false);
  const [flexAngle, setFlexAngle] = useState(45);
  const [nfcVerified, setNfcVerified] = useState(false);
  const [consultationBooked, setConsultationBooked] = useState(false);
  const [showCobblerVideo, setShowCobblerVideo] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".atelier-header > *", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".atelier-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".atelier-col", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".atelier-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      audioCtxRef.current?.close?.();
    };
  }, []);

  const triggerHeelSound = () => {
    setIsPlayingTap(true);
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.065);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    }
    setTimeout(() => setIsPlayingTap(false), 650);
  };

  const selectedMatObj = MATERIALS.find((m) => m.id === activeMaterial) || MATERIALS[0];
  const selectedStepObj = TIMELINE_STEPS.find((s) => s.id === activeTimeline) || TIMELINE_STEPS[3];

  return (
    <section
      ref={sectionRef}
      id="atelier"
      className="section-bg-2"
      aria-labelledby="atelier-heading"
      style={{
        position: "relative",
        paddingBlock: "clamp(4.5rem, 3rem + 5vw, 7rem) 2.5rem",
        background: "#121316",
        overflow: "hidden",
      }}
    >
      <div className="container">
        {/* Top Header */}
        <motion.div
          className="atelier-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "clamp(2rem, 1.5rem + 2vw, 3.25rem)" }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "0.35rem 1rem",
              borderRadius: "999px",
              border: "1px solid rgba(197, 160, 89, 0.45)",
              background: "rgba(18, 19, 22, 0.85)",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              color: "#e4be7e",
              marginBottom: "0.9rem",
            }}
          >
            PAGE 05 / 05 &nbsp;•&nbsp; THE WORKSHOP LAB
          </span>

          <h2
            id="atelier-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 500,
              fontSize: "clamp(2.1rem, 1.4rem + 3vw, 3.8rem)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#f5ead6",
            }}
          >
            THE VIRTUAL ATELIER
          </h2>

          <p style={{ margin: "0.7rem auto 0", maxWidth: "42rem", color: "#cbc4b9", fontSize: "0.96rem", fontWeight: 300 }}>
            Interactive 3D Bespoke Lab • Step inside the workshop to customize, test, and trace your pair.
          </p>
        </motion.div>

        {/* 3-Column Interactive Dashboard */}
        <div className="atelier-grid">
          {/* LEFT PANEL — THE SOUND & STRESS LAB */}
          <aside className="atelier-col atelier-panel">
            <div>
              <h3 className="atelier-panel-title">THE SOUND &amp; STRESS LAB</h3>
              <p className="atelier-panel-sub">(LIVE AUDIO-VISUAL TESTING)</p>
            </div>

            {/* Sound Profile */}
            <div className="atelier-subbox">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="atelier-kicker">SOUND PROFILE</span>
                <button
                  type="button"
                  onClick={triggerHeelSound}
                  className="atelier-mini-btn"
                  aria-label="Test heel strike sound"
                >
                  <Volume2 size={13} />
                  <span>{isPlayingTap ? "RESONATING..." : "TEST TAP"}</span>
                </button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.55rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "2px", height: "1.6rem", flex: "0 0 4.5rem" }} aria-hidden="true">
                  {[40, 85, 55, 100, 65, 90, 45, 75, 35].map((h, i) => (
                    <span
                      key={i}
                      style={{
                        flex: 1,
                        height: isPlayingTap ? `${h}%` : `${h * 0.55}%`,
                        borderRadius: "2px",
                        background: isPlayingTap ? "#f0d5a4" : "rgba(197,160,89,0.55)",
                        transition: "height 0.18s ease",
                      }}
                    />
                  ))}
                </div>
                <p style={{ margin: 0, fontSize: "0.78rem", color: "#d4cec4", lineHeight: 1.4 }}>
                  42mm Stacked Leather Heel Strike (Crisp, Resonant)
                </p>
              </div>
            </div>

            {/* Flexibility Gauge */}
            <div className="atelier-subbox">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="atelier-kicker">FLEXIBILITY</span>
                <button
                  type="button"
                  onClick={() => setFlexAngle((a) => (a === 45 ? 52 : 45))}
                  className="atelier-mini-btn"
                >
                  <span>STRESS TEST</span>
                </button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginTop: "0.55rem" }}>
                <svg viewBox="0 0 80 48" width="68" height="40" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path d="M8 42 A32 32 0 0 1 72 42" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" strokeLinecap="round" />
                  <path d="M8 42 A32 32 0 0 1 56 14" fill="none" stroke="#c5a059" strokeWidth="6" strokeLinecap="round" />
                  <line
                    x1="40"
                    y1="42"
                    x2={40 + Math.cos(((180 - flexAngle * 2) * Math.PI) / 180) * 24}
                    y2={42 - Math.sin(((180 - flexAngle * 2) * Math.PI) / 180) * 24}
                    stroke="#f5ead6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="40" cy="42" r="3.5" fill="#c5a059" />
                </svg>
                <p style={{ margin: 0, fontSize: "0.78rem", color: "#d4cec4", lineHeight: 1.4 }}>
                  {flexAngle}° Ergonomic Yield Point (Verified 100,000 Strides)
                </p>
              </div>
            </div>

            {/* Cobbler Video Thumbnail */}
            <div style={{ position: "relative", borderRadius: "0.65rem", overflow: "hidden", border: "1px solid rgba(197,160,89,0.3)" }}>
              {showCobblerVideo ? (
                <video
                  src="/videos/hero-shoes.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }}
                />
              ) : (
                <img
                  src="/images/atelier-cobbler.jpg"
                  alt="Master cobbler hands burnishing dark brown leather Oxford shoe"
                  style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }}
                />
              )}
              <button
                type="button"
                onClick={() => setShowCobblerVideo((v) => !v)}
                aria-label={showCobblerVideo ? "Pause workshop preview" : "Play workshop preview"}
                style={{
                  position: "absolute",
                  inset: 0,
                  background: showCobblerVideo ? "transparent" : "rgba(0,0,0,0.28)",
                  border: 0,
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    inlineSize: "2.6rem",
                    blockSize: "2.6rem",
                    borderRadius: "50%",
                    border: "1px solid #f0d5a4",
                    background: "rgba(18,19,22,0.78)",
                    color: "#f5ead6",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {showCobblerVideo ? <Pause size={15} /> : <Play size={15} />}
                </span>
              </button>
            </div>
          </aside>

          {/* CENTER STAGE — THE BESPOKE DIGITAL TEST BENCH */}
          <div className="atelier-col atelier-center">
            <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "0.86rem", fontWeight: 700, letterSpacing: "0.2em", color: "#f5ead6", textAlign: "center" }}>
              THE BESPOKE DIGITAL TEST BENCH
            </h3>

            <div
              ref={benchRef}
              onPointerDown={(e) => {
                setDragging(true);
                dragStartX.current = e.clientX;
                dragStartDeg.current = rotationDeg;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                const delta = e.clientX - dragStartX.current;
                setRotationDeg(Math.round(dragStartDeg.current + delta * 0.6));
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              style={{
                position: "relative",
                paddingBlock: "2.25rem 1.75rem",
                cursor: dragging ? "grabbing" : "grab",
                userSelect: "none",
                touchAction: "none",
                display: "grid",
                justifyItems: "center",
              }}
            >
              {/* Floating Micro-Callouts */}
              <div className="atelier-callout" style={{ top: "0.5rem", left: "0.25rem" }}>
                <strong>LAST NO. 082:</strong> Precision Arch Contour
              </div>
              <div className="atelier-callout" style={{ top: "0.5rem", right: "0.25rem" }}>
                <strong>PROPORTION:</strong> 100% Anatomical Balance
              </div>
              <div className="atelier-callout" style={{ bottom: "3.2rem", right: "0.25rem" }}>
                <strong>STITCH DENSITY:</strong> 8 Stitches per Inch (Goodyear)
              </div>

              {/* Vertical Material Swatch Pills */}
              <div
                style={{
                  position: "absolute",
                  left: "0.25rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "grid",
                  gap: "0.45rem",
                  zIndex: 4,
                }}
              >
                {MATERIALS.map((mat) => {
                  const active = mat.id === activeMaterial;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMaterial(mat.id);
                      }}
                      className={`swatch-pill${active ? " is-active" : ""}`}
                      style={{ position: "relative", padding: "0.3rem 0.65rem", fontSize: "0.7rem" }}
                    >
                      {active && (
                        <motion.span
                          layoutId="atelier-mat-ring"
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                          style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: "999px",
                            border: "1px solid #c5a059",
                            background: "rgba(197, 160, 89, 0.16)",
                            pointerEvents: "none",
                          }}
                        />
                      )}
                      <span
                        aria-hidden="true"
                        style={{ position: "relative", zIndex: 1, inlineSize: "0.7rem", blockSize: "0.7rem", borderRadius: "50%", background: mat.swatch }}
                      />
                      <span style={{ position: "relative", zIndex: 1 }}>{mat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Shoe + Turntable Visual */}
              <div style={{ position: "relative", inlineSize: "min(100%, 24rem)", display: "grid", justifyItems: "center" }}>
                <div
                  style={{
                    position: "relative",
                    inlineSize: "100%",
                    borderRadius: "0.85rem",
                    overflow: "hidden",
                    transform: `perspective(900px) rotateY(${Math.max(-28, Math.min(28, rotationDeg % 60))}deg)`,
                    transition: dragging ? "none" : "transform 0.35s ease",
                  }}
                >
                  <img
                    src="/images/collection-kensington.jpg"
                    alt="360 degree bespoke digital test bench view of VALOR dark brown Oxford"
                    draggable={false}
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      maskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 68%, transparent 100%)",
                      WebkitMaskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 68%, transparent 100%)",
                    }}
                  />
                  {/* Digital Caliper Overlay */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      bottom: "24%",
                      left: "27%",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.25rem",
                      padding: "0.2rem 0.45rem",
                      borderRadius: "0.3rem",
                      background: "rgba(18,19,22,0.85)",
                      border: "1px solid rgba(197,160,89,0.5)",
                      color: "#f0d5a4",
                      fontSize: "0.62rem",
                    }}
                  >
                    <Ruler size={11} /> 2.4mm Vamp
                  </span>
                </div>

                {/* Glowing Brass Turntable Pedestal */}
                <div
                  aria-hidden="true"
                  style={{
                    inlineSize: "92%",
                    blockSize: "2.4rem",
                    marginTop: "-0.75rem",
                    borderRadius: "50%",
                    border: "1.5px solid rgba(197, 160, 89, 0.7)",
                    background: "radial-gradient(ellipse at center, rgba(197,160,89,0.28) 0%, rgba(197,160,89,0.06) 65%, transparent 100%)",
                    boxShadow: "0 10px 35px rgba(197, 160, 89, 0.22)",
                  }}
                />
              </div>

              <p style={{ margin: "0.85rem 0 0", fontSize: "0.7rem", letterSpacing: "0.18em", color: "#c5a059", textAlign: "center" }}>
                DRAG TO ROTATE 360° / INSPECT INTERNAL STRESS POINTS ({rotationDeg}°)
              </p>
              <p style={{ margin: "0.3rem 0 0", fontSize: "0.76rem", color: "#a69f95" }}>
                Selected Spec: <strong style={{ color: "#f5ead6" }}>{selectedMatObj.label}</strong> — {selectedMatObj.note}
              </p>
            </div>
          </div>

          {/* RIGHT PANEL — THE ORIGIN TRACE & CRAFT CLOCK */}
          <aside className="atelier-col atelier-panel">
            <div>
              <h3 className="atelier-panel-title">THE ORIGIN TRACE &amp; CRAFT CLOCK</h3>
            </div>

            {/* Batch 04 Provenance */}
            <div className="atelier-subbox">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                <div>
                  <span className="atelier-kicker">BATCH 04 PROVENANCE</span>
                  <p style={{ margin: "0.3rem 0 0", fontSize: "0.78rem", color: "#d4cec4" }}>
                    {nfcVerified ? "Verified: Pair #04/50 • Tuscan Hide Lot #882" : "Tap to verify embedded NFC/RFID chip scan."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setNfcVerified((v) => !v)}
                  aria-label="Scan NFC provenance chip"
                  style={{
                    inlineSize: "2.6rem",
                    blockSize: "2.6rem",
                    borderRadius: "0.55rem",
                    border: "1px solid #c5a059",
                    background: nfcVerified ? "rgba(197,160,89,0.22)" : "rgba(18,19,22,0.8)",
                    color: "#f0d5a4",
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  <Cpu size={18} />
                </button>
              </div>
            </div>

            {/* Interactive 4-Node Timeline */}
            <div className="atelier-subbox">
              <span className="atelier-kicker">INTERACTIVE TIMELINE</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.35rem", marginTop: "0.65rem" }}>
                {TIMELINE_STEPS.map((st) => {
                  const active = st.id === activeTimeline;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setActiveTimeline(st.id)}
                      style={{
                        padding: "0.45rem 0.25rem",
                        borderRadius: "0.45rem",
                        border: active ? "1px solid #c5a059" : "1px solid rgba(255,255,255,0.1)",
                        background: active ? "rgba(197,160,89,0.18)" : "rgba(12,13,16,0.6)",
                        color: active ? "#f5ead6" : "#a69f95",
                        fontSize: "0.68rem",
                        cursor: "pointer",
                        textAlign: "center",
                      }}
                    >
                      <strong style={{ display: "block", color: "#c5a059" }}>{st.id}</strong>
                      <span>{st.title.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
              <p style={{ margin: "0.65rem 0 0", fontSize: "0.76rem", color: "#e4be7e", lineHeight: 1.4 }}>
                <strong>{selectedStepObj.title} ({selectedStepObj.meta}):</strong> {selectedStepObj.detail}
              </p>
            </div>

            {/* Live Artisan Counter */}
            <div className="atelier-subbox">
              <span className="atelier-kicker">LIVE ARTISAN COUNTER</span>
              <ul style={{ marginTop: "0.5rem", display: "grid", gap: "0.3rem", fontSize: "0.78rem", color: "#d4cec4" }}>
                <li>• Artisan: <strong style={{ color: "#f5ead6" }}>Master Cobbler L. Vanni</strong></li>
                <li>• Total Craft: <strong style={{ color: "#f5ead6" }}>48 Hours</strong></li>
                <li>• Completed: <strong style={{ color: "#f0d5a4" }}>Dec 2026</strong></li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Bottom Action Bar */}
        <div
          style={{
            marginTop: "2.25rem",
            maxWidth: "36rem",
            marginInline: "auto",
            padding: "1.5rem",
            borderRadius: "1rem",
            border: "1px solid rgba(197, 160, 89, 0.35)",
            background: "rgba(18, 20, 24, 0.9)",
            textAlign: "center",
            display: "grid",
            gap: "0.85rem",
          }}
        >
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", letterSpacing: "0.1em", color: "#f5ead6" }}>
            READY TO ENTER THE ATELIER?
          </h3>
          <p style={{ margin: 0, fontSize: "0.78rem", color: "#c5a059", letterSpacing: "0.08em" }}>
            Configured Selection: {selectedSpec?.finishLabel || "Espresso Calf"} • {selectedSpec?.size || "UK 8"} • {selectedMatObj.label}
          </p>

          <button
            type="button"
            className="btn-gold btn-full"
            onClick={() =>
              onReserveBatch({
                id: `atelier-batch04-${selectedSpec?.finishLabel || "espresso"}-${selectedSpec?.size || "uk8"}-${activeMaterial}`,
                title: selectedSpec?.title || "Batch No. 04 Bespoke Oxford",
                variant: `${selectedSpec?.finishLabel || "Espresso Calf"} • ${selectedSpec?.size || "UK 8"} • ${selectedMatObj.label}`,
                price: selectedSpec?.price || 395,
                image: "/images/collection-kensington.jpg",
              })
            }
          >
            RESERVE BATCH NO. 04 — ${selectedSpec?.price || 395} →
          </button>

          <button
            type="button"
            className="btn-ghost btn-full"
            style={{ fontSize: "0.78rem", gap: "0.5rem" }}
            onClick={() => setConsultationBooked((v) => !v)}
          >
            <Calendar size={14} aria-hidden="true" />
            <span>
              {consultationBooked
                ? "VIRTUAL FITTING REQUESTED ✓ (L. VANNI STUDIO)"
                : "BOOK A VIRTUAL FITTING CONSULTATION"}
            </span>
          </button>
        </div>

        {/* Final Footer Line */}
        <div
          style={{
            marginTop: "2.25rem",
            paddingTop: "1.25rem",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            color: "#a69f95",
          }}
        >
          <span>05 / 05 &nbsp;•&nbsp; EXPERIENCE COMPLETE</span>
          <a href="#hero" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "#f0d5a4", fontWeight: 600 }}>
            <span>REPLAY FROM PAGE 1</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
