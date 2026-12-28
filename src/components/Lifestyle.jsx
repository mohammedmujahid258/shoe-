import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Lifestyle() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lifestyle-media img",
        { scale: 1.12 },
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

      gsap.from(".lifestyle-content > *", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".lifestyle-content",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="lifestyle" className="lifestyle-section" aria-labelledby="lifestyle-heading">
      <div className="lifestyle-media">
        <img
          src="/images/lifestyle-walk.jpg"
          alt="VALOR formal Oxford shoe worn with tailored charcoal trousers stepping across dark marble in warm architectural light"
          loading="lazy"
        />
        <div className="lifestyle-scrim" aria-hidden="true" />
      </div>
      <div className="lifestyle-content">
        <span className="section-index">04 / LIFESTYLE</span>
        <h2 id="lifestyle-heading">Perfect for Every Occasion</h2>
        <p className="occasion-list">Work &nbsp;•&nbsp; Events &nbsp;•&nbsp; Formal</p>
      </div>
    </section>
  );
}
