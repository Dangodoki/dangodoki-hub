"use client";

import { cn } from "cn";
import { feedFilters, type FeedFilter } from "@/lib/feed";
import { PixelPlay } from "@/components/PixelIcons";

type FeedFilterBarProps = {
  active: FeedFilter;
  onChange: (filter: FeedFilter) => void;
};

export function FeedFilterBar({ active, onChange }: FeedFilterBarProps) {
  return (
    <div
      id="categories"
      role="tablist"
      aria-label="Community feed filters"
      className="pixel-menu platinum-box flex scroll-mt-24 flex-wrap gap-2 px-2 py-3"
    >
      {feedFilters.filter((filter) => filter !== "SHORTS").map((filter) => {
        const selected = filter === active;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(filter)}
            className={cn(
              "group flex min-w-28 flex-1 items-center justify-center gap-2 border-2 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors",
              selected
                ? "border-cyan-bright bg-cyan-core/15 text-white"
                : "border-slate-border/60 bg-void/50 text-[#9db4b8] hover:border-cyan-core hover:bg-cyan-core/10 hover:text-white",
            )}
          >
            <span
              className={cn(
                "pixel-blink inline-block w-3 text-center font-display text-xs text-cyan-bright",
                selected ? "opacity-100" : "opacity-0 group-hover:opacity-100",
              )}
              aria-hidden
            >
              <PixelPlay className="mx-auto size-3" />
            </span>
            {filter}
          </button>
        );
      })}
    </div>
  );
}
