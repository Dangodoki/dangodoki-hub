import { ShortsRail } from "@/components/home/shorts-rail";
import { sections } from "@/lib/site";

export function ShortsSection() {
  return (
    <section
      id="shorts"
      className="scroll-mt-24 border-b border-white/5 bg-background"
    >
      <div className="pt-2 sm:pt-4">
        <ShortsRail title={sections.shorts.title} />
      </div>
    </section>
  );
}
