export function GrittyBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void"
    >
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 58% 46% at 38% 24%, color-mix(in srgb, var(--dgo-accent-2) 25%, transparent) 0%, color-mix(in srgb, var(--dgo-accent-2) 10%, transparent) 34%, color-mix(in srgb, var(--dgo-accent-2) 0%, transparent) 68%)",
            "radial-gradient(ellipse 72% 54% at 74% 88%, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0) 72%)",
            "radial-gradient(ellipse 120% 90% at 50% 115%, #000000 0%, rgba(0, 0, 0, 0) 62%)",
            "linear-gradient(180deg, var(--dgo-void) 0%, var(--dgo-void-2) 58%, #000000 100%)",
          ].join(", "),
        }}
      />

      <svg className="absolute inset-0 h-full w-full opacity-[0.06]">
        <defs>
          <pattern
            id="grit-street-pattern"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              strokeWidth="1.5"
              opacity="0.75"
              style={{ stroke: "var(--dgo-accent)" }}
            >
              <path d="M8 108 L48 24 L88 108" />
              <path d="M52 108 L92 24 L112 108" opacity="0.55" />
              <path
                d="M18 18h18v6 M18 18v18h6"
                style={{ stroke: "var(--dgo-line)" }}
              />
              <path
                d="M102 102h-18v-6 M102 102v-18h-6"
                style={{ stroke: "var(--dgo-line)" }}
              />
            </g>

            <g
              strokeWidth="1"
              opacity="0.7"
              style={{ stroke: "var(--dgo-accent-2)" }}
            >
              <path d="M24 42h24 M24 54h18 M78 66h24 M84 78h18" />
              <path d="M36 24v18 M48 24v18 M96 36v18" />
            </g>

            <g style={{ fill: "var(--dgo-ink)" }}>
              <circle cx="15" cy="15" r="1.4" opacity="0.8" />
              <circle cx="45" cy="15" r="1" opacity="0.55" />
              <circle cx="75" cy="15" r="1.6" opacity="0.7" />
              <circle cx="105" cy="15" r="1" opacity="0.5" />
              <circle cx="15" cy="45" r="1" opacity="0.55" />
              <circle cx="45" cy="45" r="1.5" opacity="0.75" />
              <circle cx="75" cy="45" r="1" opacity="0.5" />
              <circle cx="105" cy="45" r="1.4" opacity="0.7" />
              <circle cx="15" cy="75" r="1.5" opacity="0.65" />
              <circle cx="45" cy="75" r="1" opacity="0.5" />
              <circle cx="75" cy="75" r="1.4" opacity="0.8" />
              <circle cx="105" cy="75" r="1" opacity="0.55" />
              <circle cx="15" cy="105" r="1" opacity="0.5" />
              <circle cx="45" cy="105" r="1.5" opacity="0.7" />
              <circle cx="75" cy="105" r="1" opacity="0.55" />
              <circle cx="105" cy="105" r="1.4" opacity="0.75" />
            </g>

            <g opacity="0.65" style={{ fill: "var(--dgo-red)" }}>
              <circle cx="32" cy="66" r="1.2" />
              <circle cx="36" cy="70" r="0.9" />
              <circle cx="90" cy="34" r="1.1" />
              <circle cx="94" cy="38" r="0.8" />
              <circle cx="62" cy="92" r="1" />
            </g>

            <g opacity="0.55" style={{ fill: "var(--dgo-accent)" }}>
              <circle cx="58" cy="30" r="1" />
              <circle cx="100" cy="58" r="1.2" />
              <circle cx="28" cy="88" r="0.9" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grit-street-pattern)" />
      </svg>

      <div
        className="absolute inset-y-0 left-0 w-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, var(--dgo-red) 0 8px, transparent 8px 16px)",
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, var(--dgo-accent) 0 8px, transparent 8px 16px)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-10 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, var(--dgo-line) 0 8px, transparent 8px 16px)",
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.05]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <g
          fill="none"
          strokeWidth="2"
          opacity="0.85"
          style={{ stroke: "var(--dgo-accent)" }}
        >
          <path d="M70 70h14 M77 63v14" />
          <path d="M1130 70h14 M1137 63v14" />
          <path d="M70 730h14 M77 723v14" />
          <path d="M1130 730h14 M1137 723v14" />
          <path d="M600 34v18 M591 43h18" />
        </g>

        <g opacity="0.75" style={{ fill: "var(--dgo-red)" }}>
          <circle cx="150" cy="140" r="2" />
          <circle cx="158" cy="146" r="1.4" />
          <circle cx="144" cy="150" r="1" />
          <circle cx="162" cy="136" r="1.2" />
          <circle cx="1050" cy="620" r="2" />
          <circle cx="1058" cy="626" r="1.3" />
          <circle cx="1044" cy="630" r="1" />
          <circle cx="1064" cy="616" r="1.1" />
        </g>

        <g opacity="0.65" style={{ fill: "var(--dgo-accent)" }}>
          <circle cx="220" cy="660" r="1.6" />
          <circle cx="228" cy="666" r="1.1" />
          <circle cx="980" cy="150" r="1.7" />
          <circle cx="988" cy="156" r="1.2" />
          <circle cx="520" cy="120" r="1.2" />
        </g>

        <g
          fill="none"
          strokeWidth="1.5"
          opacity="0.8"
          style={{ stroke: "var(--dgo-line)" }}
        >
          <path d="M1040 220l42 -22 M1082 198l34 12" />
          <path d="M160 560l-38 20 M122 580l-30 -10" />
        </g>
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 95% 85% at 50% 45%, rgba(0, 0, 0, 0) 52%, rgba(0, 0, 0, 0.62) 100%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)",
          backgroundSize: "100% 4px",
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.04] mix-blend-overlay"
        aria-hidden
      >
        <filter id="dangodoki-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dangodoki-film-grain)" />
      </svg>
    </div>
  );
}
