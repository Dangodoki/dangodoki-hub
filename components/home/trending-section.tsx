import { TrendingRail } from "@/components/home/trending-rail";
import { sections, trendingTitles } from "@/lib/site";

export function TrendingSection() {
  return (
    <section
      id="trending"
      className="scroll-mt-24 border-b border-white/5 bg-background"
    >
      <div className="pt-2 sm:pt-4">
        <TrendingRail titles={trendingTitles} title={sections.trending.title} />
      </div>
    </section>
  );
}
