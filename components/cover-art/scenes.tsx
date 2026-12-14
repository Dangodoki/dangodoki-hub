import type { ReactNode } from "react";
import {
  Arcs,
  Bust,
  Chibi,
  CommonDefs,
  Crane,
  Figure,
  Mecha,
  Moon,
  PanelBorder,
  Rain,
  Skyline,
  SpeedLines,
  Stars,
  Vignette,
  f2,
  mulberry,
} from "./primitives";

export const coverScenes = [
  "midnight-radio",
  "static-bloom",
  "paper-cranes",
  "moonlit-signals",
  "neon-shrine",
  "chrome-petals",
  "neon-alley",
  "cosplay-fit",
  "op-reaction",
  "studio-tour",
  "holo-tee",
  "enamel-pins",
  "badge-pack",
  "dango-loop",
  "rooftop-signal",
  "vhs-static",
  "chibi-turn",
  "ink-wash",
  "cel-rain",
  "speedpaint",
  "frame-breakdown",
  "crane-poster",
] as const;

export type CoverScene = (typeof coverScenes)[number];

/* ----------------------------------- scenes ----------------------------------- */

function midnightRadio(): ReactNode {
  const p = "mr";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="mr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c0f3d" />
        <stop offset="55%" stopColor="#8e2a5c" />
        <stop offset="100%" stopColor="#ff8a3d" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#mr-sky)" />
      <Stars seed={11} n={34} color="#ffe9c9" />
      <Moon p={p} cx={308} cy={64} r={40} core="#ffe9b0" />
      <Skyline seed={17} y={252} color="#2a1030" win="#ffb36b" winOp={0.6} accent="#ff5d3d" />
      <Skyline seed={29} y={278} color="#1a0a24" win="#ffd166" winOp={0.9} accent="#ff7ad9" minH={26} maxH={80} />
      <g>
        <rect x="202" y="92" width="5" height="190" fill="#170a20" />
        <rect x="188" y="140" width="33" height="4" fill="#170a20" />
        <rect x="192" y="176" width="25" height="4" fill="#170a20" />
        <rect x="196" y="212" width="17" height="4" fill="#170a20" />
        <ellipse cx="204" cy="112" rx="16" ry="8" fill="none" stroke="#ff8a3d" strokeWidth="3" transform="rotate(-18 204 112)" />
        <circle cx="204" cy="92" r="4" fill="#ffd166" />
      </g>
      <Arcs cx={204} cy={88} n={4} r0={12} step={16} color="#ffd166" />
      <rect x="52" y="240" width="160" height="36" fill="#170b1e" stroke="#ff8a3d" strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={66 + i * 26}
          y={272 - [10, 18, 14, 22, 8][i]}
          width="12"
          height={[10, 18, 14, 22, 8][i]}
          fill={i % 2 ? "#ff5d3d" : "#ffd166"}
          opacity="0.9"
        />
      ))}
      <Figure x={332} y={284} s={0.5} hair="long" headphones rim="#3ce8ff" rim2="#c82828" />
      <Vignette p={p} />
    </>
  );
}

function staticBloom(): ReactNode {
  const p = "sb";
  const petals = Array.from({ length: 8 }, (_, i) => (
    <ellipse
      key={i}
      cx="0"
      cy="-52"
      rx="21"
      ry="58"
      fill={`url(#${p}-chrome)`}
      opacity="0.85"
      transform={`rotate(${i * 45})`}
    />
  ));
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a0a44" />
        <stop offset="55%" stopColor="#7a1e5c" />
        <stop offset="100%" stopColor="#ff7aa8" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#sb-sky)" />
      <Stars seed={5} n={22} color="#ffd8f0" yMax={120} />
      <SpeedLines cx={200} cy={118} color="#ff7ad9" n={22} seed={8} len={120} />
      <g transform="translate(200 118)">
        {petals}
        <circle cx="0" cy="0" r="30" fill={`url(#${p}-softP)`} />
        <circle cx="0" cy="0" r="15" fill="#ffd9f0" />
        <circle cx="0" cy="0" r="7" fill="#ffffff" />
      </g>
      <path
        d="M200 170 C196 210 204 244 200 292"
        fill="none"
        stroke="#4a1030"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M200 236 C178 224 164 228 150 214 C168 214 182 220 200 236 Z" fill="#4a1030" />
      <path d="M202 258 C224 246 238 250 252 236 C234 236 220 242 202 258 Z" fill="#4a1030" />
      <Mecha x={322} y={292} s={0.52} ink="#12041f" rim="#ff5d3d" core="#ff5d3d" accent="#ffd166" />
      <Vignette p={p} />
    </>
  );
}

function paperCranes(): ReactNode {
  const p = "pcm";
  return (
    <>
      <CommonDefs p={p} />
      <defs>
        <linearGradient id="pcm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7b267" />
          <stop offset="55%" stopColor="#e76f51" />
          <stop offset="100%" stopColor="#9c2b4e" />
        </linearGradient>
        <pattern id="pcm-tone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
          <circle cx="2" cy="2" r="1.2" fill="#000000" opacity="0.4" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#pcm-sky)" />
      <rect width="400" height="150" fill="url(#pcm-tone)" opacity="0.4" />
      <circle cx="96" cy="76" r="52" fill="#141414" />
      <SpeedLines cx={230} cy={110} color="#141414" n={24} seed={6} len={80} />
      <path d="M0 190 L70 120 L140 175 L210 105 L290 180 L400 130 L400 300 L0 300 Z" fill="#4a2030" />
      <path d="M0 235 L90 165 L170 225 L260 155 L340 230 L400 195 L400 300 L0 300 Z" fill="#2a1220" />
      <Crane x={236} y={112} s={2.4} rot={-10} fill="#141414" shade="#000000" line="#000000" />
      <Crane x={120} y={70} s={1.3} rot={14} fill="#141414" shade="#000000" line="#000000" />
      <Crane x={310} y={180} s={0.9} rot={-20} fill="#141414" shade="#000000" line="#000000" />
      <g stroke="#141414" strokeWidth="1.4" opacity="0.7">
        {Array.from({ length: 22 }, (_, i) => {
          const x = (i * 37) % 400;
          const y = 150 + ((i * 53) % 140);
          return <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 14} />;
        })}
      </g>
      <rect x="150" y="238" width="110" height="62" fill="#141414" />
      <rect x="176" y="250" width="58" height="8" fill="#f7b267" />
      <rect x="176" y="264" width="40" height="6" fill="#f7b267" opacity="0.7" />
      <PanelBorder color="#141414" w={9} />
      <Vignette p={p} />
    </>
  );
}

