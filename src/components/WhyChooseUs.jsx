import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Headphones, ShieldCheck, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".why-header > *", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".why-item", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-list",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-valor" className="why-section" aria-labelledby="why-heading">
      <div className="container why-inner">
        <div className="why-header">
          <span className="section-index">05 / THE VALOR PROMISE</span>
          <h2 id="why-heading">Why Choose VALOR?</h2>
        </div>

        <ul className="why-list">
          <li className="why-item">
            <span className="why-icon" aria-hidden="true">
              <ShieldCheck size={26} strokeWidth={1.5} />
            </span>
            <div>
              <h3>Premium Quality</h3>
              <p>You Can Trust</p>
            </div>
          </li>

          <li className="why-item">
            <span className="why-icon" aria-hidden="true">
              <Truck size={26} strokeWidth={1.5} />
            </span>
            <div>
              <h3>Fast &amp; Reliable</h3>
              <p>Delivery</p>
            </div>
          </li>

          <li className="why-item">
            <span className="why-icon" aria-hidden="true">
              <Headphones size={26} strokeWidth={1.5} />
            </span>
            <div>
              <h3>Dedicated Support</h3>
              <p>Always Here</p>
            </div>
          </li>
        </ul>
      </div>

      <svg
        className="why-wave-svg"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: "72px",
          pointerEvents: "none",
          opacity: 0.45,
        }}
      >
        <path
          d="M0,70 C320,120 720,10 1440,80 L1440,120 L0,120 Z"
          fill="url(#why-gold-wave)"
        />
        <defs>
          <linearGradient id="why-gold-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(214,178,118,0.05)" />
            <stop offset="50%" stopColor="rgba(214,178,118,0.3)" />
            <stop offset="100%" stopColor="rgba(214,178,118,0.05)" />
          </linearGradient>
        </defs>
      </svg>
    </section>
  );
}
