"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";

type HeroAction = {
  label: string;
  href: string;
};

type HeroSlide = {
  id: string;
  index: string;
  badge: string;
  creator: string;
  format: string;
  title: string;
  synopsis: string;
  primary: HeroAction;
  secondary: HeroAction;
  art: string;
};

const slides: HeroSlide[] = [
  {
    id: "midnight-radio",
    index: "01",
    badge: "FEATURED_ANIME",
    creator: "@neon_shrine",
    format: "SUB | DUB • ACTION • SCI-FI",
    title: "MIDNIGHT RADIO",
    synopsis:
      "A late-night pirate signal pulls an underground crew into a neon-drenched conspiracy above the city. Season 01 is now streaming exclusively on Dangodoki.",
    primary: { label: "▶ WATCH EP. 01", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 72% 30%, rgba(60, 232, 255, 0.34), transparent 38%), radial-gradient(circle at 84% 74%, rgba(200, 40, 40, 0.26), transparent 36%), linear-gradient(120deg, #0e1f22 0%, #041012 74%)",
  },
  {
    id: "paper-cranes",
    index: "02",
    badge: "NEW_MANGA",
    creator: "@papercanes",
    format: "WEBTOON • DARK FANTASY • MYSTERY",
    title: "PAPER CRANES",
    synopsis:
      "Every folded crane returns a memory the city tried to burn. Follow a reluctant archivist through rain-black alleys and false endings in this vertical dark-fantasy serial.",
    primary: { label: "▶ READ CH. 18", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 68% 24%, rgba(30, 155, 176, 0.32), transparent 40%), radial-gradient(circle at 80% 70%, rgba(74, 124, 133, 0.24), transparent 38%), linear-gradient(150deg, #10333a 0%, #041012 76%)",
  },
  {
    id: "neon-alley-loop",
    index: "03",
    badge: "CREATOR_DROP",
    creator: "@pixelwitch",
    format: "SHORT FILM • 1080P • PREMIERE",
    title: "NEON ALLEY LOOP",
    synopsis:
      "A 42-second animated loop built from live-painted frames, VHS tracking errors, and a synth pulse that never resolves. Premiering now as a creator drop.",
    primary: { label: "▶ WATCH PREMIERE", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 70% 34%, rgba(200, 40, 40, 0.28), transparent 36%), radial-gradient(circle at 78% 68%, rgba(60, 232, 255, 0.26), transparent 40%), linear-gradient(135deg, #0e1f22 0%, #02090b 78%)",
  },
  {
    id: "chrome-petals",
    index: "04",
    badge: "CREATOR_DROP",
    creator: "@chrome.petals",
    format: "ARTBOOK • DIGITAL+PHYSICAL • 500 COPIES",
    title: "CHROME PETALS",
    synopsis:
      "A limited artbook of reflective botanicals, scanned zines, and hand-finished cover variants. Limited run, numbered prints, and a digital archive for every collector.",
    primary: { label: "$34 • BUY", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 66% 28%, rgba(60, 232, 255, 0.24), transparent 40%), radial-gradient(circle at 82% 72%, rgba(30, 155, 176, 0.2), transparent 38%), linear-gradient(140deg, #0b1d20 0%, #000000 78%)",
  },
  {
    id: "moonlit-signals",
    index: "05",
    badge: "NEW_MANGA",
    creator: "@dango.daily",
    format: "WEBTOON • SLICE OF LIFE • ROMANCE",
    title: "MOONLIT SIGNALS",
    synopsis:
      "A night-shift radio host collects callers who claim the static knows their names. Each chapter tunes into a new frequency across a sleeping port city.",
    primary: { label: "▶ READ CH. 03", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 62% 30%, rgba(60, 232, 255, 0.3), transparent 40%), radial-gradient(circle at 78% 70%, rgba(74, 124, 133, 0.22), transparent 38%), linear-gradient(145deg, #123a3f 0%, #041012 76%)",
  },
  {
    id: "static-bloom-ep02",
    index: "06",
    badge: "NEW_ANIME",
    creator: "@dango.daily",
    format: "SUB | DUB • MECHA • DRAMA",
    title: "STATIC BLOOM EP.02",
    synopsis:
      "The signal-bloom mecha wakes to find the city rewriting its own weather. Episode 02 escalates the broadcast war above the rust rooftops.",
    primary: { label: "▶ WATCH EP. 02", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 70% 28%, rgba(200, 40, 40, 0.26), transparent 38%), radial-gradient(circle at 80% 72%, rgba(60, 232, 255, 0.24), transparent 40%), linear-gradient(130deg, #0e1f22 0%, #02090b 78%)",
  },
  {
    id: "rooftop-signal",
    index: "07",
    badge: "CREATOR_DROP",
    creator: "@neonshrine.art",
    format: "DIGITAL ART • WALLPAPER PACK • 4K",
    title: "ROOFTOP SIGNAL",
    synopsis:
      "Four high-res scans of a rain-lit broadcast tower, packaged as a wallpaper drop with optional print-ready files for collectors.",
    primary: { label: "INSPECT", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 68% 26%, rgba(30, 155, 176, 0.34), transparent 40%), radial-gradient(circle at 82% 70%, rgba(60, 232, 255, 0.18), transparent 38%), linear-gradient(155deg, #0d2024 0%, #000000 78%)",
  },
  {
    id: "dango-daily-loop",
    index: "08",
    badge: "LIVE_SHORT",
    creator: "@dango.daily",
    format: "SHORT • 0:45 • DAILY",
    title: "DANGO DAILY LOOP",
    synopsis:
      "A daily 45-second vertical clip of studio snacks, render fails, and the occasional miracle frame. New drop every evening.",
    primary: { label: "▶ WATCH SHORT", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 72% 32%, rgba(200, 40, 40, 0.24), transparent 38%), radial-gradient(circle at 78% 68%, rgba(60, 232, 255, 0.28), transparent 40%), linear-gradient(125deg, #10272b 0%, #041012 76%)",
  },
  {
    id: "crane-signal-poster",
    index: "09",
    badge: "LIMITED_DROP",
    creator: "@papercanes",
    format: "POSTER • 18X24 • NUMBERED",
    title: "CRANE SIGNAL POSTER",
    synopsis:
      "A numbered 18x24 poster from the Paper Cranes archive, printed on uncoated stock with a hand-stamped edition mark.",
    primary: { label: "$18 • BUY", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 64% 28%, rgba(60, 232, 255, 0.22), transparent 40%), radial-gradient(circle at 80% 72%, rgba(30, 155, 176, 0.18), transparent 38%), linear-gradient(150deg, #0b1d20 0%, #000000 80%)",
  },
  {
    id: "afterhours-tour",
    index: "10",
    badge: "CREATOR_DROP",
    creator: "@afterhours.studio",
    format: "BTS • SHORT • STUDIO",
    title: "AFTERHOURS TOUR",
    synopsis:
      "A backstage tour of the render room, sound booth, and the wall of rejected frames that made the cut. Shot handheld on location.",
    primary: { label: "▶ WATCH BTS", href: "#feed" },
    secondary: { label: "+ ADD TO LIST", href: "#feed" },
    art: "radial-gradient(circle at 70% 30%, rgba(74, 124, 133, 0.28), transparent 40%), radial-gradient(circle at 82% 70%, rgba(200, 40, 40, 0.2), transparent 38%), linear-gradient(135deg, #0e1f22 0%, #02090b 78%)",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  function goTo(index: number) {
    setActiveIndex(index);
  }

  function goNext() {
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  function goPrevious() {
    setActiveIndex(
      (current) => (current - 1 + slides.length) % slides.length,
    );
  }

  return (
    <section
      id="stream"
      aria-roledescription="carousel"
      aria-label="Featured DANGODOKI drops"
      className="platinum-box scroll-mt-24 flex min-h-[520px] flex-col overflow-hidden p-0 md:min-h-[600px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="relative flex-1">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slide.index} of ${slides.length}: ${slide.title}`}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                isActive ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <div className="absolute inset-0" style={{ background: slide.art }} />
              <div className="absolute inset-0 pixel-dither opacity-40" />
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(240, 246, 247, 0.55) 1px, transparent 1.5px)",
                  backgroundSize: "4px 4px",
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.28) 50%)",
                  backgroundSize: "100% 4px",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, #041012 0%, rgba(4,16,18,0.88) 45%, rgba(4,16,18,0.2) 100%)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, #041012 0%, transparent 40%)",
                }}
              />

              <span
                aria-hidden
                className="outline-pixel-text absolute bottom-4 left-4 select-none font-display text-[7rem] leading-[0.8] opacity-15 sm:text-[11rem]"
              >
                {slide.index}
              </span>

              {isActive ? (
                <div className="relative z-10 flex h-full items-center px-4 sm:px-8 lg:px-12">
                  <div className="max-w-3xl pb-24 sm:pb-20">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                        [ {slide.badge} ]
                      </span>
                      <span className="border-2 border-void bg-void/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-bright">
                        BY {slide.creator}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9db4b8]">
                        {slide.format}
                      </span>
                    </div>

                    <h2
                      className="mt-4 font-display text-3xl font-bold uppercase leading-[1.05] text-white md:text-5xl"
                      style={{ textShadow: "2px 2px 0px #041012" }}
                    >
                      {slide.title}
                    </h2>

                    <div className="mt-5 max-w-xl border-2 border-slate-border bg-panel/90 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-base leading-relaxed text-[#dce9ea]">
                          {slide.synopsis}
                        </p>
                        <span
                          className="pixel-blink shrink-0 font-display text-sm text-cyan-bright"
                          aria-hidden
                        >
                          ▼
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={slide.primary.href}
                        className="pixel-btn border-cyan-bright bg-cyan-core text-void hover:bg-cyan-bright hover:text-void"
                      >
                        {slide.primary.label}
                      </a>
                      <a
                        href={slide.secondary.href}
                        className="pixel-btn border-white/80 bg-panel text-white hover:border-cyan-bright"
                      >
                        {slide.secondary.label}
                      </a>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}

        <div className="pointer-events-none absolute inset-0 z-[5]">
          <span className="absolute left-4 top-4 font-mono text-xl text-cyan-bright/30" aria-hidden>
            +
          </span>
          <span className="absolute right-4 top-4 font-mono text-xl text-cyan-bright/30" aria-hidden>
            +
          </span>
          <span className="absolute bottom-6 left-4 font-mono text-xl text-cyan-bright/30" aria-hidden>
            +
          </span>
          <span className="absolute bottom-6 right-4 font-mono text-xl text-cyan-bright/30" aria-hidden>
            +
          </span>
          <div
            className="absolute inset-y-0 left-0 w-8 opacity-[0.07]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #c82828 0 8px, transparent 8px 16px)",
            }}
          />
          <div
            className="absolute inset-y-0 right-0 w-8 opacity-[0.07]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #3ce8ff 0 8px, transparent 8px 16px)",
            }}
          />
        </div>

        <div className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 sm:flex">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={goPrevious}
            className="pixel-btn h-10 w-10 px-0 text-sm"
          >
            ◀
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={goNext}
            className="pixel-btn h-10 w-10 px-0 text-sm"
          >
            ▶
          </button>
        </div>
      </div>

      <div className="relative z-20 border-t-2 border-slate-border/70 bg-void/85">
        <div className="flex flex-col items-center gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
            <span className="text-cyan-bright">{activeSlide.index}</span>
            {` / ${String(slides.length).padStart(2, "0")}`}
            <span className="mx-2 text-slate-border">•</span>
            <span className="text-white">{activeSlide.title}</span>
          </p>

          <div
            aria-label="Choose featured slide"
            className="flex max-w-full flex-wrap items-center justify-center gap-2"
          >
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  title={slide.title}
                  aria-label={`Go to slide ${slide.index}: ${slide.title}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={cn(
                    "slide-dot relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-md border-2 transition-colors sm:h-14 sm:w-14",
                    isActive
                      ? "border-cyan-bright bg-cyan-core/15 text-white"
                      : "border-slate-border/60 bg-panel/70 text-[#9db4b8] hover:border-cyan-core hover:text-white",
                  )}
                >
                  <span className="flex flex-col items-center justify-center leading-none">
                    {isActive ? (
                      <span className="pixel-blink text-[8px] text-cyan-bright" aria-hidden>
                        ▶
                      </span>
                    ) : null}
                    <span className="glitch-badge font-display text-[11px]">{slide.index}</span>
                  </span>

                  {isActive ? (
                    <span
                      key={`${slide.id}-progress`}
                      className="hero-progress absolute bottom-0 left-0 h-1 bg-cyan-bright"
                      style={{ animationPlayState: isPaused ? "paused" : "running" }}
                      aria-hidden
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
