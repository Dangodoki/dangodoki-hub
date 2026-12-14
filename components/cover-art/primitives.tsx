import type { ReactNode } from "react";

/* ---------------------------------- helpers ---------------------------------- */

export function mulberry(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const f2 = (n: number) => Math.round(n * 100) / 100;

export function CommonDefs({ p }: { p: string }) {
  return (
    <defs>
      <radialGradient id={`${p}-moonGlow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#3ce8ff" stopOpacity="0.55" />
        <stop offset="50%" stopColor="#1e9bb0" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#041012" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}-moonGlowP`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff7ad9" stopOpacity="0.5" />
        <stop offset="50%" stopColor="#c8287a" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#041012" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}-soft`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#3ce8ff" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#3ce8ff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}-softP`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff7ad9" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#ff7ad9" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}-warm`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff9a3d" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#ff9a3d" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${p}-chrome`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#dffaff" />
        <stop offset="35%" stopColor="#3ce8ff" />
        <stop offset="62%" stopColor="#8f6bff" />
        <stop offset="100%" stopColor="#ff7ad9" />
      </linearGradient>
      <linearGradient id={`${p}-chromeGold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fff3d6" />
        <stop offset="40%" stopColor="#ffd166" />
        <stop offset="100%" stopColor="#ff7a5c" />
      </linearGradient>
      <linearGradient id={`${p}-holo`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
        <stop offset="30%" stopColor="#3ce8ff" stopOpacity="0.4" />
        <stop offset="55%" stopColor="#ff7ad9" stopOpacity="0.35" />
        <stop offset="80%" stopColor="#8f6bff" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
      </linearGradient>
      <radialGradient id={`${p}-vignette`} cx="50%" cy="42%" r="75%">
        <stop offset="52%" stopColor="#000000" stopOpacity="0" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.6" />
      </radialGradient>
      <radialGradient id={`${p}-spot`} cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

export function Vignette({ p }: { p: string }) {
  return <rect x="0" y="0" width="400" height="300" fill={`url(#${p}-vignette)`} />;
}

export function Stars({
  seed = 1,
  n = 28,
  yMax = 170,
  color = "#bfe9ee",
}: {
  seed?: number;
  n?: number;
  yMax?: number;
  color?: string;
}) {
  const r = mulberry(seed);
  return (
    <g fill={color}>
      {Array.from({ length: n }, (_, i) => (
        <circle
          key={i}
          cx={f2(r() * 400)}
          cy={f2(r() * yMax)}
          r={f2(0.5 + r() * 1.4)}
          opacity={f2(0.3 + r() * 0.65)}
        />
      ))}
    </g>
  );
}

export function Moon({
  p,
  cx = 300,
  cy = 66,
  r = 42,
  glow = "cyan",
  core = "#f4fbfb",
}: {
  p: string;
  cx?: number;
  cy?: number;
  r?: number;
  glow?: "cyan" | "pink";
  core?: string;
}) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r * 2.5}
        fill={`url(#${p}-${glow === "pink" ? "moonGlowP" : "moonGlow"})`}
      />
      <circle cx={cx} cy={cy} r={r} fill={core} />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.28} r={r * 0.18} fill="#cfe4e6" opacity={0.8} />
      <circle cx={cx + r * 0.26} cy={cy + r * 0.3} r={r * 0.13} fill="#cfe4e6" opacity={0.7} />
      <circle cx={cx + r * 0.08} cy={cy - r * 0.44} r={r * 0.1} fill="#cfe4e6" opacity={0.6} />
    </g>
  );
}

export function Skyline({
  seed = 5,
  y = 252,
  color = "#03141a",
  win = "#3ce8ff",
  winOp = 0.5,
  accent = "#c82828",
  minH = 40,
  maxH = 130,
}: {
  seed?: number;
  y?: number;
  color?: string;
  win?: string;
  winOp?: number;
  accent?: string;
  minH?: number;
  maxH?: number;
}) {
  const r = mulberry(seed);
  const out: ReactNode[] = [];
  let x = -10;
  let k = 0;
  while (x < 412) {
    const w = f2(16 + r() * 34);
    const h = f2(minH + r() * (maxH - minH));
    const top = f2(y - h);
    const wins: ReactNode[] = [];
    const cols = Math.max(1, Math.floor(w / 10));
    const rows = Math.max(1, Math.floor(h / 15));
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (r() < 0.45) continue;
        wins.push(
          <rect
            key={`${i}-${j}`}
            x={f2(x + 3 + i * ((w - 6) / cols))}
            y={f2(top + 4 + j * ((h - 8) / rows))}
            width={f2(2.6)}
            height={f2(3.4)}
            fill={r() < 0.85 ? win : accent}
            opacity={f2(winOp * (0.4 + r() * 0.6))}
          />,
        );
      }
    }
    out.push(
      <g key={k++}>
        <rect x={f2(x)} y={top} width={w} height={h} fill={color} />
        {wins}
      </g>,
    );
    x = f2(x + w + 2 + r() * 10);
  }
  return <g>{out}</g>;
}

