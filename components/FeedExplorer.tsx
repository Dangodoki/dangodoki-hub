"use client";

import { useEffect, useState } from "react";
import { CoverArt } from "@/components/CoverArt";
import { GrungeHeader } from "@/components/GrungeHeader";
import { CreatorFeedGrid } from "@/components/CreatorFeedGrid";
import { FeedFilterBar } from "@/components/FeedFilterBar";
import { TrendingRail } from "@/components/TrendingRail";
import { feedFilters, type FeedFilter } from "@/lib/feed";

export function FeedExplorer() {
  const [filter, setFilter] = useState<FeedFilter>("ALL_DROPS");

  useEffect(() => {
    function handleFilter(event: Event) {
      const detail = (event as CustomEvent<FeedFilter>).detail;
      if (feedFilters.includes(detail)) {
        setFilter(detail);
      }
    }

    window.addEventListener("dangodoki:filter", handleFilter);
    return () => window.removeEventListener("dangodoki:filter", handleFilter);
  }, []);

  return (
    <section id="feed" className="mt-6 scroll-mt-24 space-y-6">
      <div className="relative left-1/2 w-screen -translate-x-1/2 px-4 sm:px-6 lg:w-[calc(100vw-15rem)] lg:px-8">
        <FeedFilterBar active={filter} onChange={setFilter} />
      </div>
      <TrendingRail id="trending" title="Trending" countLabel="TRENDING_NOW" />
      <TrendingRail
        id="art"
        title="Art"
        countLabel="ART_NOW"
        limit={5}
        scrollable={false}
        variant="book"
        cardClassName="pixel-card group relative aspect-[3/4] min-w-44 flex-1 overflow-hidden p-0"
      />
      <TrendingRail
        id="streaming"
        title="Streaming"
        countLabel="STREAMING_NOW"
        cardClassName="pixel-card group relative aspect-[3/2] w-56 shrink-0 overflow-hidden p-0 sm:w-72"
      />
      <TrendingRail
        title="Streaming"
        showHeader={false}
        cardClassName="pixel-card group relative aspect-[3/2] w-56 shrink-0 overflow-hidden p-0 sm:w-72"
      />
      <TrendingRail
        title="Streaming"
        showHeader={false}
        cardClassName="pixel-card group relative aspect-[3/2] w-56 shrink-0 overflow-hidden p-0 sm:w-72"
      />
      <TrendingRail
        id="manga"
        title="Manga"
        countLabel="MANGA_NOW"
        limit={5}
        scrollable={false}
        variant="book"
        cardClassName="pixel-card group relative aspect-[3/4] min-w-44 flex-1 overflow-hidden p-0"
        banner={
          <div className="platinum-box relative h-80 overflow-hidden">
            <div className="absolute inset-0">
              <CoverArt scene="paper-cranes" />
            </div>
            <div className="absolute inset-0 pixel-dither opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/70 to-void/15" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/30" />

            <span className="glitch-badge absolute left-4 top-4 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-bright">
              [ MANGA_SHELF ]
            </span>
            <span className="stamp-badge glitch-badge absolute right-4 top-4 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white">
              <span className="stamp-badge__label">WEEKLY</span>
            </span>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 bg-gradient-to-t from-void via-void/85 to-transparent p-5 pt-20">
              <div className="flex min-w-0 items-center gap-4">
                <span className="hazard-stripe h-12 w-1.5 shrink-0" aria-hidden />
                <div className="min-w-0">
                  <GrungeHeader
                    text="Manga shelf // weekly chapters"
                    className="block h-10 w-auto text-white"
                  />
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-border">
                    5 series • new drops every friday • read anywhere • support the mangaka
                  </p>
                </div>
              </div>
              <span className="glitch-badge hidden shrink-0 border-2 border-void bg-stencil-red px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:block">
                [ +5 THIS WEEK ]
              </span>
            </div>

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
          </div>
        }
      />
      <CreatorFeedGrid filter={filter} />
    </section>
  );
}
