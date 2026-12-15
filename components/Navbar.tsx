"use client";

import { useState } from "react";
import Link from "next/link";
import { PixelSearch, PixelSignal } from "@/components/PixelIcons";
import { DangodokiLogo } from "@/components/DangodokiLogo";
import { UploadModal } from "@/components/UploadModal";

const mediumLinks = [
  { number: "01", label: "STREAM", href: "/streaming" },
  { number: "02", label: "MANGA", href: "/manga" },
  { number: "03", label: "ART", href: "/art" },
  { number: "04", label: "SHORTS", href: "/shorts" },
  { number: "05", label: "COSPLAY", href: "/cosplay" },
  { number: "06", label: "SHOP", href: "/shop" },
  { number: "07", label: "MUSIC", href: "/music" },
] as const;

export function Navbar() {
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b-2 border-slate-border/70 bg-void/85 backdrop-blur-sm">
        <div className="flex h-16 items-center">
          <Link
            href="/"
            className="nav-shadow flex h-full shrink-0 items-center justify-center px-4 text-cyan-bright sm:px-6 lg:w-60 lg:shrink lg:px-0"
          >
            <DangodokiLogo className="block h-9 w-auto" />
          </Link>

          <div className="mx-auto flex min-w-0 flex-1 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Mediums"
              className="hidden min-w-0 flex-1 items-center gap-5 overflow-x-auto [justify-content:safe_center] lg:flex"
            >
              {mediumLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-shadow--grunge shrink-0 px-2 py-1 text-center font-mono text-sm font-medium uppercase leading-none tracking-[0.12em] text-[#9db4b8] transition-colors hover:bg-cyan-core/10 hover:text-white"
                >
                  <span className="block text-[11px] text-slate-border">
                    {link.number}
                  </span>
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-3 lg:mr-48">
              <label className="nav-shadow--grunge hidden items-center border-2 border-slate-border bg-void px-3 py-2 font-mono text-xs text-[#9db4b8] focus-within:border-cyan-bright md:flex">
                <span className="sr-only">Search Dangodoki</span>
                <input
                  type="search"
                  placeholder="Search drops, creators, handles..."
                  className="w-56 bg-transparent text-[#F0F6F7] outline-none placeholder:text-slate-border lg:w-80"
                />
                <PixelSearch className="ml-2 size-6 shrink-0 text-ochre" />
              </label>
            </div>
          </div>

          <div className="mr-4 flex shrink-0 items-center gap-3 sm:mr-6">
            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="pixel-btn pixel-btn--red shrink-0 px-3 py-2 text-[11px]"
            >
              [ + UPLOAD ]
            </button>
            <span className="nav-shadow--grunge hidden h-9 items-center gap-2 border-2 border-slate-border bg-void px-2 font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-ochre sm:flex">
              <PixelSignal className="pixel-blink size-3.5 -translate-y-px" />
              {`[ ONLINE // 60FPS ]`}
            </span>
          </div>
        </div>

        <nav
          aria-label="Mediums mobile"
          className="flex gap-1 overflow-x-auto border-t border-slate-border/40 px-4 py-2 lg:hidden"
        >
          {mediumLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-shadow--grunge shrink-0 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#9db4b8] hover:text-white"
            >
              {link.number}. {link.label}
            </Link>
          ))}
        </nav>
      </header>

      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </>
  );
}
