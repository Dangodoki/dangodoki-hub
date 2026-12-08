import Link from "next/link";
import { Sparkles } from "lucide-react";
import { MobileNav } from "@/components/mobile-nav";
import { SupabaseStatusBadge } from "@/components/supabase-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { hero, navLinks, site } from "@/lib/site";
import { cn } from "cn";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="platinum-chip flex size-9 items-center justify-center rounded-md border-2 border-white bg-primary text-primary-foreground">
            <Sparkles className="size-4" aria-hidden />
          </span>
          <span className="ui-bracket text-lg font-semibold tracking-tight">
            {site.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="ui-bracket rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <SupabaseStatusBadge />
          <Link
            href={hero.primaryCta.href}
            className={cn(buttonVariants({ size: "sm" }), "h-9 rounded-md px-4 font-semibold")}
          >
            {hero.primaryCta.label}
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
