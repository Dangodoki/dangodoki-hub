import {
  BadgeCheck,
  Clapperboard,
  Gamepad2,
  Palette,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { cardBorderAt, cardToneAt, cardTones } from "@/lib/card-tones";
import { cn } from "cn";
import { categoryRows, sections } from "@/lib/site";

const categoryIcons = {
  cosplay: Sparkles,
  anime: Clapperboard,
  art: Palette,
  merch: ShoppingBag,
  gaming: Gamepad2,
  sponsors: BadgeCheck,
} as const;

export function CategoryRowsSection() {
  return (
    <section
      id="categories"
      className="scroll-mt-24 border-b border-white/5 bg-background"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow={sections.categories.eyebrow}
          title={sections.categories.title}
          description={sections.categories.description}
        />

        <div className="mt-12 space-y-12">
          {categoryRows.map((category, categoryIndex) => {
            const Icon = categoryIcons[category.icon];
            return (
              <div key={category.title}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {String(categoryIndex + 1).padStart(2, "0")}.
                  </span>
                  <span className="h-5 w-px bg-border" aria-hidden />
                  <span className="platinum-chip flex size-9 items-center justify-center rounded-md border-2 border-primary bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <h3 className="ui-bracket text-xl font-semibold tracking-tight text-foreground">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {category.items.length} picks
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {category.items.map((item, index) => {
                    const tone = cardTones[cardToneAt(index)];
                    return (
                      <article
                        key={item.title}
                        className={cn(
                          "group rounded-md border-2 bg-card p-4 platinum-card transition-all hover:-translate-y-1",
                          cardBorderAt(index),
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="text-sm font-semibold leading-5 text-foreground">
                            {item.title}
                          </h4>
                          <span
                            className={cn(
                              "platinum-chip shrink-0 rounded-md border-2 border-white/20 px-2 py-0.5 font-mono text-[10px] font-semibold",
                              tone.badge,
                            )}
                          >
                            {item.badge}
                          </span>
                        </div>
                        <p className="mt-3 text-xs leading-5 text-muted-foreground">
                          {item.meta}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
