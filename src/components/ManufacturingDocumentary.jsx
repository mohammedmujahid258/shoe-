import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_STAGES = [
  {
    num: "1",
    title: "Premium Materials",
    desc: "Selecting high-quality genuine leather and materials.",
    thumb: "/images/mfg-thumb-1.jpg",
  },
  {
    num: "2",
    title: "Expert Crafting",
    desc: "Cutting, shaping and stitching the leather by skilled craftsmen.",
    thumb: "/images/mfg-thumb-2.jpg",
  },
  {
    num: "3",
    title: "Advanced Finishing",
    desc: "Polishing, refining and detailing the shoe.",
    thumb: "/images/mfg-thumb-3.jpg",
  },
  {
    num: "4",
    title: "Quality Assurance",
    desc: "Inspecting every detail to ensure exceptional quality.",
    thumb: "/images/mfg-thumb-4.jpg",
  },
];

export default function ManufacturingDocumentary() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { scale: 1.09, y: -16 },
        {
          scale: 1.0,
          y: 16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manufacturing"
      aria-labelledby="mfg-title"
      className="mfg-split-section"
    >
      {/* LEFT SIDE (40%): Editorial Info & 4-Stage Vertical Timeline */}
      <div className="mfg-left">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mfg-header"
        >
          <div className="mfg-kicker">
            <span>OUR CRAFT</span>
            <span className="mfg-kicker-line" aria-hidden="true" />
          </div>

          <h2 id="mfg-title" className="mfg-heading">
            Our Craft –{" "}
            <span style={{ color: "#d6b276" }}>How It&apos;s Manufactured</span>
          </h2>

          <p className="mfg-lead">
            From carefully selected raw materials to a flawless finish, every pair is crafted with precision, patience
            and passion.
          </p>
        </motion.div>

        <motion.ol
          className="mfg-timeline"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.14 } },
          }}
        >
          {TIMELINE_STAGES.map((stage) => (
            <motion.li
              key={stage.num}
              className="mfg-timeline-item"
              variants={{
                hidden: { opacity: 0, x: -18 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <div className="mfg-thumb-ring">
                <img src={stage.thumb} alt={stage.title} loading="lazy" />
              </div>
              <div className="mfg-stage-copy">
                <h3>
                  {stage.num}. {stage.title}
                </h3>
                <p>{stage.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <a href="#craft-stages" className="mfg-discover-btn">
            <span>Discover the Process</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* RIGHT SIDE (60%): Hyper-Realistic Craftsman Workshop Photography */}
      <div className="mfg-right">
        <img
          ref={photoRef}
          src="/images/mfg-craftsman-hero.jpg"
          alt="Master shoemaker in leather apron crafting a cognac brown formal Oxford shoe in a warm workshop"
          className="mfg-right-img"
        />
        <div className="mfg-right-scrim" aria-hidden="true" />
      </div>
    </section>
  );
}
