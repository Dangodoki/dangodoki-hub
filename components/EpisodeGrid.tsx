const episodes = [
  {
    code: "EP. 01",
    title: "Signal in the Static",
    meta: "S01 // 24 MIN",
    audio: "JPN/ENG",
    runtime: "24 MIN",
    isNew: true,
  },
  {
    code: "EP. 02",
    title: "Night Frequency",
    meta: "S01 // 23 MIN",
    audio: "JPN/ENG",
    runtime: "23 MIN",
    isNew: true,
  },
  {
    code: "EP. 03",
    title: "Chrome Petals",
    meta: "S01 // 22 MIN",
    audio: "ENG",
    runtime: "22 MIN",
    isNew: false,
  },
  {
    code: "EP. 04",
    title: "Midnight Uplink",
    meta: "S01 // 25 MIN",
    audio: "JPN",
    runtime: "25 MIN",
    isNew: false,
  },
  {
    code: "EP. 05",
    title: "Paper Satellites",
    meta: "S01 // 21 MIN",
    audio: "ENG",
    runtime: "21 MIN",
    isNew: false,
  },
  {
    code: "EP. 06",
    title: "After Hours",
    meta: "S01 // 24 MIN",
    audio: "JPN/ENG",
    runtime: "24 MIN",
    isNew: false,
  },
] as const;

const thumbStyles = [
  "radial-gradient(circle at 28% 22%, rgba(60, 232, 255, 0.34), transparent 42%), linear-gradient(135deg, #0e1f22 0%, #041012 72%)",
  "radial-gradient(circle at 72% 28%, rgba(200, 40, 40, 0.26), transparent 40%), linear-gradient(160deg, #10272b 0%, #041012 70%)",
  "radial-gradient(circle at 50% 80%, rgba(30, 155, 176, 0.3), transparent 46%), linear-gradient(120deg, #0a1a1d 0%, #02090b 75%)",
  "radial-gradient(circle at 24% 70%, rgba(74, 124, 133, 0.32), transparent 44%), linear-gradient(140deg, #0d2024 0%, #000000 78%)",
  "radial-gradient(circle at 78% 68%, rgba(60, 232, 255, 0.22), transparent 42%), linear-gradient(150deg, #0b1d20 0%, #041012 72%)",
  "radial-gradient(circle at 50% 30%, rgba(200, 40, 40, 0.2), transparent 38%), linear-gradient(115deg, #0e1f22 0%, #02090b 76%)",
] as const;

export function EpisodeGrid() {
  return (
    <section id="episodes" className="scroll-mt-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
        <h2 className="font-display text-sm uppercase text-cyan-bright">
          [ EPISODE_GRID ]
        </h2>
        <span className="h-px flex-1 bg-slate-border/50" aria-hidden />
        <span className="font-display text-[10px] uppercase tracking-[0.2em] text-slate-border">
          S01 // 06 REELS
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {episodes.map((episode, index) => (
          <article key={episode.code} className="platinum-box p-3">
            <div className="relative aspect-video overflow-hidden border-2 border-void bg-panel">
              <div
                className="absolute inset-0"
                style={{ background: thumbStyles[index] }}
              />
              <div className="absolute inset-0 pixel-dither opacity-60" />
              <span className="absolute left-2 top-2 border-2 border-void bg-void/80 px-1.5 py-0.5 font-display text-[10px] font-bold text-cyan-bright">
                {episode.code}
              </span>
              {episode.isNew ? (
                <span className="absolute right-2 top-2 border-2 border-void bg-stencil-red px-1.5 py-0.5 font-display text-[9px] font-bold text-white">
                  NEW
                </span>
              ) : null}
              <span className="absolute bottom-2 right-2 border-2 border-void bg-void/80 px-1.5 py-0.5 font-display text-[9px] text-slate-border">
                {episode.runtime}
              </span>
            </div>

            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-body text-sm font-bold uppercase leading-5 text-white">
                  {episode.title}
                </h3>
                <p className="mt-1 font-display text-[10px] uppercase tracking-[0.16em] text-cyan-core">
                  {episode.meta}
                </p>
              </div>
              <span className="border-2 border-slate-border px-1.5 py-1 font-display text-[9px] text-cyan-bright">
                {episode.audio}
              </span>
            </div>

            <button type="button" className="pixel-btn mt-4 w-full">
              Watch episode
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
