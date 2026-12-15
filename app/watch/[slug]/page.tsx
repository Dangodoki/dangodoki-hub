import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { GrungeHeader } from "@/components/GrungeHeader";
import { trendingTitles } from "@/lib/site";

export const instant = false;

export function generateStaticParams() {
  return trendingTitles.map((title) => ({ slug: title.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = trendingTitles.find((item) => item.slug === slug);

  if (!title) return {};

  return {
    title: `${title.title} — DANGODOKI`,
    description: title.synopsis,
  };
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = trendingTitles.find((item) => item.slug === slug);

  if (!title) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip bg-void">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-bright">
            [ Now showing ]
          </p>
          <h1 className="mt-4">
            <GrungeHeader
              text={title.title}
              className="block h-12 w-auto max-w-full text-foreground sm:h-16"
            />
          </h1>
          <p className="mt-3 font-mono text-sm uppercase tracking-[0.18em] text-slate-border">
            {title.meta} • {title.rating}
          </p>

          <div className="pixel-card mt-8 flex aspect-video items-center justify-center overflow-hidden p-1">
            <div className="flex h-full w-full items-center justify-center border-2 border-slate-border/50">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-border">
                [ Player placeholder // {title.title} ]
              </p>
            </div>
          </div>

          <dl className="pixel-card mt-8 grid gap-3 p-4 sm:grid-cols-3">
            <div className="border-2 border-slate-border/50 bg-void p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
                Episodes
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                {title.episodes}
              </dd>
            </div>
            <div className="border-2 border-slate-border/50 bg-void p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
                Status
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                {title.status}
              </dd>
            </div>
            <div className="border-2 border-slate-border/50 bg-void p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
                Audio
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                {title.audio}
              </dd>
            </div>
          </dl>

          <p className="mt-6 max-w-3xl text-base leading-7 text-[#dce9ea]">
            {title.synopsis}
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
