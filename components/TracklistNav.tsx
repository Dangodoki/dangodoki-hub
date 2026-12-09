import { cn } from "cn";

const items = [
  { number: "01", label: "HOME", href: "#home" },
  { number: "02", label: "PROJECTS", href: "#projects" },
  { number: "03", label: "ARCHIVE", href: "#archive" },
  { number: "04", label: "CONTACT", href: "#contact" },
] as const;

type TracklistNavProps = {
  activeHref?: string;
  className?: string;
};

export function TracklistNav({
  activeHref = "#home",
  className,
}: TracklistNavProps) {
  return (
    <nav
      aria-label="Showcase sections"
      className={cn(
        "pixel-menu platinum-box p-4 sm:p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-slate-border/50 pb-3">
        <p className="font-display text-[10px] uppercase tracking-[0.28em] text-cyan-core">
          [ TRACKLIST ]
        </p>
        <span className="font-display text-[10px] uppercase tracking-[0.2em] text-stencil-red">
          SIDE A
        </span>
      </div>

      <ul className="mt-4 space-y-1">
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-3 border-2 border-transparent px-3 py-3 font-body text-sm uppercase tracking-[0.14em] text-[#dce9ea] transition-colors hover:border-slate-border hover:bg-cyan-core/10 hover:text-white focus-visible:border-cyan-bright focus-visible:outline-none",
                  active && "border-slate-border/70 bg-cyan-core/10 text-white",
                )}
              >
                <span
                  className="pixel-cursor pixel-blink inline-block w-4 text-center font-display text-sm text-stencil-red group-hover:text-cyan-bright"
                  aria-hidden
                >
                  ▶
                </span>
                <span className="font-display text-xs text-cyan-core">
                  {item.number}.
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 border-t-2 border-slate-border/50 pt-3 font-display text-[10px] uppercase tracking-[0.2em] text-slate-border">
        01—04 // SELECT
      </div>
    </nav>
  );
}
