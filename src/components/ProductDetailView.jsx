import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, RotateCw } from "lucide-react";

const PRODUCT_DETAILS_MAP = {
  "monk-07": {
    id: "monk-07",
    title: "THE MONK STRAP // No. 07",
    subtitle: "Deep Chestnut Burnished Patina",
    priceUsd: 385,
    heroImage: "/images/pop-monk.jpg",
    thumbs: [
      { src: "/images/pop-monk.jpg", label: "Dual Solid Brass Buckles & Burnished Straps" },
      { src: "/images/aurelius-craft-macro.jpg", label: "Fine Brogue Perforations on Cap Toe" },
      { src: "/images/aurelius-thumb-sole.jpg", label: "Oak-Bark Leather Outsole & Stamp" },
    ],
    callouts: [
      { id: "toe", x: 76, y: 66, title: "HAND-BURNISHED CAP TOE", desc: "Multi-layer chestnut-to-espresso patina" },
      { id: "hardware", x: 46, y: 46, title: "SOLID BRASS HARDWARE", desc: "Dual hand-finished buckles & elastic gussets" },
      { id: "lining", x: 32, y: 38, title: "FULL-GRAIN CALFSKIN LINING", desc: "Breathable vegetable-tanned interior" },
      { id: "welt", x: 54, y: 74, title: "GOODYEAR WELTED", desc: "360° lock-stitch, natural cork filling" },
    ],
    specs: [
      { label: "Upper Leather", value: "100% Full-Grain Tuscan Calfskin, hand-burnished deep chestnut" },
      { label: "Hardware", value: "Dual solid brass buckles, hand-polished, elasticated hidden straps" },
      { label: "Construction", value: "Goodyear Welted, 160-step artisan bench assembly" },
      { label: "Midsole & Fill", value: "Natural granulated cork layer with tempered steel shank" },
      { label: "Outsole", value: "Oak-bark tanned leather, closed-channel lock-stitched" },
      { label: "Lining", value: "Natural vegetable-tanned calfskin, breathable and moisture-wicking" },
      { label: "Last", value: "Almond-toe Artisan Last No. 07, balanced instep" },
      { label: "Origin", value: "Handcrafted in Marche, Italy • 120 hours total craft time" },
      { label: "Packaging", value: "Includes luxury presentation box, dual flannel dust bags, brass shoe horn" },
    ],
    materialsCopy:
      "Cut from center-grade Tuscan full-grain calfskin and lined with vegetable-tanned kidskin. Finished with dual solid brushed-brass buckles and oak-bark tanned leather outsoles.",
    constructionCopy:
      "Built on Artisan Last No. 07 using 360-degree Goodyear lock-stitching, granulated Portuguese cork midsole filling, and a heat-tempered steel arch shank for lifetime resolability.",
    fitCareCopy:
      "True to size with generous instep adjustment via twin straps. Brush after wear with horsehair, condition quarterly, and store on aromatic cedar shoe trees.",
  },
  "oxford-04": {
    id: "oxford-04",
    title: "THE OXFORD // No. 04",
    subtitle: "Hand-Burnished Cognac Calfskin",
    priceUsd: 365,
    heroImage: "/images/pop-oxford.jpg",
    thumbs: [
      { src: "/images/pop-oxford.jpg", label: "Cognac Cap-Toe Oxford Profile" },
      { src: "/images/aurelius-craft-macro.jpg", label: "Medallion Brogue Perforations" },
      { src: "/images/aurelius-thumb-sole.jpg", label: "Oak-Bark Leather Outsole" },
    ],
    callouts: [
      { id: "toe", x: 75, y: 66, title: "HAND-BURNISHED CAP TOE", desc: "Cognac-to-espresso layered patina" },
      { id: "laces", x: 52, y: 38, title: "CLOSED FIVE-EYELET LACING", desc: "Waxed cotton formal laces" },
      { id: "lining", x: 32, y: 38, title: "VEGETABLE-TANNED LINING", desc: "Breathable full-grain kidskin" },
      { id: "welt", x: 54, y: 74, title: "GOODYEAR WELTED", desc: "360° lock-stitch, natural cork filling" },
    ],
    specs: [
      { label: "Upper Leather", value: "100% Full-Grain Italian Calfskin, hand-burnished cognac" },
      { label: "Lacing", value: "Closed 5-eyelet Oxford quarters, waxed cotton laces" },
      { label: "Construction", value: "Goodyear Welted, 120-step artisan bench assembly" },
      { label: "Midsole & Fill", value: "Natural granulated cork layer with tempered steel shank" },
      { label: "Outsole", value: "Closed-channel oak-bark tanned leather" },
      { label: "Lining", value: "Breathable vegetable-tanned kidskin" },
      { label: "Last", value: "Artisan Last No. 04, sleek almond toe" },
      { label: "Origin", value: "Handcrafted in Marche, Italy • 120 hours total craft time" },
      { label: "Packaging", value: "Luxury presentation box, dual flannel dust bags, brass shoe horn" },
    ],
    materialsCopy:
      "Tight-fiber Italian calfskin hand-rubbed with spirit dyes and carnauba wax for deep tonal depth.",
    constructionCopy:
      "360-degree Goodyear welted at 8 stitches per inch over Last No. 04 with a tempered spring steel shank.",
    fitCareCopy:
      "True to size. Rest on cedar shoe trees between wears and polish with neutral or cognac cream.",
  },
};

