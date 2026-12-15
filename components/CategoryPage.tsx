import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoverArt } from "@/components/CoverArt";
import { GrungeHeader } from "@/components/GrungeHeader";
import { Navbar } from "@/components/Navbar";
import { SideNav } from "@/components/SideNav";
import { SiteFooter } from "@/components/SiteFooter";
import { categories, type CategorySlug } from "@/lib/categories";

export function categoryMetadata(slug: CategorySlug): Metadata {
  const category = categories[slug];
  return {
    title: `${category.label} — DANGODOKI`,
    description: category.description,
  };
}

function SectionHeader({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: string;
  meta: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-bright">
          {eyebrow}
        </p>
        <h2 className="font-display text-xl font-bold uppercase text-white">
          [ {title} ]
        </h2>
      </div>
      <span className="pixel-divider flex-1" aria-hidden />
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
        {meta}
      </span>
    </div>
  );
}

function CategoryCard({
  item,
}: {
  item: {
    title: string;
    meta: string;
    badge: string;
    scene: Parameters<typeof CoverArt>[0]["scene"];
    href?: string;
  };
}) {
  const body = (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">
          <CoverArt scene={item.scene} />
        </div>
        <div className="absolute inset-0 pixel-dither opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      <span className="absolute left-3 top-3 border-2 border-void bg-void/85 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cyan-bright glitch-badge">
        [ {item.badge} ]
      </span>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/85 to-transparent p-3 pt-10">
        <p className="line-clamp-1 text-sm font-semibold leading-5 text-white">
          {item.title}
        </p>
        <p className="mt-1 font-mono text-[10px] text-cyan-core">{item.meta}</p>
      </div>
    </>
  );

  const className =
    "pixel-card group relative aspect-[3/2] overflow-hidden p-0";

  return item.href ? (
    <Link href={item.href} className={className}>
      {body}
    </Link>
  ) : (
    <article className={className}>{body}</article>
  );
}

export function CategoryPage({ slug }: { slug: CategorySlug }) {
  const category = categories[slug];
  if (!category) notFound();

  const featuredCard = (
    <>
      <div className="absolute inset-0">
        <CoverArt scene={category.featured.scene} />
      </div>
      <div className="absolute inset-0 pixel-dither opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />

      <span className="stamp-badge glitch-badge absolute left-3 top-3 border-2 border-void bg-stencil-red px-2 py-1 font-mono text-[9px] font-bold uppercase text-white">
        <span className="stamp-badge__label">{category.featured.badge}</span>
      </span>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/90 to-transparent p-5 pt-16">
        <p className="text-lg font-semibold leading-6 text-white">
          {category.featured.title}
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-core">
          {category.featured.handle} • {category.featured.meta}
        </p>
      </div>
    </>
  );

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-void font-sans text-[#F0F6F7]"
    >
      <Navbar />
      <SideNav />

      <div className="relative z-10 lg:pl-60">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <section className="relative overflow-hidden border-2 border-slate-border/60 bg-void/60 p-5 sm:p-8">
            <div className="pointer-events-none absolute inset-0 pixel-dither opacity-30" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-bright">
                {category.eyebrow}
              </p>
              <h1 className="mt-4">
                <GrungeHeader
                  text={category.title}
                  className="block h-14 w-auto max-w-full text-foreground sm:h-20"
                />
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#dce9ea]">
                {category.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {category.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-2 border-slate-border/50 bg-void p-3"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-display text-lg font-bold text-cyan-bright">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {category.chips.map((chip) => (
                  <span
                    key={chip}
                    className="nav-shadow--grunge shrink-0 border-2 border-slate-border/60 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#9db4b8]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-10">
            <SectionHeader
              eyebrow="01 // FEATURED"
              title={`Featured ${category.label.toLowerCase()}`}
              meta="PICK_OF_THE_DAY"
            />
            <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
              {category.featured.href ? (
                <Link
                  href={category.featured.href}
                  className="pixel-card group relative aspect-video overflow-hidden p-0"
                >
                  {featuredCard}
                </Link>
              ) : (
                <article className="pixel-card group relative aspect-video overflow-hidden p-0">
                  {featuredCard}
                </article>
              )}

              <div className="pixel-card flex flex-col justify-between gap-4 p-5">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-bright">
                    [ Why this one ]
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#dce9ea]">
                    {category.description}
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-3">
                  {category.stats.slice(0, 2).map((stat) => (
                    <div
                      key={stat.label}
                      className="border-2 border-slate-border/50 bg-void p-3"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-border">
                        {stat.label}
                      </dt>
                      <dd className="mt-1 font-display text-base font-bold text-white">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <section className="mt-12">
            <SectionHeader
              eyebrow="02 // SHELF"
              title={`Browse ${category.label.toLowerCase()}`}
              meta={`${category.items.length} // PICKS`}
            />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
              {category.items.map((item) => (
                <CategoryCard key={item.title} item={item} />
              ))}
            </div>
          </section>

          <section className="mt-12 border-2 border-slate-border/60 bg-void/60 p-5 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-bright">
                  [ {category.label} — keep exploring ]
                </p>
                <h2 className="mt-2 font-display text-xl font-bold uppercase text-white">
                  [ Keep exploring ]
                </h2>
              </div>
              <Link
                href={category.cta.href}
                className="pixel-btn pixel-btn--red shrink-0 px-5 py-3 text-[11px]"
              >
                {category.cta.label}
              </Link>
            </div>
          </section>
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
