"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PixelSearch, PixelSignal } from "@/components/PixelIcons";
import { DangodokiLogo } from "@/components/DangodokiLogo";
import { sideLinks } from "@/components/SideNav";
import { UploadModal } from "@/components/UploadModal";

const tabLinks = [
  { label: "Home", href: "/" },
  { label: "Stream", href: "/streaming" },
  { label: "Shorts", href: "/shorts" },
  { label: "Shop", href: "/shop" },
] as const;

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
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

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
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="nav-shadow--grunge flex size-9 items-center justify-center border-2 border-slate-border bg-void text-[#9db4b8] transition-colors hover:border-cyan-bright hover:text-white lg:hidden"
            >
              <span className="flex flex-col gap-[5px]" aria-hidden>
                <span className="h-[2px] w-4 bg-current" />
                <span className="h-[2px] w-4 bg-current" />
                <span className="h-[2px] w-4 bg-current" />
              </span>
            </button>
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

        {menuOpen ? (
          <nav
            id="mobile-menu"
            aria-label="Mobile menu"
            className="absolute inset-x-0 top-full z-40 border-b-2 border-slate-border/60 bg-void/95 backdrop-blur-sm lg:hidden"
          >
            <p className="px-4 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-border">
              [ Menu ]
            </p>
            <ul className="px-3 pb-2">
              {sideLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-2 border-transparent px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9db4b8] transition-colors hover:border-slate-border/60 hover:bg-cyan-core/10 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t-2 border-slate-border/60 px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-border">
                [ DAN // 2008_TEAL ]
              </p>
            </div>
          </nav>
        ) : null}
      </header>

      <nav
        aria-label="Mobile tabs"
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-slate-border/70 bg-void/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden"
      >
        <ul className="flex">
          {tabLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="flex-1">
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "flex flex-col items-center gap-1 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-cyan-bright"
                      : "flex flex-col items-center gap-1 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#9db4b8] transition-colors hover:text-white"
                  }
                >
                  <span
                    aria-hidden
                    className={
                      isActive
                        ? "h-[2px] w-6 bg-cyan-bright"
                        : "h-[2px] w-6 bg-transparent"
                    }
                  />
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="flex-1">
            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="flex w-full flex-col items-center gap-1 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-ochre transition-colors hover:text-white"
            >
              <span aria-hidden className="h-[2px] w-6 bg-transparent" />
              + Upload
            </button>
          </li>
          <li className="flex-1">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className={
                menuOpen
                  ? "flex w-full flex-col items-center gap-1 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-cyan-bright"
                  : "flex w-full flex-col items-center gap-1 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#9db4b8] transition-colors hover:text-white"
              }
            >
              <span
                aria-hidden
                className={
                  menuOpen
                    ? "h-[2px] w-6 bg-cyan-bright"
                    : "h-[2px] w-6 bg-transparent"
                }
              />
              {menuOpen ? "Close" : "Menu"}
            </button>
          </li>
        </ul>
      </nav>

      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </>
  );
}