function moonlitSignals(): ReactNode {
  const p = "msm";
  return (
    <>
      <CommonDefs p={p} />
      <defs>
        <linearGradient id="msm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2a6b" />
          <stop offset="60%" stopColor="#101a44" />
          <stop offset="100%" stopColor="#3d1454" />
        </linearGradient>
        <pattern id="msm-tone" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <circle cx="2" cy="2" r="1.1" fill="#ffffff" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#msm-sky)" />
      <rect width="400" height="160" fill="url(#msm-tone)" opacity="0.35" />
      <circle cx="312" cy="62" r="38" fill="#ffe9b0" />
      <circle cx="300" cy="54" r="7" fill="#e8c98a" />
      <circle cx="322" cy="72" r="5" fill="#e8c98a" />
      <ellipse cx="312" cy="180" rx="46" ry="10" fill="#ffe9b0" opacity="0.2" />
      <rect x="0" y="176" width="400" height="124" fill="#0a0f2e" />
      <g stroke="#f2e6c8" strokeWidth="1.2" opacity="0.45">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="0" y1={192 + i * 12} x2="400" y2={192 + i * 12} strokeDasharray="30 18" />
        ))}
      </g>
      <g stroke="#f2e6c8" strokeWidth="2.4">
        <line x1="58" y1="176" x2="58" y2="70" />
        <line x1="44" y1="176" x2="44" y2="120" />
        <line x1="72" y1="176" x2="72" y2="120" />
        <line x1="42" y1="96" x2="74" y2="96" />
        <line x1="48" y1="128" x2="68" y2="128" />
        <line x1="44" y1="160" x2="72" y2="160" />
      </g>
      <circle cx="58" cy="64" r="4" fill="#ffe9b0" />
      <Arcs cx={58} cy={58} color="#ffe9b0" n={4} r0={9} step={13} w={2} />
      <path d="M286 190 L330 168 L336 178 L292 202 Z" fill="#0a0f2e" stroke="#f2e6c8" strokeWidth="1.4" />
      <circle cx="322" cy="160" r="7" fill="#f2e6c8" />
      <SpeedLines cx={120} cy={120} color="#3d1454" n={18} seed={9} len={60} />
      <PanelBorder color="#d8d8d8" w={9} />
      <Vignette p={p} />
    </>
  );
}

function neonShrine(): ReactNode {
  const p = "ns";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="ns-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a1045" />
        <stop offset="60%" stopColor="#1a0b2e" />
        <stop offset="100%" stopColor="#0a0616" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#ns-sky)" />
      <Stars seed={14} n={20} />
      <Moon p={p} cx={70} cy={58} r={24} />
      <rect x="0" y="236" width="400" height="64" fill="#0d0618" />
      <ellipse cx="200" cy="244" rx="180" ry="16" fill={`url(#${p}-soft)`} opacity="0.25" />
      <g>
        <rect x="132" y="118" width="15" height="150" fill="#04141a" stroke="#1e9bb0" strokeWidth="2.5" />
        <rect x="253" y="118" width="15" height="150" fill="#04141a" stroke="#1e9bb0" strokeWidth="2.5" />
        <path d="M116 112 Q200 84 284 112 L284 132 Q200 106 116 132 Z" fill="#1c0a2e" stroke="#ff7ad9" strokeWidth="3" />
        <path d="M128 146 L272 146 L264 160 L136 160 Z" fill="#04141a" stroke="#1e9bb0" strokeWidth="2" />
        <rect x="128" y="196" width="144" height="10" fill="#04141a" stroke="#1e9bb0" strokeWidth="2" />
        <circle cx="139" cy="252" r="9" fill="#ff5d3d" opacity="0.95" />
        <circle cx="139" cy="252" r="20" fill={`url(#${p}-warm)`} opacity="0.8" />
        <circle cx="261" cy="252" r="9" fill="#ffd166" opacity="0.95" />
        <circle cx="261" cy="252" r="20" fill={`url(#${p}-warm)`} opacity="0.8" />
      </g>
      {Array.from({ length: 14 }, (_, i) => {
        const r = mulberry(31 + i);
        const px = f2(60 + r() * 280);
        const py = f2(60 + r() * 170);
        const rot = f2(r() * 80 - 40);
        return (
          <ellipse
            key={i}
            cx={px}
            cy={py}
            rx={f2(3 + r() * 4)}
            ry={f2(1.6 + r() * 2)}
            fill={r() < 0.5 ? "#ff9ecb" : "#3ce8ff"}
            opacity={f2(0.5 + r() * 0.4)}
            transform={`rotate(${rot} ${px} ${py})`}
          />
        );
      })}
      <Vignette p={p} />
    </>
  );
}

