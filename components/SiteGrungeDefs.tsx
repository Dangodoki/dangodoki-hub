/**
 * Hidden SVG defs for the tier-2 "grit" text treatment.
 * Rendered once in the root layout so `filter: url(#dgo-type-grit)`
 * resolves on every page.
 */
export function SiteGrungeDefs() {
  return (
    <svg aria-hidden="true" className="absolute h-0 w-0" focusable="false">
      <defs>
        {/* worn/stamped edges for small labels — lighter than the tier-1 headers */}
        <filter
          id="dgo-type-grit"
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="11"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
        </filter>
      </defs>
    </svg>
  );
}
