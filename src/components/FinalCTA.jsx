import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "./Footer.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".final-cta-copy > *", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".final-cta-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".final-cta-visual", {
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".final-cta-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="final-cta" className="final-cta-section" aria-labelledby="final-cta-heading">
      <div className="container final-cta-grid">
        <div className="final-cta-copy">
          <span className="section-index">07 / VALOR</span>
          <h2 id="final-cta-heading">
            Step Up
            <br />
            Your Style
          </h2>
          <p className="final-cta-sub">Elegance in Every Step</p>
          <a href="#product-details" className="btn-gold">
            <span>Shop Now</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="final-cta-visual">
          <img
            src="/images/plinth-hero.jpg"
            alt="VALOR dark espresso formal Oxford shoe poised on a black marble plinth"
            loading="lazy"
          />
        </div>
      </div>

      <Footer />
    </section>
  );
}
