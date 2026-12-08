"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cardBorderAt, cardToneAt, cardTones } from "@/lib/card-tones";
import { cn } from "cn";
import type { trendingTitles } from "@/lib/site";

type Props = {
  titles: typeof trendingTitles;
  title: string;
};

export function TrendingRail({ titles, title }: Props) {
  const railRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    railRef.current?.scrollBy({
      left: direction * 380,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 pl-4 pr-4 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8">
        <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
        <h2 className="ui-bracket pixel-text text-xs uppercase text-primary sm:text-sm">
          {title}
        </h2>
        <span className="h-px flex-1 bg-border" aria-hidden />
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Scroll trending left"
            onClick={() => scroll(-1)}
            className="platinum-card flex size-9 items-center justify-center rounded-md border-2 border-primary bg-card text-primary transition-colors hover:bg-primary/15"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Scroll trending right"
            onClick={() => scroll(1)}
            className="platinum-card flex size-9 items-center justify-center rounded-md border-2 border-primary bg-card text-primary transition-colors hover:bg-primary/15"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar mt-3 flex gap-4 overflow-x-auto pb-4 pl-4 sm:pl-6 lg:pl-8"
        aria-label="Trending films"
      >
        {titles.map((item, index) => {
          const tone = cardTones[cardToneAt(index)];
          return (
            <article
              key={item.slug}
              className={cn(
                "group w-60 shrink-0 rounded-md border-2 bg-card p-4 platinum-card transition-all hover:-translate-y-1",
                cardBorderAt(index),
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-3xl font-bold text-primary/40 transition-colors group-hover:text-primary">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                <span
                  className={cn(
                    "platinum-chip inline-flex items-center gap-1 rounded-md border-2 border-white/20 px-2 py-0.5 font-mono text-[10px] font-semibold",
                    tone.badge,
                  )}
                >
                  <Star className="size-3 fill-current" aria-hidden />
                  {item.rating}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.meta}</p>
              <div className="mt-4 h-1.5 rounded-[3px] bg-muted">
                <div
                  className={cn("h-full rounded-[3px]", tone.bar)}
                  style={{ width: item.rating }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
