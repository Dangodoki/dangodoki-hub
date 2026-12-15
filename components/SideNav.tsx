import Link from "next/link";

export const sideLinks = [
  { label: "Home", href: "/" },
  { label: "Trending", href: "/#trending" },
  { label: "Manga", href: "/manga" },
  { label: "Art", href: "/art" },
  { label: "Streaming", href: "/streaming" },
  { label: "Shorts", href: "/shorts" },
  { label: "Cosplay", href: "/cosplay" },
  { label: "Shop", href: "/shop" },
  { label: "Music", href: "/music" },
  { label: "Feed", href: "/#feed" },
] as const;

export function SideNav() {
  return (
    <aside className="fixed inset-y-0 left-0 top-16 z-20 hidden w-60 flex-col border-r-2 border-slate-border/60 bg-void/95 backdrop-blur-sm lg:flex">
      <nav aria-label="Side navigation" className="flex-1 overflow-y-auto p-3">
        <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-border">
          [ Menu ]
        </p>
        <ul className="space-y-1">
          {sideLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block border-2 border-transparent px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9db4b8] transition-colors hover:border-slate-border/60 hover:bg-cyan-core/10 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t-2 border-slate-border/60 p-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-border">
          [ DAN // 2008_TEAL ]
        </p>
      </div>
    </aside>
  );
}
