import { CategoryRowsSection } from "@/components/home/category-rows-section";
import { HeroSection } from "@/components/home/hero-section";
import { ShortsSection } from "@/components/home/shorts-section";
import { TrendingSection } from "@/components/home/trending-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <TrendingSection />
        <ShortsSection />
        <CategoryRowsSection />
      </main>
      <SiteFooter />
    </>
  );
}
