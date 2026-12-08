export const cardTones = {
  primary: {
    chip: "bg-primary text-primary-foreground",
    badge: "bg-primary text-primary-foreground",
    bar: "bg-primary",
    icon: "text-primary",
    cover: "bg-secondary pixel-dither",
    glow: "",
  },
  accent: {
    chip: "bg-accent text-accent-foreground",
    badge: "bg-accent text-accent-foreground",
    bar: "bg-accent",
    icon: "text-accent",
    cover: "bg-muted pixel-dither",
    glow: "",
  },
  light: {
    chip: "bg-foreground text-background",
    badge: "bg-foreground text-background",
    bar: "bg-foreground",
    icon: "text-foreground",
    cover: "bg-foreground/10 pixel-dither",
    glow: "",
  },
} as const;

export type CardTone = keyof typeof cardTones;

const toneOrder: CardTone[] = ["primary", "accent", "light"];

export function cardToneAt(index: number): CardTone {
  return toneOrder[index % toneOrder.length];
}

export function cardBorderAt(index: number): "border-primary" | "border-accent" {
  return index % 2 === 0 ? "border-primary" : "border-accent";
}