export function Rain({
  seed = 9,
  n = 46,
  color = "#8fd4de",
  op = 0.4,
}: {
  seed?: number;
  n?: number;
  color?: string;
  op?: number;
}) {
  const r = mulberry(seed);
  return (
    <g stroke={color} strokeWidth={1} opacity={op}>
      {Array.from({ length: n }, (_, i) => {
        const x = f2(r() * 420 - 10);
        const y = f2(r() * 310);
        const l = f2(9 + r() * 12);
        return <line key={i} x1={x} y1={y} x2={f2(x - 3.5)} y2={f2(y + l)} />;
      })}
    </g>
  );
}

export function Arcs({
  cx,
  cy,
  color = "#3ce8ff",
  n = 4,
  r0 = 10,
  step = 15,
  w = 2.5,
  op = 0.85,
}: {
  cx: number;
  cy: number;
  color?: string;
  n?: number;
  r0?: number;
  step?: number;
  w?: number;
  op?: number;
}) {
  return (
    <g fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" opacity={op}>
      {Array.from({ length: n }, (_, i) => {
        const R = r0 + i * step;
        return <path key={i} d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} />;
      })}
    </g>
  );
}

export function SpeedLines({
  cx,
  cy,
  color = "#141414",
  n = 26,
  seed = 4,
  len = 95,
}: {
  cx: number;
  cy: number;
  color?: string;
  n?: number;
  seed?: number;
  len?: number;
}) {
  const r = mulberry(seed);
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + r() * 0.2;
    const d0 = 26 + r() * 40;
    const x1 = f2(cx + Math.cos(a) * d0);
    const y1 = f2(cy + Math.sin(a) * d0);
    const x2 = f2(x1 + Math.cos(a) * len * (0.6 + r() * 0.6));
    const y2 = f2(y1 + Math.sin(a) * len * (0.6 + r() * 0.6));
    out.push(
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={f2(1 + r() * 2)}
        opacity={f2(0.25 + r() * 0.5)}
      />,
    );
  }
  return <g>{out}</g>;
}

/* ------------------------------ character figures ----------------------------- */

const TORSO =
  "M-72 244 C-68 176 -48 128 -24 100 L24 100 C48 128 68 176 72 244 Z";
const NECK = "M-8 -138 h16 v30 h-16 Z";

function Eyes({ y = -170 }: { y?: number }) {
  return (
    <g>
      <ellipse cx="-10" cy={y} rx="3.1" ry="4.6" fill="#0b1a1e" />
      <ellipse cx="10" cy={y} rx="3.1" ry="4.6" fill="#0b1a1e" />
      <circle cx="-10.9" cy={y - 1.6} r="1" fill="#ffffff" />
      <circle cx="9.1" cy={y - 1.6} r="1" fill="#ffffff" />
    </g>
  );
}

