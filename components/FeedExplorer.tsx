import { CoverArt, type CoverScene } from "@/components/CoverArt";
import { GrungeHeader } from "@/components/GrungeHeader";
import { FeedBadgeBar } from "@/components/FeedBadgeBar";
import { TrendingRail } from "@/components/TrendingRail";

export function FeedExplorer() {
  return (
    <section id="feed" className="mt-6 scroll-mt-24 space-y-6">
      <div className="relative left-1/2 w-screen -translate-x-1/2 px-4 sm:px-6 lg:w-[calc(100vw-15rem)] lg:px-8">
        <FeedBadgeBar />
      </div>
      <TrendingRail id="trending" title="Trending" countLabel="TRENDING_NOW" />
      <TrendingRail
        id="art"
        title="Art"
        countLabel="ART_NOW"
        limit={20}
        cardClassName="pixel-card group relative aspect-[9/16] w-44 shrink-0 overflow-hidden p-0 sm:w-56"
        banner={
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="platinum-box relative h-[28rem] overflow-hidden sm:order-last">
            <div className="absolute inset-0">
              <CoverArt scene="neon-shrine" />
            </div>
            <div className="absolute inset-0 pixel-dither opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/70 to-void/15" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/30" />

            <span className="glitch-badge absolute left-4 top-4 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-bright">
              [ ART_GALLERY ]
            </span>
            <span className="stamp-badge glitch-badge absolute right-4 top-4 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white">
              <span className="stamp-badge__label">FEATURED</span>
            </span>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 bg-gradient-to-t from-void via-void/85 to-transparent p-5 pt-20">
              <div className="flex min-w-0 items-center gap-4">
                <span className="hazard-stripe h-12 w-1.5 shrink-0" aria-hidden />
                <div className="min-w-0">
                  <GrungeHeader
                    text="Art gallery // creator drops"
                    className="block h-10 w-auto max-w-full text-white"
                  />
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-border">
                    12 pieces • new drops daily • buy originals • support the artist
                  </p>
                </div>
              </div>
              <span className="glitch-badge hidden shrink-0 border-2 border-void bg-stencil-red px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:block">
                [ +12 THIS WEEK ]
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
              <div className="flex h-[28rem] flex-col gap-3 sm:order-first">
                <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
                  <PromoTile
                    scene="ink-wash"
                    badge="INK_SERIES"
                    title="Ink wash originals"
                    meta="12 pieces • from $9"
                  />
                  <PromoTile
                    scene="chrome-petals"
                    badge="CHROME_Y2K"
                    title="Chrome petals series"
                    meta="10 pieces • from $12"
                  />
                </div>
                <PromoTile
                  scene="rooftop-signal"
                  badge="SKYLINE"
                  title="Rooftop signal prints"
                  meta="8 pieces • from $14"
                />
              </div>
            </div>
          </div>
        }
      />
      <TrendingRail
        id="streaming"
        title="Streaming"
        countLabel="STREAMING_NOW"
        cardClassName="pixel-card group relative aspect-[3/2] w-56 shrink-0 overflow-hidden p-0 sm:w-72"
      />
      <TrendingRail
        id="manga"
        title="Manga"
        countLabel="MANGA_NOW"
        limit={5}
        scrollable={false}
        variant="book"
        framed
        deck
        cardClassName="platinum-box group relative aspect-[3/4] min-w-32 flex-1 self-center overflow-hidden p-0"
        banner={
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="platinum-box relative h-[28rem] overflow-hidden sm:order-last">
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
                    className="block h-10 w-auto max-w-full text-white"
                  />
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-border">
                    20 series • new drops every friday • read anywhere • support the mangaka
                  </p>
                </div>
              </div>
              <span className="glitch-badge hidden shrink-0 border-2 border-void bg-stencil-red px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:block">
                [ +20 THIS WEEK ]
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
              <div className="flex h-[28rem] flex-col gap-3 sm:order-first">
                <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
                  <PromoTile
                    scene="moonlit-signals"
                    badge="SERIAL"
                    title="Moonlit signals vol.3"
                    meta="18 chapters • from $4"
                    grungeTitle
                  />
                  <PromoTile
                    scene="ink-wash"
                    badge="ONE_SHOT"
                    title="Ink wash anthology"
                    meta="24 pages • from $3"
                    grungeTitle
                  />
                </div>
                <PromoTile
                  scene="cel-rain"
                  badge="SIDE_STORY"
                  title="Cel rain gaiden"
                  meta="10 chapters • from $3"
                  grungeTitle
                />
              </div>
            </div>
          </div>
        }
      />
      <TrendingRail
        id="cosplay"
        title="Cosplay"
        countLabel="COSPLAY_NOW"
        limit={5}
        scrollable={false}
        variant="book"
        framed
        deck
        cardClassName="platinum-box group relative aspect-[3/4] min-w-32 flex-1 self-center overflow-hidden p-0"
        banner={
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="platinum-box relative h-[28rem] overflow-hidden sm:order-last">
            <div className="absolute inset-0">
              <CoverArt scene="cosplay-fit" />
            </div>
            <div className="absolute inset-0 pixel-dither opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/70 to-void/15" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/30" />

            <span className="glitch-badge absolute left-4 top-4 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-bright">
              [ COSPLAY_SHEET ]
            </span>
            <span className="stamp-badge glitch-badge absolute right-4 top-4 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white">
              <span className="stamp-badge__label">LIVE</span>
            </span>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 bg-gradient-to-t from-void via-void/85 to-transparent p-5 pt-20">
              <div className="flex min-w-0 items-center gap-4">
                <span className="hazard-stripe h-12 w-1.5 shrink-0" aria-hidden />
                <div className="min-w-0">
                  <GrungeHeader
                    text="Cosplay fits // creator drops"
                    className="block h-10 w-auto max-w-full text-white"
                  />
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-border">
                    12 fits • new drops weekly • vote on the next character
                  </p>
                </div>
              </div>
              <span className="glitch-badge hidden shrink-0 border-2 border-void bg-stencil-red px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:block">
                [ +12 THIS WEEK ]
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
              <div className="flex h-[28rem] flex-col gap-3 sm:order-first">
                <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
                  <PromoTile
                    scene="op-reaction"
                    badge="REACTION"
                    title="OP reaction cuts"
                    meta="8 clips • from $2"
                    grungeTitle
                  />
                  <PromoTile
                    scene="studio-tour"
                    badge="BTS"
                    title="Studio tour BTS"
                    meta="6 episodes • free"
                    grungeTitle
                  />
                </div>
                <PromoTile
                  scene="vhs-static"
                  badge="VLOG"
                  title="Convention vlog vol.2"
                  meta="14 min • $5"
                  grungeTitle
                />
              </div>
            </div>
          </div>
        }
      />
      <TrendingRail
        id="shop"
        title="Shop"
        countLabel="SHOP_NOW"
        showCards={false}
        banner={
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="platinum-box relative h-[28rem] overflow-hidden sm:order-last">
            <div className="absolute inset-0">
              <CoverArt scene="holo-tee" />
            </div>
            <div className="absolute inset-0 pixel-dither opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/70 to-void/15" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/30" />

            <span className="glitch-badge absolute left-4 top-4 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-bright">
              [ SHOP_FRONT ]
            </span>
            <span className="stamp-badge glitch-badge absolute right-4 top-4 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white">
              <span className="stamp-badge__label">DROP</span>
            </span>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 bg-gradient-to-t from-void via-void/85 to-transparent p-5 pt-20">
              <div className="flex min-w-0 items-center gap-4">
                <span className="hazard-stripe h-12 w-1.5 shrink-0" aria-hidden />
                <div className="min-w-0">
                  <GrungeHeader
                    text="Merch rack // weekly drops"
                    className="block h-10 w-auto max-w-full text-white"
                  />
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-border">
                    24 items • new stock every friday • worldwide shipping • buyer protection
                  </p>
                </div>
              </div>
              <span className="glitch-badge hidden shrink-0 border-2 border-void bg-stencil-red px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:block">
                [ +24 THIS WEEK ]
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
              <div className="flex h-[28rem] flex-col gap-3 sm:order-first">
                <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
                  <PromoTile
                    scene="enamel-pins"
                    badge="PIN_SET"
                    title="Enamel pin set"
                    meta="$12 • 6 pieces"
                    grungeTitle
                  />
                  <PromoTile
                    scene="badge-pack"
                    badge="COLLECTOR"
                    title="Badge pack — set 02"
                    meta="$9 • 12 pcs"
                    grungeTitle
                  />
                </div>
                <PromoTile
                  scene="chrome-petals"
                  badge="PRINT"
                  title="Chrome petals print"
                  meta="$20 • 16x20"
                  grungeTitle
                />
              </div>
            </div>
          </div>
        }
      />
    </section>
  );
}

