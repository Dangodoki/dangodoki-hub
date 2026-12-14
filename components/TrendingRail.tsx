"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { CoverArt, type CoverScene } from "@/components/CoverArt";
import { PixelPlay } from "@/components/PixelIcons";
import { trendingTitles } from "@/lib/site";

const trendingScenes: CoverScene[] = [
  "midnight-radio",
  "static-bloom",
  "neon-alley",
  "moonlit-signals",
  "vhs-static",
  "cel-rain",
  "ink-wash",
  "rooftop-signal",
  "dango-loop",
  "chibi-turn",
];

type TrendingRailProps = {
  id?: string;
  title?: string;
  countLabel?: string;
  cardClassName?: string | ((index: number) => string);
  showHeader?: boolean;
  limit?: number;
  scrollable?: boolean;
  variant?: "video" | "book";
  banner?: ReactNode;
  framed?: boolean;
  deck?: boolean;
  showCards?: boolean;
};

type TrendingTitle = (typeof trendingTitles)[number];

const defaultCardClassName =
  "pixel-card group relative aspect-[3/2] w-60 shrink-0 overflow-hidden p-0 sm:w-80";

function RailCard({
  title,
  scene,
  variant,
  framed,
  className,
}: {
  title: TrendingTitle;
  scene: CoverScene;
  variant: "video" | "book";
  framed: boolean;
  className: string;
}) {
  return (
    <Link href={`/watch/${title.slug}`} className={className}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">
          <CoverArt scene={scene} />
        </div>
        <div className="absolute inset-0 pixel-dither opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      {variant === "book" ? (
        <>
          <div className="absolute inset-y-0 left-0 w-2.5 border-r border-black/60 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-y-1 right-0 w-1 bg-gradient-to-l from-[#e8e4da]/50 to-transparent" />
        </>
      ) : null}

      <span className="absolute left-3 top-3 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cyan-bright glitch-badge">
        [ {title.rating} ]
      </span>
      <span className="stamp-badge absolute right-3 top-3 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white glitch-badge">
        <span className="stamp-badge__label">{title.status}</span>
      </span>

      {variant === "video" ? (
        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="flex size-12 items-center justify-center border-2 border-void bg-void/70 text-cyan-bright transition-transform group-hover:scale-110">
            <PixelPlay className="size-5" />
          </span>
        </span>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/85 to-transparent p-2.5 pt-9">
        <p className="line-clamp-1 text-sm font-semibold leading-5 text-white">
          {title.title}
        </p>
        <p className="mt-1 font-mono text-[10px] text-cyan-core">
          {title.meta}
        </p>
      </div>

      {framed ? (
        <>
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <span className="absolute left-3 top-9 font-mono text-sm text-ochre/30">+</span>
            <span className="absolute right-3 top-9 font-mono text-sm text-ochre/30">+</span>
            <span className="absolute bottom-16 left-3 font-mono text-sm text-ochre/30">+</span>
            <span className="absolute bottom-16 right-3 font-mono text-sm text-ochre/30">+</span>
            <div
              className="absolute inset-y-0 left-0 w-6 opacity-[0.08]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, var(--dgo-red) 0 8px, transparent 8px 16px)",
              }}
            />
            <div
              className="absolute inset-y-0 right-0 w-6 opacity-[0.08]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, var(--dgo-accent) 0 8px, transparent 8px 16px)",
              }}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow:
                "inset 0 0 0 2px var(--dgo-ink), inset 0 0 0 4px var(--dgo-void), inset 0 0 0 6px var(--dgo-line), inset 0 0 0 8px color-mix(in srgb, var(--dgo-accent) 14%, transparent)",
            }}
            aria-hidden
          />
        </>
      ) : null}
    </Link>
  );
}

export function TrendingRail({
  id,
  title = "Trending",
  countLabel = "TRENDING_NOW",
  cardClassName = defaultCardClassName,
  showHeader = true,
  limit = 20,
  scrollable = true,
  variant = "video",
  banner,
  framed = false,
  deck = false,
  showCards = true,
}: TrendingRailProps) {
  const items = trendingTitles.slice(0, limit);
  const deckCount = deck ? Math.min(2, items.length) : 0;
  const railItems = items.slice(0, items.length - deckCount);
  const deckItems = items.slice(items.length - deckCount);
  const railRef = useRef<HTMLDivElement>(null);

  function scrollRail(direction: 1 | -1) {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * rail.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <section id={id} className="scroll-mt-24">
      <div className="relative left-1/2 w-screen -translate-x-1/2 px-4 sm:px-6 lg:w-[calc(100vw-15rem)] lg:px-8">
      {showHeader ? (
        <div className="mb-5 flex items-center gap-3">
          <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
          <h2 className="font-display text-xl font-bold uppercase text-white">
            [ {title} ]
          </h2>
          <span className="pixel-divider flex-1" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
            {`${items.length} // ${countLabel}`}
          </span>
        </div>
      ) : null}

      {banner ? <div className="mb-5">{banner}</div> : null}

      {showCards ? (
      <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
        <div
          ref={railRef}
          className={
            scrollable
              ? "no-scrollbar flex gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-8"
              : "flex flex-wrap gap-4 px-4 pb-4 sm:px-6 lg:px-8"
          }
        >
          {railItems.map((title, index) => (
            <RailCard
              key={title.slug}
              title={title}
              scene={trendingScenes[index % trendingScenes.length]}
              variant={variant}
              framed={framed}
              className={
                typeof cardClassName === "function"
                  ? cardClassName(index)
                  : cardClassName
              }
            />
          ))}
          {deckItems.length > 0 ? (
            <div className="flex min-w-0 flex-[1.8] flex-col gap-2">
              {deckItems.map((title, index) => {
                const originalIndex = items.length - deckItems.length + index;
                return (
                  <RailCard
                    key={title.slug}
                    title={title}
                    scene={trendingScenes[originalIndex % trendingScenes.length]}
                    variant={variant}
                    framed={framed}
                    className="platinum-box group relative min-h-0 flex-1 overflow-hidden"
                  />
                );
              })}
            </div>
          ) : null}
        </div>

        {scrollable ? (
          <>
            <button
              type="button"
              aria-label={`Scroll ${title.toLowerCase()} left`}
              onClick={() => scrollRail(-1)}
              className="scroll-arrow-left absolute left-5 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center p-0 font-display text-sm text-cyan-bright"
            >
              ◀
            </button>
            <button
              type="button"
              aria-label={`Scroll ${title.toLowerCase()} right`}
              onClick={() => scrollRail(1)}
              className="scroll-arrow-right absolute right-5 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center p-0 font-display text-sm text-cyan-bright"
            >
              ▶
            </button>
          </>
        ) : null}
      </div>
      ) : null}
      </div>
    </section>
  );
}
