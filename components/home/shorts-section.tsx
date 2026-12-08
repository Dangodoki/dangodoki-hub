import { Eye, Play } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { cardBorderAt, cardToneAt, cardTones } from "@/lib/card-tones";
import { cn } from "cn";
import { sections, shorts } from "@/lib/site";

export function ShortsSection() {
  return (
    <section
      id="shorts"
      className="scroll-mt-24 border-b border-white/5 bg-muted/20"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow={sections.shorts.eyebrow}
          title={sections.shorts.title}
          description={sections.shorts.description}
        />

        <div
          className="no-scrollbar mt-10 flex snap-x gap-4 overflow-x-auto pb-4"
          aria-label="Short-form videos"
        >
          {shorts.map((short, index) => {
            const tone = cardTones[cardToneAt(index)];
            return (
              <article
                key={`${short.creator}-${short.title}`}
                className="w-36 shrink-0 snap-start sm:w-44"
              >
                <div
                  className={cn(
                    "group relative aspect-[9/16] overflow-hidden rounded-md border-2 bg-card platinum-card transition-all hover:-translate-y-1",
                    cardBorderAt(index),
                  )}
                >
                  <div className="absolute inset-0 bg-secondary pixel-dither" />
                  <Play
                    className={cn(
                      "absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 opacity-80 transition-transform group-hover:scale-110",
                      tone.icon,
                    )}
                    aria-hidden
                  />
                  <span className="platinum-chip absolute left-3 top-3 rounded-md border-2 border-white/25 bg-background/85 px-2 py-1 font-mono text-[10px] text-primary">
                    {short.creator}
                  </span>
                  <span className="platinum-chip absolute bottom-3 right-3 rounded-md border-2 border-white/20 bg-black/65 px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                    {short.duration}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-background p-3 pt-10">
                    <p className="line-clamp-2 text-sm font-semibold leading-5 text-foreground">
                      {short.title}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Eye className="size-3" aria-hidden />
                      {short.views}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
