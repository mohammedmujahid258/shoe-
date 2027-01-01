import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MFG_STAGES = [
  {
    num: "01",
    title: "LEATHER SELECTION",
    desc: "Premium hides inspected and selected for uniform fiber density, natural grain, and supple resilience.",
    img: "/images/about/mfg-01-leather.jpg",
  },
  {
    num: "02",
    title: "PATTERN DESIGN & CUTTING",
    desc: "Architectural shoe patterns prepared and hand-clicked along the natural stretch of the leather.",
    img: "/images/about/mfg-02-cutting.jpg",
  },
  {
    num: "03",
    title: "STITCHING",
    desc: "Skilled artisans stitch and assemble upper components with balanced tension and precision.",
    img: "/images/about/mfg-03-stitching.jpg",
  },
  {
    num: "04",
    title: "SHOE CONSTRUCTION",
    desc: "The stitched leather upper is shaped and lasted into an anatomically balanced formal silhouette.",
    img: "/images/about/mfg-04-construction.jpg",
  },
  {
    num: "05",
    title: "SOLE & HEEL",
    desc: "Leather soles and stacked heels are prepared, attached, and trimmed for enduring poise.",
    img: "/images/about/mfg-05-sole.jpg",
  },
  {
    num: "06",
    title: "POLISHING & FINISHING",
    desc: "Layers of natural creams and waxes are hand-applied to bring out deep, authentic sheen.",
    img: "/images/about/mfg-06-finishing.jpg",
  },
  {
    num: "07",
    title: "QUALITY INSPECTION",
    desc: "Every completed shoe is examined for stitching symmetry, silhouette balance, and surface finish.",
    img: "/images/about/mfg-07-inspection.jpg",
  },
];

const CRAFT_DETAILS = [
  { label: "Natural Leather Grain", img: "/images/about/detail-01.jpg" },
  { label: "Fine Stitching & Edges", img: "/images/about/detail-02.jpg" },
  { label: "Sole & Heel Construction", img: "/images/about/detail-03.jpg" },
  { label: "Polished Surface", img: "/images/about/detail-04.jpg" },
];

const PHILOSOPHY_PILLARS = [
  {
    title: "TIMELESS DESIGN",
    desc: "Footwear that remains elegant beyond changing trends.",
  },
  {
    title: "QUALITY MATERIALS",
    desc: "Carefully selected materials that contribute to the character of every shoe.",
  },
  {
    title: "ATTENTION TO DETAIL",
    desc: "Every stitch, curve and finish matters.",
  },
];

