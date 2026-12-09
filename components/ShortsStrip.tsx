import { PixelPlay } from "@/components/PixelIcons";

const shortTitles = [
  "Neon alley loop",
  "Cosplay test fit",
  "New OP reaction",
  "Studio tour BTS",
  "Merch unboxing",
  "Speedpaint: shrine",
  "Signal static test",
  "Rooftop render",
  "Chibi turnaround",
  "Loop test 12",
  "VHS tracking",
  "Glow pass",
  "Frame breakdown",
  "Preset tour",
  "Ink wash test",
  "Cel test: rain",
  "Background pan",
  "Key pose sketch",
  "Color script anim",
  "SFX foley pass",
  "Line boil test",
  "Pixel font test",
  "Marquee scroll",
  "Transition wipe",
  "Title card anim",
  "Character yawn",
  "Mouth flap test",
  "Eye shine pass",
  "Bloopers reel",
  "Final render check",
];

const shortCreators = [
  "@pixelwitch",
  "@mika.frames",
  "@dango.daily",
  "@afterhours.studio",
  "@shop.dangodoki",
  "@neonshrine.art",
  "@chrome.petals",
  "@papercanes",
  "@staticbloom",
  "@moonlit",
];

const shortRuntimes = ["0:22", "0:28", "0:34", "0:37", "0:41", "0:45", "0:48", "0:52", "0:57", "1:02"];

const shorts = Array.from({ length: 30 }, (_, i) => ({
  title: shortTitles[i % shortTitles.length],
  creator: shortCreators[i % shortCreators.length],
  runtime: shortRuntimes[i % shortRuntimes.length],
  tag: (i % 4 === 3 ? "WIP" : "SHORT") as "SHORT" | "WIP",
  isNew: i % 6 === 0,
}));

const thumbStyles = [
  "radial-gradient(circle at 30% 24%, rgba(60, 232, 255, 0.3), transparent 42%), linear-gradient(160deg, #0e1f22 0%, #041012 76%)",
  "radial-gradient(circle at 70% 30%, rgba(200, 40, 40, 0.24), transparent 40%), linear-gradient(140deg, #10272b 0%, #041012 74%)",
  "radial-gradient(circle at 50% 78%, rgba(30, 155, 176, 0.28), transparent 46%), linear-gradient(120deg, #0a1a1d 0%, #02090b 72%)",
  "radial-gradient(circle at 26% 68%, rgba(74, 124, 133, 0.3), transparent 44%), linear-gradient(150deg, #0d2024 0%, #000000 76%)",
  "radial-gradient(circle at 76% 66%, rgba(60, 232, 255, 0.2), transparent 42%), linear-gradient(130deg, #0b1d20 0%, #041012 74%)",
  "radial-gradient(circle at 50% 28%, rgba(200, 40, 40, 0.18), transparent 38%), linear-gradient(145deg, #0e1f22 0%, #02090b 78%)",
] as const;

export function ShortsStrip() {
  return (
    <section id="shorts" className="scroll-mt-24 pt-8">
      <div className="mb-5 flex items-center gap-3 px-4 sm:px-6 lg:px-8">
        <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
        <h2 className="font-display text-xl font-bold uppercase text-white">
          [ Shorts ]
        </h2>
        <span className="pixel-divider flex-1" aria-hidden />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
          {`${shorts.length} // VERTICAL_FEED`}
        </span>
      </div>

      <div className="px-4 sm:px-6 lg:px-8">
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-4">
          {shorts.map((short, index) => (
            <article
              key={`${short.title}-${index}`}
              className="platinum-box group relative aspect-[9/16] w-36 shrink-0 overflow-hidden p-0 sm:w-44"
            >
              <div
                className="absolute inset-0"
                style={{ background: thumbStyles[index % thumbStyles.length] }}
              />
              <div className="absolute inset-0 pixel-dither opacity-60" />

              <span className="absolute left-3 top-3 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cyan-bright glitch-badge">
                [ {short.tag} ]
              </span>
              {short.isNew ? (
                <span className="stamp-badge absolute right-3 top-3 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white glitch-badge">
                  <span className="stamp-badge__label">NEW</span>
                </span>
              ) : null}

              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-12 items-center justify-center border-2 border-void bg-void/70 text-cyan-bright transition-transform group-hover:scale-110">
                  <PixelPlay className="size-5" />
                </span>
              </span>

              <span className="absolute bottom-3 right-3 border-2 border-void bg-void/85 px-1.5 py-0.5 font-mono text-[9px] text-slate-border">
                {short.runtime}
              </span>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/85 to-transparent p-3 pt-12">
                <p className="line-clamp-2 text-sm font-semibold leading-5 text-white">
                  {short.title}
                </p>
                <p className="mt-2 font-mono text-[10px] text-cyan-core">
                  {short.creator}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