function chromePetals(): ReactNode {
  const p = "cp";
  const petals = Array.from({ length: 6 }, (_, i) => (
    <ellipse
      key={i}
      cx="0"
      cy="-56"
      rx="27"
      ry="64"
      fill={`url(#${p}-chrome)`}
      stroke="#ffffff"
      strokeOpacity="0.35"
      strokeWidth="1.5"
      transform={`rotate(${i * 60})`}
    />
  ));
  return (
    <>
      <CommonDefs p={p} />
      <radialGradient id="cp-bg" cx="50%" cy="38%" r="80%">
        <stop offset="0%" stopColor="#2a1440" />
        <stop offset="60%" stopColor="#160b28" />
        <stop offset="100%" stopColor="#0a0512" />
      </radialGradient>
      <rect width="400" height="300" fill="url(#cp-bg)" />
      <Stars seed={21} n={26} color="#e8e0ff" />
      <path
        d="M200 160 C196 205 206 240 200 292"
        fill="none"
        stroke="#3a1440"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path d="M200 220 C176 208 160 214 144 198 C164 198 182 206 200 220 Z" fill="#3a1440" />
      <path d="M201 246 C226 234 242 240 258 224 C238 224 220 232 201 246 Z" fill="#3a1440" />
      <g transform="translate(200 132)">
        {petals}
        <circle cx="0" cy="0" r="34" fill={`url(#${p}-softP)`} />
        <circle cx="0" cy="0" r="19" fill={`url(#${p}-chromeGold)`} />
        <circle cx="0" cy="0" r="8" fill="#fff6dd" />
      </g>
      {[
        [120, 80],
        [286, 96],
        [92, 190],
        [310, 210],
      ].map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r="3" fill="#ffffff" opacity="0.85" />
      ))}
      <path d="M96 60 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#ffffff" opacity="0.9" />
      <path d="M312 150 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#3ce8ff" opacity="0.9" />
      <Vignette p={p} />
    </>
  );
}

function neonAlley(): ReactNode {
  const p = "na";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="na-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c0f3d" />
        <stop offset="100%" stopColor="#0a0518" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#na-sky)" />
      <path d="M0 0 L122 58 L122 300 L0 300 Z" fill="#070a14" />
      <path d="M400 0 L278 58 L278 300 L400 300 Z" fill="#070a14" />
      <path d="M122 58 L278 58 L278 300 L122 300 Z" fill="#04060d" />
      <g stroke="#16233a" strokeWidth="1.4" opacity="0.8">
        <line x1="0" y1="0" x2="200" y2="150" />
        <line x1="400" y1="0" x2="200" y2="150" />
        <line x1="60" y1="300" x2="200" y2="150" />
        <line x1="340" y1="300" x2="200" y2="150" />
      </g>
      <path d="M0 40 Q200 120 400 40" fill="none" stroke="#0a1220" strokeWidth="2.5" />
      <path d="M0 90 Q200 160 400 90" fill="none" stroke="#0a1220" strokeWidth="2" />
      <g>
        <rect x="26" y="92" width="18" height="86" fill="#04121a" stroke="#3ce8ff" strokeWidth="2.5" />
        <rect x="26" y="92" width="18" height="86" fill="none" stroke="#3ce8ff" strokeWidth="8" opacity="0.18" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="31" y={104 + i * 18} width="8" height="10" fill="#3ce8ff" opacity="0.9" />
        ))}
        <rect x="352" y="120" width="26" height="60" fill="#1c0a1e" stroke="#ff4fd8" strokeWidth="2.5" />
        <rect x="352" y="120" width="26" height="60" fill="none" stroke="#ff4fd8" strokeWidth="8" opacity="0.18" />
        <rect x="358" y="130" width="14" height="8" fill="#ffc46b" opacity="0.9" />
        <rect x="358" y="146" width="14" height="8" fill="#ffc46b" opacity="0.7" />
        <rect x="80" y="150" width="14" height="52" fill="#14082e" stroke="#ff9a3d" strokeWidth="2" />
      </g>
      <ellipse cx="200" cy="272" rx="120" ry="16" fill="#14082e" />
      <rect x="120" y="266" width="46" height="3" fill="#3ce8ff" opacity="0.5" />
      <rect x="240" y="268" width="60" height="3" fill="#ff4fd8" opacity="0.45" />
      <rect x="180" y="270" width="40" height="2" fill="#ff9a3d" opacity="0.4" />
      <Figure x={200} y={290} s={0.5} ink="#02060c" rim="#3ce8ff" rim2="#c82828" umbrella hair="long" />
      <Vignette p={p} />
    </>
  );
}

function cosplayFit(): ReactNode {
  const p = "cf";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="cf-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a1245" />
        <stop offset="100%" stopColor="#0d0716" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#cf-sky)" />
      <ellipse cx="200" cy="140" rx="170" ry="130" fill={`url(#${p}-spot)`} />
      <circle cx="200" cy="185" r="105" fill="none" stroke="#ff7ad9" strokeWidth="2" strokeDasharray="7 7" opacity="0.6" />
      {[
        [200, 62],
        [200, 308],
        [77, 185],
        [323, 185],
      ].map(([tx, ty], i) => (
        <g key={i} stroke="#ff7ad9" strokeWidth="4" opacity="0.8">
          <line x1={tx} y1={ty - (i < 2 ? 14 : 0)} x2={tx} y2={ty + (i < 2 ? 14 : 0)} />
          <line x1={tx - (i >= 2 ? 14 : 0)} y1={ty} x2={tx + (i >= 2 ? 14 : 0)} y2={ty} />
        </g>
      ))}
      <Figure x={200} y={288} s={0.58} hair="twintail" rim="#ff7ad9" rim2="#ffd166" />
      <path d="M92 70 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4 Z" fill="#ffffff" opacity="0.95" />
      <path d="M312 210 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#ff9ecb" opacity="0.95" />
      <path d="M120 192 c-11 -13 -2 -28 11 -23 c-8 9 -6 18 5 22 c-12 3 -19 -2 -16 -2 c-9 -5 -9 -15 0 -19 Z" fill="#ff5d7a" opacity="0.9" />
      <Vignette p={p} />
    </>
  );
}