export function resolveDetailProduct(item) {
  if (!item) return null;
  const t = (item.title || "").toLowerCase();
  if (t.includes("monk")) return PRODUCT_DETAILS_MAP["monk-07"];
  if (t.includes("oxford")) return PRODUCT_DETAILS_MAP["oxford-04"];
  return {
    id: item.id || "custom",
    title: item.title || "THE MONK STRAP // No. 07",
    subtitle: item.subtitle || item.variant || "Hand-Burnished Full-Grain Calfskin",
    priceUsd: item.priceUsd || item.price || 385,
    heroImage: item.image || "/images/pop-monk.jpg",
    thumbs: [
      { src: item.image || "/images/pop-monk.jpg", label: "Signature Studio Profile" },
      { src: "/images/aurelius-craft-macro.jpg", label: "Fine Cap-Toe Detailing" },
      { src: "/images/aurelius-thumb-sole.jpg", label: "Oak-Bark Leather Outsole" },
    ],
    callouts: PRODUCT_DETAILS_MAP["monk-07"].callouts,
    specs: [
      { label: "Upper Leather", value: `100% Full-Grain Tuscan Calfskin — ${item.subtitle || "Hand-Burnished"}` },
      { label: "Construction", value: "Goodyear Welted, 160-step artisan bench assembly" },
      { label: "Midsole & Fill", value: "Natural granulated cork layer with tempered steel shank" },
      { label: "Outsole", value: "Oak-bark tanned leather, closed-channel lock-stitched" },
      { label: "Lining", value: "Natural vegetable-tanned calfskin, breathable and moisture-wicking" },
      { label: "Origin", value: "Handcrafted in Marche, Italy • 120 hours total craft time" },
    ],
    materialsCopy: PRODUCT_DETAILS_MAP["monk-07"].materialsCopy,
    constructionCopy: PRODUCT_DETAILS_MAP["monk-07"].constructionCopy,
    fitCareCopy: PRODUCT_DETAILS_MAP["monk-07"].fitCareCopy,
  };
}

const TABS = ["SPECIFICATIONS", "MATERIALS", "CONSTRUCTION", "FIT & CARE"];

