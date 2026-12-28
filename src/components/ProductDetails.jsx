import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
  {
    src: "/images/marble-threequarter.jpg",
    alt: "VALOR Men's Formal Shoes — 3/4 studio view",
    label: "View 3/4 studio angle",
  },
  {
    src: "/images/plinth-hero.jpg",
    alt: "VALOR Men's Formal Shoes — elevated plinth profile",
    label: "View elevated plinth profile",
  },
  {
    src: "/images/studio-profile.jpg",
    alt: "VALOR Men's Formal Shoes — silhouette spotlight",
    label: "View side silhouette",
  },
  {
    src: "/images/macro-laces.jpg",
    alt: "VALOR Men's Formal Shoes — leather and lacing detail",
    label: "View leather and lacing detail",
  },
];

const SIZES = ["6", "7", "8", "9", "10"];

export default function ProductDetails({ onAddToCart, onBuyNow }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("8");
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".product-card", {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".product-card",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAdd = () => {
    onAddToCart(selectedSize);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 3200);
  };

  const activeImage = GALLERY_IMAGES[activeIndex];

  return (
    <section ref={sectionRef} id="product-details" className="product-section" aria-labelledby="product-heading">
      <div className="container">
        <div className="product-card">
          <div className="product-gallery">
            <div className="gallery-stage">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage.src}
                  id="main-product-image"
                  src={activeImage.src}
                  alt={activeImage.alt}
                  initial={{ opacity: 0.25 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.28 }}
                />
              </AnimatePresence>
            </div>
            <div className="gallery-thumbs" role="tablist" aria-label="Product angles">
              {GALLERY_IMAGES.map((img, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={img.label}
                    type="button"
                    className={`thumb-btn${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={img.label}
                    aria-selected={isActive}
                  >
                    <img src={img.src} alt="" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="product-info">
            <span className="product-brand-tag">VALOR SIGNATURE COLLECTION</span>
            <h2 id="product-heading" className="product-title">
              Men&apos;s Formal Shoes
            </h2>
            <p className="product-subtitle">Dark Espresso Cap-Toe Oxford</p>

            <div className="price-placeholder-row">
              <span style={{ fontSize: "1.9rem", fontWeight: 700, color: "#161514" }}>₹2,999</span>
              <span style={{ fontSize: "1.05rem", textDecoration: "line-through", color: "#7a736a" }}>₹4,999</span>
              <span className="price-placeholder">40% OFF</span>
            </div>

            <div className="size-block">
              <div className="size-header">
                <span id="size-label" className="size-label">
                  Select Size
                </span>
                <span className="size-selected-readout" id="size-readout">
                  UK {selectedSize}
                </span>
              </div>
              <div className="size-grid" role="radiogroup" aria-labelledby="size-label">
                {SIZES.map((size) => {
                  const selected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      className={`size-btn${selected ? " is-selected" : ""}`}
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="product-actions">
              <button
                type="button"
                id="add-to-cart-btn"
                className="btn-gold btn-full"
                onClick={handleAdd}
              >
                Add to Cart
              </button>
              <button
                type="button"
                id="buy-now-btn"
                className="btn-outline-dark btn-full"
                onClick={() => onBuyNow(selectedSize)}
              >
                Buy Now
              </button>
            </div>

            <AnimatePresence>
              {addedNotice && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.75rem 1rem",
                    borderRadius: "0.6rem",
                    background: "rgba(22, 101, 52, 0.1)",
                    color: "#166534",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Added Men&apos;s Formal Shoes (UK {selectedSize}) to your bag.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