function opReaction(): ReactNode {
  const p = "op";
  const bars = [12, 26, 18, 34, 22, 30, 14, 24, 16];
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="op-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c1440" />
        <stop offset="100%" stopColor="#08061a" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#op-sky)" />
      <Stars seed={33} n={16} yMax={80} />
      <g>
        <rect x="78" y="64" width="236" height="168" rx="12" fill="#241a4a" stroke="#4a2a7e" strokeWidth="4" />
        <rect x="98" y="86" width="188" height="112" fill="#0a1230" stroke="#2a1a5e" strokeWidth="2" />
        {Array.from({ length: 7 }, (_, i) => (
          <line key={i} x1="98" y1={96 + i * 16} x2="286" y2={96 + i * 16} stroke="#3ce8ff" strokeWidth="1" opacity="0.12" />
        ))}
        <circle cx="200" cy="140" r="34" fill={`url(#${p}-softP)`} opacity="0.9" />
        <path d="M186 122 L186 158 L214 140 Z" fill="#ff7ad9" />
        <circle cx="322" cy="92" r="7" fill="#c82828" />
        <circle cx="322" cy="116" r="7" fill="#22304a" />
        <circle cx="322" cy="140" r="7" fill="#22304a" />
        <circle cx="60" cy="148" r="24" fill="none" stroke="#3a2a6e" strokeWidth="5" />
        <circle cx="340" cy="148" r="24" fill="none" stroke="#3a2a6e" strokeWidth="5" />
      </g>
      <g>
        {bars.map((h, i) => (
          <rect
            key={i}
            x={110 + i * 22}
            y={252 - h}
            width="12"
            height={h}
            fill={["#3ce8ff", "#ff5d7a", "#ffd166"][i % 3]}
            opacity="0.9"
          />
        ))}
      </g>
      <Figure x={352} y={286} s={0.48} ink="#02060c" hair="spike" rim="#3ce8ff" rim2="#c82828" />
      <Vignette p={p} />
    </>
  );
}

function studioTour(): ReactNode {
  const p = "st";
  const bulbColors = ["#3ce8ff", "#ff5d7a", "#ffd166", "#8f6bff", "#3ce8ff", "#ff5d7a", "#ffd166", "#3ce8ff", "#ff9ecb"];
  const bulbPos: [number, number][] = [
    [30, 58], [75, 72], [120, 80], [165, 82], [210, 80], [255, 72], [300, 58], [345, 42], [380, 30],
  ];
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#33200f" />
        <stop offset="100%" stopColor="#120a05" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#st-sky)" />
      <ellipse cx="200" cy="140" rx="190" ry="120" fill={`url(#${p}-spot)`} opacity="0.6" />
      <ellipse cx="200" cy="250" rx="200" ry="60" fill={`url(#${p}-warm)`} opacity="0.3" />
      <path d="M0 34 Q200 116 400 34" fill="none" stroke="#2a2018" strokeWidth="2.5" />
      {bulbPos.map(([bx, by], i) => (
        <g key={i}>
          <circle cx={bx} cy={by + 8} r="9" fill={bulbColors[i]} opacity="0.22" />
          <circle cx={bx} cy={by + 8} r="4" fill={bulbColors[i]} />
        </g>
      ))}
      <g transform="translate(56 66) rotate(-7)">
        <rect x="0" y="0" width="96" height="24" fill="#e8e4da" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={8 + i * 30} y="0" width="14" height="24" fill="#141414" transform={`skewX(-18)`} opacity="0.9" />
        ))}
        <rect x="0" y="24" width="96" height="62" fill="#1a140f" stroke="#3a2c1e" strokeWidth="3" />
        <rect x="10" y="36" width="76" height="14" fill="#0d0a07" />
        <rect x="10" y="58" width="50" height="8" fill="#4a7c85" opacity="0.7" />
      </g>
      <g>
        <circle cx="318" cy="96" r="30" fill="#0d0a07" stroke="#4a7c85" strokeWidth="4" />
        <circle cx="318" cy="96" r="10" fill="#1a140f" stroke="#4a7c85" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={318 + Math.cos((i * Math.PI * 2) / 5) * 20} cy={96 + Math.sin((i * Math.PI * 2) / 5) * 20} r="3" fill="#4a7c85" />
        ))}
        <circle cx="362" cy="126" r="22" fill="#0d0a07" stroke="#4a7c85" strokeWidth="4" />
        <circle cx="362" cy="126" r="7" fill="#1a140f" stroke="#4a7c85" strokeWidth="2" />
      </g>
      <g>
        <rect x="238" y="196" width="120" height="36" rx="7" fill="#c82828" opacity="0.92" />
        <rect x="238" y="196" width="120" height="36" rx="7" fill="none" stroke="#7a1a1a" strokeWidth="3" />
        <text x="298" y="220" textAnchor="middle" fontFamily="monospace" fontSize="15" fontWeight="bold" fill="#ffffff" letterSpacing="3">
          ON AIR
        </text>
      </g>
      <Figure x={104} y={288} s={0.44} ink="#050302" skin="#e8bfa8" rim="#ffd166" rim2="#c82828" hair="long" />
      <Vignette p={p} />
    </>
  );
}

function holoTee(): ReactNode {
  const p = "ht";
  const shirt = "M118 92 L282 92 L298 126 L278 150 L278 258 L122 258 L122 150 L102 126 Z";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="ht-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c2450" />
        <stop offset="100%" stopColor="#0a0d1e" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#ht-sky)" />
      <ellipse cx="200" cy="150" rx="170" ry="140" fill={`url(#${p}-spot)`} />
      <g>
        <path d="M200 66 q0 -16 16 -16" fill="none" stroke="#9fb8c4" strokeWidth="5" strokeLinecap="round" />
        <line x1="140" y1="74" x2="260" y2="74" stroke="#9fb8c4" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d={shirt} fill="#0a1420" />
      <path d={shirt} fill={`url(#${p}-holo)`} opacity="0.9" />
      <path d={shirt} fill="none" stroke="#dffaff" strokeWidth="2.5" opacity="0.7" />
      <path d="M158 92 Q200 122 242 92" fill="none" stroke="#04101a" strokeWidth="9" />
      <path d="M146 100 L254 100" stroke="#dffaff" strokeWidth="2" opacity="0.4" />
      <path d="M92 118 l14 -18 M308 118 l-14 -18" stroke="#9fb8c4" strokeWidth="4" strokeLinecap="round" />
      <path d="M104 132 l10 -14 M296 132 l-10 -14" stroke="#9fb8c4" strokeWidth="4" strokeLinecap="round" />
      <path d="M112 252 l176 0" stroke="#3ce8ff" strokeWidth="3" opacity="0.5" />
      <path d="M118 258 l164 0" stroke="#c82828" strokeWidth="3" opacity="0.5" />
      <path d="M88 60 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#ffffff" opacity="0.9" />
      <path d="M318 210 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#ff7ad9" opacity="0.9" />
      <Vignette p={p} />
    </>
  );
}