type PromoTileProps = {
  scene: CoverScene;
  badge: string;
  title: string;
  meta: string;
  grungeTitle?: boolean;
};

function PromoTile({ scene, badge, title, meta, grungeTitle = false }: PromoTileProps) {
  return (
    <div className="platinum-box relative min-h-0 flex-1 overflow-hidden">
      <div className="absolute inset-0">
        <CoverArt scene={scene} />
      </div>
      <div className="absolute inset-0 pixel-dither opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/20" />
      <span className="glitch-badge absolute left-3 top-3 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cyan-bright">
        [ {badge} ]
      </span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/85 to-transparent p-3 pt-10">
        {grungeTitle ? (
          <GrungeHeader
            text={title}
            brackets={false}
            slotWidth={30}
            letterWidth={26}
            className="block h-7 w-auto max-w-full text-white"
          />
        ) : (
          <p className="font-display text-sm font-bold uppercase leading-5 text-white">
            {title}
          </p>
        )}
        <p className="mt-1 font-mono text-[10px] text-cyan-core">{meta}</p>
      </div>
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <span className="absolute left-3 top-9 font-mono text-sm text-ochre/30">+</span>
        <span className="absolute right-3 top-9 font-mono text-sm text-ochre/30">+</span>
        <span className="absolute bottom-16 left-3 font-mono text-sm text-ochre/30">+</span>
        <span className="absolute bottom-16 right-3 font-mono text-sm text-ochre/30">+</span>
        <div
          className="absolute inset-y-0 left-0 w-4 opacity-[0.08]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, var(--dgo-red) 0 8px, transparent 8px 16px)",
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-4 opacity-[0.08]"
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
  );
}
