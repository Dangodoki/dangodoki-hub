import {
  GRUNGE_BASELINE,
  GRUNGE_FONT_STACK,
  GRUNGE_VIEW_H,
  GrungeDefs,
  speckleField,
} from "./grunge";

const SLOT = 64;
const LETTER_W = 56;

type GrungeHeaderProps = {
  text: string;
  className?: string;
  brackets?: boolean;
  mirrorIndex?: number;
  slotWidth?: number;
  letterWidth?: number;
};

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "header";
}

export function GrungeHeader({
  text,
  className,
  brackets = true,
  mirrorIndex = -1,
  slotWidth = SLOT,
  letterWidth = LETTER_W,
}: GrungeHeaderProps) {
  const letters = text.toUpperCase().split("");
  const contentW = letters.length * slotWidth;
  const side = brackets ? 92 : 28;
  const viewW = contentW + side * 2;
  const lettersX = side;
  const uid = slugify(text);

  const slitXs = [0.2, 0.42, 0.62, 0.82].map(
    (f) => lettersX + f * contentW,
  );

  const speckles = speckleField(
    viewW,
    GRUNGE_VIEW_H,
    Math.max(10, Math.round(letters.length * 0.9)),
  );

  return (
    <svg
      viewBox={`0 0 ${viewW} ${GRUNGE_VIEW_H}`}
      className={className}
      role="img"
      aria-label={text}
    >
      <GrungeDefs
        id={`gh-${uid}`}
        width={viewW}
        height={GRUNGE_VIEW_H}
        slitXs={slitXs}
      />

      {brackets ? (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinecap="square"
        >
          <path d={`M${lettersX - 28} 26 H${lettersX - 52} V114 H${lettersX - 28}`} />
          <path
            d={`M${lettersX + contentW + 28} 26 H${lettersX + contentW + 52} V114 H${lettersX + contentW + 28}`}
          />
        </g>
      ) : null}

      <g
        style={{ fontFamily: GRUNGE_FONT_STACK }}
        fontWeight="700"
        fontSize="96"
        fill="currentColor"
        filter={`url(#gh-${uid}-distress)`}
        mask={`url(#gh-${uid}-stencil)`}
      >
        {letters.map((letter, i) => {
          if (letter === " ") return null;
          const slotX = lettersX + i * slotWidth;
          const textEl = (
            <text
              x={slotX}
              y={GRUNGE_BASELINE}
              textLength={letterWidth}
              lengthAdjust="spacingAndGlyphs"
            >
              {letter}
            </text>
          );
          if (i === mirrorIndex) {
            const cx = slotX + letterWidth / 2;
            return (
              <g key={i} transform={`translate(${2 * cx} 0) scale(-1 1)`}>
                {textEl}
              </g>
            );
          }
          return <g key={i}>{textEl}</g>;
        })}
      </g>

      <g fill="currentColor">
        {speckles.map((dot, i) => (
          <circle
            key={i}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            opacity={dot.opacity}
          />
        ))}
      </g>
    </svg>
  );
}