function enamelPins(): ReactNode {
  const p = "ep";
  const pins: {
    cx: number;
    cy: number;
    r: number;
    fill: string;
    icon: ReactNode;
  }[] = [
    {
      cx: 158,
      cy: 118,
      r: 26,
      fill: "#3ce8ff",
      icon: <path d="M0 -12 L3.5 -4 L12 -4 L5.5 1.5 L8 10 L0 5 L-8 10 L-5.5 1.5 L-12 -4 L-3.5 -4 Z" fill="#062a30" transform="translate(158 118)" />,
    },
    {
      cx: 252,
      cy: 104,
      r: 24,
      fill: "#ff5d7a",
      icon: <path d="M0 9 C-10 0 -14 -6 -14 -10 A7 7 0 0 1 14 -10 C14 -6 10 0 0 9 Z" fill="#3a0a14" transform="translate(252 104)" />,
    },
    {
      cx: 138,
      cy: 196,
      r: 24,
      fill: "#ffd166",
      icon: <path d="M4 -14 L-8 2 L-1 2 L-4 14 L8 -2 L1 -2 Z" fill="#4a3208" transform="translate(138 196)" />,
    },
    {
      cx: 268,
      cy: 190,
      r: 25,
      fill: "#8f6bff",
      icon: <path d="M8 -12 A15 15 0 1 0 8 12 A12 12 0 1 1 8 -12 Z" fill="#1c1040" transform="translate(268 190)" />,
    },
    {
      cx: 204,
      cy: 76,
      r: 20,
      fill: "#ff9ecb",
      icon: <circle cx="204" cy="76" r="7" fill="#4a1030" />,
    },
  ];
  return (
    <>
      <CommonDefs p={p} />
      <radialGradient id="ep-bg" cx="50%" cy="42%" r="75%">
        <stop offset="0%" stopColor="#241640" />
        <stop offset="100%" stopColor="#0a0614" />
      </radialGradient>
      <rect width="400" height="300" fill="url(#ep-bg)" />
      <ellipse cx="200" cy="160" rx="160" ry="110" fill={`url(#${p}-soft)`} opacity="0.18" />
      <ellipse cx="200" cy="270" rx="170" ry="24" fill="#000000" opacity="0.45" />
      {pins.map((pin, i) => (
        <g key={i}>
          <rect x={pin.cx - 5} y={pin.cy - pin.r - 8} width="10" height="16" rx="3" fill="#3a3f4a" transform={`rotate(${(i - 2) * 8} ${pin.cx} ${pin.cy})`} />
          <circle cx={pin.cx} cy={pin.cy} r={pin.r} fill={pin.fill} stroke="#101018" strokeWidth="4" />
          <circle cx={pin.cx} cy={pin.cy} r={pin.r - 5} fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" />
          {pin.icon}
          <ellipse cx={pin.cx - pin.r * 0.35} cy={pin.cy - pin.r * 0.42} rx={pin.r * 0.34} ry={pin.r * 0.2} fill="#ffffff" opacity="0.5" transform={`rotate(-24 ${pin.cx} ${pin.cy})`} />
        </g>
      ))}
      <Vignette p={p} />
    </>
  );
}

function badgePack(): ReactNode {
  const p = "bp";
  const hex = (cx: number, cy: number, r: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (60 * i - 90);
      pts.push(`${f2(cx + r * Math.cos(a))},${f2(cy + r * 0.92 * Math.sin(a))}`);
    }
    return pts.join(" ");
  };
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="bp-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c2050" />
        <stop offset="100%" stopColor="#080a1e" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#bp-sky)" />
      <Stars seed={41} n={18} />
      <polygon points={hex(214, 168, 74)} fill="#1c2a55" stroke="#6a7bd0" strokeWidth="3" />
      <polygon points={hex(202, 152, 74)} fill="#16204a" stroke="#6a7bd0" strokeWidth="3" />
      <polygon points={hex(190, 136, 76)} fill={`url(#${p}-chrome)`} stroke="#eaf6ff" strokeWidth="3.5" />
      <g transform="translate(190 136)">
        <path d="M0 -26 L7 -9 L25 -9 L11 4 L16 22 L0 11 L-16 22 L-11 4 L-25 -9 L-7 -9 Z" fill="#ffffff" opacity="0.95" />
        <path d="M16 -20 L22 -12 L30 -14 L24 -6 L28 2 L18 -2 L14 -12 Z" fill="#ffe9a8" opacity="0.95" transform="translate(0 0)" />
      </g>
      <ellipse cx="190" cy="222" rx="90" ry="10" fill={`url(#${p}-soft)`} opacity="0.4" />
      <text x="200" y="256" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#9db4b8" letterSpacing="3">
        COLLECTOR SET ×6
      </text>
      <Vignette p={p} />
    </>
  );
}

