import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const CHAPTERS = [
  { id: "hero", num: "01", label: "Hero" },
  { id: "manufacturing", num: "02", label: "Craft Film" },
  { id: "anatomy", num: "03", label: "Anatomy" },
  { id: "aurelius", num: "04", label: "Aurelius" },
  { id: "webgl-viewer", num: "05", label: "3D Viewer" },
  { id: "collection", num: "06", label: "Collection" },
  { id: "atelier", num: "07", label: "Atelier" },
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
