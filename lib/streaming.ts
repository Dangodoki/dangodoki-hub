import type { CoverScene } from "@/components/CoverArt";

export const streamStats = [
  { label: "Channels live", value: "48" },
  { label: "Viewers now", value: "12.4K" },
  { label: "Uptime", value: "99.2%" },
  { label: "New this week", value: "+9" },
] as const;

export const streamCategories = [
  "ALL",
  "ANIME",
  "MANGA",
  "ART",
  "COSPLAY",
  "GAMING",
  "TALK",
] as const;

export type StreamCategory = (typeof streamCategories)[number];

export type LiveChannel = {
  slug: string;
  title: string;
  handle: string;
  scene: CoverScene;
  viewers: string;
  tags: string[];
  started: string;
  featured?: boolean;
};

export const featuredStream: LiveChannel = {
  slug: "midnight-radio",
  title: "Midnight Radio — S01E04 watch party",
  handle: "neon_shrine",
  scene: "midnight-radio",
  viewers: "3.1K",
  tags: ["ANIME", "WATCH PARTY"],
  started: "LIVE 42M",
  featured: true,
};

export const liveChannels: LiveChannel[] = [
  {
    slug: "static-bloom",
    title: "Static Bloom — premiere reaction",
    handle: "dango.daily",
    scene: "static-bloom",
    viewers: "2.4K",
    tags: ["ANIME", "REACTION"],
    started: "LIVE 18M",
  },
  {
    slug: "velvet-circuit",
    title: "Velvet Circuit — episode 03 live",
    handle: "voidrun.gg",
    scene: "vhs-static",
    viewers: "1.8K",
    tags: ["ANIME", "CYBERPUNK"],
    started: "LIVE 31M",
  },
  {
    slug: "neon-shrine",
    title: "Neon Shrine gallery walkthrough",
    handle: "neonshrine.art",
    scene: "neon-shrine",
    viewers: "960",
    tags: ["ART", "GALLERY"],
    started: "LIVE 12M",
  },
  {
    slug: "cosplay-fit",
    title: "Cosplay test fit — shrine build",
    handle: "mika.frames",
    scene: "cosplay-fit",
    viewers: "1.5K",
    tags: ["COSPLAY", "BUILD"],
    started: "LIVE 26M",
  },
  {
    slug: "paper-cranes",
    title: "Paper Cranes ch.18 read-along",
    handle: "papercanes",
    scene: "paper-cranes",
    viewers: "720",
    tags: ["MANGA", "READ-ALONG"],
    started: "LIVE 9M",
  },
  {
    slug: "moonlit-signals",
    title: "Moonlit Signals — theory channel",
    handle: "dango.daily",
    scene: "moonlit-signals",
    viewers: "1.1K",
    tags: ["MANGA", "THEORY"],
    started: "LIVE 22M",
  },
  {
    slug: "cel-rain",
    title: "Cel Rain gaiden — episode commentary",
    handle: "afterhours.studio",
    scene: "cel-rain",
    viewers: "640",
    tags: ["ANIME", "COMMENTARY"],
    started: "LIVE 7M",
  },
  {
    slug: "ink-wash",
    title: "Ink wash speedpaint — live commission",
    handle: "chrome.petals",
    scene: "ink-wash",
    viewers: "830",
    tags: ["ART", "COMMISSION"],
    started: "LIVE 15M",
  },
];

export type ScheduledStream = {
  time: string;
  title: string;
  host: string;
  scene: CoverScene;
  category: StreamCategory;
};

export const upNextSchedule: ScheduledStream[] = [
  {
    time: "19:00",
    title: "Ultraviolet Hearts — ep.09 premiere",
    host: "dango.daily",
    scene: "op-reaction",
    category: "ANIME",
  },
  {
    time: "20:30",
    title: "Creator AMA — neonshrine.art",
    host: "dangodoki",
    scene: "neon-shrine",
    category: "TALK",
  },
  {
    time: "22:00",
    title: "Manga panel breakdown — Paper Cranes",
    host: "papercanes",
    scene: "paper-cranes",
    category: "MANGA",
  },
  {
    time: "23:30",
    title: "Speedpaint: chrome petals study",
    host: "chrome.petals",
    scene: "chrome-petals",
    category: "ART",
  },
  {
    time: "00:00",
    title: "Voidrun ranked grind — viewer queue",
    host: "voidrun.gg",
    scene: "vhs-static",
    category: "GAMING",
  },
];
