import { BookOpen, Clapperboard, Palette } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { cardBorderAt } from "@/lib/card-tones";
import { features, sections } from "@/lib/site";
import { cn } from "cn";

const featureIcons = {
  stream: Clapperboard,
  manga: BookOpen,
  gallery: Palette,
} as const;

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-24 border-b border-white/5 bg-muted/20"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow={sections.features.eyebrow}
          title={sections.features.title}
          description={sections.features.description}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = featureIcons[feature.id];
            return (
              <article
                key={feature.id}
                id={feature.id}
                className={cn(
                  "group scroll-mt-28 rounded-md border-2 bg-card p-6 platinum-card transition-all hover:-translate-y-1",
                  cardBorderAt(index),
                )}
              >
                <div className="flex size-11 items-center justify-center rounded-md border-2 border-white bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
