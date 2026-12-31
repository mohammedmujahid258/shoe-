import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Star } from "lucide-react";
import { resolveDetailProduct } from "./ProductDetailView.jsx";

const POPULAR_ITEMS = [
  {
    id: "pop-oxford-04",
    badge: "MOST POPULAR // GOODYEAR WELTED",
    title: "THE OXFORD // No. 04",
    subtitle: "Hand-Burnished Cognac Calfskin",
    specs: "120-Step Hand-Patina • Italian Leather",
    rating: "124 Reviews",
    priceInr: "₹29,500",
    priceUsd: 365,
    image: "/images/pop-oxford.jpg",
    featured: true,
  },
  {
    id: "pop-monk-07",
    badge: "LIMITED EDITION",
    title: "THE MONK STRAP // No. 07",
    subtitle: "Deep Chestnut Burnished Patina",
    specs: "Dual Solid Brass Buckles • Hand-Welded",
    priceInr: "₹31,200",
    priceUsd: 385,
    image: "/images/pop-monk.jpg",
  },
  {
    id: "pop-wholecut-02",
    badge: "ARTISAN CHOICE",
    title: "THE WHOLECUT // No. 02",
    subtitle: "Antique Walnut Full-Grain",
    specs: "Single-Piece Calfskin • Closed Lacing",
    priceInr: "₹34,000",
    priceUsd: 420,
    image: "/images/pop-wholecut.jpg",
  },
  {
    id: "pop-derby-11",
    badge: "RESTOCKING SOON",
    title: "THE DERBY // No. 11",
    subtitle: "Dark Espresso Calfskin",
    specs: "Open Lacing • Double Leather Sole",
    priceInr: "₹28,800",
    priceUsd: 355,
    image: "/images/pop-derby.jpg",
  },
  {
    id: "pop-loafer-09",
    badge: "NEW RELEASE",
    title: "THE PENNY LOAFER // No. 09",
    subtitle: "Burnished Amber Calfskin",
    specs: "Hand-Stitched Apron • Casual Formal",
    priceInr: "₹26,500",
    priceUsd: 325,
    image: "/images/pop-loafer.jpg",
  },
  {
    id: "pop-collector-05",
    badge: "ARCHIVAL EDITION",
    title: "THE OXFORD // No. 05",
    subtitle: "Mahogany Burnished Calfskin",
    specs: "Hand-Welted Goodyear • Oak-Bark Sole",
    priceInr: "₹32,400",
    priceUsd: 395,
    image: "/images/collection-oxford04.jpg",
  },
];

export default function PopularProducts({ onAddItem, onOpenStory }) {
  const trackRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.45);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    setActiveDot(Math.round(ratio * (POPULAR_ITEMS.length - 1)));
  };

  return (
    <section id="popular-products" aria-labelledby="popular-heading" className="popular-section">
      {/* Top Bar */}
      <div
        style={{
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBlock: "1rem",
          marginBottom: "clamp(1.75rem, 1.2rem + 2vw, 3rem)",
        }}
      >
        <div
          className="popular-container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", letterSpacing: "0.2em", color: "#f5ead6" }}>
            AURELIUS / ATELIER
          </span>
          <a href="#brown-formal-series" className="popular-view-all">
            01 – 06 // VIEW ALL
          </a>
        </div>
      </div>

      <div className="popular-container">
        {/* Header */}
        <motion.div
          className="popular-header"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="popular-kicker">
              <span className="popular-dash" aria-hidden="true" />
              <span>THE ATELIER SELECTION // MOST COVETED PIECES</span>
            </div>
            <h2 id="popular-heading" className="popular-title">
              POPULAR PRODUCTS <span className="popular-title-muted">CURATED CLASSICS</span>
            </h2>
          </div>

          <div className="popular-controls">
            <div style={{ display: "flex", gap: "0.55rem", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="popular-arrow-btn"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll products left"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="popular-arrow-btn"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll products right"
              >
                <ArrowRight size={16} />
              </button>
            </div>
            <a href="#collection" className="popular-view-all">
              01 – 06 // VIEW ALL
            </a>
          </div>
        </motion.div>

        {/* Horizontal Carousel */}
        <div
          ref={trackRef}
          className="popular-track"
          onScroll={handleScroll}
          role="region"
          aria-label="Popular formal shoes carousel"
        >
          {POPULAR_ITEMS.map((item) => (
            <article key={item.id} className={`popular-card${item.featured ? " is-featured" : ""}`}>
              <button
                type="button"
                className="popular-img-wrap"
                onClick={() => onOpenStory?.(resolveDetailProduct(item))}
                aria-label={`Inspect details of ${item.title}`}
                style={{ border: 0, padding: 0, cursor: "pointer", width: "100%" }}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
              </button>

              <div className="popular-card-body">
                <span className="popular-badge">{item.badge}</span>
                <h3
                  className="popular-card-title"
                  onClick={() => onOpenStory?.(resolveDetailProduct(item))}
                  style={{ cursor: "pointer" }}
                >
                  {item.title}
                </h3>
                <p className="popular-card-sub">{item.subtitle}</p>
                <p className="popular-card-specs">{item.specs}</p>

                {item.rating && (
                  <div className="popular-rating">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={11} fill="#c5a059" stroke="#c5a059" aria-hidden="true" />
                    ))}
                    <span>({item.rating})</span>
                  </div>
                )}

                <div className="popular-price-row">
                  <span style={{ fontWeight: 700, color: "#f5ead6" }}>{item.priceInr}</span>
                  <span style={{ color: "#8e867c" }}>&nbsp;/&nbsp;${item.priceUsd}</span>
                </div>

                <button
                  type="button"
                  className="popular-cta-btn"
                  onClick={() => onOpenStory?.(resolveDetailProduct(item))}
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.4rem" }}
                >
                  <BookOpen size={12} aria-hidden="true" />
                  <span>DETAILS &amp; SPECS →</span>
                </button>
                <button
                  type="button"
                  className="popular-cta-btn"
                  onClick={() =>
                    onAddItem({
                      id: item.id,
                      title: item.title,
                      variant: item.subtitle,
                      price: item.priceUsd,
                      image: item.image,
                    })
                  }
                >
                  ADD TO BAG →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="popular-dots" aria-hidden="true">
          {POPULAR_ITEMS.map((item, idx) => (
            <span key={item.id} className={`popular-dot${idx === activeDot ? " is-active" : ""}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