function dangoLoop(): ReactNode {
  const p = "dl";
  const balls: [number, number, string][] = [
    [168, 192, "#ff4d8d"],
    [216, 160, "#fff3b0"],
    [264, 128, "#4de08a"],
  ];
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="dl-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3d1145" />
        <stop offset="100%" stopColor="#14051f" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#dl-sky)" />
      <Stars seed={51} n={24} color="#ffd8ec" />
      <Moon p={p} cx={322} cy={58} r={34} glow="pink" core="#ffe9f4" />
      <path
        d="M96 244 A150 150 0 0 1 316 66"
        fill="none"
        stroke="#3ce8ff"
        strokeWidth="3"
        strokeDasharray="10 8"
        opacity="0.6"
        markerEnd="url(#dl-arrow)"
      />
      <defs>
        <marker id="dl-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#3ce8ff" />
        </marker>
      </defs>
      <line x1="92" y1="252" x2="330" y2="86" stroke="#e8c07a" strokeWidth="7" strokeLinecap="round" />
      {balls.map(([bx, by, fill], i) => (
        <g key={i}>
          <circle cx={bx} cy={by} r="27" fill={fill} stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2" />
          <ellipse cx={bx - 9} cy={by - 11} rx="8" ry="5" fill="#ffffff" opacity="0.7" transform={`rotate(-24 ${bx} ${by})`} />
          {i === 0 ? (
            <path d={`M${bx - 20} ${by - 8} A22 22 0 0 1 ${bx + 6} ${by - 24} L${bx + 4} ${by - 12} A16 16 0 0 0 ${bx - 18} ${by - 2} Z`} fill="#c22a63" opacity="0.9" />
          ) : null}
        </g>
      ))}
      <path d="M238 150 q6 14 -2 22 q-8 -8 -2 -22 Z" fill="#5a2a1a" opacity="0.9" />
      <path d="M118 216 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#ffffff" opacity="0.9" />
      <path d="M296 176 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#ff9ecb" opacity="0.9" />
      <Vignette p={p} />
    </>
  );
}

function rooftopSignal(): ReactNode {
  const p = "rs";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c1440" />
        <stop offset="70%" stopColor="#2a1050" />
        <stop offset="100%" stopColor="#ff7a3d" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#rs-sky)" />
      <Stars seed={61} n={18} yMax={90} color="#ffd8b0" />
      <Rain seed={15} n={52} op={0.35} />
      <defs>
        <linearGradient id="rs-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff8a3d" stopOpacity="0" />
          <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <rect x="0" y="150" width="400" height="110" fill="url(#rs-dusk)" />
      <Skyline seed={71} y={238} color="#1a0a2e" win="#ffb36b" winOp={0.6} accent="#ff5d3d" minH={30} maxH={90} />
      <rect x="0" y="256" width="400" height="44" fill="#0d0618" />
      <rect x="0" y="256" width="400" height="3" fill="#ff8a3d" opacity="0.5" />
      <g stroke="#2a1440" strokeWidth="3">
        <line x1="252" y1="256" x2="252" y2="80" />
        <line x1="288" y1="256" x2="288" y2="110" />
        <line x1="252" y1="110" x2="288" y2="110" />
        <line x1="252" y1="150" x2="288" y2="150" />
        <line x1="252" y1="196" x2="288" y2="196" />
        <line x1="252" y1="230" x2="288" y2="230" />
        <line x1="270" y1="80" x2="270" y2="52" />
      </g>
      <circle cx="270" cy="48" r="5" fill="#ffd166" />
      <circle cx="270" cy="48" r="14" fill={`url(#${p}-warm)`} opacity="0.9" />
      <Arcs cx={270} cy={44} color="#3ce8ff" n={3} r0={10} step={14} />
      <Arcs cx={270} cy={44} color="#ff7ad9" n={3} r0={19} step={14} op={0.6} />
      <path d="M252 80 Q200 110 120 96" fill="none" stroke="#2a1440" strokeWidth="2" />
      <ellipse cx="270" cy="266" rx="46" ry="6" fill="#ff8a3d" opacity="0.25" />
      <Figure x={96} y={272} s={0.44} ink="#0d0618" hair="long" rim="#ffb36b" rim2="#ff5d3d" />
      <Vignette p={p} />
    </>
  );
}

function vhsStatic(): ReactNode {
  const p = "vs";
  const r = mulberry(77);
  const noise: ReactNode[] = [];
  for (let i = 0; i < 240; i++) {
    noise.push(
      <rect
        key={i}
        x={f2(r() * 400)}
        y={f2(r() * 300)}
        width={f2(1.5 + r() * 3)}
        height={f2(1.5 + r() * 3)}
        fill={["#3ce8ff", "#9fd8e0", "#ff7ad9", "#ffb36b", "#e8f6f6"][Math.floor(r() * 5)]}
        opacity={f2(0.15 + r() * 0.5)}
      />,
    );
  }
  return (
    <>
      <CommonDefs p={p} />
      <rect width="400" height="300" fill="#160b2e" />
      {noise}
      <ellipse cx="200" cy="160" rx="130" ry="120" fill={`url(#${p}-soft)`} opacity="0.45" />
      <Figure x={200} y={288} s={0.62} ink="#020608" skin="#0a1420" rim="#3ce8ff" rim2="#3ce8ff" hair="long" />
      {[70, 168, 252].map((y, i) => (
        <g key={i}>
          <rect x="0" y={y} width="400" height="9" fill="#000000" opacity="0.4" />
          <rect x={i * 60} y={y + 9} width="400" height="2" fill="#3ce8ff" opacity="0.2" />
        </g>
      ))}
      <text x="16" y="30" fontFamily="monospace" fontSize="13" fill="#e8f6f6" opacity="0.85" letterSpacing="2">
        ▶ PLAY
      </text>
      <circle cx="352" cy="24" r="5" fill="#c82828" />
      <text x="330" y="30" fontFamily="monospace" fontSize="11" fill="#ffb0a0" letterSpacing="2">
        REC
      </text>
      <Vignette p={p} />
    </>
  );
}

