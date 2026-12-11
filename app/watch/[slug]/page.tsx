import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
      <SiteHeader />
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">
            [ Now showing ]
          </p>
          <h1 className="pixel-text mt-4 text-3xl uppercase leading-tight text-foreground sm:text-5xl">
            {title.title}
          </h1>
          <p className="mt-3 font-mono text-sm uppercase tracking-[0.18em] text-muted-foreground">
            {title.meta} • {title.rating}
          </p>

          <div className="mt-8 flex aspect-video items-center justify-center border-4 border-[#a8aba6] bg-[#0d0c0a] p-1">
            <div className="flex h-full w-full items-center justify-center border-2 border-[#1c2730]">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9e8d70]">
                [ Player placeholder // {title.title} ]
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-3 border-2 border-[#a8aba6] bg-[#2c3e47] p-4 sm:grid-cols-3">
            <div className="border-2 border-[#1c2730] bg-[#0d0c0a] p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e8d70]">
                Episodes
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#eae6dc]">
                {title.episodes}
              </dd>
            </div>
            <div className="border-2 border-[#1c2730] bg-[#0d0c0a] p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e8d70]">
                Status
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#eae6dc]">
                {title.status}
              </dd>
            </div>
            <div className="border-2 border-[#1c2730] bg-[#0d0c0a] p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e8d70]">
                Audio
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#eae6dc]">
                {title.audio}
              </dd>
            </div>
          </dl>

          <p className="mt-6 max-w-3xl text-base leading-7 text-foreground">
            {title.synopsis}
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
