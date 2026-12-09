const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const CHALK = "#F0ECE4";
const RUST = "#2C7A8C";
const TAUPE = "#7E705D";
const KHAKI = "#A89984";
const CYAN = "#2C7A8C";
const PETROL = "#0C3B47";
const BLACK = "#070605";

export function MeteoraBackdrop() {
  const speckles = Array.from({ length: 90 }, (_, i) => ({
    cx: rnd(i * 3 + 1) * 1600,
    cy: rnd(i * 3 + 2) * 720,
    r: 0.8 + rnd(i * 3 + 3) * 3.2,
    fill: [CHALK, TAUPE, RUST, CYAN][Math.floor(rnd(i * 7 + 4) * 4)],
    o: 0.03 + rnd(i * 11 + 5) * 0.07,
  }));

  const drips = Array.from({ length: 16 }, (_, i) => ({
    x: 60 + rnd(i * 13 + 2) * 1480,
    y: 90 + rnd(i * 17 + 3) * 260,
    len: 60 + rnd(i * 19 + 4) * 340,
    w: 1.5 + rnd(i * 23 + 5) * 3.5,
    fill: [RUST, TAUPE, CYAN, CHALK][Math.floor(rnd(i * 29 + 6) * 4)],
    o: 0.05 + rnd(i * 31 + 7) * 0.09,
  }));

  const streaks = Array.from({ length: 22 }, (_, i) => ({
    x: rnd(i * 37 + 8) * 1600,
    y: rnd(i * 41 + 9) * 300,
    w: 3 + rnd(i * 43 + 10) * 26,
    len: 180 + rnd(i * 47 + 11) * 620,
    o: 0.04 + rnd(i * 53 + 12) * 0.1,
  }));

  const scratches = Array.from({ length: 12 }, (_, i) => ({
    x1: rnd(i * 59 + 13) * 1500,
    y1: 120 + rnd(i * 61 + 14) * 560,
    x2: rnd(i * 67 + 15) * 1600,
    y2: 120 + rnd(i * 71 + 16) * 560,
    o: 0.04 + rnd(i * 73 + 17) * 0.07,
  }));

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1600 900"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="wb-wall" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#0d1b1f" />
            <stop offset="30%" stopColor="#0a1417" />
            <stop offset="68%" stopColor="#080b0c" />
            <stop offset="100%" stopColor={BLACK} />
          </linearGradient>

          <linearGradient id="wb-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BLACK} stopOpacity="0" />
            <stop offset="100%" stopColor={BLACK} stopOpacity="0.96" />
          </linearGradient>

          <radialGradient id="wb-vignette" cx="50%" cy="42%" r="80%">
            <stop offset="0%" stopColor={BLACK} stopOpacity="0" />
            <stop offset="50%" stopColor={BLACK} stopOpacity="0.32" />
            <stop offset="78%" stopColor={BLACK} stopOpacity="0.7" />
            <stop offset="100%" stopColor={BLACK} stopOpacity="0.97" />
          </radialGradient>

          <radialGradient id="wb-haze-cyan" cx="50%" cy="0%" r="95%">
            <stop offset="0%" stopColor={CYAN} stopOpacity="0.14" />
            <stop offset="50%" stopColor={CYAN} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="wb-haze-khaki" cx="18%" cy="8%" r="70%">
            <stop offset="0%" stopColor={KHAKI} stopOpacity="0.09" />
            <stop offset="100%" stopColor={KHAKI} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="wb-oil" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={BLACK} stopOpacity="0.92" />
            <stop offset="55%" stopColor="#04070a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="wb-rust" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={RUST} stopOpacity="0.4" />
            <stop offset="100%" stopColor={RUST} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="wb-teal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PETROL} stopOpacity="0.5" />
            <stop offset="100%" stopColor={PETROL} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="wb-streak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BLACK} stopOpacity="0.6" />
            <stop offset="100%" stopColor={BLACK} stopOpacity="0" />
          </linearGradient>

          <filter id="wb-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="5"
              seed="7"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="discrete" tableValues="0 0.33 0.66 1" />
              <feFuncG type="discrete" tableValues="0 0.33 0.66 1" />
              <feFuncB type="discrete" tableValues="0 0.33 0.66 1" />
            </feComponentTransfer>
          </filter>

          <filter id="wb-grain-coarse" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.028"
              numOctaves="4"
              seed="21"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.85 0"
            />
          </filter>

          <filter id="wb-pits" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.85"
              numOctaves="2"
              seed="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.7 0.7 0.7 0 -0.6"
            />
          </filter>

          <filter id="wb-displace" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015"
              numOctaves="3"
              seed="13"
              result="warp"
            />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale="90" />
          </filter>

          <filter id="wb-soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="18" />
          </filter>

          <filter id="wb-soft-sm" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" />
          </filter>

          <filter id="wb-scratch" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.9"
              numOctaves="2"
              seed="31"
            />
            <feDisplacementMap in="SourceGraphic" scale="4" />
          </filter>

          <pattern id="wb-ribs" width="52" height="900" patternUnits="userSpaceOnUse">
            <rect width="52" height="900" fill="none" />
            <rect x="0" width="6" height="900" fill={BLACK} opacity="0.55" />
            <rect x="6" width="2" height="900" fill={PETROL} opacity="0.2" />
            <rect x="34" width="3" height="900" fill={BLACK} opacity="0.6" />
          </pattern>

          {/* fine dither grid for pixel-art cohesion */}
          <pattern id="wb-dither" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill={CHALK} opacity="0.024" />
            <rect x="2" y="2" width="2" height="2" fill={BLACK} opacity="0.1" />
            <rect x="0" y="0" width="1" height="1" fill="#fff" opacity="0.03" />
          </pattern>
        </defs>

        {/* Base: pitch-black floor rising into a petrol-teal concrete wall */}
        <rect width="1600" height="900" fill="url(#wb-wall)" />
        <rect width="1600" height="900" fill="url(#wb-haze-cyan)" />
        <rect width="1600" height="900" fill="url(#wb-haze-khaki)" />

        {/* Large weathered patches, organically displaced */}
        <g filter="url(#wb-displace)">
          <ellipse cx="300" cy="180" rx="340" ry="200" fill={PETROL} opacity="0.4" />
          <ellipse cx="1250" cy="640" rx="420" ry="260" fill="#0a1214" opacity="0.5" />
          <ellipse cx="820" cy="320" rx="300" ry="180" fill={TAUPE} opacity="0.16" />
          <ellipse cx="150" cy="700" rx="260" ry="180" fill={RUST} opacity="0.12" />
          <ellipse cx="1420" cy="240" rx="240" ry="170" fill={CYAN} opacity="0.1" />
          <ellipse cx="600" cy="760" rx="300" ry="160" fill={KHAKI} opacity="0.08" />
        </g>

        {/* Corrugated ribbing, barely there */}
        <rect width="1600" height="900" fill="url(#wb-ribs)" opacity="0.5" />

        {/* Diagonal architectural wall panel seams (Meteora slab lines) */}
        <g>
          <g stroke={TAUPE} strokeWidth="4" opacity="0.16">
            <line x1="-100" y1="120" x2="500" y2="900" />
            <line x1="180" y1="60" x2="760" y2="900" />
            <line x1="460" y1="0" x2="1020" y2="900" />
            <line x1="740" y1="0" x2="1300" y2="900" />
            <line x1="1020" y1="0" x2="1580" y2="900" />
            <line x1="1300" y1="0" x2="1860" y2="900" />
          </g>
          <g stroke={BLACK} strokeWidth="2" opacity="0.5">
            <line x1="-96" y1="120" x2="504" y2="900" />
            <line x1="184" y1="60" x2="764" y2="900" />
            <line x1="464" y1="0" x2="1024" y2="900" />
            <line x1="744" y1="0" x2="1304" y2="900" />
            <line x1="1024" y1="0" x2="1584" y2="900" />
            <line x1="1304" y1="0" x2="1864" y2="900" />
          </g>
          {/* faint panel face shading between seams */}
          <polygon points="180,60 460,0 1020,900 760,900" fill={PETROL} opacity="0.05" />
          <polygon points="740,0 1300,0 1580,900 1300,900" fill={CYAN} opacity="0.04" />
          <polygon points="-100,120 180,60 760,900 -100,900" fill={KHAKI} opacity="0.04" />
        </g>

        {/* Concrete grain — posterized for pixel crunch */}
        <rect
          width="1600"
          height="900"
          filter="url(#wb-grain)"
          opacity="0.28"
          style={{ mixBlendMode: "overlay" }}
        />
        <rect
          width="1600"
          height="900"
          filter="url(#wb-grain-coarse)"
          opacity="0.14"
        />
        <rect
          width="1600"
          height="900"
          filter="url(#wb-pits)"
          opacity="0.3"
          style={{ mixBlendMode: "multiply" }}
        />
        <rect width="1600" height="900" fill="url(#wb-dither)" opacity="0.6" />

        {/* Vertical grime / water streaks */}
        <g>
          {streaks.map((s, i) => (
            <rect
              key={`st${i}`}
              x={s.x}
              y={s.y}
              width={s.w}
              height={s.len}
              fill="url(#wb-streak)"
              opacity={s.o}
              filter="url(#wb-soft-sm)"
            />
          ))}
          {/* rust bleed streaks */}
          <rect x="210" y="60" width="26" height="420" rx="10" fill={RUST} opacity="0.14" filter="url(#wb-soft-sm)" />
          <rect x="1290" y="40" width="18" height="360" rx="9" fill={RUST} opacity="0.12" filter="url(#wb-soft-sm)" />
          <rect x="760" y="80" width="34" height="300" rx="14" fill={CYAN} opacity="0.1" filter="url(#wb-soft-sm)" />
        </g>

        {/* Oil / grime pools */}
        <g filter="url(#wb-soft)">
          <ellipse cx="820" cy="880" rx="460" ry="190" fill="url(#wb-oil)" />
          <ellipse cx="180" cy="140" rx="240" ry="140" fill="url(#wb-oil)" opacity="0.7" />
          <ellipse cx="1470" cy="180" rx="260" ry="160" fill="url(#wb-oil)" opacity="0.65" />
          <ellipse cx="480" cy="820" rx="280" ry="140" fill="url(#wb-rust)" opacity="0.5" />
          <ellipse cx="1150" cy="760" rx="300" ry="150" fill="url(#wb-teal)" opacity="0.6" />
        </g>

        {/* Cloudy spray-paint overspray speckle */}
        <g>
          {speckles.map((s, i) => (
            <circle key={`sp${i}`} cx={s.cx} cy={s.cy} r={s.r} fill={s.fill} opacity={s.o} />
          ))}
          {/* overspray clouds */}
          <ellipse cx="640" cy="300" rx="120" ry="70" fill={RUST} opacity="0.06" filter="url(#wb-soft)" />
          <ellipse cx="1050" cy="520" rx="140" ry="80" fill={CHALK} opacity="0.03" filter="url(#wb-soft)" />
          <ellipse cx="330" cy="560" rx="110" ry="70" fill={TAUPE} opacity="0.08" filter="url(#wb-soft)" />
          <ellipse cx="900" cy="180" rx="160" ry="90" fill={CYAN} opacity="0.06" filter="url(#wb-soft)" />
        </g>

        {/* Vertical paint drips */}
        <g filter="url(#wb-scratch)">
          {drips.map((d, i) => (
            <g key={`dr${i}`}>
              <rect x={d.x} y={d.y} width={d.w} height={d.len} rx={d.w / 2} fill={d.fill} opacity={d.o} />
              <circle cx={d.x + d.w / 2} cy={d.y + d.len} r={d.w * 0.9} fill={d.fill} opacity={d.o * 1.4} />
            </g>
          ))}
        </g>

        {/* Scratched ink splatter paths */}
        <g filter="url(#wb-scratch)" fill={CHALK}>
          <path d="M1180 210 l14 -6 l10 8 l-6 12 l14 4 l-4 10 l-16 -2 l-8 10 l-10 -6 l2 -14 l-12 -4 z" opacity="0.06" />
          <path d="M240 480 l18 -10 l12 12 l-8 16 l16 6 l-6 12 l-20 -4 l-10 12 l-12 -8 l4 -18 l-14 -6 z" opacity="0.05" />
          <path d="M900 640 l12 -8 l10 10 l-6 14 l14 4 l-4 10 l-14 -2 l-8 10 l-10 -6 l2 -12 l-12 -4 z" opacity="0.05" fill={RUST} />
          <circle cx="1340" cy="420" r="5" opacity="0.07" />
          <circle cx="520" cy="240" r="4" opacity="0.06" fill={TAUPE} />
          <circle cx="720" cy="500" r="6" opacity="0.05" />
          <circle cx="1050" cy="180" r="3.5" opacity="0.07" fill={CYAN} />
        </g>

        {/* Scratches */}
        <g stroke={CHALK} strokeWidth="1" opacity="0.5">
          {scratches.map((s, i) => (
            <line
              key={`sc${i}`}
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              opacity={s.o}
            />
          ))}
        </g>

        {/* Faint structural hints: top beam shadow */}
        <rect x="0" y="0" width="1600" height="18" fill={BLACK} opacity="0.85" />
        <rect x="0" y="18" width="1600" height="5" fill={PETROL} opacity="0.3" />

        {/* Weathered stencil / street-art fragments — faint */}
        <g fill={CHALK} opacity="0.06" fontFamily="ui-monospace, monospace" fontWeight="700">
          <text x="170" y="350" fontSize="58" letterSpacing="8" transform="rotate(-4 170 350)">
            [ UNIT 07 ]
          </text>
          <text x="960" y="420" fontSize="40" letterSpacing="7" transform="rotate(2 960 420)">
            DNG-64 // SECTOR C
          </text>
          <text x="400" y="660" fontSize="46" letterSpacing="6" transform="rotate(-2 400 660)">
            DO NOT CROSS
          </text>
          <text x="1060" y="720" fontSize="32" letterSpacing="5" transform="rotate(3 1060 720)">
            BAY // 12 — KEEP CLEAR
          </text>
          <text x="220" y="170" fontSize="28" letterSpacing="4" transform="rotate(-3 220 170)">
            EST. 1987
          </text>
          <text x="1290" y="600" fontSize="30" letterSpacing="4" transform="rotate(-5 1290 600)">
            [ + ]
          </text>
        </g>

        {/* Rust / cyan stencil smudges */}
        <g fill={RUST} opacity="0.08" fontFamily="ui-monospace, monospace" fontWeight="700">
          <text x="880" y="300" fontSize="64" letterSpacing="4" transform="rotate(-6 880 300)">
            X
          </text>
          <text x="520" y="430" fontSize="40" letterSpacing="3" transform="rotate(4 520 430)">
            404
          </text>
          <text x="1180" y="560" fontSize="34" letterSpacing="4" transform="rotate(-3 1180 560)">
            REJECT
          </text>
        </g>
        <g fill={CYAN} opacity="0.07" fontFamily="ui-monospace, monospace" fontWeight="700">
          <text x="1120" y="330" fontSize="52" letterSpacing="6" transform="rotate(5 1120 330)">
            03
          </text>
          <text x="300" y="610" fontSize="36" letterSpacing="4" transform="rotate(-4 300 610)">
            SIDE B
          </text>
        </g>

        {/* Stencil brackets, crosshairs, registration marks */}
        <g stroke={CHALK} fill="none" opacity="0.07" strokeWidth="3">
          <path d="M120 300 h60 M120 300 v60 M1480 620 h-60 M1480 620 v-60" />
          <circle cx="800" cy="240" r="34" />
          <line x1="766" y1="240" x2="834" y2="240" />
          <line x1="800" y1="206" x2="800" y2="274" />
          <path d="M620 180 h80 M620 180 v-30 M700 180 v-30" />
          <path d="M300 740 l40 -40 M340 740 l-40 -40" opacity="0.05" />
        </g>

        {/* Floor + crushed pitch-black vignette rising from bottom and edges */}
        <rect x="0" y="720" width="1600" height="180" fill="url(#wb-floor)" />
        <rect width="1600" height="900" fill="url(#wb-vignette)" />
      </svg>
    </div>
  );
}
