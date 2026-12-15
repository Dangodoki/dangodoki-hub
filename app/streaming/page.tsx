import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SideNav } from "@/components/SideNav";
import { SiteFooter } from "@/components/SiteFooter";
import { StreamingHub } from "@/components/StreamingHub";

export const metadata: Metadata = {
  title: "Streaming — DANGODOKI",
  description:
    "Watch live anime broadcasts, creator AMAs, gallery walkthroughs, and community streams on DANGODOKI.",
};

export default function StreamingPage() {
  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-void font-sans text-[#F0F6F7]"
    >
      <Navbar />
      <SideNav />

      <div className="relative z-10 lg:pl-60">
        <StreamingHub />
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
