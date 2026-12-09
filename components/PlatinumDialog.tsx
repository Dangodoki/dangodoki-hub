import type { ReactNode } from "react";
import { cn } from "cn";

type PlatinumDialogProps = {
  title: string;
  children: ReactNode;
  className?: string;
  id?: string;
};

export function PlatinumDialog({
  title,
  children,
  className,
  id,
}: PlatinumDialogProps) {
  return (
    <section
      id={id}
      aria-label={title}
      className={cn("platinum-box p-5 pb-8 sm:p-6 sm:pb-9", className)}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="border-2 border-slate-border bg-void px-2 py-1 font-display text-[10px] uppercase tracking-[0.24em] text-cyan-bright">
          [ {title} ]
        </p>
        <span className="h-2 w-2 bg-stencil-red" aria-hidden />
      </div>

      <div className="mt-6">{children}</div>

      <div className="mt-6 flex justify-end">
        <span
          className="pixel-blink font-display text-sm text-cyan-bright"
          aria-hidden
        >
          ▼
        </span>
      </div>
    </section>
  );
}
