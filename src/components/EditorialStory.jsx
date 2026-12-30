import { motion } from "framer-motion";

export default function EditorialStory({ onOpenFeaturedStory }) {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      style={{
        position: "relative",
        minBlockSize: "92dvh",
        display: "grid",
        alignItems: "center",
        overflow: "hidden",
        background: "#070708",
        borderTop: "1px solid rgba(197, 160, 89, 0.18)",
        paddingBlock: "clamp(4.5rem, 3rem + 5vw, 7.5rem)",
      }}
    >
      {/* Ambient Cinematic Video Background */}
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
          inlineSize: "100%",
          blockSize: "100%",
          objectFit: "cover",
          opacity: 0.28,
          filter: "contrast(1.1) saturate(0.9)",
          pointerEvents: "none",
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(7,7,8,0.94) 0%, rgba(7,7,8,0.72) 52%, rgba(7,7,8,0.88) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))",
          gap: "3rem",
          alignItems: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "grid", gap: "1.15rem", justifyItems: "start" }}
        >
          <span className="section-index">THE CAMPAIGN // STORYTELLING</span>
          <h2
            id="story-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.3rem, 1.6rem + 3.2vw, 4.1rem)",
              lineHeight: 1.02,
              letterSpacing: "0.04em",
              color: "#f5ead6",
            }}
          >
            THE STORY BEHIND
            <br />
            <span style={{ color: "#c5a059" }}>EVERY STEP</span>
          </h2>

          <p style={{ margin: 0, maxWidth: "34rem", color: "#cbc4b9", fontSize: "1rem", fontWeight: 300, lineHeight: 1.7 }}>
            A dress shoe is never merely leather and thread. From full-grain hides and hand-burnished patina to
            Goodyear welted construction, every VALOR silhouette is built to carry you from boardroom milestones to
            black-tie evenings.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", marginTop: "0.5rem" }}>
            <a href="#collection" className="aurelius-cta" style={{ textDecoration: "none" }}>
              EXPLORE THE COLLECTION →
            </a>
            <button
              type="button"
              className="btn-ghost"
              style={{ borderRadius: "0.25rem" }}
              onClick={onOpenFeaturedStory}
            >
              READ THE OXFORD STORY
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
          }}
        >
          <div style={{ borderRadius: "0.65rem", overflow: "hidden", border: "1px solid rgba(197,160,89,0.28)" }}>
            <img
              src="/images/macro-laces.jpg"
              alt="Close-up of full-grain leather and waxed laces"
              loading="lazy"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }}
            />
          </div>
          <div style={{ borderRadius: "0.65rem", overflow: "hidden", border: "1px solid rgba(197,160,89,0.28)", marginTop: "1.75rem" }}>
            <img
              src="/images/lifestyle-walk.jpg"
              alt="VALOR Oxford worn with tailored trousers on dark marble"
              loading="lazy"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