function chibiTurn(): ReactNode {
  const p = "ct";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="ct-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a1445" />
        <stop offset="100%" stopColor="#0d0618" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#ct-sky)" />
      <ellipse cx="200" cy="150" rx="180" ry="120" fill={`url(#${p}-spot)`} />
      <circle
        cx="200"
        cy="180"
        r="120"
        fill="none"
        stroke="#ff7ad9"
        strokeWidth="2"
        strokeDasharray="4 10"
        opacity="0.55"
      />
      <path
        d="M286 92 A96 96 0 0 1 316 140"
        fill="none"
        stroke="#ff7ad9"
        strokeWidth="3"
        markerEnd="url(#ct-arrow)"
        opacity="0.9"
      />
      <defs>
        <marker id="ct-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#ff7ad9" />
        </marker>
      </defs>
      <Chibi x={200} y={274} s={0.72} hair="#3ce8ff" />
      <Chibi x={92} y={282} s={0.5} hair="#ff5d7a" ink="#1c0a14" />
      <Chibi x={310} y={282} s={0.5} hair="#ffd166" ink="#241a04" />
      {[
        [200, 40],
        [80, 90],
        [322, 96],
      ].map(([sx, sy], i) => (
        <path key={i} d={`M${sx - 5} ${sy} l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z`} fill="#ffffff" opacity="0.85" />
      ))}
      <Vignette p={p} />
    </>
  );
}

function inkWash(): ReactNode {
  const p = "iw";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="iw-paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ece2cc" />
        <stop offset="100%" stopColor="#d5c8a8" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#iw-paper)" />
      <circle cx="298" cy="76" r="46" fill="#b3372f" opacity="0.92" />
      <ellipse cx="200" cy="120" rx="220" ry="18" fill="#f6efdd" opacity="0.7" />
      <ellipse cx="200" cy="170" rx="240" ry="20" fill="#f6efdd" opacity="0.55" />
      <path d="M0 210 L60 140 L120 195 L190 120 L260 200 L330 150 L400 205 L400 300 L0 300 Z" fill="#2b2b33" opacity="0.85" />
      <path d="M0 245 L80 180 L160 240 L250 170 L340 245 L400 210 L400 300 L0 300 Z" fill="#1a1a21" />
      <path d="M0 275 L100 230 L200 275 L300 235 L400 280 L400 300 L0 300 Z" fill="#0e0e13" />
      <Crane x={118} y={86} s={1.6} rot={-8} fill="#1a1a20" shade="#0e0e13" line="#0e0e13" />
      <path d="M40 262 Q200 244 360 262" fill="none" stroke="#8a5a4a" strokeWidth="4" opacity="0.8" />
      <rect x="14" y="14" width="372" height="272" fill="none" stroke="#26262e" strokeWidth="3" />
      <Vignette p={p} />
    </>
  );
}

function celRain(): ReactNode {
  const p = "cr";
  const r = mulberry(19);
  const rain: ReactNode[] = [];
  for (let i = 0; i < 40; i++) {
    const x = f2(84 + r() * 232);
    const y = f2(56 + r() * 150);
    rain.push(<line key={i} x1={x} y1={y} x2={f2(x - 3)} y2={f2(y + 12)} stroke="#9fd8e0" strokeWidth="1" opacity="0.4" />);
  }
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="cr-room" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0b1220" />
        <stop offset="100%" stopColor="#04060b" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#cr-room)" />
      <rect x="64" y="34" width="272" height="188" fill="#060b16" stroke="#1e2c3a" strokeWidth="7" />
      <linearGradient id="cr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#274a7d" />
        <stop offset="55%" stopColor="#12244a" />
        <stop offset="100%" stopColor="#ff7a3d" />
      </linearGradient>
      <rect x="75" y="45" width="250" height="166" fill="url(#cr-sky)" />
      <circle cx="290" cy="80" r="18" fill="#e8f4f4" opacity="0.9" />
      <circle cx="284" cy="76" r="16" fill="#0d1e30" opacity="0.9" />
      <ellipse cx="140" cy="180" rx="60" ry="14" fill="#3ce8ff" opacity="0.28" />
      <ellipse cx="250" cy="196" rx="40" ry="10" fill="#ff5d3d" opacity="0.3" />
      <ellipse cx="200" cy="160" rx="20" ry="8" fill="#ffd166" opacity="0.28" />
      <Skyline seed={83} y={205} color="#120a20" win="#ffb36b" winOp={0.85} accent="#ff5d3d" minH={30} maxH={70} />
      {rain}
      <line x1="200" y1="45" x2="200" y2="211" stroke="#1e2c3a" strokeWidth="5" />
      <line x1="75" y1="128" x2="325" y2="128" stroke="#1e2c3a" strokeWidth="5" />
      <Bust x={200} y={300} s={0.62} ink="#02070c" rim="#3ce8ff" hair="long" />
      <g>
        <rect x="312" y="238" width="34" height="30" rx="4" fill="#3a1440" stroke="#8a5a6a" strokeWidth="2" />
        <path d="M330 238 q-4 -14 4 -20 M338 238 q-4 -12 4 -18" fill="none" stroke="#9fd8e0" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      </g>
      <Vignette p={p} />
    </>
  );
}

function speedpaint(): ReactNode {
  const p = "sp";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c1030" />
        <stop offset="100%" stopColor="#0a0516" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#sp-sky)" />
      <g transform="rotate(-4 200 150)">
        <rect x="58" y="46" width="284" height="208" fill="#efe9dc" />
        <rect x="58" y="46" width="284" height="208" fill="none" stroke="#b8ad96" strokeWidth="3" />
        <rect x="46" y="38" width="34" height="12" fill="#d8cdb4" opacity="0.9" transform="rotate(-24 46 38)" />
        <rect x="322" y="242" width="34" height="12" fill="#d8cdb4" opacity="0.9" transform="rotate(-24 322 242)" />
        <g stroke="#8a8378" strokeWidth="2" fill="none" opacity="0.9">
          <path d="M110 200 L110 96 L290 96 L290 200" />
          <path d="M110 96 Q200 66 290 96" />
          <line x1="110" y1="200" x2="290" y2="200" />
          <line x1="110" y1="150" x2="290" y2="150" />
        </g>
        <circle cx="250" cy="86" r="14" fill="#c0392b" opacity="0.9" />
        <path d="M96 190 C140 160 170 176 210 150 C250 124 280 140 316 108" fill="none" stroke="#3ce8ff" strokeWidth="11" strokeLinecap="round" />
        <path d="M110 220 C160 200 220 214 300 186" fill="none" stroke="#e8b64c" strokeWidth="8" strokeLinecap="round" opacity="0.9" />
        <path d="M120 120 C150 140 170 132 200 150" fill="none" stroke="#8f6bff" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
      </g>
      <g transform="translate(312 238) rotate(38)">
        <rect x="-6" y="-60" width="12" height="60" rx="4" fill="#1c2733" />
        <rect x="-6" y="-66" width="12" height="10" fill="#c9a86a" />
        <path d="M-6 -60 L6 -60 L0 44 Z" fill="#d8b48a" />
        <path d="M-6 -60 L6 -60 L0 44 Z" fill="none" stroke="#8a6a44" strokeWidth="1.5" />
      </g>
      <Vignette p={p} />
    </>
  );
}

