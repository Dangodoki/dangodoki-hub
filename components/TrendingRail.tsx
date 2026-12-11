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
  cardClassName?: string;
  showHeader?: boolean;
  limit?: number;
  scrollable?: boolean;
  variant?: "video" | "book";
  banner?: ReactNode;
};

const defaultCardClassName =
  "platinum-box group relative aspect-[6/5] w-52 shrink-0 overflow-hidden p-0 sm:w-72";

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
}: TrendingRailProps) {
  const items = trendingTitles.slice(0, limit);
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

      <div className="relative">
        <div
          ref={railRef}
          className={
            scrollable
              ? "no-scrollbar flex gap-4 overflow-x-auto pb-4"
              : "flex flex-wrap gap-4 pb-4"
          }
        >
          {items.map((title, index) => (
            <Link
              key={title.slug}
              href={`/watch/${title.slug}`}
              className={cardClassName}
            >
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">
                  <CoverArt scene={trendingScenes[index % trendingScenes.length]} />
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
            </Link>
          ))}
        </div>

        {scrollable ? (
          <>
            <button
              type="button"
              aria-label={`Scroll ${title.toLowerCase()} left`}
              onClick={() => scrollRail(-1)}
              className="absolute left-5 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center border-2 border-slate-border bg-void/85 font-display text-sm text-cyan-bright transition-colors hover:border-cyan-bright hover:bg-cyan-core/15"
            >
              ◀
            </button>
            <button
              type="button"
              aria-label={`Scroll ${title.toLowerCase()} right`}
              onClick={() => scrollRail(1)}
              className="absolute right-5 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center border-2 border-slate-border bg-void/85 font-display text-sm text-cyan-bright transition-colors hover:border-cyan-bright hover:bg-cyan-core/15"
            >
              ▶
            </button>
          </>
        ) : null}
      </div>
      </div>
    </section>
  );
}