function EditorialImage({ src, alt, className = "", eager = false }) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <div className={`ab-img-placeholder ${className}`} role="img" aria-label={alt}>
        <span>{alt}</span>
        <code>{src}</code>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      onError={() => setMissing(true)}
    />
  );
}

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".ab-intro-anim", {
        y: 28,
        opacity: 0,
        stagger: 0.14,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.utils.toArray(".ab-reveal").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray(".ab-mfg-row").forEach((row) => {
        const media = row.querySelector(".ab-mfg-media");
        const copy = row.querySelector(".ab-mfg-copy");
        if (media) {
          gsap.fromTo(
            media,
            { opacity: 0.25, scale: 0.96, y: 24 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                end: "top 40%",
                scrub: 0.75,
              },
            }
          );
        }
        if (copy) {
          gsap.from(copy, {
            x: -20,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <article ref={pageRef} id="about" className="ab-page" aria-label="Page 04 — About VALOR">
      {/* SECTION 01 — BRAND INTRODUCTION */}
      <section className="ab-section ab-intro" aria-labelledby="ab-intro-title">
        <div className="ab-container ab-split">
          <div className="ab-copy">
            <p className="v-kicker ab-intro-anim">PAGE 04 // ABOUT VALOR</p>
            <h1 id="ab-intro-title" className="ab-display-title ab-intro-anim">
              BEHIND EVERY STEP,
              <br />
              <em>THERE IS A STORY.</em>
            </h1>
            <p className="ab-lead ab-intro-anim">
              Discover the passion, precision and craftsmanship behind every pair of shoes we create.
            </p>
          </div>
          <div className="ab-media-frame ab-intro-anim">
            <EditorialImage
              src="/images/about/brand-intro.jpg"
              alt="Luxury footwear craftsmanship introduction"
              className="ab-img"
              eager
            />
          </div>
        </div>
      </section>

      {/* SECTION 02 — OUR STORY */}
      <section className="ab-section ab-reveal" aria-labelledby="ab-story-title">
        <div className="ab-container ab-split ab-split-reverse">
          <div className="ab-media-frame">
            <EditorialImage
              src="/images/about/our-story.jpg"
              alt="Refined luxury leather formal footwear"
              className="ab-img"
            />
          </div>
          <div className="ab-copy">
            <p className="v-kicker">SECTION 02 // OUR STORY</p>
            <h2 id="ab-story-title" className="ab-sec-title">
              MORE THAN JUST FOOTWEAR.
            </h2>
            <p className="ab-body">
              Every great pair of shoes begins with an idea. From selecting quality materials to
              refining the smallest details, our approach is built around timeless design,
              attention to detail and a passion for exceptional footwear.
            </p>
            <ul className="ab-pillars-inline">
              <li>Quality Materials</li>
              <li>Timeless Design</li>
              <li>Attention to Detail</li>
              <li>Refined Aesthetics</li>
              <li>Craftsmanship</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 03 — THE ART OF SHOE MANUFACTURING */}
      <section className="ab-section" aria-labelledby="ab-mfg-title">
        <div className="ab-container">
          <div className="ab-sec-head ab-reveal">
            <p className="v-kicker">SECTION 03 // THE ART OF SHOE MANUFACTURING</p>
            <h2 id="ab-mfg-title" className="ab-sec-title">
              From Raw Hide to Finished Form
            </h2>
          </div>

          <div className="ab-mfg-list">
            {MFG_STAGES.map((stage, idx) => (
              <div
                key={stage.num}
                className={`ab-mfg-row${idx % 2 === 1 ? " is-alt" : ""}`}
              >
                <div className="ab-mfg-copy">
                  <span className="ab-stage-num">{stage.num}</span>
                  <h3 className="ab-stage-title">{stage.title}</h3>
                  <p className="ab-body">{stage.desc}</p>
                </div>
                <div className="ab-mfg-media">
                  <EditorialImage
                    src={stage.img}
                    alt={`${stage.num} — ${stage.title}`}
                    className="ab-img"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — CRAFTSMANSHIP */}
      <section className="ab-section" aria-labelledby="ab-craft-title">
        <div className="ab-container">
          <div className="ab-sec-head ab-reveal">
            <p className="v-kicker">SECTION 04 // CRAFTSMANSHIP</p>
            <h2 id="ab-craft-title" className="ab-sec-title">
              EXCELLENCE IS IN THE DETAILS.
            </h2>
          </div>

          <div className="ab-details-grid">
            {CRAFT_DETAILS.map((item) => (
              <figure key={item.label} className="ab-detail-item ab-reveal">
                <div className="ab-detail-frame">
                  <EditorialImage
                    src={item.img}
                    alt={item.label}
                    className="ab-img"
                  />
                </div>
                <figcaption className="ab-detail-caption">{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — OUR PHILOSOPHY */}
      <section className="ab-section ab-reveal" aria-labelledby="ab-phil-title">
        <div className="ab-container">
          <div className="ab-sec-head">
            <p className="v-kicker">SECTION 05 // OUR PHILOSOPHY</p>
            <h2 id="ab-phil-title" className="ab-sec-title">
              BUILT ON DETAILS.
              <br />
              <em>DEFINED BY CRAFTSMANSHIP.</em>
            </h2>
          </div>

          <div className="ab-philosophy-grid">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.title} className="ab-phil-col">
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — FINAL BRAND STATEMENT */}
      <section className="ab-section ab-final ab-reveal" aria-labelledby="ab-final-title">
        <div className="ab-container ab-split">
          <div className="ab-copy">
            <p className="v-kicker">SECTION 06 // THE SIGNATURE</p>
            <h2 id="ab-final-title" className="ab-display-title">
              EVERY DETAIL MATTERS.
              <br />
              <em>EVERY STEP TELLS A STORY.</em>
            </h2>
            <p className="ab-lead">
              Discover footwear created with purpose, precision and timeless elegance.
            </p>
          </div>
          <div className="ab-media-frame">
            <EditorialImage
              src="/images/about/final-statement.jpg"
              alt="Completed luxury formal footwear composition"
              className="ab-img"
            />
          </div>
        </div>
      </section>
    </article>
  );
}
