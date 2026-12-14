export const GRUNGE_FONT_STACK =
  "var(--font-chakra-petch),'Arial Black','Arial Narrow Bold',Impact,'Helvetica Neue',sans-serif";

export const GRUNGE_VIEW_H = 140;
export const GRUNGE_BASELINE = 102;

/** Shared stencil mask + photocopier distress filter for grunge headers. */
export function GrungeDefs({
  id,
  width,
  height,
  slitXs,
  slitY = 18,
  slitH = 92,
}: {
  id: string;
  width: number;
  height: number;
  slitXs: number[];
  slitY?: number;
  slitH?: number;
}) {
  return (
    <defs>
      {/* stencil slices cut vertically through the letterforms */}
      <mask
        id={`${id}-stencil`}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width={width}
        height={height}
      >
        <rect x="0" y="0" width={width} height={height} fill="#fff" />
        {slitXs.map((x) => (
          <rect key={x} x={x} y={slitY} width="7" height={slitH} fill="#000" />
        ))}
      </mask>
      {/* photocopier erosion on the letter edges */}
      <filter
        id={`${id}-distress`}
        x="-5%"
        y="-5%"
        width="110%"
        height="110%"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="1.4"
          numOctaves="2"
          seed="7"
          result="noise"
        />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" />
      </filter>
    </defs>
  );
}

function hashUnit(n: number) {
  let x = (n ^ 0x9e3779b9) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x21f0aaad);
  x = Math.imul(x ^ (x >>> 15), 0x735a2d97);
  return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
}

/** Deterministic speckle field for ink-bleed dust around letterforms. */
export function speckleField(width: number, height: number, count: number) {
  const dots: { cx: number; cy: number; r: number; opacity: number }[] = [];
  const wSeed = Math.round(width * 100);
  for (let i = 0; i < count; i++) {
    const rand = hashUnit(i * 2 + wSeed);
    const rand2 = hashUnit(i * 2 + 1 + wSeed * 7);
    const mist = rand2 > 0.82;
    dots.push({
      cx: 10 + rand * (width - 20),
      cy: 14 + rand2 * (height - 34),
      r: mist ? 2.5 + rand * 3 : 1 + rand * 2,
      opacity: mist ? 0.1 + rand2 * 0.12 : 0.25 + rand2 * 0.3,
    });
  }
  return dots;
}
