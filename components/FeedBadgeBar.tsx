import { cn } from "cn";
import { feedStatusBadges, mediumBadges } from "@/lib/feed";

const badges = [...Object.values(mediumBadges), ...feedStatusBadges];

export function FeedBadgeBar() {
  return (
    <div
      id="categories"
      aria-label="Community badges"
      className="platinum-box flex scroll-mt-24 flex-wrap items-center gap-2 px-2 py-3"
    >
      <div className="flex w-full items-center gap-3 px-1 pb-1">
        <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
        <h2 className="font-display text-xl font-bold uppercase text-white">
          Achievements
        </h2>
        <span className="pixel-divider flex-1" aria-hidden />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
          {`${badges.length} // BADGES`}
        </span>
      </div>
      {badges.map((badge) => {
        const status = (feedStatusBadges as readonly string[]).includes(badge);
        return (
          <span
            key={badge}
            className={cn(
              "glitch-badge border-2 border-void px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
              status
                ? "stamp-badge bg-stencil-red text-white"
                : "bg-void/85 text-cyan-bright",
            )}
          >
            [ {badge} ]
          </span>
        );
      })}
    </div>
  );
}
