import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    name: "Aarav Sharma",
    role: "Verified Buyer",
    initials: "AS",
    quote: "Excellent quality and super comfortable. Highly recommended!",
  },
  {
    name: "Vikramaditya Mehta",
    role: "Verified Buyer",
    initials: "VM",
    quote: "The espresso leather finish looks remarkable in boardrooms and evening events alike.",
  },
  {
    name: "Rohan Kulkarni",
    role: "Verified Buyer",
    initials: "RK",
    quote: "Lightweight right out of the box with zero break-in discomfort. Worth every rupee.",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".testimonials-inner > *", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const prev = () => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setIndex((i) => (i + 1) % REVIEWS.length);
  const current = REVIEWS[index];

  return (
    <section ref={sectionRef} id="testimonials" className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="container testimonials-inner">
        <span className="section-index">06 / CLIENT VOICES</span>
        <h2 id="testimonials-heading">Loved by Professionals</h2>

        <div className="testimonial-card" style={{ backdropFilter: "blur(16px)" }}>
          <div className="stars-placeholder" style={{ color: "var(--gold)" }} aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              style={{ display: "grid", gap: "1.1rem", justifyItems: "center" }}
            >
              <blockquote
                style={{
                  margin: 0,
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.55rem",
                  lineHeight: 1.35,
                  color: "var(--text-ivory)",
                }}
              >
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span
                  aria-hidden="true"
                  style={{
                    inlineSize: "2.6rem",
                    blockSize: "2.6rem",
                    borderRadius: "50%",
                    border: "1px solid var(--gold)",
                    background: "rgba(214, 178, 118, 0.14)",
                    color: "var(--gold-light)",
                    display: "grid",
                    placeItems: "center",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                  }}
                >
                  {current.initials}
                </span>
                <div style={{ textAlign: "left" }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: "0.95rem", color: "var(--text-ivory)" }}>
                    {current.name}
                  </p>
                  <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--gold)" }}>{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "0.5rem",
            }}
          >
            <button type="button" className="icon-btn" onClick={prev} aria-label="Previous testimonial">
              <ChevronLeft size={18} />
            </button>

            <div style={{ display: "flex", gap: "0.5rem" }} role="tablist" aria-label="Testimonial slides">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show review by ${r.name}`}
                  onClick={() => setIndex(i)}
                  style={{
                    inlineSize: i === index ? "1.35rem" : "0.5rem",
                    blockSize: "0.5rem",
                    borderRadius: "999px",
                    border: 0,
                    padding: 0,
                    cursor: "pointer",
                    background: i === index ? "var(--gold)" : "rgba(255,255,255,0.22)",
                    transition: "all 0.25s ease",
                  }}
                />
              ))}
            </div>

            <button type="button" className="icon-btn" onClick={next} aria-label="Next testimonial">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
