import { DangodokiLogo } from "@/components/DangodokiLogo";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t-2 border-slate-border/60 pt-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <DangodokiLogo className="block h-7 w-auto text-cyan-bright" />
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9db4b8]">
            User-uploaded indie anime & creator hub // stream, manga, art,
            shorts, shop
          </p>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-border">
          [ FEED_END // 2008_TEAL ]
        </p>
      </div>
    </footer>
  );
}
