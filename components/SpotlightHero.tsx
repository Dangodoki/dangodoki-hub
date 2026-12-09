export function SpotlightHero() {
  return (
    <section id="stream" className="platinum-box scroll-mt-24 overflow-hidden p-0">
      <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <div className="relative aspect-video border-b-2 border-slate-border/60 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r-2">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 24%, rgba(60, 232, 255, 0.32), transparent 42%), radial-gradient(circle at 76% 70%, rgba(200, 40, 40, 0.22), transparent 40%), linear-gradient(135deg, #0e1f22 0%, #041012 78%)",
            }}
          />
          <div className="absolute inset-0 pixel-dither opacity-60" />
          <span
            aria-hidden
            className="outline-pixel-text absolute bottom-4 left-4 font-display text-6xl opacity-25 sm:text-8xl"
          >
            DOKI
          </span>
          <span className="absolute left-4 top-4 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            [ ANIME SERIES ]
          </span>
          <span className="absolute right-4 top-4 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-bright">
            BY @NEON_SHRINE
          </span>
          <span className="absolute bottom-4 right-4 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-border">
            EP. 01 // 24:00
          </span>
        </div>

        <div className="flex flex-col p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-core">
            [ FEATURED_DROP ]
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
            Midnight Radio
          </h2>
          <p className="mt-1 font-mono text-xs text-slate-border">
            @neon_shrine • 1.2M views • 3 days ago
          </p>

          <div className="mt-5 border-2 border-slate-border bg-void/80 p-4">
            <div className="flex items-start justify-between gap-4">
              <p className="text-base leading-relaxed text-[#dce9ea]">
                A late-night pirate signal pulls an underground crew into a
                neon-drenched conspiracy above the city. Season 01 is now
                streaming exclusively on Dangodoki.
              </p>
              <span
                className="pixel-blink font-display text-sm text-cyan-bright"
                aria-hidden
              >
                ▼
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#feed" className="pixel-btn">
              ▶ WATCH NOW
            </a>
            <a href="#feed" className="pixel-btn">
              VIEW CREATOR
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
