import { cn } from "cn";

const items = [
  { number: "01", label: "SERIES", href: "#series" },
  { number: "02", label: "EPISODES", href: "#episodes" },
  { number: "03", label: "CHARACTERS", href: "#characters" },
  { number: "04", label: "WORLD_LORE", href: "#world-lore" },
] as const;

type AnimeNavProps = {
  activeHref?: string;
  className?: string;
};

export function AnimeNav({ activeHref, className }: AnimeNavProps) {
  return (
    <nav
      aria-label="Anime hub sections"
      className={cn(
        "pixel-menu platinum-box flex gap-2 overflow-x-auto p-3 lg:w-60 lg:flex-col lg:gap-3 lg:overflow-visible",
        className,
      )}
    >
      <p className="hidden px-2 pt-1 font-display text-[10px] uppercase tracking-[0.28em] text-cyan-core lg:block">
        [ MAIN_MENU ]
      </p>

      <ul className="flex gap-2 lg:flex-col lg:gap-1">
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href} className="shrink-0 lg:shrink">
              <a
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex min-w-max items-center gap-3 border-2 border-transparent px-3 py-3 font-body text-sm uppercase tracking-[0.14em] text-[#dce9ea] transition-colors hover:border-slate-border hover:bg-cyan-core/10 hover:text-white focus-visible:border-cyan-bright focus-visible:outline-none lg:min-w-0",
                  active && "border-slate-border/70 bg-cyan-core/10 text-white",
                )}
              >
                <span
                  className="pixel-cursor pixel-blink inline-block w-4 text-center font-display text-sm text-cyan-bright"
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
    </nav>
  );
}
