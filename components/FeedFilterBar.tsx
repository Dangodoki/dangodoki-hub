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
      role="tablist"
      aria-label="Community feed filters"
      className="pixel-menu platinum-box flex flex-wrap gap-2 p-2"
    >
      {feedFilters.map((filter) => {
        const selected = filter === active;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(filter)}
            className={cn(
              "group flex items-center gap-2 border-2 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors",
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
