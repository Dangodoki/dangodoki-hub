import Link from "next/link";
import { CoverArt } from "@/components/CoverArt";
import { GrungeHeader } from "@/components/GrungeHeader";
import { PixelPlay, PixelSignal } from "@/components/PixelIcons";
import {
  featuredStream,
  liveChannels,
  streamCategories,
  streamStats,
  upNextSchedule,
  type LiveChannel,
} from "@/lib/streaming";

function SectionHeader({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: string;
  meta: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-bright">
          {eyebrow}
        </p>
        <h2 className="font-display text-xl font-bold uppercase text-white">
          [ {title} ]
        </h2>
      </div>
      <span className="pixel-divider flex-1" aria-hidden />
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
        {meta}
      </span>
    </div>
  );
}

function LiveBadge({ label = "LIVE" }: { label?: string }) {
  return (
    <span className="stamp-badge glitch-badge absolute left-3 top-3 flex items-center gap-1.5 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white">
      <PixelSignal className="pixel-blink size-3" />
      <span className="stamp-badge__label">{label}</span>
    </span>
  );
}

function LiveCard({ channel }: { channel: LiveChannel }) {
  return (
    <Link
      href={`/watch/${channel.slug}`}
      className="pixel-card group relative aspect-[3/2] w-56 shrink-0 overflow-hidden p-0 sm:w-72"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">
          <CoverArt scene={channel.scene} />
        </div>
        <div className="absolute inset-0 pixel-dither opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      <LiveBadge />
      <span className="absolute right-3 top-3 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cyan-bright glitch-badge">
        {channel.viewers} watching
      </span>

      <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <span className="flex size-12 items-center justify-center border-2 border-void bg-void/70 text-cyan-bright transition-transform group-hover:scale-110">
          <PixelPlay className="size-5" />
        </span>
      </span>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/85 to-transparent p-2.5 pt-9">
        <p className="line-clamp-1 text-sm font-semibold leading-5 text-white">
          {channel.title}
        </p>
        <p className="mt-1 font-mono text-[10px] text-cyan-core">
          {channel.handle} • {channel.started}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {channel.tags.map((tag) => (
            <span
              key={tag}
              className="border border-slate-border/60 bg-void/70 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-slate-border"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function StreamingHub() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <section className="relative overflow-hidden border-2 border-slate-border/60 bg-void/60 p-5 sm:p-8">
        <div className="pointer-events-none absolute inset-0 pixel-dither opacity-30" />
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-bright">
            [ Live feed // creator broadcasts ]
          </p>
          <h1 className="mt-4">
            <GrungeHeader
              text="Streaming"
              className="block h-14 w-auto max-w-full text-foreground sm:h-20"
            />
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#dce9ea]">
            Tune into live anime watch parties, creator AMAs, gallery
            walkthroughs, and community broadcasts — straight from the people
            making the work.
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {streamStats.map((stat) => (
              <div
                key={stat.label}
                className="border-2 border-slate-border/50 bg-void p-3"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-cyan-bright">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {streamCategories.map((category) => (
              <span
                key={category}
                className={
                  category === "ALL"
                    ? "pixel-btn shrink-0 px-3 py-1.5 text-[10px]"
                    : "nav-shadow--grunge shrink-0 border-2 border-slate-border/60 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#9db4b8] transition-colors hover:border-cyan-bright/60 hover:text-white"
                }
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10">
        <SectionHeader
          eyebrow="01 // FEATURED"
          title="Now broadcasting"
          meta={`${liveChannels.length + 1} // LIVE_CHANNELS`}
        />
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Link
            href={`/watch/${featuredStream.slug}`}
            className="pixel-card group relative aspect-video overflow-hidden p-0"
          >
            <div className="absolute inset-0">
              <CoverArt scene={featuredStream.scene} />
            </div>
            <div className="absolute inset-0 pixel-dither opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />

            <LiveBadge label="LIVE NOW" />
            <span className="absolute right-3 top-3 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cyan-bright glitch-badge">
              {featuredStream.viewers} watching
            </span>

            <span className="absolute inset-0 flex items-center justify-center opacity-80 transition-opacity group-hover:opacity-100">
              <span className="flex size-16 items-center justify-center border-2 border-void bg-void/70 text-cyan-bright transition-transform group-hover:scale-110">
                <PixelPlay className="size-7" />
              </span>
            </span>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/90 to-transparent p-5 pt-16">
              <div className="flex flex-wrap items-center gap-2">
                {featuredStream.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-slate-border/60 bg-void/70 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-slate-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-lg font-semibold leading-6 text-white">
                {featuredStream.title}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-core">
                {featuredStream.handle} • {featuredStream.started}
              </p>
            </div>
          </Link>

          <div className="pixel-card flex flex-col overflow-hidden p-0">
            <div className="flex items-center justify-between border-b-2 border-slate-border/60 px-4 py-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-bright">
                [ Chat // live ]
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-border">
                {featuredStream.viewers} in chat
              </span>
            </div>
            <ul className="flex-1 space-y-3 overflow-hidden p-4">
              {[
                ["@dango.daily", "that OP hit different live"],
                ["@voidrun.gg", "chat is moving fast tonight"],
                ["@mika.frames", "new shrine piece just dropped"],
                ["@papercanes", "read-along at 22:00 everyone"],
                ["@neonshrine.art", "thanks for the raid!!"],
                ["@chrome.petals", "commission slots open after stream"],
              ].map(([handle, message], index) => (
                <li key={index} className="font-mono text-[11px] leading-5">
                  <span className="text-cyan-core">{handle}</span>
                  <span className="text-[#9db4b8]"> {message}</span>
                </li>
              ))}
            </ul>
            <div className="border-t-2 border-slate-border/60 p-3">
              <p className="border-2 border-slate-border bg-void px-3 py-2 font-mono text-[11px] text-slate-border">
                Message chat... [ ENTER ]
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <SectionHeader
          eyebrow="02 // CHANNELS"
          title="Live now"
          meta={`${liveChannels.length} // OPEN_CHANNELS`}
        />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {liveChannels.map((channel) => (
            <LiveCard key={channel.slug} channel={channel} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHeader
          eyebrow="03 // SCHEDULE"
          title="Up next"
          meta={`${upNextSchedule.length} // TONIGHT`}
        />
        <div className="grid gap-3">
          {upNextSchedule.map((slot) => (
            <div
              key={slot.time}
              className="pixel-card flex items-center gap-4 p-3 sm:gap-5"
            >
              <div className="w-14 shrink-0 text-center">
                <p className="font-display text-base font-bold text-cyan-bright">
                  {slot.time}
                </p>
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-border">
                  TONIGHT
                </p>
              </div>
              <div className="h-14 w-20 shrink-0 overflow-hidden border-2 border-slate-border/50">
                <CoverArt scene={slot.scene} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {slot.title}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-border">
                  {slot.host} • {slot.category}
                </p>
              </div>
              <span className="pixel-btn hidden shrink-0 px-3 py-2 text-[10px] sm:block">
                [ REMIND ]
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 border-2 border-slate-border/60 bg-void/60 p-5 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-bright">
              [ Go live // creator program ]
            </p>
            <h2 className="mt-2 font-display text-xl font-bold uppercase text-white">
              [ Broadcast your work ]
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#9db4b8]">
              Stream watch parties, process videos, AMAs, and premieres to the
              Dangodoki community. No follower minimum — just hit go.
            </p>
          </div>
          <a href="#top" className="pixel-btn pixel-btn--red shrink-0 px-5 py-3 text-[11px]">
            [ + START STREAMING ]
          </a>
        </div>
      </section>
    </div>
  );
}
