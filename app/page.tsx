import type { Metadata } from "next";
import { FeedExplorer } from "@/components/FeedExplorer";
import { GrittyBackground } from "@/components/GrittyBackground";
import { Navbar } from "@/components/Navbar";
import { ShortsStrip } from "@/components/ShortsStrip";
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

          <footer className="mt-12 border-t-2 border-slate-border/60 pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-cyan-bright">
                  [ DANGODOKI ]
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9db4b8]">
                  User-uploaded indie anime & creator hub // stream, manga, art,
                  shorts, shop
                </p>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-border">
                [ FEED_END // 2008_TEAL ]
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
