import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ShoppingBag } from "lucide-react";

const CHAPTER_LABELS = [
  { key: "story", num: "01", title: "THE STORY" },
  { key: "inspiration", num: "02", title: "THE INSPIRATION" },
  { key: "craftsmanship", num: "03", title: "THE CRAFT" },
  { key: "materials", num: "04", title: "THE MATERIAL" },
  { key: "design", num: "05", title: "THE DETAILS" },
  { key: "experience", num: "06", title: "THE EXPERIENCE" },
];

export default function ProductStoryModal({ story, onClose, onReserve }) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("UK 8");

  useEffect(() => {
    if (!story) return undefined;
    setActiveImage(0);
    setSelectedSize(story.sizes?.[2] || story.sizes?.[0] || "UK 8");

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [story, onClose]);

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 95,
            background: "rgba(5, 5, 7, 0.96)",
            backdropFilter: "blur(16px)",
            overflowY: "auto",
            color: "#f5ead6",
          }}
        >
          {/* Sticky Top Bar */}
          <div
            style={{
              position: "sticky",
              top: 0,
              zIndex: 10,
              background: "rgba(7, 7, 9, 0.92)",
              borderBottom: "1px solid rgba(197, 160, 89, 0.22)",
              paddingBlock: "1rem",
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
                  border: "1px solid rgba(197, 160, 89, 0.35)",
                  borderRadius: "999px",
                  padding: "0.45rem 1rem",
                  background: "rgba(18, 19, 22, 0.85)",
                  color: "#e4be7e",
                  fontSize: "0.74rem",
                  letterSpacing: "0.14em",
                  cursor: "pointer",
                }}
              >
                <ArrowLeft size={14} />
                <span>BACK TO COLLECTION</span>
              </button>

              <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", letterSpacing: "0.24em", color: "#c5a059" }}>
                VALOR STORY
              </span>
            </div>
          </div>

          {/* Story Content */}
          <div
            className="container"
            style={{
              paddingBlock: "clamp(2rem, 1.5rem + 2vw, 4rem)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
              gap: "3rem",
              alignItems: "start",
            }}
          >
            {/* Left: Gallery, Specs, Size & Reserve */}
            <div style={{ display: "grid", gap: "1.25rem" }}>
              <div
                style={{
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  border: "1px solid rgba(197, 160, 89, 0.3)",
                  background: "#0b0b0d",
                }}
              >
                <img
                  src={story.gallery[activeImage] || story.gallery[0]}
                  alt={`${story.title} angle ${activeImage + 1}`}
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.6rem" }}>
                {story.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    style={{
                      padding: 0,
                      borderRadius: "0.4rem",
                      overflow: "hidden",
                      border: i === activeImage ? "1.5px solid #c5a059" : "1px solid rgba(255,255,255,0.12)",
                      background: "#0b0b0d",
                      cursor: "pointer",
                      opacity: i === activeImage ? 1 : 0.65,
                    }}
                  >
                    <img src={img} alt="" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} />
                  </button>
                ))}
              </div>

              {/* Specs Table */}
              <dl
                style={{
                  margin: 0,
                  padding: "1.1rem",
                  borderRadius: "0.65rem",
                  border: "1px solid rgba(197, 160, 89, 0.22)",
                  background: "rgba(14, 15, 18, 0.85)",
                  display: "grid",
                  gap: "0.65rem",
                }}
              >
                {story.specs.map((sp) => (
                  <div
                    key={sp.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "1rem",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      paddingBottom: "0.45rem",
                      fontSize: "0.8rem",
                    }}
                  >
                    <dt style={{ color: "#a69f95" }}>{sp.label}</dt>
                    <dd style={{ margin: 0, color: "#f5ead6", fontWeight: 600, textAlign: "right" }}>{sp.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Size & Reserve */}
              <div style={{ display: "grid", gap: "0.75rem" }}>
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
                      id: `story-${story.id}-${selectedSize}`,
                      title: story.title,
                      variant: `${story.subtitle} • ${selectedSize}`,
                      price: story.priceUsd,
                      image: story.gallery[0],
                    });
                    onClose();
                  }}
                >
                  <ShoppingBag size={16} aria-hidden="true" />
                  <span>RESERVE / BUY NOW — {story.priceInr} / ${story.priceUsd} →</span>
                </button>
              </div>
            </div>

            {/* Right: 6-Chapter Product Story */}
            <div style={{ display: "grid", gap: "1.5rem" }}>
              <div>
                <span className="aurelius-badge">{story.badge}</span>
                <h1
                  id="story-modal-title"
                  style={{
                    marginTop: "0.75rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(2rem, 1.4rem + 2.4vw, 3.2rem)",
                    lineHeight: 1.05,
                    color: "#f5ead6",
                  }}
                >
                  {story.title}
                </h1>
                <p style={{ margin: "0.4rem 0 0", fontFamily: "ui-monospace, monospace", fontSize: "0.82rem", letterSpacing: "0.18em", color: "#c5a059" }}>
                  {story.subtitle.toUpperCase()} &nbsp;•&nbsp; {story.priceInr} / ${story.priceUsd} USD
                </p>
              </div>

              <div style={{ display: "grid", gap: "1.15rem" }}>
                {CHAPTER_LABELS.map((ch) => (
                  <article
                    key={ch.key}
                    style={{
                      padding: "1.1rem 1.25rem",
                      borderRadius: "0.65rem",
                      border: "1px solid rgba(197, 160, 89, 0.2)",
                      background: "rgba(14, 15, 18, 0.72)",
                    }}
                  >
                    <h2
                      style={{
                        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                        fontSize: "0.72rem",
                        letterSpacing: "0.2em",
                        color: "#c5a059",
                        marginBottom: "0.45rem",
                      }}
                    >
                      {ch.num} // {ch.title}
                    </h2>
                    <p style={{ margin: 0, fontSize: "0.92rem", color: "#dcd5cb", lineHeight: 1.65 }}>
                      {story.chapters[ch.key] || story.chapters.comfort}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Full-Width Close-Up Visual Details Strip */}
          <div
            className="container"
            style={{
              paddingBottom: "3.5rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
              gap: "1rem",
            }}
          >
            {story.gallery.slice(1).map((detailImg, idx) => (
              <div
                key={`${detailImg}-detail-${idx}`}
                style={{
                  borderRadius: "0.65rem",
                  overflow: "hidden",
                  border: "1px solid rgba(197, 160, 89, 0.24)",
                  background: "#120d0a",
                }}
              >
                <img
                  src={detailImg}
                  alt={`${story.title} close-up craftsmanship detail ${idx + 1}`}
                  style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }}
                />
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
