import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const UNIFIED_COLLECTION = [
  {
    id: "brown-penny-loafer",
    category: "loafer",
    categoryLabel: "LOAFER",
    colourKey: "brown",
    name: "Brown Penny Loafer",
    colour: "Chocolate Tuscan Calfskin",
    desc: "Hand-sewn moccasin apron in full-grain chocolate calfskin.",
    price: "$365",
    primaryImg: "/images/sequence/brown-loafer/stage-01.jpg",
    hoverImg: "/images/sequence/brown-loafer/stage-02.jpg",
    frameBg: "#0b0807",
    alt: "Brown leather penny loafer formal shoe",
  },
  {
    id: "black-formal-oxford",
    category: "formal",
    categoryLabel: "FORMAL",
    colourKey: "black",
    name: "Black Formal Oxford",
    colour: "Jet-Black Calfskin",
    desc: "Closed-lacing black calfskin Oxford with oak-bark sole.",
    price: "$395",
    primaryImg: "/images/sequence/black-formal/stage-01.jpg",
    hoverImg: "/images/sequence/black-formal/stage-02.jpg",
    frameBg: "#14161a",
    alt: "Black leather formal cap-toe Oxford shoe",
  },
  {
    id: "burgundy-penny-loafer",
    category: "loafer",
    categoryLabel: "LOAFER",
    colourKey: "burgundy",
    name: "Burgundy Penny Loafer",
    colour: "Deep Oxblood Burgundy",
    desc: "Rich wine-toned oxblood leather with stacked leather heel.",
    price: "$385",
    primaryImg: "/images/sequence/burgundy/seq-01.jpg",
    hoverImg: "/images/sequence/burgundy/seq-02.jpg",
    frameBg: "#0d0708",
    alt: "Burgundy leather penny loafer formal shoe",
  },
  {
    id: "brown-formal-oxford",
    category: "formal",
    categoryLabel: "FORMAL",
    colourKey: "brown",
    name: "Brown Formal Oxford",
    colour: "Chocolate Tuscan Calfskin",
    desc: "360° Goodyear-welted formal Oxford in burnished chocolate.",
    price: "$395",
    primaryImg: "/images/sequence/brown/seq-01.jpg",
    hoverImg: "/images/sequence/brown/seq-03.jpg",
    frameBg: "#090707",
    alt: "Brown leather formal cap-toe Oxford shoe",
  },
  {
    id: "black-penny-loafer",
    category: "loafer",
    categoryLabel: "LOAFER",
    colourKey: "black",
    name: "Black Penny Loafer",
    colour: "Jet-Black Calfskin",
    desc: "Polished jet-black calfskin with signature saddle strap.",
    price: "$365",
    primaryImg: "/images/sequence/black/seq-01.jpg",
    hoverImg: "/images/sequence/black/seq-03.jpg",
    frameBg: "#14161a",
    alt: "Black leather penny loafer formal shoe",
  },
  {
    id: "burgundy-formal-oxford",
    category: "formal",
    categoryLabel: "FORMAL",
    colourKey: "burgundy",
    name: "Burgundy Formal Oxford",
    colour: "Deep Oxblood Burgundy",
    desc: "Deep oxblood calfskin Oxford with hand-burnished toe cap.",
    price: "$410",
    primaryImg: "/images/sequence/burgundy-formal/stage-01.jpg",
    hoverImg: "/images/sequence/burgundy-formal/stage-02.jpg",
    frameBg: "#0d0708",
    alt: "Burgundy leather formal cap-toe Oxford shoe",
  },
];

export default function CollectionPage({
  selectedCategory = "loafer",
  selectedColour = "brown",
  onInspectShoe,
}) {
  const sectionRef = useRef(null);
  const portalRef = useRef(null);
  const heroCopyRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const portal = portalRef.current;
    if (!section || !portal) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        portal,
        { clipPath: "inset(10% 18% 10% 18% round 14rem 14rem 0 0)", opacity: 0.35, scale: 0.94 },
        {
          clipPath: "inset(0% 0% 0% 0% round 0rem 0rem 0 0)",
          opacity: 1,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            end: "top 22%",
            scrub: 0.85,
          },
        }
      );

      if (heroCopyRef.current) {
        gsap.from(heroCopyRef.current.children, {
          y: 24,
          opacity: 0,
          stagger: 0.12,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heroCopyRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const inspectInHero = (category, colourKey) => {
    onInspectShoe?.(category, colourKey);
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCardMove = (e) => {
    if (window.innerWidth < 768) return;
    const frame = e.currentTarget.querySelector(".col-media-frame");
    if (!frame) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    frame.style.setProperty("--mx", `${nx * -10}px`);
    frame.style.setProperty("--my", `${ny * -7}px`);
  };

  const handleCardLeave = (e) => {
    const frame = e.currentTarget.querySelector(".col-media-frame");
    if (!frame) return;
    frame.style.setProperty("--mx", "0px");
    frame.style.setProperty("--my", "0px");
  };

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="col-section"
      aria-labelledby="collection-heading"
    >
      <div ref={portalRef} className="col-portal">
        <div className="col-portal-arch" aria-hidden="true" />

        <div className="col-container">
          <div ref={heroCopyRef} className="col-hero">
            <p className="v-kicker">PAGE 02 // THE SHOWROOM</p>
            <h2 id="collection-heading" className="col-title">
              BEYOND <em>ORDINARY.</em>
            </h2>
            <p className="col-lead">
              Discover footwear defined by timeless design, exceptional materials and refined
              craftsmanship.
            </p>
          </div>

          <div className="col-subbar">
            <span className="col-sub-kicker">CURATED ARCHIVE // LOAFERS &amp; FORMAL OXFORDS</span>
            <span className="col-sub-count">06 SIGNATURE PIECES</span>
          </div>

          <div className="col-grid">
            {UNIFIED_COLLECTION.map((item) => {
              const isSelected =
                item.category === selectedCategory && item.colourKey === selectedColour;
              return (
                <article
                  key={item.id}
                  className={`col-card${isSelected ? " is-selected" : ""}`}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                >
                  <a
                    href={`/product/${item.id}`}
                    className="col-card-trigger"
                    onClick={(e) => {
                      e.preventDefault();
                      onInspectShoe?.(item);
                    }}
                    aria-label={`Explore ${item.name} (${item.categoryLabel})`}
                  >
                    <div className="col-media-frame" style={{ backgroundColor: item.frameBg }}>
                      <img
                        src={item.primaryImg}
                        alt={item.alt}
                        className="col-img col-img-primary"
                        loading="lazy"
                      />
                      <img
                        src={item.hoverImg}
                        alt=""
                        aria-hidden="true"
                        className="col-img col-img-hover"
                        loading="lazy"
                      />
                      <div className="col-media-shadow" aria-hidden="true" />
                    </div>

                    <div className="col-card-body">
                      <div className="col-card-kicker-row">
                        <span className="col-cat-tag">{item.categoryLabel}</span>
                        <span className="col-item-colour">{item.colour}</span>
                      </div>
                      <h3 className="col-item-name">{item.name}</h3>
                      <p className="col-item-desc">{item.desc}</p>
                      <div className="col-card-footer">
                        <span className="col-item-price">{item.price}</span>
                        <span className="col-explore-btn">
                          <span>EXPLORE SHOE</span>
                          <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
