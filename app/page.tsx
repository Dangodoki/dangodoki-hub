import type { Metadata } from "next";
import { FeedExplorer } from "@/components/FeedExplorer";
import { GrittyBackground } from "@/components/GrittyBackground";
import { Navbar } from "@/components/Navbar";
import { ShortsStrip } from "@/components/ShortsStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroCarousel } from "@/components/HeroCarousel";
import { SideNav } from "@/components/SideNav";

export const metadata: Metadata = {
  title: "DANGODOKI — Community Feed",
  description:
    "Discover user-uploaded indie anime, manga, art, shorts, and creator shop drops on DANGODOKI.",
};

export default function Home() {
  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-void font-sans text-[#F0F6F7]"
    >
      <GrittyBackground />
      <Navbar />
      <SideNav />

      <div className="relative z-10 lg:pl-60">
        <div>
          <HeroCarousel />
        </div>

        <div>
          <ShortsStrip />
        </div>

        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <main className="flex-1 space-y-10">
            <FeedExplorer />
          </main>

          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
