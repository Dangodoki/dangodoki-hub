"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Eye, Play } from "lucide-react";
import { cardBorderAt, cardToneAt, cardTones } from "@/lib/card-tones";
import { cn } from "cn";
import { shorts } from "@/lib/site";

type Props = {
  title: string;
};

export function ShortsRail({ title }: Props) {
  const railRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    railRef.current?.scrollBy({
      left: direction * 400,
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
            aria-label="Scroll shorts left"
            onClick={() => scroll(-1)}
            className="platinum-card flex size-9 items-center justify-center rounded-md border-2 border-primary bg-card text-primary transition-colors hover:bg-primary/15"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Scroll shorts right"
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
        aria-label="Short-form videos"
      >
        {shorts.map((short, index) => {
          const tone = cardTones[cardToneAt(index)];
          return (
            <article
              key={`${short.creator}-${short.title}`}
              className="w-36 shrink-0 sm:w-44"
            >
              <div
                className={cn(
                  "group relative aspect-[9/16] overflow-hidden rounded-md border-2 bg-card platinum-card transition-all hover:-translate-y-1",
                  cardBorderAt(index),
                )}
              >
                <div className="absolute inset-0 bg-secondary pixel-dither" />
                <Play
                  className={cn(
                    "absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 opacity-80 transition-transform group-hover:scale-110",
                    tone.icon,
                  )}
                  aria-hidden
                />
                <span className="platinum-chip absolute left-3 top-3 rounded-md border-2 border-white/25 bg-background/85 px-2 py-1 font-mono text-[10px] text-primary">
                  {short.creator}
                </span>
                <span className="platinum-chip absolute bottom-3 right-3 rounded-md border-2 border-white/20 bg-black/65 px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                  {short.duration}
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-background p-3 pt-10">
                  <p className="line-clamp-2 text-sm font-semibold leading-5 text-foreground">
                    {short.title}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Eye className="size-3" aria-hidden />
                    {short.views}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