export function Figure({
  x = 200,
  y = 282,
  s = 0.52,
  ink = "#03161c",
  skin = "#f2cdbd",
  rim = "#3ce8ff",
  rim2 = "#c82828",
  hair = "long",
  headphones = false,
  umbrella = false,
}: {
  x?: number;
  y?: number;
  s?: number;
  ink?: string;
  skin?: string;
  rim?: string;
  rim2?: string;
  hair?: "long" | "spike" | "twintail";
  headphones?: boolean;
  umbrella?: boolean;
}) {
  const backHair =
    hair === "spike"
      ? "M0 -236 C32 -236 48 -216 50 -188 C64 -156 70 -108 64 -56 C72 -16 76 30 70 90 L-70 90 C-76 30 -72 -16 -64 -56 C-70 -108 -64 -156 -50 -188 C-48 -216 -32 -236 0 -236 Z"
      : "M0 -238 C34 -238 52 -218 54 -190 C72 -160 82 -104 74 -50 C86 -6 92 44 84 106 C92 156 86 204 76 248 L-76 248 C-86 204 -92 156 -84 106 C-92 44 -86 -6 -74 -50 C-82 -104 -72 -160 -54 -190 C-52 -218 -34 -238 0 -238 Z";
  const bangs =
    hair === "spike"
      ? "M-34 -200 L-56 -232 L-32 -220 L-38 -250 L-14 -226 L-6 -258 L8 -228 L28 -252 L26 -224 L52 -236 L36 -202 C46 -182 48 -162 42 -144 L-42 -144 C-48 -162 -46 -182 -34 -200 Z"
      : "M-30 -198 L-52 -228 L-30 -216 L-36 -246 L-12 -222 L-4 -254 L12 -224 L34 -248 L30 -220 L56 -232 L40 -200 C50 -180 52 -160 46 -142 L-46 -142 C-52 -160 -50 -180 -30 -198 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {umbrella ? (
        <g transform="translate(0 -322)">
          <path
            d="M-92 -6 A92 92 0 0 1 92 -6 Z"
            fill={ink}
            stroke={rim}
            strokeWidth="3"
            opacity="0.98"
          />
          <line x1="0" y1="-98" x2="0" y2="-6" stroke={rim2} strokeWidth="2" opacity="0.5" />
          <line x1="0" y1="-6" x2="0" y2="250" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        </g>
      ) : null}
      <path d={backHair} fill={ink} />
      {hair === "long" ? (
        <g fill={ink}>
          <path d="M-48 -140 C-62 -96 -62 -36 -50 36 L-36 36 C-46 -36 -46 -96 -38 -132 Z" />
          <path d="M48 -140 C62 -96 62 -36 50 36 L36 36 C46 -36 46 -96 38 -132 Z" />
        </g>
      ) : null}
      {hair === "twintail" ? (
        <g fill={ink}>
          <path d="M-48 -120 C-84 -84 -92 -24 -80 62 C-76 92 -70 112 -62 122 C-50 100 -56 40 -50 -12 C-46 -62 -44 -100 -40 -130 Z" />
          <path d="M48 -120 C84 -84 92 -24 80 62 C76 92 70 112 62 122 C50 100 56 40 50 -12 C46 -62 44 -100 40 -130 Z" />
        </g>
      ) : null}
      <path d={TORSO} fill={ink} />
      <path d={NECK} fill={skin} />
      <ellipse cx="0" cy="-166" rx="24" ry="32" fill={skin} />
      <path d={bangs} fill={ink} />
      <path
        d="M2 -252 C10 -272 30 -266 26 -246"
        fill="none"
        stroke={ink}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <Eyes />
      {headphones ? (
        <g>
          <path
            d="M-36 -198 A38 38 0 0 1 36 -198"
            fill="none"
            stroke={rim}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="-51" y="-170" width="13" height="24" rx="4" fill={ink} stroke={rim} strokeWidth="3" />
          <rect x="38" y="-170" width="13" height="24" rx="4" fill={ink} stroke={rim} strokeWidth="3" />
        </g>
      ) : null}
      <path
        d="M54 -188 C72 -158 82 -102 74 -48"
        fill="none"
        stroke={rim}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M74 246 C86 198 90 148 82 96"
        fill="none"
        stroke={rim}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M-54 -188 C-72 -158 -82 -102 -74 -48"
        fill="none"
        stroke={rim2}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.65"
      />
    </g>
  );
}

export function Bust({
  x = 200,
  y = 300,
  s = 0.6,
  ink = "#04141a",
  skin = "#f2cdbd",
  rim = "#3ce8ff",
  hair = "long",
}: {
  x?: number;
  y?: number;
  s?: number;
  ink?: string;
  skin?: string;
  rim?: string;
  hair?: "long" | "spike" | "twintail";
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-96 0 C-92 -60 -60 -110 -30 -128 L-24 -160 L24 -160 L30 -128 C60 -110 92 -60 96 0 Z" fill={ink} />
      <path d="M-24 -160 h48 v26 h-48 Z" fill={skin} />
      <ellipse cx="0" cy="-176" rx="25" ry="33" fill={skin} />
      <path
        d="M-30 -200 L-52 -230 L-30 -218 L-36 -248 L-12 -224 L-4 -256 L12 -226 L34 -250 L30 -222 L56 -234 L40 -202 C50 -182 52 -162 46 -144 L-46 -144 C-52 -162 -50 -182 -30 -200 Z"
        fill={ink}
      />
      {hair === "long" ? (
        <g fill={ink}>
          <path d="M-50 -150 C-70 -110 -70 -50 -56 10 L-40 10 C-52 -50 -52 -110 -42 -140 Z" />
          <path d="M50 -150 C70 -110 70 -50 56 10 L40 10 C52 -50 52 -110 42 -140 Z" />
        </g>
      ) : null}
      <Eyes y={-178} />
      <path
        d="M52 -196 C72 -164 82 -104 74 -52"
        fill="none"
        stroke={rim}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.9"
      />
    </g>
  );
}

