import { feedItems, type FeedFilter, type FeedMedium } from "@/lib/feed";
import { PixelHeart, PixelStar } from "@/components/PixelIcons";

const mediumThumbs: Record<FeedMedium, string> = {
  ANIME:
    "radial-gradient(circle at 30% 24%, rgba(60, 232, 255, 0.3), transparent 42%), linear-gradient(135deg, #0e1f22 0%, #041012 76%)",
  MANGA:
    "radial-gradient(circle at 70% 28%, rgba(30, 155, 176, 0.28), transparent 42%), linear-gradient(150deg, #0d2024 0%, #02090b 74%)",
  ART: "radial-gradient(circle at 50% 76%, rgba(74, 124, 133, 0.3), transparent 44%), linear-gradient(120deg, #0b1d20 0%, #000000 78%)",
  SHORTS:
    "radial-gradient(circle at 28% 30%, rgba(200, 40, 40, 0.22), transparent 40%), linear-gradient(160deg, #10272b 0%, #041012 72%)",
  SHOP:
    "radial-gradient(circle at 72% 68%, rgba(60, 232, 255, 0.2), transparent 42%), linear-gradient(140deg, #0e1f22 0%, #02090b 76%)",
};

const mediumBadges: Record<FeedMedium, string> = {
  ANIME: "ANIME",
  MANGA: "MANGA",
  ART: "ART",
  SHORTS: "SHORT",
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
          <article key={item.id} className="platinum-box overflow-hidden p-0">
            <div
              className="relative aspect-[4/3] border-b-2 border-slate-border/60"
              style={{ background: mediumThumbs[item.medium] }}
            >
              <div className="absolute inset-0 pixel-dither opacity-50" />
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
