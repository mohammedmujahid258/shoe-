import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Check, Pause, Play, ShieldCheck, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  { year: "YEAR 1", title: "First Break-In", desc: "Adaptive Footbed" },
  { year: "YEAR 4", title: "Re-Cork & New Heel", desc: "Restored Comfort" },
  { year: "YEAR 8+", title: "Full Re-Welt", desc: "Generational Longevity" },
];

const PAIRINGS = [
  {
    id: "charcoal",
    label: "Charcoal Worsted: 10/10",
    swatch: "linear-gradient(135deg, #2b2d33 0%, #1c1e22 100%)",
    note: "Boardroom authority — sharp espresso contrast against matte charcoal wool.",
  },
  {
    id: "navy",
    label: "Navy Tailoring: Masterclass",
    swatch: "linear-gradient(135deg, #1b2842 0%, #11192b 100%)",
    note: "Classic Sartorial pairing — warm burnished leather elevates midnight navy.",
  },
  {
    id: "selvedge",
    label: "Raw Selvedge: Contemporary",
    swatch: "linear-gradient(135deg, #223047 0%, #141c2b 100%)",
    note: "Smart-casual refinement — structured cap-toe silhouette with crisp indigo denim.",
  },
];

const CARE_STEPS = [
  { id: "brush", label: "Brush (Post-Wear)", tip: "Horsehair brush removes dust and buffs natural waxes." },
  { id: "condition", label: "Condition (Every 3 Months)", tip: "Nourishes full-grain calfskin to prevent micro-cracking." },
  { id: "cedar", label: "Rest on Cedar Trees", tip: "Absorbs moisture and preserves the sculpted toe last." },
];

