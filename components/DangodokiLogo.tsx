import {
  GRUNGE_BASELINE,
  GRUNGE_VIEW_H,
  GrungeDefs,
} from "./grunge";

const INK = "currentColor";
const LOGO_FONT =
  "var(--font-chakra-petch),'Arial Black','Helvetica Neue',sans-serif";
const BRACKET_FONT = LOGO_FONT;

const WORD = "DANGODOKI";
const SLOT = 68;
const LETTER_X = 118;
const SLOT_W = 56;
const QUIRK_INDEX = 2; // "N" -> mirrored, renders as И
const VIEW_W = 840;

const speckles: { cx: number; cy: number; r: number; fill: string; opacity: number }[] = [
  { cx: 36, cy: 34, r: 2, fill: INK, opacity: 0.5 },
  { cx: 52, cy: 96, r: 1.6, fill: INK, opacity: 0.4 },
  { cx: 96, cy: 22, r: 2.4, fill: INK, opacity: 0.45 },
  { cx: 140, cy: 112, r: 1.8, fill: INK, opacity: 0.6 },
  { cx: 188, cy: 18, r: 2, fill: INK, opacity: 0.4 },
  { cx: 236, cy: 110, r: 2.2, fill: INK, opacity: 0.5 },
  { cx: 282, cy: 26, r: 1.5, fill: INK, opacity: 0.55 },
  { cx: 330, cy: 116, r: 2, fill: INK, opacity: 0.4 },
  { cx: 378, cy: 20, r: 2.6, fill: INK, opacity: 0.45 },
  { cx: 430, cy: 108, r: 1.7, fill: INK, opacity: 0.5 },
  { cx: 480, cy: 24, r: 2, fill: INK, opacity: 0.5 },
  { cx: 528, cy: 114, r: 1.9, fill: INK, opacity: 0.45 },
  { cx: 580, cy: 20, r: 2.3, fill: INK, opacity: 0.4 },
  { cx: 628, cy: 104, r: 1.6, fill: INK, opacity: 0.6 },
  { cx: 676, cy: 30, r: 2, fill: INK, opacity: 0.45 },
  { cx: 720, cy: 88, r: 1.8, fill: INK, opacity: 0.4 },
  { cx: 60, cy: 122, r: 2.4, fill: INK, opacity: 0.35 },
  { cx: 740, cy: 120, r: 2, fill: INK, opacity: 0.35 },
];

export function DangodokiLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="14 0 812 140"
      className={className}
      role="img"
      aria-label="DANGODOKI"
    >
      {/* no stencil slits — clean angular letterforms, light edge wear only */}
      <GrungeDefs id="dgo" width={VIEW_W} height={GRUNGE_VIEW_H} slitXs={[]} />

      {/* square brackets — same face as the [ + UPLOAD ] button */}
      <g
        style={{ fontFamily: BRACKET_FONT }}
        fontWeight="700"
        fontSize="104"
        fill={INK}
      >
        <text x="46" y="106" textAnchor="middle">[</text>
        <text x="796" y="106" textAnchor="middle">]</text>
      </g>

      {/* wordmark — angular industrial caps, mirrored N quirk */}
      <g
        style={{ fontFamily: LOGO_FONT }}
        fontWeight="700"
        fontSize="100"
        fill={INK}
        filter="url(#dgo-distress)"
      >
        {WORD.split("").map((letter, i) => {
          const slotX = LETTER_X + i * SLOT;
          const isLast = i === WORD.length - 1;
          const textEl = isLast ? (
            <text
              x={slotX + SLOT_W / 2}
              y={GRUNGE_BASELINE}
              textAnchor="middle"
              fontWeight="700"
            >
              {letter}
            </text>
          ) : (
            <text
              x={slotX}
              y={GRUNGE_BASELINE}
              textLength={SLOT_W}
              lengthAdjust="spacingAndGlyphs"
            >
              {letter}
            </text>
          );
          if (i === QUIRK_INDEX) {
            const cx = slotX + SLOT_W / 2;
            return (
              <g key={i} transform={`translate(${2 * cx} 0) scale(-1 1)`}>
                {textEl}
              </g>
            );
          }
          return <g key={i}>{textEl}</g>;
        })}
      </g>

      {/* ink-bleed speckles around the letterforms */}
      <g>
        {speckles.map((dot) => (
          <circle
            key={`${dot.cx}-${dot.cy}`}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill={dot.fill}
            opacity={dot.opacity}
          />
        ))}
        <rect x="120" y="128" width="10" height="3" fill={INK} opacity="0.4" />
        <rect x="640" y="16" width="12" height="3" fill={INK} opacity="0.4" />
      </g>
    </svg>
  );
}
