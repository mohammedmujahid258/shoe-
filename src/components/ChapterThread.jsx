import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const CHAPTERS = [
  { id: "hero", num: "00", label: "Hero" },
  { id: "stage-01", num: "01", label: "Last Sculpting" },
  { id: "stage-02", num: "02", label: "Leather Grading" },
  { id: "stage-03", num: "03", label: "Goodyear Welt" },
  { id: "stage-04", num: "04", label: "Hand-Burnishing" },
];

export default function ChapterThread() {
  const [activeId, setActiveId] = useState("hero");
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="chapter-thread" aria-label="Experience chapters">
      <div className="chapter-track" aria-hidden="true">
        <motion.div className="chapter-track-fill" style={{ scaleY }} />
      </div>

      <ul className="chapter-dots">
        {CHAPTERS.map((ch) => {
          const isActive = ch.id === activeId;
          return (
            <li key={ch.id}>
              <button
                type="button"
                onClick={() => scrollTo(ch.id)}
                className={`chapter-dot-btn${isActive ? " is-active" : ""}`}
                aria-label={`${ch.num} ${ch.label}`}
                aria-current={isActive ? "step" : undefined}
              >
                <span className="chapter-tooltip">
                  {ch.num} {ch.label}
                </span>
                <span className="chapter-dot" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