export default function ProductDetailView({ product, onClose, onAddItem }) {
  const [activeThumb, setActiveThumb] = useState(0);
  const [activeTab, setActiveTab] = useState("SPECIFICATIONS");
  const [activeCallout, setActiveCallout] = useState("hardware");
  const [is360, setIs360] = useState(false);

  useEffect(() => {
    if (!product) return undefined;
    setActiveThumb(0);
    setActiveTab("SPECIFICATIONS");
    setIs360(false);
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  const currentCallout = product?.callouts?.find((c) => c.id === activeCallout) || product?.callouts?.[0];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-view-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 96,
            background: "#000000",
            color: "#f5ead6",
            overflowY: "auto",
          }}
        >
          {/* Persistent Sub-Header Breadcrumb Bar */}
          <div
            style={{
              position: "sticky",
              top: 0,
              zIndex: 10,
              background: "rgba(5, 5, 6, 0.94)",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid rgba(197, 160, 89, 0.22)",
              paddingBlock: "0.95rem",
            }}
          >
            <div
              className="container"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <button
                type="button"
                onClick={onClose}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  border: 0,
                  background: "transparent",
                  padding: 0,
                  color: "#e4be7e",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "0.72rem",
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                }}
              >
                <ArrowLeft size={14} />
                <span>RETURN TO COLLECTION</span>
              </button>

              <span
                style={{
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "0.68rem",
                  letterSpacing: "0.16em",
                  color: "#a69f95",
                }}
              >
                POPULAR PRODUCTS &nbsp;/&nbsp; {product.title} &nbsp;/&nbsp; DETAILS &amp; SPECIFICATIONS
              </span>
            </div>
          </div>

          {/* Main Split Two-Column Grid inside 1px Champagne-Gold Bounding Border */}
          <div className="container" style={{ paddingBlock: "clamp(1.75rem, 1.2rem + 2vw, 3rem)" }}>
            <div
              style={{
                border: "1px solid rgba(197, 160, 89, 0.35)",
                borderRadius: "0.65rem",
                background: "linear-gradient(180deg, #09090b 0%, #050506 100%)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 24rem), 1fr))",
              }}
            >
              {/* LEFT COLUMN: Anatomical Product Visualizer */}
              <div
                style={{
                  padding: "clamp(1.5rem, 1rem + 2vw, 2.5rem)",
                  borderRight: "1px solid rgba(197, 160, 89, 0.18)",
                  display: "grid",
                  gap: "1.5rem",
                  alignContent: "space-between",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    borderRadius: "0.55rem",
                    overflow: "hidden",
                    background: "radial-gradient(circle at 50% 48%, rgba(197, 130, 55, 0.2), #050506 74%)",
                    border: "1px solid rgba(197, 160, 89, 0.2)",
                    aspectRatio: "4 / 3",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <img
                    src={product.thumbs[activeThumb]?.src || product.heroImage}
                    alt={product.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transform: is360 ? "scaleX(-1) scale(1.04)" : "scale(1)",
                      transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />

                  {/* Anatomical Crosshair Hotspots */}
                  {activeThumb === 0 &&
                    product.callouts.map((c) => {
                      const active = c.id === activeCallout;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setActiveCallout(c.id)}
                          aria-label={c.title}
                          style={{
                            position: "absolute",
                            left: `${c.x}%`,
                            top: `${c.y}%`,
                            transform: "translate(-50%, -50%)",
                            inlineSize: "1.65rem",
                            blockSize: "1.65rem",
                            borderRadius: "50%",
                            border: active ? "1.5px solid #f0d5a4" : "1px solid rgba(197, 160, 89, 0.65)",
                            background: active ? "rgba(197, 160, 89, 0.32)" : "rgba(10, 10, 12, 0.8)",
                            color: "#f5ead6",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            display: "grid",
                            placeItems: "center",
                            cursor: "pointer",
                            boxShadow: active ? "0 0 14px rgba(240, 213, 164, 0.65)" : "none",
                          }}
                        >
                          +
                        </button>
                      );
                    })}
                </div>

                {/* Active Callout Readout */}
                {currentCallout && (
                  <div
                    style={{
                      padding: "0.85rem 1rem",
                      borderRadius: "0.45rem",
                      border: "1px solid rgba(197, 160, 89, 0.25)",
                      background: "rgba(14, 14, 16, 0.8)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "1rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <span style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.7rem", letterSpacing: "0.14em", color: "#e4be7e" }}>
                      [+] {currentCallout.title}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "#cbc4b9" }}>{currentCallout.desc}</span>
                  </div>
                )}

                {/* 3 Macro Detail Thumbnails */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
                  {product.thumbs.map((th, idx) => (
                    <button
                      key={th.label}
                      type="button"
                      onClick={() => setActiveThumb(idx)}
                      style={{
                        padding: 0,
                        borderRadius: "0.4rem",
                        overflow: "hidden",
                        border: idx === activeThumb ? "1.5px solid #c5a059" : "1px solid rgba(255, 255, 255, 0.14)",
                        background: "#070708",
                        cursor: "pointer",
                        opacity: idx === activeThumb ? 1 : 0.68,
                      }}
                      title={th.label}
                    >
                      <img src={th.src} alt={th.label} style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN: Technical Specifications & Acquisition Panel */}
              <div style={{ padding: "clamp(1.5rem, 1rem + 2vw, 2.5rem)", display: "grid", gap: "1.35rem", alignContent: "start" }}>
                <span
                  style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: "0.68rem",
                    letterSpacing: "0.2em",
                    color: "#c5a059",
                  }}
                >
                  ARTISAN EDITION // DETAILS &amp; MATERIAL SPECIFICATIONS
                </span>

                <h1
                  id="detail-view-title"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(1.9rem, 1.35rem + 2vw, 2.9rem)",
                    lineHeight: 1.06,
                    color: "#f5ead6",
                  }}
                >
                  {product.title}
                </h1>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.25rem" }}>
                  <span style={{ fontSize: "1.65rem", fontWeight: 700, color: "#f5ead6" }}>
                    ${product.priceUsd} USD
                  </span>
                  <button
                    type="button"
                    className="aurelius-cta"
                    onClick={() => {
                      onAddItem({
                        id: `detail-${product.id}`,
                        title: product.title,
                        variant: product.subtitle,
                        price: product.priceUsd,
                        image: product.heroImage,
                      });
                      onClose();
                    }}
                  >
                    ADD TO COLLECTION →
                  </button>
                </div>

                {/* Section Navigation Tabs */}
                <div
                  role="tablist"
                  aria-label="Specification categories"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "1rem",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                    paddingBottom: "0.55rem",
                  }}
                >
                  {TABS.map((tab) => {
                    const active = tab === activeTab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab)}
                        style={{
                          border: 0,
                          background: "transparent",
                          padding: "0.25rem 0",
                          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                          fontSize: "0.68rem",
                          letterSpacing: "0.14em",
                          color: active ? "#f0d5a4" : "#8f887f",
                          borderBottom: active ? "1.5px solid #c5a059" : "1.5px solid transparent",
                          cursor: "pointer",
                        }}
                      >
                        [ {tab} ]
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panel Content */}
                {activeTab === "SPECIFICATIONS" && (
                  <dl style={{ margin: 0, display: "grid", gap: "0.55rem" }}>
                    {product.specs.map((sp) => (
                      <div
                        key={sp.label}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "8.5rem 1fr",
                          gap: "0.75rem",
                          paddingBottom: "0.5rem",
                          borderBottom: "1px solid rgba(197, 160, 89, 0.14)",
                          fontSize: "0.8rem",
                        }}
                      >
                        <dt style={{ color: "#c5a059", fontWeight: 600 }}>{sp.label}</dt>
                        <dd style={{ margin: 0, color: "#dcd5cb" }}>{sp.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {activeTab === "MATERIALS" && (
                  <p style={{ margin: 0, fontSize: "0.92rem", color: "#dcd5cb", lineHeight: 1.7 }}>
                    {product.materialsCopy}
                  </p>
                )}

                {activeTab === "CONSTRUCTION" && (
                  <p style={{ margin: 0, fontSize: "0.92rem", color: "#dcd5cb", lineHeight: 1.7 }}>
                    {product.constructionCopy}
                  </p>
                )}

                {activeTab === "FIT & CARE" && (
                  <p style={{ margin: 0, fontSize: "0.92rem", color: "#dcd5cb", lineHeight: 1.7 }}>
                    {product.fitCareCopy}
                  </p>
                )}

                <p
                  style={{
                    margin: 0,
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: "0.64rem",
                    letterSpacing: "0.14em",
                    color: "#c5a059",
                  }}
                >
                  • LIFETIME RESOLABLE • ETHICALLY SOURCED • LIMITED BATCH NO. 047 / 250
                </p>

                {/* Footer Navigation Bar inside Panel */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <button
                    type="button"
                    onClick={onClose}
                    style={{
                      border: 0,
                      background: "transparent",
                      padding: 0,
                      color: "#e4be7e",
                      fontFamily: "ui-monospace, monospace",
                      fontSize: "0.68rem",
                      letterSpacing: "0.12em",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                    ← BACK TO COLLECTION CAROUSEL
                  </button>

                  <button
                    type="button"
                    onClick={() => setIs360((v) => !v)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      border: 0,
                      background: "transparent",
                      padding: 0,
                      color: "#e4be7e",
                      fontFamily: "ui-monospace, monospace",
                      fontSize: "0.68rem",
                      letterSpacing: "0.12em",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                    <RotateCw size={12} />
                    <span>VIEW 360° INTERACTIVE VIEW</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
