import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const dismiss = () => setTimeout(() => setVisible(false), 650);
    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
    }
    const fallback = setTimeout(() => setVisible(false), 1800);
    return () => {
      window.removeEventListener("load", dismiss);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loading-screen"
          className="loading-screen"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="loading-inner"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg className="valor-emblem" viewBox="0 0 64 56" width="56" height="49" fill="none" aria-hidden="true">
              <path d="M6 6L32 50L58 6" stroke="url(#gold-grad)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M17 6L32 32L47 6" stroke="url(#gold-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
              <defs>
                <linearGradient id="gold-grad" x1="6" y1="6" x2="58" y2="50" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f3d8a3" />
                  <stop offset="0.5" stopColor="#d4af72" />
                  <stop offset="1" stopColor="#9b7843" />
                </linearGradient>
              </defs>
            </svg>
            <p className="loading-brand">VALOR</p>
            <p className="loading-tagline">STEP UP IN STYLE</p>
            <div className="loading-track">
              <motion.div
                className="loading-bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left center", width: "100%", animation: "none" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
