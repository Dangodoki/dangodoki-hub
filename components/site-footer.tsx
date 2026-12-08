import Link from "next/link";
import { AtSign, Globe, Share2 } from "lucide-react";
import { CopyrightYear } from "@/components/copyright-year";
import { footerLinkGroups, site, socialLinks } from "@/lib/site";

const socialIcons = {
  globe: Globe,
  "at-sign": AtSign,
  share: Share2,
} as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-secondary">
      <div aria-hidden className="hazard-stripe h-2 w-full" />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
          <div className="max-w-sm">
            <p className="text-lg font-semibold tracking-tight text-foreground">
              {site.name}
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {site.tagline}
            </p>
          </div>

          {footerLinkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
              Connect
            </h2>
            <div className="mt-4 flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="platinum-chip flex size-9 items-center justify-center rounded-md border-2 border-accent bg-card text-muted-foreground transition-all hover:border-accent hover:bg-accent/10 hover:text-accent"
                  >
                    <Icon className="size-4" aria-hidden />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <p>Built for indie creators and the fans who find them first.</p>
        </div>
      </div>
    </footer>
  );
}
