import { feedItems, type FeedFilter, type FeedMedium } from "@/lib/feed";
import { PixelHeart, PixelStar } from "@/components/PixelIcons";
import { CoverArt } from "@/components/CoverArt";

const mediumBadges: Record<FeedMedium, string> = {
  ANIME: "ANIME",
  MANGA: "MANGA",
  ART: "ART",
  SHORTS: "SHORT",
  COSPLAY: "COSPLAY",
  SHOP: "SHOP",
};

type CreatorFeedGridProps = {
  filter: FeedFilter;
};

export function CreatorFeedGrid({ filter }: CreatorFeedGridProps) {
  const visible = feedItems.filter((item) => {
    if (filter === "ALL_DROPS") return item.medium !== "SHORTS";
    return item.medium === filter;
  });

  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
        <h2 className="font-display text-xl font-bold uppercase text-white">
          DANGODOKI Community Drops
        </h2>
        <span className="pixel-divider flex-1" aria-hidden />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
          {`${visible.length} // ${filter.replace("_", " ")}`}
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((item) => (
          <article key={item.id} className="group platinum-box overflow-hidden p-0">
            <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-slate-border/60">
              <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">
                <CoverArt scene={item.art} />
              </div>
              <div className="absolute inset-0 pixel-dither opacity-40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-bright glitch-badge">
                [ {mediumBadges[item.medium]} ]
              </span>
              {item.tag ? (
                <span className="stamp-badge absolute right-3 top-3 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white glitch-badge">
                  <span className="stamp-badge__label">{item.tag}</span>
                </span>
              ) : null}
              {item.runtime ? (
                <span className="absolute bottom-3 right-3 border-2 border-void bg-void/85 px-1.5 py-0.5 font-mono text-[9px] text-slate-border">
                  {item.runtime}
                </span>
              ) : null}
            </div>

            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-base font-bold uppercase leading-6 text-white">
                  {item.title}
                </h3>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-core">
                  {item.badge}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-cyan-core">
                @{item.handle}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#9db4b8]">
                <span className="flex items-center gap-1">
                  <PixelHeart className="size-3.5" />
                  {item.likes}
                </span>
                <span className="flex items-center gap-1">
                  <PixelStar className="size-3.5" />
                  {item.comments} replies
                </span>
                <span>{item.time}</span>
              </div>

              <button type="button" className="pixel-btn mt-4 w-full">
                {item.action}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
