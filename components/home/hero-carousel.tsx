"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { trendingTitles } from "@/lib/site";
import { cn } from "cn";

const heroSlides = trendingTitles.slice(0, 10);

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slideCount = heroSlides.length;
  const slide = heroSlides[index];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % slideCount);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [paused, slideCount]);

  return (
    <div
      className="w-full pt-8 pb-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="rounded-lg border-4 border-[#a8aba6] bg-[#0d0c0a] p-0.5">
        <div className="overflow-hidden rounded-md border-2 border-[#1c2730]">
          <div className="flex flex-col lg:flex-row">
            <div className="relative h-64 w-full border-b-2 border-[#a8aba6] sm:h-80 lg:h-[430px] lg:w-[65%] lg:border-b-0 lg:border-r-2">
              <Image
                src="/hero-industrial.png"
                alt=""
                fill
                unoptimized
                priority
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="object-cover object-[center_62%] [image-rendering:pixelated]"
              />
              <span
                className="absolute left-1 top-1 z-10 h-3 w-3 border-l-2 border-t-2 border-[#c2b295]"
                aria-hidden
              />
              <span
                className="absolute right-1 top-1 z-10 h-3 w-3 border-r-2 border-t-2 border-[#c2b295]"
                aria-hidden
              />
              <span
                className="absolute bottom-1 left-1 z-10 h-3 w-3 border-b-2 border-l-2 border-[#c2b295]"
                aria-hidden
              />
              <span
                className="absolute bottom-1 right-1 z-10 h-3 w-3 border-b-2 border-r-2 border-[#c2b295]"
                aria-hidden
              />
              <span className="absolute left-5 top-5 z-10 border-2 border-[#a8aba6] bg-[#0d0c0a]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c2b295]">
                {`[ CH.${String(index + 1).padStart(2, "0")} // FEATURED STREAM ]`}
              </span>
            </div>

            <div className="w-full bg-[#2c3e47] p-5 sm:p-6 lg:w-[35%]">
              <div className="rounded-lg border-4 border-[#c2b295] bg-[#0d0c0a] p-4 sm:p-5">
                <h1 className="ui-bracket pixel-text text-xl uppercase leading-tight text-[#eae6dc] sm:text-2xl">
                  {slide.title}
                </h1>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#c2b295]">
                  EPISODES: {slide.episodes}
                  <span className="text-[#a8aba6]"> | </span>
                  STATUS: {slide.status}
                  <span className="text-[#a8aba6]"> | </span>
                  AUDIO: {slide.audio}
                </p>
                <p className="mt-4 text-base leading-7 text-[#eae6dc] sm:text-lg">
                  {slide.synopsis}
                </p>
                <Link
                  href={`/watch/${slide.slug}`}
                  className="ui-bracket mt-5 inline-flex items-center gap-2 border-2 border-[#eae6dc] bg-[#7a1e1a] px-4 py-2 pixel-text text-[10px] uppercase text-[#c2b295] transition-colors hover:bg-[#7a1e1a]/85"
                >
                  ▶ Launch stream
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t-2 border-[#a8aba6] bg-[#0d0c0a] py-3">
            <div
              className="flex items-center justify-center gap-2"
              aria-label="Featured slides"
            >
              {heroSlides.map((item, itemIndex) => {
                const active = itemIndex === index;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-label={`Go to slide ${itemIndex + 1}: ${item.title}`}
                    aria-current={active}
                    onClick={() => setIndex(itemIndex)}
                    className={cn(
                      "h-3 w-3 rounded-none border-2 transition-colors",
                      active
                        ? "border-[#c2b295] bg-[#7a1e1a]"
                        : "border-[#a8aba6] bg-[#1c2730] hover:border-[#c2b295]",
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
