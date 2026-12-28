import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Feather, Gem, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ProductShowcase() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".showcase-header > *", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".showcase-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".feature-badge", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".feature-badges",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".showcase-visual", {
        y: 36,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".showcase-visual",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="craft" className="showcase-section" aria-labelledby="craft-heading">
      <div className="container showcase-grid">
        <div className="showcase-header">
          <span className="section-index">02 / CRAFTSMANSHIP</span>
          <h2 id="craft-heading">Crafted for Perfection</h2>
          <p className="lead-muted">Premium leather, timeless design, all-day comfort.</p>
        </div>

        <ul className="feature-badges" aria-label="Key craftsmanship qualities">
          <li className="feature-badge">
            <span className="badge-ring" aria-hidden="true">
              <Layers size={24} strokeWidth={1.4} />
            </span>
            <h3>Genuine Leather</h3>
          </li>
          <li className="feature-badge">
            <span className="badge-ring" aria-hidden="true">
              <Feather size={24} strokeWidth={1.4} />
            </span>
            <h3>Ultra Lightweight</h3>
          </li>
          <li className="feature-badge">
            <span className="badge-ring" aria-hidden="true">
              <Gem size={24} strokeWidth={1.4} />
            </span>
            <h3>Long-Lasting Durability</h3>
          </li>
        </ul>

        <div className="showcase-visual">
          <img
            src="/images/marble-threequarter.jpg"
            alt="VALOR dark espresso leather cap-toe Oxford shoe on black veined marble"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
