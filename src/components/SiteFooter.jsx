import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LINKS = [
  { label: "HOME", action: "home" },
  { label: "COLLECTION", action: "collection" },
  { label: "ABOUT", action: "about" },
];

export default function SiteFooter({ onNavigateHome, onNavigateCollection, onNavigateAbout }) {
  const footerRef = useRef(null);
  const giantWordRef = useRef(null);
  const cursorLightRef = useRef(null);
  const bgImgRef = useRef(null);
  const [hasFooterImg, setHasFooterImg] = useState(true);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced && giantWordRef.current) {
        gsap.fromTo(
          giantWordRef.current,
          { y: 48, opacity: 0.06, letterSpacing: "0.42em" },
          {
            y: 0,
            opacity: 1,
            letterSpacing: "0.26em",
            ease: "power3.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 85%",
              end: "top 25%",
              scrub: 0.85,
            },
          }
        );
      }
    }, footerRef);

    const onMouseMove = (e) => {
      if (prefersReduced || window.innerWidth < 768) return;
      const rect = footer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const nx = (x / rect.width) - 0.5;
      const ny = (y / rect.height) - 0.5;

      if (cursorLightRef.current) {
        cursorLightRef.current.style.background = `radial-gradient(circle 420px at ${x}px ${y}px, rgba(201, 167, 106, 0.12), transparent 70%)`;
      }
      if (bgImgRef.current) {
        gsap.to(bgImgRef.current, {
          x: nx * -16,
          y: ny * -10,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    footer.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      footer.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  const handleNav = (e, action) => {
    e.preventDefault();
    if (action === "home") onNavigateHome?.();
    else if (action === "collection") onNavigateCollection?.();
    else if (action === "about") onNavigateAbout?.();
  };

  return (
    <footer ref={footerRef} className="vf-root" aria-label="VALOR — The Final Signature">
      {/* Mouse-Responsive Champagne-Gold Studio Light */}
      <div ref={cursorLightRef} className="vf-cursor-light" aria-hidden="true" />
      <div className="vf-scrim" aria-hidden="true" />

      <div className="vf-inner">
        <div className="vf-top-row">
          <div className="vf-statement">
            <p className="v-kicker">THE FINAL SIGNATURE</p>
            <h2 className="vf-headline">
              MADE FOR THOSE
              <br />
              WHO MOVE <em>DIFFERENTLY.</em>
            </h2>
            <p className="vf-subline">Timeless footwear. Unmistakable presence.</p>
          </div>

          <nav className="vf-nav" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.action === "about" ? "/about" : link.action === "collection" ? "/#collection" : "/"}
                className="vf-nav-link"
                onClick={(e) => handleNav(e, link.action)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Giant Edge-to-Edge Brand Typography */}
        <div className="vf-giant-wrap" aria-hidden="true">
          <span ref={giantWordRef} className="vf-giant-word">
            VALOR
          </span>
        </div>

        {/* Final Copyright Strip */}
        <div className="vf-bottom-strip">
          <p className="vf-copyright">© 2027 VALOR — ALL RIGHTS RESERVED.</p>
          <button
            type="button"
            className="vf-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={13} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
