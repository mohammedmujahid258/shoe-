export default function GoldSilkLines({ variant = "a" }) {
  const id = `gold-silk-${variant}`;

  const pathsByVariant = {
    a: {
      top: "M-40,145 C120,115 190,25 360,-20 M-20,210 C155,165 235,60 440,-15",
      bottom: "M980,920 C1150,860 1230,720 1480,660 M1060,940 C1210,875 1300,775 1490,730",
    },
    b: {
      top: "M1040,-15 C1190,65 1290,155 1490,195 M1120,-20 C1255,45 1345,115 1490,145",
      bottom: "M-30,680 C180,735 280,855 470,930 M-30,745 C140,795 235,885 390,940",
    },
    c: {
      top: "M-30,90 C170,40 280,10 420,-20 M1080,-15 C1220,30 1330,95 1480,130",
      bottom: "M-30,810 C140,855 260,895 410,930 M1020,925 C1190,850 1310,770 1480,715",
    },
    d: {
      top: "M-40,175 C140,135 220,45 390,-20 M1010,-15 C1175,55 1280,145 1490,185",
      bottom: "M940,925 C1130,870 1245,755 1480,685 M-30,725 C150,770 245,865 420,935",
    },
  };

  const set = pathsByVariant[variant] || pathsByVariant.a;

  return (
    <svg
      className="gold-silk-bg"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(197, 160, 89, 0.08)" />
          <stop offset="35%" stopColor="rgba(240, 213, 164, 0.72)" />
          <stop offset="65%" stopColor="rgba(197, 160, 89, 0.25)" />
          <stop offset="100%" stopColor="rgba(197, 160, 89, 0.04)" />
        </linearGradient>
      </defs>

      {/* Soft reflection glow layer */}
      <g className="gold-silk-layer-slow" fill="none" stroke={`url(#${id}-grad)`} strokeWidth="3.5" opacity="0.24">
        <path d={set.top} />
        <path d={set.bottom} />
      </g>

      {/* Crisp thin metallic-gold hairline curves */}
      <g className="gold-silk-layer-main" fill="none" stroke={`url(#${id}-grad)`} strokeWidth="1.05" opacity="0.82">
        <path d={set.top} />
        <path d={set.bottom} />
      </g>
    </svg>
  );
}
