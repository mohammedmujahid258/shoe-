import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "../data/products.js";

gsap.registerPlugin(ScrollTrigger);

export default function ArtOfFootwear() {
  const rootRef = useRef(null);
  const entranceShoeRef = useRef(null);
  const entranceCopyRef = useRef(null);
  const paradeWrapRef = useRef(null);
  const paradeTrackRef = useRef(null);

  useEffect(() => {
    PRODUCTS.forEach((p) => {
      [p.heroImg, p.cardHoverImg].forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Section 01: Cinematic Entrance into Page 03
      gsap.fromTo(
        entranceShoeRef.current,
        { opacity: 0.25, scale: 1.12, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".aof-entrance",
            start: "top 90%",
            end: "center center",
            scrub: true,
          },
        }
      );

      if (entranceCopyRef.current) {
        gsap.from(entranceCopyRef.current.children, {
          y: 28,
          opacity: 0,
          stagger: 0.14,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: entranceCopyRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // Section 03: Interactive Horizontal Shoe Movement + gentle scale/tilt
      const setupParade = (isMobile) => {
        const track = paradeTrackRef.current;
        const wrap = paradeWrapRef.current;
        if (!track || !wrap) return;
        const travel = Math.max(track.scrollWidth - window.innerWidth + (isMobile ? 48 : 160), 420);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top top",
            end: `+=${isMobile ? 1600 : 2400}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
          },
        });

        tl.to(track, { x: -travel, ease: "none" }, 0);

        gsap.utils.toArray(".aof-parade-item").forEach((item, idx) => {
          tl.fromTo(
            item,
            { scale: 0.94, rotate: idx % 2 === 0 ? -1.5 : 1.5 },
            { scale: 1.03, rotate: 0, ease: "sine.inOut", duration: 0.5 },
            idx * 0.08
          );
        });
      };

      mm.add("(min-width: 768px)", () => setupParade(false));
      mm.add("(max-width: 767px)", () => setupParade(true));
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <article
      id="art-of-footwear"
      ref={rootRef}
      className="aof-root"
      aria-label="Page 03 — The Art of Footwear"
    >
      {/* SECTION 01 — CINEMATIC ENTRANCE */}
      <section className="aof-entrance" aria-labelledby="aof-entrance-title">
        <div className="aof-entrance-glow" aria-hidden="true" />
        <div className="aof-container aof-entrance-grid">
          <div ref={entranceCopyRef} className="aof-entrance-copy">
            <p className="v-kicker">PAGE 03 // THE ART OF FOOTWEAR</p>
            <h2 id="aof-entrance-title" className="aof-display-title">
              THE ART OF
              <br />
              <em>FOOTWEAR</em>
            </h2>
            <p className="aof-lead">Where timeless design meets modern expression.</p>
          </div>

          <div ref={entranceShoeRef} className="aof-entrance-visual">
            <img
              src="/images/sequence/brown/seq-08.jpg"
              alt="Illuminated brown formal leather Oxford in dark studio"
              className="aof-contain-img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* SECTION 03 — INTERACTIVE SHOE MOVEMENT */}
      <section ref={paradeWrapRef} className="aof-parade" aria-label="Scroll-driven shoe parade">
        <div className="aof-parade-head">
          <p className="v-kicker">SECTION 03 // MOTION IN PROFILE</p>
        </div>

        <div ref={paradeTrackRef} className="aof-parade-track">
          {PRODUCTS.map((shoe) => (
            <div key={shoe.id} className="aof-parade-item">
              <div className="aof-parade-frame" style={{ backgroundColor: shoe.bgTone }}>
                <img
                  src={shoe.cardHoverImg}
                  alt={`${shoe.name} side profile`}
                  className="aof-contain-img"
                  loading="lazy"
                />
              </div>
              <p className="aof-parade-label">{shoe.name}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
