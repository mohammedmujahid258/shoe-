import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductTransition() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".transition-media img",
        { scale: 1.15 },
        {
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from(".transition-caption > *", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".transition-caption",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="transition" className="transition-section" aria-label="Close-up craftsmanship">
      <div className="transition-media">
        <img
          src="/images/macro-laces.jpg"
          alt="Macro close-up of dark brown full-grain leather, fine cap-toe stitching, and waxed Oxford laces"
          loading="lazy"
        />
        <div className="transition-overlay" aria-hidden="true" />
      </div>
      <div className="transition-caption">
        <span className="section-index">01 / DETAIL</span>
        <h2>Every Stitch, Intentional</h2>
        <p>Supple espresso-toned leather, closed-lacing Oxford silhouette, and precision cap-toe welt.</p>
      </div>
    </section>
  );
}