export function Mecha({
  x = 200,
  y = 282,
  s = 0.58,
  ink = "#04141a",
  rim = "#3ce8ff",
  core = "#3ce8ff",
  accent = "#c82828",
}: {
  x?: number;
  y?: number;
  s?: number;
  ink?: string;
  rim?: string;
  core?: string;
  accent?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-52 244 L-44 120 L-18 120 L-26 244 Z" fill={ink} />
      <path d="M52 244 L44 120 L18 120 L26 244 Z" fill={ink} />
      <path d="M-64 244 C-70 160 -56 120 -34 96 L34 96 C56 120 70 160 64 244 Z" fill={ink} />
      <path d="M-34 96 L34 96 L26 142 L-26 142 Z" fill="#0a2830" />
      <circle cx="0" cy="120" r="26" fill={core} opacity="0.16" />
      <circle cx="0" cy="120" r="13" fill={core} opacity="0.9" />
      <circle cx="0" cy="120" r="5" fill="#eafcff" />
      <rect x="-24" y="28" width="48" height="42" rx="8" fill={ink} />
      <rect x="-17" y="43" width="34" height="7" rx="3.5" fill={core} />
      <line x1="0" y1="28" x2="0" y2="6" stroke={rim} strokeWidth="4" />
      <circle cx="0" cy="4" r="4.5" fill={accent} />
      <circle cx="-62" cy="122" r="20" fill={ink} stroke={rim} strokeWidth="3" />
      <circle cx="62" cy="122" r="20" fill={ink} stroke={rim} strokeWidth="3" />
      <path d="M-86 244 L-72 152 L-50 152 L-56 244 Z" fill={ink} />
      <path d="M86 244 L72 152 L50 152 L56 244 Z" fill={ink} />
      <path d="M64 244 C70 160 56 120 34 96" fill="none" stroke={rim} strokeWidth="3.5" opacity="0.8" />
    </g>
  );
}

export function Chibi({
  x = 200,
  y = 272,
  s = 0.5,
  ink = "#141126",
  skin = "#f6d7c4",
  hair = "#3ce8ff",
}: {
  x?: number;
  y?: number;
  s?: number;
  ink?: string;
  skin?: string;
  hair?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 0 L-19 -52 L19 -52 L26 0 Z" fill={ink} />
      <circle cx="0" cy="-102" r="46" fill={skin} />
      <path
        d="M-46 -96 C-50 -142 50 -142 46 -96 C32 -118 -32 -118 -46 -96 Z"
        fill={hair}
      />
      <path d="M-46 -92 C-58 -74 -56 -44 -46 -26 L-36 -30 C-42 -48 -42 -70 -36 -88 Z" fill={hair} />
      <path d="M46 -92 C58 -74 56 -44 46 -26 L36 -30 C42 -48 42 -70 36 -88 Z" fill={hair} />
      <path d="M2 -140 C10 -160 28 -154 24 -136" fill="none" stroke={hair} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="-15" cy="-104" rx="6" ry="8.5" fill="#101018" />
      <ellipse cx="15" cy="-104" rx="6" ry="8.5" fill="#101018" />
      <circle cx="-13" cy="-107" r="2" fill="#ffffff" />
      <circle cx="17" cy="-107" r="2" fill="#ffffff" />
      <path d="M-6 -88 Q0 -84 6 -88" fill="none" stroke="#b06a5a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-26" cy="-16" r="5" fill="#ff9ecb" opacity="0.8" />
      <circle cx="26" cy="-16" r="5" fill="#3ce8ff" opacity="0.8" />
    </g>
  );
}

export function Crane({
  x,
  y,
  s = 1,
  rot = 0,
  fill = "#eaf6f6",
  shade = "#9fc4c9",
  line = "#5d8a90",
}: {
  x: number;
  y: number;
  s?: number;
  rot?: number;
  fill?: string;
  shade?: string;
  line?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-6 -3 L-40 -30 L-18 2 Z" fill={shade} stroke={line} strokeWidth="1.4" />
      <path d="M-6 -3 L-38 -16 L-16 6 Z" fill={fill} stroke={line} strokeWidth="1.4" />
      <path d="M-24 2 L-44 10 L-18 10 Z" fill={shade} stroke={line} strokeWidth="1.4" />
      <path d="M14 -4 L44 -26 L22 0 Z" fill={fill} stroke={line} strokeWidth="1.4" />
      <path d="M16 -2 L42 -8 L20 6 Z" fill={shade} stroke={line} strokeWidth="1.4" />
      <path d="M22 0 L46 12 L16 10 Z" fill={fill} stroke={line} strokeWidth="1.4" />
      <path d="M-22 0 L22 0 L0 12 Z" fill={fill} stroke={line} strokeWidth="1.4" />
      <path d="M30 -22 L44 -34 L36 -16 Z" fill={fill} stroke={line} strokeWidth="1.4" />
    </g>
  );
}

export function PanelBorder({ color = "#141414", w = 8 }: { color?: string; w?: number }) {
  return (
    <g>
      <rect x={w / 2} y={w / 2} width={400 - w} height={300 - w} fill="none" stroke={color} strokeWidth={w} />
      <rect
        x={w + 5}
        y={w + 5}
        width={400 - 2 * w - 10}
        height={300 - 2 * w - 10}
        fill="none"
        stroke={color}
        strokeWidth="2"
        opacity="0.7"
      />
    </g>
  );
}
