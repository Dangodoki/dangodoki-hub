"use client";

import { useEffect, useState } from "react";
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
        cardClassName="platinum-box group relative aspect-[2/3] min-w-36 flex-1 overflow-hidden p-0"
      />
      <TrendingRail
        id="streaming"
        title="Streaming"
        countLabel="STREAMING_NOW"
        cardClassName="platinum-box group relative aspect-[6/5] w-44 shrink-0 overflow-hidden p-0 sm:w-60"
      />
      <TrendingRail
        title="Streaming"
        showHeader={false}
        cardClassName="platinum-box group relative aspect-[6/5] w-44 shrink-0 overflow-hidden p-0 sm:w-60"
      />
      <TrendingRail
        title="Streaming"
        showHeader={false}
        cardClassName="platinum-box group relative aspect-[6/5] w-44 shrink-0 overflow-hidden p-0 sm:w-60"
      />
      <TrendingRail
        id="manga"
        title="Manga"
        countLabel="MANGA_NOW"
        limit={5}
        scrollable={false}
        variant="book"
        cardClassName="platinum-box group relative aspect-[2/3] min-w-36 flex-1 overflow-hidden p-0"
      />
      <CreatorFeedGrid filter={filter} />
    </section>
  );
}
