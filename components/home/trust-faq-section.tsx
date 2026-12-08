import { BadgeCheck, ChevronDown, Sparkles, Users } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { cardBorderAt } from "@/lib/card-tones";
import { faqs, sections, trustPoints } from "@/lib/site";
import { cn } from "cn";

const trustIcons = {
  curated: Sparkles,
  indie: Users,
  free: BadgeCheck,
} as const;

const trustIconKeys = ["curated", "indie", "free"] as const;

export function TrustFaqSection() {
  return (
    <section id="faq" className="scroll-mt-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28">
        <div>
          <SectionHeading
            eyebrow={sections.trust.eyebrow}
            title={sections.trust.title}
            description={sections.trust.description}
          />
          <div className="mt-10 space-y-5">
            {trustPoints.map((point, index) => {
              const Icon = trustIcons[trustIconKeys[index]];
              return (
                <div key={point.title} className="flex gap-4">
                  <div className="platinum-chip flex size-10 shrink-0 items-center justify-center rounded-md border-2 border-primary bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className={cn(
                "group rounded-md border-2 bg-card px-5 py-4 platinum-card transition-colors",
                cardBorderAt(index),
              )}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  className="size-4 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
