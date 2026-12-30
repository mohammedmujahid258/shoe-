import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";

export default function Page2Story({ story, onClose, onReserve }) {
  const containerRef = useRef(null);
  const [selectedSize, setSelectedSize] = useState("UK 8");

  useEffect(() => {
    if (!story) return undefined;
    setSelectedSize(story.sizes?.[2] || story.sizes?.[0] || "UK 8");
    if (containerRef.current) containerRef.current.scrollTop = 0;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [story, onClose]);

  const craftImages = story
    ? [
        { src: story.gallery[1] || "/images/macro-laces.jpg", caption: "Stitching & Cap-Toe Precision" },
        { src: story.gallery[2] || "/images/aurelius-craft-macro.jpg", caption: "Last Shape & Patina Depth" },
        { src: "/images/aurelius-blueprint.jpg", caption: "360° Goodyear Welt & Sole" },
        { src: story.gallery[3] || "/images/plinth-hero.jpg", caption: "Hand-Burnished Finishing" },
      ]
    : [];

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Page 2 — ${story.title} Story`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 96,
            overflowY: "auto",
            background: "linear-gradient(180deg, #0b0806 0%, #170f0b 45%, #090808 100%)",
            color: "#f5ead6",
            scrollBehavior: "smooth",
          }}
        >
          {/* Floating Top Navigation Bar */}
          <header
            style={{
              position: "sticky",
              top: 0,
              zIndex: 20,
              background: "rgba(11, 8, 6, 0.88)",
              backdropFilter: "blur(14px)",
              borderBottom: "1px solid rgba(197, 160, 89, 0.22)",
              paddingBlock: "0.9rem",
            }}
          >
            <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.45rem 1rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(197, 160, 89, 0.4)",
                  background: "rgba(23, 15, 11, 0.8)",
                  color: "#e4be7e",
                  fontSize: "0.72rem",
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                }}
              >
                <ArrowLeft size={14} />
                <span>BACK TO HOME</span>
              </button>

              <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", letterSpacing: "0.24em", color: "#c5a059" }}>
                VALOR // {story.title}
              </span>
            </div>
          </header>

          {/* SECTION 1 — CINEMATIC INTRO */}
          <section
            style={{
              position: "relative",
              minBlockSize: "92dvh",
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              overflow: "hidden",
              paddingBlock: "4rem",
            }}
          >
            <img
              src={story.gallery[0]}
              alt={story.title}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.42,
                filter: "contrast(1.08) brightness(0.85)",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 50% 45%, rgba(23, 15, 11, 0.25) 0%, rgba(11, 8, 6, 0.92) 78%)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="container"
              style={{ position: "relative", zIndex: 2, display: "grid", gap: "1rem", justifyItems: "center" }}
            >
              <span className="section-index">THE STORY BEHIND THE SHOE</span>
              <h1
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(2.8rem, 1.8rem + 4.5vw, 5.5rem)",
                  lineHeight: 0.98,
                  letterSpacing: "0.08em",
                  color: "#f5ead6",
                }}
              >
                BEYOND THE ORDINARY.
              </h1>
              <p style={{ margin: 0, fontSize: "clamp(1.05rem, 0.95rem + 0.5vw, 1.35rem)", color: "#e4be7e", fontWeight: 300 }}>
                Every step begins with a story.
              </p>
              <a href="#p2-story" className="btn-ghost" style={{ marginTop: "1.25rem", borderRadius: "999px" }}>
                DISCOVER {story.title} ↓
              </a>
            </motion.div>
          </section>

          {/* SECTION 2 — THE PRODUCT STORY */}
          <section id="p2-story" style={{ paddingBlock: "clamp(4.5rem, 3rem + 5vw, 7.5rem)" }}>
            <div
              className="container"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 21rem), 1fr))",
                gap: "3rem",
                alignItems: "center",
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8 }}
                style={{ borderRadius: "0.85rem", overflow: "hidden", border: "1px solid rgba(197, 160, 89, 0.3)" }}
              >
                <img
                  src={story.gallery[0]}
                  alt={`${story.title} editorial profile`}
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75 }}
                style={{ display: "grid", gap: "1rem" }}
              >
                <span className="section-index">02 / THE PRODUCT STORY</span>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 1.4rem + 2.4vw, 3.4rem)", color: "#f5ead6" }}>
                  A STORY IN EVERY DETAIL.
                </h2>
                <p style={{ margin: 0, color: "#e4be7e", fontSize: "1.02rem", lineHeight: 1.65 }}>
                  {story.chapters.story}
                </p>
                <p style={{ margin: 0, color: "#cbc4b9", fontSize: "0.96rem", lineHeight: 1.7 }}>
                  {story.chapters.inspiration}
                </p>
              </motion.div>
            </div>
          </section>

          {/* SECTION 3 — THE ART OF CRAFTSMANSHIP (Horizontal Gallery) */}
          <section
            style={{
              paddingBlock: "clamp(4rem, 3rem + 4vw, 6.5rem)",
              background: "rgba(9, 7, 6, 0.72)",
              borderBlock: "1px solid rgba(197, 160, 89, 0.16)",
            }}
          >
            <div className="container" style={{ display: "grid", gap: "2rem" }}>
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7 }}
              >
                <span className="section-index">03 / THE ART OF CRAFTSMANSHIP</span>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 1.3rem + 2.2vw, 3rem)", color: "#f5ead6" }}>
                  Stitching, Sole, Shape &amp; Finishing
                </h2>
                <p style={{ margin: "0.65rem 0 0", maxWidth: "44rem", color: "#cbc4b9", fontSize: "0.96rem", lineHeight: 1.65 }}>
                  {story.chapters.craftsmanship} {story.chapters.materials}
                </p>
              </motion.div>

              <div
                style={{
                  display: "flex",
                  gap: "1.25rem",
                  overflowX: "auto",
                  scrollSnapType: "x mandatory",
                  paddingBottom: "0.75rem",
                }}
              >
                {craftImages.map((item, idx) => (
                  <motion.figure
                    key={`${item.src}-${idx}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: idx * 0.08 }}
                    style={{
                      flex: "0 0 clamp(17rem, 28vw, 24rem)",
                      scrollSnapAlign: "start",
                      margin: 0,
                      borderRadius: "0.75rem",
                      overflow: "hidden",
                      border: "1px solid rgba(197, 160, 89, 0.25)",
                      background: "#120d0a",
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }}
                    />
                    <figcaption
                      style={{
                        padding: "0.8rem 1rem",
                        fontSize: "0.74rem",
                        letterSpacing: "0.14em",
                        color: "#e4be7e",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.caption}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 4 — DESIGN PHILOSOPHY (Split-Screen) */}
          <section style={{ paddingBlock: "clamp(4.5rem, 3rem + 5vw, 7.5rem)" }}>
            <div
              className="container"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 21rem), 1fr))",
                gap: "3rem",
                alignItems: "center",
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75 }}
                style={{ display: "grid", gap: "1rem" }}
              >
                <span className="section-index">04 / DESIGN PHILOSOPHY</span>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 1.4rem + 2.4vw, 3.4rem)", color: "#f5ead6" }}>
                  DESIGNED WITH PURPOSE.
                </h2>
                <p style={{ margin: 0, color: "#cbc4b9", fontSize: "0.98rem", lineHeight: 1.7 }}>
                  {story.chapters.design}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8 }}
                style={{ borderRadius: "0.85rem", overflow: "hidden", border: "1px solid rgba(197, 160, 89, 0.3)" }}
              >
                <img
                  src={story.gallery[2] || story.gallery[0]}
                  alt={`${story.title} design silhouette`}
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                />
              </motion.div>
            </div>
          </section>

          {/* SECTION 5 — THE EXPERIENCE (Luxury Lifestyle Setting) */}
          <section
            style={{
              position: "relative",
              minBlockSize: "78dvh",
              display: "grid",
              alignItems: "end",
              overflow: "hidden",
              paddingBlock: "4rem",
            }}
          >
            <img
              src="/images/lifestyle-walk.jpg"
              alt="VALOR formal shoe in luxury lifestyle setting"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 60%",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(9, 7, 6, 0.95) 8%, rgba(9, 7, 6, 0.42) 55%, rgba(9, 7, 6, 0.72) 100%)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75 }}
              className="container"
              style={{ position: "relative", zIndex: 2, display: "grid", gap: "0.85rem" }}
            >
              <span className="section-index">05 / THE EXPERIENCE</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.1rem, 1.4rem + 2.8vw, 3.8rem)", color: "#f5ead6" }}>
                MAKE EVERY STEP COUNT.
              </h2>
              <p style={{ margin: 0, maxWidth: "40rem", color: "#dcd5cb", fontSize: "1rem", lineHeight: 1.7 }}>
                {story.chapters.comfort} {story.chapters.experience}
              </p>
            </motion.div>
          </section>

          {/* SECTION 6 — FINAL PRODUCT REVEAL */}
          <section style={{ paddingBlock: "clamp(4.5rem, 3rem + 5vw, 7.5rem)" }}>
            <div
              className="container"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 21rem), 1fr))",
                gap: "3rem",
                alignItems: "center",
                padding: "clamp(1.5rem, 1rem + 2vw, 3rem)",
                borderRadius: "1rem",
                border: "1px solid rgba(197, 160, 89, 0.35)",
                background: "rgba(18, 13, 10, 0.85)",
              }}
            >
              <div style={{ borderRadius: "0.75rem", overflow: "hidden", border: "1px solid rgba(197, 160, 89, 0.25)" }}>
                <img
                  src={story.gallery[0]}
                  alt={story.title}
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                />
              </div>

              <div style={{ display: "grid", gap: "1.1rem" }}>
                <span className="aurelius-badge">{story.badge}</span>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 1.4rem + 2.2vw, 3rem)", color: "#f5ead6" }}>
                  {story.title}
                </h2>
                <div style={{ fontSize: "1.5rem", fontWeight: 600, color: "#e4be7e" }}>
                  {story.priceInr} <span style={{ color: "#8e867c" }}>/</span> ${story.priceUsd} USD
                </div>

                <dl style={{ margin: 0, display: "grid", gap: "0.5rem" }}>
                  {story.specs.map((sp) => (
                    <div
                      key={sp.label}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                        paddingBottom: "0.35rem",
                        fontSize: "0.82rem",
                      }}
                    >
                      <dt style={{ color: "#a69f95" }}>{sp.label}</dt>
                      <dd style={{ margin: 0, color: "#f5ead6", fontWeight: 600 }}>{sp.value}</dd>
                    </div>
                  ))}
                </dl>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {story.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`coll-size-btn${sz === selectedSize ? " is-active" : ""}`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn-gold btn-full"
                  style={{ borderRadius: "0.45rem" }}
                  onClick={() => {
                    onReserve({
                      id: `page2-${story.id}-${selectedSize}`,
                      title: story.title,
                      variant: `${story.subtitle} • ${selectedSize}`,
                      price: story.priceUsd,
                      image: story.gallery[0],
                    });
                    onClose();
                  }}
                >
                  <ShoppingBag size={16} aria-hidden="true" />
                  <span>EXPLORE THIS SHOE</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
