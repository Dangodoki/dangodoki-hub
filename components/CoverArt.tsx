import { cn } from "cn";
import { SCENES, coverScenes, type CoverScene } from "./cover-art/scenes";

export { coverScenes };
export type { CoverScene };

export function CoverArt({
  scene,
  className,
  fit = "cover",
}: {
  scene: CoverScene;
  className?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio={fit === "contain" ? "xMidYMid meet" : "xMidYMid slice"}
      className={cn("block h-full w-full", className)}
      aria-hidden="true"
    >
      {SCENES[scene]}
    </svg>
  );
}
