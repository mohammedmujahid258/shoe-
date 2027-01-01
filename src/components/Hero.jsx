import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = {
  loafer: {
    id: "loafer",
    stages: [
      {
        num: "01",
        kicker: "STAGE 01 // LOAFER HERO",
        title: "THE ART OF",
        accent: "REFINED FORM.",
        copy: "Quiet confidence. Crafted in every detail.",
      },
      {
        num: "02",
        kicker: "STAGE 02 // SHOE MOVEMENT",
        title: "Sculpted",
        accent: "Silhouette.",
        copy: "Sleek Italian loafer proportions rotating smoothly through studio light.",
      },
      {
        num: "03",
        kicker: "STAGE 03 // LEATHER DETAILS",
        title: "Full-Grain",
        accent: "Tuscan Hide.",
        copy: "Open-pore calfskin leather selected from center cuts for natural depth and supple grain.",
      },
      {
        num: "04",
        kicker: "STAGE 04 // STITCHING",
        title: "Apron &",
        accent: "Penny Strap.",
        copy: "Precisely hand-sewn moccasin apron stitching paired with the signature saddle strap.",
      },
      {
        num: "05",
        kicker: "STAGE 05 // SOLE CONSTRUCTION",
        title: "Stacked Heel",
        accent: "& Outsole.",
        copy: "Sculpted heel counter, backstay seam, and balanced sole engineered for enduring stride.",
      },
      {
        num: "06",
        kicker: "STAGE 06 // COMPLETE REVEAL",
        title: "Built for",
        accent: "Generations.",
        copy: "The complete formal loafer—timeless form, finished by hand.",
      },
    ],
    colours: {
      brown: {
        id: "brown",
        label: "Brown",
        swatch: "#5a2d14",
        canvasBg: "#0b0807",
        subtitle: "Chocolate Calfskin • The Penny Loafer",
        frames: [
          "/images/sequence/brown-loafer/stage-01.jpg",
          "/images/sequence/brown-loafer/stage-02.jpg",
          "/images/leather/brown/step-03.jpg",
          "/images/leather/brown/step-06.jpg",
          "/images/sequence/brown-loafer/stage-05.jpg",
          "/images/sequence/brown-loafer/stage-06.jpg",
        ],
      },
      black: {
        id: "black",
        label: "Black",
        swatch: "#141416",
        canvasBg: "#14161a",
        subtitle: "Jet-Black Calfskin • The Penny Loafer",
        frames: [
          "/images/sequence/black/seq-01.jpg",
          "/images/sequence/black/seq-03.jpg",
          "/images/leather/black/step-03.jpg",
          "/images/sequence/black/seq-05.jpg",
          "/images/sequence/black/seq-07.jpg",
          "/images/sequence/black/seq-08.jpg",
        ],
      },
      burgundy: {
        id: "burgundy",
        label: "Burgundy",
        swatch: "#4f141d",
        canvasBg: "#0d0708",
        subtitle: "Deep Oxblood Calfskin • The Penny Loafer",
        frames: Array.from({ length: 6 }, (_, i) => `/images/sequence/burgundy/seq-0${i + 1}.jpg`),
      },
    },
  },
  formal: {
    id: "formal",
    stages: [
      {
        num: "01",
        kicker: "STAGE 01 // FORMAL HERO",
        title: "THE ART OF",
        accent: "REFINED FORM.",
        copy: "Quiet confidence. Crafted in every detail.",
      },
      {
        num: "02",
        kicker: "STAGE 02 // SILHOUETTE",
        title: "Architectural",
        accent: "Profile.",
        copy: "Chiselled waist and almond cap-toe rotating smoothly through warm studio light.",
      },
      {
        num: "03",
        kicker: "STAGE 03 // LEATHER UPPER",
        title: "Tuscan",
        accent: "Calfskin.",
        copy: "Burnished full-grain calfskin pores with hand-applied patina and twin-row cap-toe seam.",
      },
      {
        num: "04",
        kicker: "STAGE 04 // STITCHING & LACING",
        title: "Five-Eyelet",
        accent: "Bar Lacing.",
        copy: "Closed-quarter formal lacing with waxed cotton cords and precision vamp stitching.",
      },
      {
        num: "05",
        kicker: "STAGE 05 // SOLE & HEEL",
        title: "Goodyear",
        accent: "Welted.",
        copy: "360° stitched leather welt, stacked heel construction, and oak-bark outsole.",
      },
      {
        num: "06",
        kicker: "STAGE 06 // COMPLETE REVEAL",
        title: "The Oxford",
        accent: "N° 01.",
        copy: "Handcrafted in Marche, Italy—formal elegance built to be resoled for decades.",
      },
    ],
    colours: {
      brown: {
        id: "brown",
        label: "Brown",
        swatch: "#5a2d14",
        canvasBg: "#070606",
        subtitle: "Chocolate Calfskin • The Formal Oxford N° 01",
        frames: [
          "/images/sequence/brown/seq-01.jpg",
          "/images/sequence/brown/seq-03.jpg",
          "/images/sequence/brown/seq-06.jpg",
          "/images/sequence/brown/seq-05.jpg",
          "/images/sequence/brown/seq-07.jpg",
          "/images/sequence/brown/seq-08.jpg",
        ],
      },
      black: {
        id: "black",
        label: "Black",
        swatch: "#141416",
        canvasBg: "#14161a",
        subtitle: "Jet-Black Calfskin • The Formal Oxford N° 03",
        frames: [
          "/images/sequence/black-formal/stage-01.jpg",
          "/images/sequence/black-formal/stage-02.jpg",
          "/images/sequence/black-formal/stage-03.jpg",
          "/images/sequence/black-formal/stage-04.jpg",
          "/images/sequence/black-formal/stage-05.jpg",
          "/images/sequence/black-formal/stage-06.jpg",
        ],
      },
      burgundy: {
        id: "burgundy",
        label: "Burgundy",
        swatch: "#4f141d",
        canvasBg: "#0d0708",
        subtitle: "Deep Oxblood Calfskin • The Formal Oxford N° 02",
        frames: [
          "/images/sequence/burgundy-formal/stage-01.jpg",
          "/images/sequence/burgundy-formal/stage-02.jpg",
          "/images/sequence/burgundy-formal/stage-03.jpg",
          "/images/sequence/burgundy-formal/stage-04.jpg",
          "/images/sequence/burgundy-formal/stage-05.jpg",
          "/images/sequence/burgundy-formal/stage-06.jpg",
        ],
      },
    },
  },
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function Hero({
  selectedCategory = "loafer",
  selectedColour = "brown",
  onSelectColour,
}) {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const backdropRef = useRef(null);
  const shadowRef = useRef(null);
  const heroOverlayRef = useRef(null);
  const heroKickerRef = useRef(null);
  const craftOverlayRef = useRef(null);
  const craftKickerRef = useRef(null);
  const craftTitleRef = useRef(null);
  const craftAccentRef = useRef(null);
  const craftCopyRef = useRef(null);
  const cueTextRef = useRef(null);
  const railRef = useRef(null);
  const pillRefs = useRef([]);

  const [missingNotice, setMissingNotice] = useState(null);

  const animRef = useRef({
    category: selectedCategory,
    colour: selectedColour,
    targetP: 0,
    smoothP: 0,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    isMobile: false,
    needsDraw: true,
    sequences: {},
    scheduleDraw: null,
    syncText: null,
  });

  useEffect(() => {
    const colCfg = COLLECTIONS[selectedCategory];
    const safeColour = colCfg.colours[selectedColour] ? selectedColour : Object.keys(colCfg.colours)[0];
    animRef.current.category = selectedCategory;
    animRef.current.colour = safeColour;
    animRef.current.needsDraw = true;

    const seqKey = `${selectedCategory}:${safeColour}`;
    const seq = animRef.current.sequences[seqKey];
    setMissingNotice(seq?.failed.every(Boolean) ? seqKey : null);
    animRef.current.syncText?.(true);
    animRef.current.scheduleDraw?.();
  }, [selectedCategory, selectedColour]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !stage || !canvas) return undefined;

    const ctx2d = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx2d) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = 6;
    const state = animRef.current;
    state.isMobile = window.innerWidth < 768;

    let disposed = false;
    let rafId = 0;
    let lastStageIdx = -1;
    let lastCat = "";

    const syncTextImperative = (force = false) => {
      const p = state.smoothP;
      const stages = COLLECTIONS[state.category].stages;

      if (heroOverlayRef.current) {
        const heroOp = prefersReduced ? 1 : Math.max(0, Math.min(1, 1 - p * 5.2));
        heroOverlayRef.current.style.opacity = String(heroOp);
        heroOverlayRef.current.style.transform = `translate3d(0, ${-p * 65}px, 0)`;
        heroOverlayRef.current.style.pointerEvents = heroOp > 0.15 ? "auto" : "none";
      }
      if (heroKickerRef.current) {
        heroKickerRef.current.textContent = stages[0].kicker;
      }

      if (craftOverlayRef.current) {
        const craftOp = prefersReduced ? 0 : Math.max(0, Math.min(1, (p - 0.12) * 5.5));
        craftOverlayRef.current.style.opacity = String(craftOp);
      }

      const idx = Math.min(total - 1, Math.max(0, Math.round(p * (total - 1))));
      if (force || idx !== lastStageIdx || state.category !== lastCat) {
        lastStageIdx = idx;
        lastCat = state.category;
        const st = stages[idx];
        if (craftKickerRef.current) craftKickerRef.current.textContent = st.kicker;
        if (craftTitleRef.current) craftTitleRef.current.textContent = st.title;
        if (craftAccentRef.current) craftAccentRef.current.textContent = st.accent;
        if (craftCopyRef.current) craftCopyRef.current.textContent = st.copy;
        if (cueTextRef.current) cueTextRef.current.textContent = `Stage • 0${idx + 1} / 0${total}`;
        pillRefs.current.forEach((btn, i) => {
          if (!btn) return;
          const active = i === idx;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", active ? "true" : "false");
        });
      }
    };
    state.syncText = syncTextImperative;

    const resizeCanvas = () => {
      state.isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = stage.clientWidth || window.innerWidth;
      const h = stage.clientHeight || window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx2d.imageSmoothingEnabled = true;
      ctx2d.imageSmoothingQuality = "high";
      state.needsDraw = true;
      scheduleDraw();
    };

    const findReadyFrame = (seq, idx) => {
      if (!seq) return null;
      if (seq.ready[idx]) return seq.images[idx];
      for (let d = 1; d < total; d++) {
        if (idx - d >= 0 && seq.ready[idx - d]) return seq.images[idx - d];
        if (idx + d < total && seq.ready[idx + d]) return seq.images[idx + d];
      }
      return null;
    };

    const drawCover = (img, offsetX, offsetY, scale, alpha) => {
      if (!img || !img.naturalWidth) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const s = Math.max(cw / iw, ch / ih) * scale;
      const dw = iw * s;
      const dh = ih * s;
      const dx = (cw - dw) * 0.5 + offsetX * cw;
      const dy = (ch - dh) * (state.isMobile ? 0.44 : 0.5) + offsetY * ch;

      ctx2d.globalAlpha = alpha;
      ctx2d.drawImage(img, dx, dy, dw, dh);
    };

    const tick = () => {
      rafId = 0;
      if (disposed) return;

      const mxDiff = state.targetMouseX - state.mouseX;
      const myDiff = state.targetMouseY - state.mouseY;

      state.smoothP = state.targetP;
      state.mouseX += mxDiff * 0.14;
      state.mouseY += myDiff * 0.14;

      const p = state.smoothP;
      const seqKey = `${state.category}:${state.colour}`;
      const activeSeq = state.sequences[seqKey];
      const seqTotal = activeSeq?.images.length || total;
      const frameIndex = Math.min(seqTotal - 1, Math.max(0, Math.round(p * (seqTotal - 1))));

      ctx2d.globalAlpha = 1;
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);

      const currentImg = findReadyFrame(activeSeq, frameIndex);
      const mx = state.mouseX * 0.008;
      const my = state.mouseY * 0.006;

      // Maintain consistent shoe position & scale while immediately switching angles per scroll
      if (currentImg) drawCover(currentImg, mx, my, 1, 1);
      ctx2d.globalAlpha = 1;

      if (shadowRef.current) {
        shadowRef.current.style.transform = "translate3d(0, 0, 0) scale(1)";
      }
      if (backdropRef.current) {
        backdropRef.current.style.transform = `translate3d(${-state.mouseX * 7}px, ${state.mouseY * -5}px, 0)`;
      }
      if (railRef.current) {
        railRef.current.style.transform = `scaleY(${Math.max(0.05, p)})`;
      }

      syncTextImperative(false);

      if (
        Math.abs(mxDiff) > 0.002 ||
        Math.abs(myDiff) > 0.002 ||
        state.needsDraw
      ) {
        state.needsDraw = false;
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleDraw = () => {
      if (!rafId && !disposed) {
        rafId = requestAnimationFrame(tick);
      }
    };
    state.scheduleDraw = scheduleDraw;

    // Preload all collections & colours
    Object.entries(COLLECTIONS).forEach(([catKey, catObj]) => {
      Object.entries(catObj.colours).forEach(([colKey, colObj]) => {
        const seqKey = `${catKey}:${colKey}`;
        const seq = {
          images: [],
          ready: new Array(colObj.frames.length).fill(false),
          failed: new Array(colObj.frames.length).fill(false),
        };
        state.sequences[seqKey] = seq;

        colObj.frames.forEach((src, i) => {
          const img = new Image();
          img.decoding = "async";
          img.src = src;
          seq.images[i] = img;
          const onReady = () => {
            if (disposed) return;
            seq.ready[i] = true;
            seq.failed[i] = false;
            if (`${state.category}:${state.colour}` === seqKey) {
              setMissingNotice((prev) => (prev === seqKey ? null : prev));
              state.needsDraw = true;
              scheduleDraw();
            }
          };
          const onError = () => {
            if (disposed) return;
            seq.failed[i] = true;
            if (`${state.category}:${state.colour}` === seqKey && seq.failed.every(Boolean)) {
              setMissingNotice(seqKey);
            }
          };
          img.onerror = onError;
          if (img.decode) {
            img.decode().then(onReady).catch(() => {
              img.onload = onReady;
            });
          } else {
            img.onload = onReady;
          }
        });
      });
    });

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(stage);

    const onMouseMove = (e) => {
      if (prefersReduced || state.isMobile) return;
      state.targetMouseX = (e.clientX / window.innerWidth - 0.5) * -1.2;
      state.targetMouseY = (e.clientY / window.innerHeight - 0.5) * -0.9;
      scheduleDraw();
    };
    const onMouseLeave = () => {
      state.targetMouseX = 0;
      state.targetMouseY = 0;
      scheduleDraw();
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    wrapper.addEventListener("mouseleave", onMouseLeave);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.from(canvas, { opacity: 0, duration: 1.0, ease: "power2.out" });

        const setupScroll = (scrollDistance) => {
          ScrollTrigger.create({
            trigger: wrapper,
            start: "top top",
            end: `+=${scrollDistance}`,
            pin: stage,
            scrub: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              state.targetP = self.progress;
              state.smoothP = self.progress;
              state.needsDraw = true;
              scheduleDraw();
            },
          });
        };

        mm.add("(min-width: 768px)", () => setupScroll(650));
        mm.add("(max-width: 767px)", () => setupScroll(500));
      }
    }, wrapperRef);

    scheduleDraw();

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      wrapper.removeEventListener("mouseleave", onMouseLeave);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const activeCollection = COLLECTIONS[selectedCategory];
  const safeColour = activeCollection.colours[selectedColour]
    ? selectedColour
    : Object.keys(activeCollection.colours)[0];
  const activeColourObj = activeCollection.colours[safeColour];

  const jumpToStage = (idx) => {
    const st = ScrollTrigger.getAll().find((t) => t.pin === stageRef.current);
    if (!st) return;
    const ratio = idx / (activeCollection.stages.length - 1);
    window.scrollTo({ top: st.start + (st.end - st.start) * ratio, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className="v-hero-track-gsap"
      aria-label="VALOR — Interactive Loafer & Formal Shoe Experience"
    >
      <div ref={stageRef} className="v-hero-sticky">
        <div
          ref={backdropRef}
          className={`v-hero-backdrop is-${safeColour}-mode`}
          aria-hidden="true"
        />
        <div ref={shadowRef} className="v-floor-shadow" aria-hidden="true" />

        <canvas ref={canvasRef} className="v-seq-canvas" />

        <div
          className={`v-hero-scrim${safeColour === "black" ? " is-black-mode" : ""}`}
          aria-hidden="true"
        />

        {missingNotice && (
          <div className="v-asset-notice" role="status">
            <strong>{activeColourObj?.label} Sequence Missing</strong>
            <p style={{ margin: "0.35rem 0 0" }}>
              Expected files not found at <code>/images/sequence/{safeColour}/seq-01.jpg</code>{" "}
              through <code>seq-06.jpg</code>.
            </p>
          </div>
        )}

        <div className="v-hero-foreground">
          <div className="v-hero-copy" style={{ position: "relative", minBlockSize: "15rem" }}>
            <div ref={heroOverlayRef} className="v-scene-block">
              <p ref={heroKickerRef} className="v-kicker">
                {activeCollection.stages[0].kicker}
              </p>
              <h1 className="v-headline">
                {activeCollection.stages[0].title}
                <br />
                <em>{activeCollection.stages[0].accent}</em>
              </h1>
              <p className="v-subcopy">{activeCollection.stages[0].copy}</p>
            </div>

            <div
              ref={craftOverlayRef}
              className="v-scene-block"
              style={{ position: "absolute", insetBlockStart: 0, insetInlineStart: 0, opacity: 0 }}
            >
              <p ref={craftKickerRef} className="v-kicker">
                {activeCollection.stages[1].kicker}
              </p>
              <h2 className="v-headline">
                <span ref={craftTitleRef}>{activeCollection.stages[1].title}</span>
                <br />
                <em ref={craftAccentRef}>{activeCollection.stages[1].accent}</em>
              </h2>
              <p ref={craftCopyRef} className="v-subcopy">
                {activeCollection.stages[1].copy}
              </p>
            </div>

            <div style={{ display: "grid", gap: "0.55rem", justifyItems: "start", marginTop: "0.35rem" }}>
              <div className="v-colour-bar" role="radiogroup" aria-label="Select shoe colour">
                {Object.values(activeCollection.colours).map((col) => {
                  const isActive = col.id === safeColour;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => onSelectColour?.(col.id)}
                      className={`v-colour-btn${isActive ? " is-active" : ""}`}
                    >
                      <span
                        className="v-colour-swatch"
                        style={{ backgroundColor: col.swatch }}
                        aria-hidden="true"
                      />
                      <span>{col.label}</span>
                    </button>
                  );
                })}
              </div>
              <span className="v-price-note">{activeColourObj.subtitle}</span>
            </div>
          </div>

          <div className="v-hero-footer">
            <div className="v-scene-nav" role="tablist" aria-label="6-stage shoe experience">
              {activeCollection.stages.map((st, idx) => (
                <button
                  key={st.num}
                  ref={(el) => {
                    pillRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={idx === 0}
                  className={`v-scene-pill${idx === 0 ? " is-active" : ""}`}
                  onClick={() => jumpToStage(idx)}
                >
                  {st.num}
                </button>
              ))}
            </div>

            <span className="v-scroll-cue">
              <span ref={cueTextRef}>Stage • 01 / 06</span>
              <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="v-scroll-rail" aria-hidden="true">
          <div ref={railRef} className="v-scroll-fill" style={{ transform: "scaleY(0.05)" }} />
        </div>
      </div>
    </section>
  );
}
