import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";

export default function WebGLModelViewer() {
  const [angle, setAngle] = useState(142);
  const [mode, setMode] = useState("hybrid"); // "hybrid" | "textured" | "wireframe"
  const [autoSpin, setAutoSpin] = useState(false);
  const [dragging, setDragging] = useState(false);

  const startX = useRef(0);
  const startAngle = useRef(142);

  useEffect(() => {
    if (!autoSpin) return undefined;
    let rafId = 0;
    const tick = () => {
      setAngle((a) => (a + 0.45) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin]);

  const displayAngle = Math.round(((angle % 360) + 360) % 360);
  const perspectiveDeg = ((displayAngle - 142) % 360) * 0.25;

  const imgSrc =
    mode === "textured" ? "/images/aurelius-hero-shoe.jpg" : "/images/webgl-shoe-wireframe.jpg";

  const imgFilter =
    mode === "wireframe"
      ? "contrast(1.28) sepia(0.55) brightness(0.92)"
      : "none";

  return (
    <section
      id="webgl-viewer"
      aria-labelledby="webgl-heading"
      style={{
        position: "relative",
        minBlockSize: "90dvh",
        background: "#000000",
        color: "#f5ead6",
        paddingBlock: "clamp(3.5rem, 2.5rem + 3vw, 5.5rem)",
        borderTop: "1px solid rgba(197, 160, 89, 0.18)",
        overflow: "hidden",
        display: "grid",
        alignItems: "center",
      }}
    >
      {/* Subtle perspective grid backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(197,160,89,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(197,160,89,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 75% 65% at 50% 58%, #000 20%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 58%, #000 20%, transparent 80%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2, display: "grid", gap: "1.5rem" }}>
        {/* Top HUD Row: Specs (Left) & 3D Orientation Cube (Right) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "0.66rem",
              lineHeight: 1.65,
              letterSpacing: "0.14em",
              color: "#a69f95",
            }}
          >
            <h2 id="webgl-heading" className="sr-only">
              Interactive 3D WebGL Model Viewer
            </h2>
            <div>• 3D MODEL VIEWER</div>
            <div>• WEBGL 2.0</div>
            <div>• MESH POLYCOUNT: 184,200 TRIS</div>
            <div>• PBR SHADER</div>
            <div>• TEXTURE: 4K HIGH-FIDELITY</div>
            <div>• 360° INTERACTIVE TURNTABLE</div>
          </div>

          {/* Minimalist 3D Orientation Cube */}
          <div
            aria-label="3D Orientation Cube"
            style={{
              display: "grid",
              placeItems: "center",
              padding: "0.5rem 0.75rem",
              border: "1px solid rgba(197,160,89,0.22)",
              borderRadius: "0.45rem",
              background: "rgba(10,10,12,0.85)",
            }}
          >
            <svg viewBox="0 0 90 90" width="76" height="76" aria-hidden="true">
              {/* Y Axis */}
              <line x1="45" y1="45" x2="45" y2="10" stroke="#4ade80" strokeWidth="1.5" />
              <text x="45" y="8" fill="#4ade80" fontSize="8" textAnchor="middle">Y</text>
              {/* X Axis */}
              <line x1="45" y1="45" x2="14" y2="66" stroke="#60a5fa" strokeWidth="1.5" />
              <text x="9" y="72" fill="#60a5fa" fontSize="8">X</text>
              {/* Z Axis */}
              <line x1="45" y1="45" x2="76" y2="66" stroke="#f87171" strokeWidth="1.5" />
              <text x="79" y="72" fill="#f87171" fontSize="8">Z</text>
              {/* Cube */}
              <polygon points="45,24 63,34 45,44 27,34" fill="rgba(197,160,89,0.2)" stroke="#c5a059" strokeWidth="1" />
              <polygon points="27,34 45,44 45,64 27,54" fill="rgba(18,19,22,0.85)" stroke="#c5a059" strokeWidth="1" />
              <polygon points="63,34 45,44 45,64 63,54" fill="rgba(12,13,16,0.9)" stroke="#c5a059" strokeWidth="1" />
              <text x="36" y="51" fill="#f5ead6" fontSize="6" textAnchor="middle">FRONT</text>
              <text x="45" y="36" fill="#e4be7e" fontSize="6" textAnchor="middle">TOP</text>
            </svg>
          </div>
        </div>

        {/* Center Draggable 3D Turntable Stage */}
        <div
          onPointerDown={(e) => {
            setDragging(true);
            setAutoSpin(false);
            startX.current = e.clientX;
            startAngle.current = angle;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            setAngle(startAngle.current + (e.clientX - startX.current) * 0.55);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          style={{
            position: "relative",
            display: "grid",
            justifyItems: "center",
            cursor: dragging ? "grabbing" : "grab",
            userSelect: "none",
            touchAction: "none",
          }}
        >
          <div style={{ position: "relative", inlineSize: "min(100%, 44rem)" }}>
            <img
              src={imgSrc}
              alt="Interactive 3D Oxford dress shoe half-textured half-wireframe model"
              draggable={false}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                filter: imgFilter,
                transform: `perspective(1100px) rotateY(${Math.max(-26, Math.min(26, perspectiveDeg))}deg)`,
                transition: dragging ? "none" : "transform 0.35s ease, filter 0.3s ease",
                maskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)",
              }}
            />

            {/* Floating 360° Drag Cue */}
            <div
              style={{
                position: "absolute",
                top: "24%",
                right: "10%",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.66rem",
                letterSpacing: "0.14em",
                color: "#e4be7e",
                pointerEvents: "none",
              }}
            >
              <RotateCw size={14} />
              <span>360° DRAG TO ROTATE</span>
            </div>
          </div>

          {/* Degree Readout */}
          <div
            style={{
              marginTop: "0.5rem",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "0.82rem",
              letterSpacing: "0.2em",
              color: "#e4be7e",
            }}
          >
            {displayAngle}° / 360°
          </div>
        </div>

        {/* Bottom Perspective Control Pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.65rem",
          }}
        >
          <button
            type="button"
            onClick={() => setMode("textured")}
            className={`aurelius-view-pill${mode === "textured" ? " is-active" : ""}`}
            style={{ border: "1px solid rgba(197,160,89,0.35)" }}
          >
            3D TEXTURED
          </button>
          <button
            type="button"
            onClick={() => setMode((m) => (m === "wireframe" ? "hybrid" : "wireframe"))}
            className={`aurelius-view-pill${mode === "wireframe" ? " is-active" : ""}`}
            style={{ border: "1px solid rgba(197,160,89,0.35)" }}
          >
            WIREFRAME
          </button>
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={`aurelius-view-pill${autoSpin ? " is-active" : ""}`}
            style={{ border: "1px solid rgba(197,160,89,0.35)" }}
          >
            360° TURNTABLE
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoSpin(false);
              setMode("hybrid");
              setAngle(142);
            }}
            className="aurelius-view-pill"
            style={{ border: "1px solid rgba(197,160,89,0.35)" }}
          >
            RESET VIEW
          </button>
        </div>
      </div>
    </section>
  );
}
