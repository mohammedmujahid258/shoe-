import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 120;

function frameUrl(index) {
  const num = String(index + 1).padStart(4, "0");
  return `/frames/frame_${num}.webp`;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function bandOpacity(progress, start, end) {
  const fade = 0.07;
  if (progress < start - fade || progress > end + fade) return 0;
  if (progress < start) return clamp((progress - (start - fade)) / fade, 0, 1);
  if (progress > end) return clamp(((end + fade) - progress) / fade, 0, 1);
  return 1;
}

export default function Hero() {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const slide1Ref = useRef(null);
  const slide2Ref = useRef(null);
  const slide3Ref = useRef(null);
  const cueRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !stage || !canvas) return undefined;

    const ctx2d = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx2d) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames = new Array(TOTAL_FRAMES);
    let lastDrawnFrame = -1;
    let targetProgress = 0;
    let smoothProgress = 0;
    let rafId = 0;
    let disposed = false;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = stage.clientWidth || window.innerWidth;
      const height = stage.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx2d.imageSmoothingEnabled = true;
      ctx2d.imageSmoothingQuality = "high";
      lastDrawnFrame = -1;
    };

    const drawCoverFrame = (frameIndex) => {
      let img = frames[frameIndex];
      if (!img) {
        // Fallback to nearest loaded frame so there is never a blank flash
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          if (frameIndex - offset >= 0 && frames[frameIndex - offset]) {
            img = frames[frameIndex - offset];
            break;
          }
          if (frameIndex + offset < TOTAL_FRAMES && frames[frameIndex + offset]) {
            img = frames[frameIndex + offset];
            break;
          }
        }
      }
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx2d.drawImage(img, dx, dy, dw, dh);
      lastDrawnFrame = frameIndex;
    };

    const updateDOMOverlays = (p) => {
      const op1 = p <= 0.01 ? 1 : bandOpacity(p, 0, 0.28);
      const op2 = bandOpacity(p, 0.35, 0.63);
      const op3 = p >= 0.99 ? 1 : bandOpacity(p, 0.7, 1.0);
      const cueOp = clamp(1 - p * 16, 0, 1);

      if (slide1Ref.current) {
        slide1Ref.current.style.opacity = String(op1);
        slide1Ref.current.style.pointerEvents = op1 > 0.2 ? "auto" : "none";
      }
      if (slide2Ref.current) {
        slide2Ref.current.style.opacity = String(op2);
        slide2Ref.current.style.pointerEvents = op2 > 0.2 ? "auto" : "none";
      }
      if (slide3Ref.current) {
        slide3Ref.current.style.opacity = String(op3);
        slide3Ref.current.style.pointerEvents = op3 > 0.2 ? "auto" : "none";
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = String(cueOp);
        cueRef.current.style.pointerEvents = cueOp > 0.1 ? "auto" : "none";
      }

      const exitFactor = clamp((p - 0.8) / 0.2, 0, 1);
      const stageScale = 1 - exitFactor * 0.06;
      const stageOpacity = 1 - exitFactor * 0.7;
      stage.style.transform = `scale(${stageScale})`;
      stage.style.opacity = String(stageOpacity);
    };

    // Load frame 0 immediately, then preload remaining frames cleanly
    const loadFrame = (idx) => {
      const img = new Image();
      img.decoding = "async";
      img.src = frameUrl(idx);
      img.onload = () => {
        if (disposed) return;
        frames[idx] = img;
        if (idx === 0 && lastDrawnFrame === -1) {
          drawCoverFrame(0);
        }
      };
    };

    resizeCanvas();
    loadFrame(0);
    if (!prefersReduced) {
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        loadFrame(i);
      }
    }

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        targetProgress = self.progress;
      },
    });

    const tick = () => {
      if (disposed) return;

      if (prefersReduced) {
        if (lastDrawnFrame !== 0) drawCoverFrame(0);
        updateDOMOverlays(targetProgress);
      } else {
        const diff = targetProgress - smoothProgress;
        if (Math.abs(diff) > 0.0005) {
          smoothProgress += diff * 0.18;
        } else {
          smoothProgress = targetProgress;
        }

        const frameIdx = clamp(Math.round(smoothProgress * (TOTAL_FRAMES - 1)), 0, TOTAL_FRAMES - 1);
        if (frameIdx !== lastDrawnFrame) {
          drawCoverFrame(frameIdx);
        }
        updateDOMOverlays(smoothProgress);
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resizeCanvas, { passive: true });
    updateDOMOverlays(0);
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      st.kill();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <section ref={wrapperRef} id="hero" className="hero-scrub-wrapper" aria-label="The Kensington Oxford Hero">
      <div ref={stageRef} className="hero-sticky-stage">
        <canvas
          ref={canvasRef}
          id="hero-canvas"
          className="hero-canvas"
          aria-label="VALOR dark brown Oxford shoe commercial sequence"
        />

        <div className="hero-radial-vignette" aria-hidden="true" />

        {/* Synchronized Editorial Overlays (Zero-rerender DOM updates) */}
        <div className="hero-overlays">
          <div ref={slide1Ref} className="hero-overlay-slide">
            <span className="hero-kicker">PAGE 01 / 06 • THE SIGNATURE OXFORD</span>
            <h1 className="hero-scrub-title">THE KENSINGTON OXFORD</h1>
            <p className="hero-scrub-sub">Hand-burnished full-grain calfskin.</p>
          </div>

          <div ref={slide2Ref} className="hero-overlay-slide" style={{ opacity: 0, pointerEvents: "none" }}>
            <span className="hero-kicker">BENCH-GRADE CONSTRUCTION</span>
            <h2 className="hero-scrub-title">GOODYEAR WELTED</h2>
            <p className="hero-scrub-sub">Engineered for decades, resoleable for life.</p>
          </div>

          <div ref={slide3Ref} className="hero-overlay-slide" style={{ opacity: 0, pointerEvents: "none" }}>
            <span className="hero-kicker">DISCOVER THE ARCHITECTURE</span>
            <h2 className="hero-scrub-title">STEP INTO HERITAGE</h2>
            <a href="#anatomy" className="btn-brass-hero">
              <span>EXPLORE ANATOMY</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        {/* Bottom Scroll Indicator (fades out after scrolling starts) */}
        <a ref={cueRef} href="#anatomy" className="scroll-inspect-cue" aria-label="Scroll to inspect">
          <span className="inspect-dot" aria-hidden="true" />
          <span>SCROLL TO INSPECT</span>
        </a>
      </div>
    </section>
  );
}
