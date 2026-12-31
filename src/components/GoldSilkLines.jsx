import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VARIANT_DATA = {
  a: {
    ribbonTop: "M-60,165 C110,125 215,35 390,-25 L520,-25 C315,55 185,165 -60,225 Z",
    ribbonBottom: "M960,930 C1150,865 1260,725 1500,665 L1500,745 C1310,795 1190,895 1060,930 Z",
    curves: [
      { d: "M-40,145 C120,115 190,25 360,-20", w: 1.5 },
      { d: "M-30,180 C135,140 215,45 410,-20", w: 0.9 },
      { d: "M-20,215 C155,170 245,65 455,-15", w: 0.6 },
      { d: "M980,920 C1150,860 1230,720 1480,660", w: 1.6 },
      { d: "M1030,930 C1190,870 1280,750 1490,695", w: 0.9 },
      { d: "M1080,940 C1230,880 1320,785 1490,740", w: 0.6 },
    ],
    dust: [
      [110, 95, 1.4], [185, 65, 1.1], [240, 115, 0.9], [75, 155, 1.2], [295, 48, 1.6],
      [1290, 745, 1.5], [1220, 815, 1.1], [1365, 705, 1.2], [1165, 855, 0.9], [1325, 790, 1.4],
    ],
  },
  b: {
    ribbonTop: "M1020,-25 C1190,60 1300,145 1500,185 L1500,245 C1265,195 1135,95 940,-25 Z",
    ribbonBottom: "M-50,670 C175,730 285,845 480,930 L370,930 C215,865 115,785 -50,740 Z",
    curves: [
      { d: "M1040,-15 C1190,65 1290,155 1490,195", w: 1.5 },
      { d: "M1090,-20 C1230,50 1325,130 1490,165", w: 0.85 },
      { d: "M1140,-20 C1270,40 1360,105 1490,135", w: 0.6 },
      { d: "M-30,680 C180,735 280,855 470,930", w: 1.6 },
      { d: "M-30,720 C155,770 250,870 420,935", w: 0.85 },
      { d: "M-30,760 C130,805 215,890 360,940", w: 0.6 },
    ],
    dust: [
      [1210, 85, 1.3], [1295, 125, 1.1], [1370, 95, 1.5], [1165, 55, 0.9], [1405, 155, 1.2],
      [140, 755, 1.4], [220, 805, 1.0], [95, 720, 1.2], [285, 845, 1.5], [185, 845, 0.9],
    ],
  },
  c: {
    ribbonTop: "M-50,105 C165,48 285,12 430,-25 L520,-25 C345,25 205,78 -50,155 Z",
    ribbonBottom: "M1010,930 C1185,855 1315,775 1500,720 L1500,785 C1345,825 1230,885 1110,930 Z",
    curves: [
      { d: "M-30,90 C170,40 280,10 420,-20", w: 1.5 },
      { d: "M-30,130 C175,75 295,30 465,-20", w: 0.85 },
      { d: "M1080,-15 C1220,30 1330,95 1480,130", w: 1.1 },
      { d: "M-30,810 C140,855 260,895 410,930", w: 1.1 },
      { d: "M1020,925 C1190,850 1310,770 1480,715", w: 1.5 },
      { d: "M1070,935 C1225,865 1345,795 1490,755", w: 0.7 },
    ],
    dust: [
      [150, 58, 1.3], [245, 38, 1.0], [1260, 62, 1.2], [1345, 92, 1.4],
      [130, 845, 1.2], [235, 875, 1.0], [1270, 815, 1.5], [1355, 765, 1.1],
    ],
  },
  d: {
    ribbonTop: "M-60,180 C135,140 225,48 395,-25 L495,-25 C305,65 185,175 -60,235 Z",
    ribbonBottom: "M930,930 C1125,872 1245,755 1500,685 L1500,755 C1295,805 1175,895 1045,930 Z",
    curves: [
      { d: "M-40,175 C140,135 220,45 390,-20", w: 1.55 },
      { d: "M-25,215 C160,165 250,70 445,-15", w: 0.85 },
      { d: "M1010,-15 C1175,55 1280,145 1490,185", w: 1.05 },
      { d: "M940,925 C1130,870 1245,755 1480,685", w: 1.6 },
      { d: "M995,935 C1165,882 1280,785 1490,725", w: 0.85 },
      { d: "M-30,725 C150,770 245,865 420,935", w: 1.0 },
    ],
    dust: [
      [125, 115, 1.4], [210, 80, 1.1], [1220, 95, 1.3], [1340, 130, 1.0],
      [1250, 805, 1.6], [1335, 745, 1.2], [1165, 860, 1.0], [160, 795, 1.2],
    ],
  },
};

export default function GoldSilkLines({ variant = "a" }) {
  const svgRef = useRef(null);
  const id = `gold-silk-${variant}`;
  const data = VARIANT_DATA[variant] || VARIANT_DATA.a;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        svg,
        { yPercent: -2.5 },
        {
          yPercent: 2.5,
          ease: "none",
          scrollTrigger: {
            trigger: svg.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      className="gold-silk-bg"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-ribbon`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(156, 121, 68, 0.04)" />
          <stop offset="42%" stopColor="rgba(214, 178, 118, 0.22)" />
          <stop offset="70%" stopColor="rgba(240, 213, 164, 0.14)" />
          <stop offset="100%" stopColor="rgba(156, 121, 68, 0.02)" />
        </linearGradient>

        <linearGradient id={`${id}-stroke`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(197, 160, 89, 0.08)" />
          <stop offset="35%" stopColor="rgba(245, 224, 178, 0.85)" />
          <stop offset="65%" stopColor="rgba(197, 160, 89, 0.32)" />
          <stop offset="100%" stopColor="rgba(197, 160, 89, 0.05)" />
        </linearGradient>

        <linearGradient id={`${id}-pulse`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(245, 224, 178, 0)" />
          <stop offset="50%" stopColor="rgba(255, 238, 198, 0.95)" />
          <stop offset="100%" stopColor="rgba(245, 224, 178, 0)" />
        </linearGradient>
      </defs>

      {/* Layered liquid-gold silk ribbons */}
      <g className="gold-silk-layer-slow">
        <path d={data.ribbonTop} fill={`url(#${id}-ribbon)`} />
        <path d={data.ribbonBottom} fill={`url(#${id}-ribbon)`} />
      </g>

      {/* Varying thickness metallic-gold curves + gentle travelling light */}
      <g className="gold-silk-layer-main" fill="none">
        {data.curves.map((curve, idx) => (
          <g key={idx}>
            <path d={curve.d} stroke={`url(#${id}-stroke)`} strokeWidth={curve.w} opacity={0.82} />
            <path
              d={curve.d}
              stroke={`url(#${id}-pulse)`}
              strokeWidth={curve.w + 0.6}
              className="gold-light-travel"
              style={{ animationDelay: `${idx * 1.4}s` }}
            />
          </g>
        ))}
      </g>

      {/* Subtle drifting golden dust specks */}
      <g className="gold-dust-layer">
        {data.dust.map(([cx, cy, r], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill="#f3d8a3"
            className="gold-dust-dot"
            style={{ animationDelay: `${idx * 0.7}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