function frameBreakdown(): ReactNode {
  const p = "fb";
  const frames = [
    { icon: <circle cx="0" cy="0" r="16" fill="none" stroke="#3ce8ff" strokeWidth="4" />, label: "KEY" },
    { icon: <path d="M-20 14 L0 -18 L20 14 Z" fill="none" stroke="#ff9ecb" strokeWidth="4" strokeLinejoin="round" />, label: "POSE" },
    { icon: <path d="M-18 -14 L18 -14 L18 14 L-18 14 Z M-8 -4 L8 -4 M-8 4 L8 4" fill="none" stroke="#ffd166" strokeWidth="4" />, label: "INBET" },
    { icon: <path d="M-20 0 Q-10 -18 0 -6 Q10 6 20 -10" fill="none" stroke="#8f6bff" strokeWidth="4" />, label: "CLEAN" },
  ];
  const holes: ReactNode[] = [];
  for (let i = 0; i < 12; i++) {
    holes.push(<rect key={`t${i}`} x={16 + i * 33} y={98} width="12" height="8" rx="2" fill="#05070c" stroke="#3a2a6e" strokeWidth="1.5" />);
    holes.push(<rect key={`b${i}`} x={16 + i * 33} y={204} width="12" height="8" rx="2" fill="#05070c" stroke="#3a2a6e" strokeWidth="1.5" />);
  }
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="fb-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#181030" />
        <stop offset="100%" stopColor="#0a0616" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#fb-sky)" />
      <rect x="10" y="88" width="380" height="134" fill="#1c1440" stroke="#3a2a6e" strokeWidth="4" />
      {holes}
      {frames.map((f, i) => {
        const fx = 34 + i * 92;
        return (
          <g key={i}>
            <rect x={fx} y={106} width="76" height="88" fill="#120a2e" stroke="#3a2a6e" strokeWidth="2" />
            <g transform={`translate(${fx + 38} 150)`}>{f.icon}</g>
            <text x={fx + 38} y={206} textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#8a7bd0" letterSpacing="1">
              {f.label}
            </text>
            {i < 3 ? (
              <path d={`M${fx + 82} 140 l10 10 M${fx + 92} 140 l-10 10`} stroke="#3ce8ff" strokeWidth="2.5" opacity="0.8" />
            ) : null}
          </g>
        );
      })}
      <text x="200" y="52" textAnchor="middle" fontFamily="monospace" fontSize="12" fill="#c8b8ff" letterSpacing="4">
        BREAKDOWN // 12F
      </text>
      <Vignette p={p} />
    </>
  );
}

function cranePoster(): ReactNode {
  const p = "cpst";
  return (
    <>
      <CommonDefs p={p} />
      <linearGradient id="cpst-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#241640" />
        <stop offset="60%" stopColor="#3d1454" />
        <stop offset="100%" stopColor="#ff7a3d" />
      </linearGradient>
      <rect width="400" height="300" fill="url(#cpst-sky)" />
      <Stars seed={91} n={26} />
      <Arcs cx={200} cy={180} color="#3ce8ff" n={5} r0={20} step={22} w={3} op={0.7} />
      <Arcs cx={200} cy={180} color="#ff7ad9" n={5} r0={30} step={22} w={2.5} op={0.55} />
      <ellipse cx="200" cy="190" rx="150" ry="14" fill={`url(#${p}-soft)`} opacity="0.4" />
      <Crane x={200} y={170} s={4.4} rot={-6} />
      <rect x="312" y="52" width="52" height="52" fill="#c82828" opacity="0.92" transform="rotate(6 338 78)" />
      <rect x="322" y="62" width="32" height="32" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.9" transform="rotate(6 338 78)" />
      <rect x="330" y="68" width="16" height="20" fill="#ffffff" opacity="0.9" transform="rotate(6 338 78)" />
      <rect x="30" y="24" width="70" height="18" fill="#e8e4da" opacity="0.85" transform="rotate(-8 30 24)" />
      <rect x="300" y="240" width="80" height="18" fill="#e8e4da" opacity="0.85" transform="rotate(7 300 240)" />
      <path d="M60 262 Q200 246 340 262" fill="none" stroke="#3ce8ff" strokeWidth="2" opacity="0.4" />
      <Vignette p={p} />
    </>
  );
}

export const SCENES: Record<CoverScene, ReactNode> = {
  "midnight-radio": midnightRadio(),
  "static-bloom": staticBloom(),
  "paper-cranes": paperCranes(),
  "moonlit-signals": moonlitSignals(),
  "neon-shrine": neonShrine(),
  "chrome-petals": chromePetals(),
  "neon-alley": neonAlley(),
  "cosplay-fit": cosplayFit(),
  "op-reaction": opReaction(),
  "studio-tour": studioTour(),
  "holo-tee": holoTee(),
  "enamel-pins": enamelPins(),
  "badge-pack": badgePack(),
  "dango-loop": dangoLoop(),
  "rooftop-signal": rooftopSignal(),
  "vhs-static": vhsStatic(),
  "chibi-turn": chibiTurn(),
  "ink-wash": inkWash(),
  "cel-rain": celRain(),
  "speedpaint": speedpaint(),
  "frame-breakdown": frameBreakdown(),
  "crane-poster": cranePoster(),
};