export default function WearersJourney() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const audioCtxRef = useRef(null);
  const tapTimerRef = useRef(null);

  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [passportRegistered, setPassportRegistered] = useState(false);
  const [activePairing, setActivePairing] = useState("charcoal");
  const [showStyleNote, setShowStyleNote] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState(["brush", "condition", "cedar"]);
  const [showCareTip, setShowCareTip] = useState(false);
  const [isPlayingSound, setIsPlayingSound] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".journey-header > *", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".journey-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".bento-card", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bento-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      if (tapTimerRef.current) clearInterval(tapTimerRef.current);
      audioCtxRef.current?.close?.();
    };
  }, []);

  const updateSliderFromClientX = (clientX) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(8, Math.min(92, pct)));
  };

  const toggleCareStep = (id) => {
    setCheckedSteps((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const playMarbleTap = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.065);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  };

  const handleToggleSound = () => {
    if (isPlayingSound) {
      if (tapTimerRef.current) clearInterval(tapTimerRef.current);
      setIsPlayingSound(false);
      return;
    }
    setIsPlayingSound(true);
    playMarbleTap();
    let count = 1;
    tapTimerRef.current = setInterval(() => {
      playMarbleTap();
      count += 1;
      if (count >= 6) {
        clearInterval(tapTimerRef.current);
        setIsPlayingSound(false);
      }
    }, 520);
  };

  const selectedPairingObj = PAIRINGS.find((p) => p.id === activePairing) || PAIRINGS[0];

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="page4-journey"
      aria-labelledby="journey-heading"
      style={{
        position: "relative",
        minBlockSize: "100dvh",
        paddingBlock: "clamp(5rem, 3.5rem + 4vw, 7rem) clamp(3rem, 2rem + 3vw, 4.5rem)",
        overflow: "hidden",
      }}
    >
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          className="journey-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "clamp(2rem, 1.5rem + 2vw, 3.25rem)" }}
        >
          <h2
            id="journey-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 500,
              fontSize: "clamp(2rem, 1.35rem + 3vw, 3.75rem)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#f5ead6",
            }}
          >
            THE WEARER&apos;S <span style={{ color: "#c5a059" }}>JOURNEY</span>
          </h2>
          <p style={{ margin: "0.65rem auto 0", maxWidth: "40rem", color: "#cbc4b9", fontSize: "0.96rem", fontWeight: 300 }}>
            Built for a lifetime. Explore the longevity, styling, and heritage of your Oxford.
          </p>
          <p
            style={{
              margin: "0.9rem 0 0",
              fontSize: "0.72rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#c5a059",
            }}
          >
            PAGE 04 / 06 &nbsp;•&nbsp; THE EXPERIENCE
          </p>
        </motion.div>

        {/* Asymmetrical Bento Grid */}
        <motion.div
          className="bento-grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* 1. TOP-LEFT WIDE CARD — PATINA EVOLUTION */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="bento-card bento-patina spotlight-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", letterSpacing: "0.06em", color: "#f5ead6" }}>
                  PATINA EVOLUTION
                </h3>
                <p style={{ margin: "0.3rem 0 0", fontSize: "0.84rem", color: "#a69f95" }}>
                  Full-grain calfskin that deepens and molds with every mile.
                </p>
              </div>
              <span style={{ fontSize: "0.7rem", letterSpacing: "0.16em", color: "#c5a059" }}>
                {Math.round(sliderPos)}% AGED
              </span>
            </div>

            <div
              ref={sliderRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSliderFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDragging) updateSliderFromClientX(e.clientX);
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerCancel={() => setIsDragging(false)}
              style={{
                position: "relative",
                aspectRatio: "16 / 9",
                borderRadius: "0.85rem",
                overflow: "hidden",
                background: "#0d0e11",
                cursor: "ew-resize",
                userSelect: "none",
                touchAction: "none",
                border: "1px solid rgba(197, 160, 89, 0.22)",
              }}
            >
              {/* Base: DAY 1 — BOX FRESH */}
              <img
                src="/images/journey-ripple-shoe.jpg"
                alt="Day 1 Box Fresh cognac brogue Oxford over golden ripples"
                draggable={false}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 52%",
                }}
              />

              {/* Overlay: YEAR 3 — RICH PATINA */}
              <img
                src="/images/journey-ripple-shoe.jpg"
                alt="Year 3 Rich Patina burnished cognac brogue Oxford"
                draggable={false}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 52%",
                  filter: "contrast(1.22) saturate(1.38) sepia(0.28) brightness(0.92)",
                  clipPath: `inset(0 0 0 ${sliderPos}%)`,
                }}
              />

              {/* Labels */}
              <span className="patina-pill" style={{ left: "0.85rem", bottom: "0.85rem" }}>
                DAY 1 — BOX FRESH
              </span>
              <span className="patina-pill" style={{ right: "0.85rem", bottom: "0.85rem", borderColor: "rgba(197,160,89,0.55)", color: "#f0d5a4" }}>
                YEAR 3 — RICH PATINA
              </span>

              {/* Draggable Divider Handle */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${sliderPos}%`,
                  width: "2px",
                  background: "linear-gradient(to bottom, rgba(197,160,89,0.35), #f0d5a4, rgba(197,160,89,0.35))",
                  transform: "translateX(-50%)",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    padding: "0.35rem 0.75rem",
                    borderRadius: "999px",
                    background: "rgba(18, 19, 22, 0.92)",
                    border: "1px solid #c5a059",
                    color: "#f5ead6",
                    fontSize: "0.66rem",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    whiteSpace: "nowrap",
                    boxShadow: "0 4px 18px rgba(0,0,0,0.7)",
                  }}
                >
                  SLIDE TO AGE
                </div>
              </div>
            </div>
          </motion.article>

          {/* 2. TOP-RIGHT TALL CARD — THE RESOLE PASSPORT */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="bento-card bento-passport spotlight-card">
            <div className="passport-stitch-frame">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
                <div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", letterSpacing: "0.06em", color: "#f5ead6" }}>
                    THE RESOLE PASSPORT
                  </h3>
                  <p style={{ margin: "0.3rem 0 0", fontSize: "0.82rem", color: "#d4c3b0" }}>
                    Track factory re-crafting milestones across decades.
                  </p>
                </div>

                {/* Brass Embossed Seal */}
                <div
                  aria-label="Goodyear Welted Lifetime Resoleable"
                  style={{
                    flexShrink: 0,
                    inlineSize: "4.6rem",
                    blockSize: "4.6rem",
                    borderRadius: "50%",
                    border: "1.5px dashed #c5a059",
                    background: "radial-gradient(circle, rgba(197,160,89,0.18), transparent 72%)",
                    display: "grid",
                    placeItems: "center",
                    textAlign: "center",
                    padding: "0.35rem",
                    color: "#f0d5a4",
                    fontSize: "0.52rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    lineHeight: 1.25,
                  }}
                >
                  GOODYEAR
                  <br />
                  LIFETIME
                  <br />
                  RESOLEABLE
                </div>
              </div>

              {/* 3 Milestones */}
              <div style={{ display: "grid", gap: "0.7rem", marginBlock: "1.1rem" }}>
                {MILESTONES.map((m, idx) => {
                  const active = idx === activeMilestone;
                  return (
                    <button
                      key={m.year}
                      type="button"
                      onClick={() => setActiveMilestone(idx)}
                      style={{
                        textAlign: "left",
                        padding: "0.75rem 0.9rem",
                        borderRadius: "0.6rem",
                        border: active ? "1px solid #c5a059" : "1px solid rgba(255,255,255,0.09)",
                        background: active ? "rgba(197, 160, 89, 0.14)" : "rgba(12, 10, 9, 0.45)",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          inlineSize: "0.65rem",
                          blockSize: "0.65rem",
                          borderRadius: "50%",
                          background: active ? "#f0d5a4" : "rgba(197,160,89,0.35)",
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.14em", color: "#c5a059" }}>
                          {m.year}
                        </span>
                        <span style={{ fontSize: "0.86rem", fontWeight: 600, color: "#f5ead6" }}>{m.title}</span>
                        <span style={{ display: "block", fontSize: "0.76rem", color: "#b7aca0" }}>{m.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => setPassportRegistered((v) => !v)}
                  className="btn-gold"
                  style={{ padding: "0.68rem 1.25rem", fontSize: "0.8rem" }}
                >
                  {passportRegistered ? "Pair Registered ✓" : "Register Your Pair →"}
                </button>
                <span style={{ fontSize: "0.68rem", letterSpacing: "0.16em", color: "#c5a059", fontWeight: 600 }}>
                  RESOLEABLE INDEFINITELY
                </span>
              </div>
            </div>
          </motion.article>

          {/* 3. BOTTOM-LEFT — OCCASION & STYLE PAIRINGS */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="bento-card spotlight-card">
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", letterSpacing: "0.05em", color: "#f5ead6" }}>
              OCCASION &amp; STYLE PAIRINGS
            </h3>
            <p style={{ margin: "0.25rem 0 0.9rem", fontSize: "0.82rem", color: "#a69f95" }}>
              Versatile styling from boardroom to evening.
            </p>

            <div style={{ display: "grid", gap: "0.55rem" }}>
              {PAIRINGS.map((p) => {
                const selected = p.id === activePairing;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setActivePairing(p.id);
                      setShowStyleNote(true);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.6rem 0.75rem",
                      borderRadius: "0.55rem",
                      border: selected ? "1px solid #c5a059" : "1px solid rgba(255,255,255,0.08)",
                      background: selected ? "rgba(197,160,89,0.12)" : "rgba(12,13,16,0.55)",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        inlineSize: "1.6rem",
                        blockSize: "1.6rem",
                        borderRadius: "0.35rem",
                        background: p.swatch,
                        border: "1px solid rgba(255,255,255,0.18)",
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: "0.82rem", color: selected ? "#f5ead6" : "#b8b1a7", fontWeight: selected ? 600 : 400 }}>
                      {p.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {showStyleNote && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{ margin: "0.75rem 0 0", fontSize: "0.78rem", color: "#e4be7e", lineHeight: 1.45 }}
                >
                  {selectedPairingObj.note}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setShowStyleNote((v) => !v)}
              className="btn-ghost"
              style={{ marginTop: "0.9rem", padding: "0.55rem 1.1rem", fontSize: "0.78rem" }}
            >
              {showStyleNote ? "Hide Style Note" : "View Style Guide"}
            </button>
          </motion.article>

          {/* 4. BOTTOM-CENTER — THE CARE KIT RITUAL */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="bento-card spotlight-card">
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", letterSpacing: "0.05em", color: "#f5ead6" }}>
              THE CARE KIT RITUAL
            </h3>
            <p style={{ margin: "0.25rem 0 0.9rem", fontSize: "0.82rem", color: "#a69f95" }}>
              Artisan toolkit to preserve deep espresso luster.
            </p>

            <div style={{ display: "grid", gap: "0.55rem" }}>
              {CARE_STEPS.map((step) => {
                const checked = checkedSteps.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => toggleCareStep(step.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      padding: "0.6rem 0.75rem",
                      borderRadius: "0.55rem",
                      border: checked ? "1px solid rgba(197,160,89,0.5)" : "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(12,13,16,0.55)",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span
                      style={{
                        inlineSize: "1.15rem",
                        blockSize: "1.15rem",
                        borderRadius: "0.3rem",
                        border: "1px solid #c5a059",
                        background: checked ? "#c5a059" : "transparent",
                        color: "#121316",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      {checked && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span style={{ fontSize: "0.82rem", color: checked ? "#f5ead6" : "#9c9488" }}>{step.label}</span>
                  </button>
                );
              })}
            </div>

            {showCareTip && (
              <p style={{ margin: "0.75rem 0 0", fontSize: "0.78rem", color: "#e4be7e", lineHeight: 1.45 }}>
                Complete 3-step ritual: Cedar trees + horsehair brush + neutral beeswax cream.
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowCareTip((v) => !v)}
              className="btn-ghost"
              style={{ marginTop: "0.9rem", padding: "0.55rem 1.1rem", fontSize: "0.78rem" }}
            >
              <Sparkles size={14} style={{ marginRight: "0.4rem" }} aria-hidden="true" />
              {showCareTip ? "Close Care Ritual" : "Explore Care Kit"}
            </button>
          </motion.article>

          {/* 5. BOTTOM-RIGHT — THE SOUND OF CRAFT */}
          <motion.article variants={cardVariants} whileHover={{ y: -6 }} onMouseMove={handleCardMove} className="bento-card spotlight-card" style={{ display: "grid", alignContent: "space-between", gap: "1rem" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", letterSpacing: "0.05em", color: "#f5ead6" }}>
                THE SOUND OF CRAFT
              </h3>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.82rem", color: "#a69f95" }}>
                Listen to the signature tap of a traditional leather heel on marble.
              </p>
            </div>

            {/* Interactive Waveform Player */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.85rem",
                padding: "0.75rem 0.9rem",
                borderRadius: "999px",
                border: "1px solid rgba(197, 160, 89, 0.35)",
                background: "rgba(12, 13, 16, 0.72)",
              }}
            >
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={isPlayingSound ? "Pause leather heel acoustic" : "Play leather heel acoustic"}
                style={{
                  inlineSize: "2.35rem",
                  blockSize: "2.35rem",
                  borderRadius: "50%",
                  border: "1px solid #c5a059",
                  background: isPlayingSound ? "#c5a059" : "rgba(197,160,89,0.16)",
                  color: isPlayingSound ? "#121316" : "#f0d5a4",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                {isPlayingSound ? <Pause size={15} /> : <Play size={15} />}
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "3px", flex: 1, height: "1.75rem" }} aria-hidden="true">
                {[35, 65, 90, 48, 80, 100, 55, 72, 40, 88, 60, 42, 76, 52, 30].map((h, i) => (
                  <span
                    key={i}
                    style={{
                      flex: 1,
                      height: isPlayingSound ? `${Math.max(25, (h + ((i * 19) % 35)) % 100)}%` : `${h * 0.65}%`,
                      borderRadius: "2px",
                      background: isPlayingSound ? "#f0d5a4" : "rgba(197,160,89,0.45)",
                      transition: "height 0.2s ease, background 0.2s ease",
                    }}
                  />
                ))}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.76rem", color: "#c5a059" }}>
                <ShieldCheck size={15} aria-hidden="true" />
                42mm Stacked Oak-Bark Leather
              </span>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
