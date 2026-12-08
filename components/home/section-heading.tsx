import { cn } from "cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div className="metal-header" />
      <div className="mt-4 flex items-center gap-3">
        <span className="hazard-stripe h-2 w-8 shrink-0" aria-hidden />
        <span className="h-5 w-px bg-border" aria-hidden />
        <p className="ui-bracket font-mono text-xs font-medium uppercase tracking-[0.24em] text-primary">
          {eyebrow}
        </p>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </div>
      <h2 className="pixel-text mt-3 text-3xl font-bold uppercase tracking-[0.04em] text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
