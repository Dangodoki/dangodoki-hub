export const feedFilters = [
  "ALL_DROPS",
  "ANIME",
  "MANGA",
  "ART",
  "SHORTS",
  "SHOP",
] as const;

export type FeedFilter = (typeof feedFilters)[number];
export type FeedMedium = Exclude<FeedFilter, "ALL_DROPS">;

export type FeedItem = {
  id: string;
  medium: FeedMedium;
  badge: string;
  title: string;
  handle: string;
  likes: string;
  comments: string;
  time: string;
  action: string;
  tag?: "NEW" | "LIVE" | "DROP";
  runtime?: string;
};

export const feedItems: FeedItem[] = [
  {
    id: "anime-01",
    medium: "ANIME",
    badge: "ANIME",
    title: "Midnight Radio — S01E01",
    handle: "neon_shrine",
    likes: "1.2K",
    comments: "84",
    time: "3d",
    action: "WATCH",
    tag: "NEW",
  },
  {
    id: "anime-02",
    medium: "ANIME",
    badge: "ANIME",
    title: "Static Bloom — EP.02",
    handle: "dango.daily",
    likes: "986",
    comments: "61",
    time: "5h",
    action: "WATCH",
    tag: "LIVE",
  },
  {
    id: "manga-01",
    medium: "MANGA",
    badge: "MANGA",
    title: "Paper Cranes Ch.18",
    handle: "papercanes",
    likes: "742",
    comments: "39",
    time: "1d",
    action: "READ CH. 18",
    tag: "NEW",
  },
  {
    id: "manga-02",
    medium: "MANGA",
    badge: "MANGA",
    title: "Moonlit Signals Vol.2",
    handle: "dango.daily",
    likes: "655",
    comments: "28",
    time: "2d",
    action: "READ CH. 01",
  },
  {
    id: "art-01",
    medium: "ART",
    badge: "ART",
    title: "Neon Shrine Gallery Drop",
    handle: "neonshrine.art",
    likes: "1.5K",
    comments: "112",
    time: "4h",
    action: "INSPECT",
    tag: "DROP",
  },
  {
    id: "art-02",
    medium: "ART",
    badge: "ART",
    title: "Chrome Petals Y2K Series",
    handle: "chrome.petals",
    likes: "890",
    comments: "47",
    time: "8h",
    action: "INSPECT",
    tag: "DROP",
  },
  {
    id: "short-01",
    medium: "SHORTS",
    badge: "SHORT",
    title: "Cosplay test fit",
    handle: "mika.frames",
    likes: "2.1K",
    comments: "96",
    time: "2h",
    action: "WATCH",
    tag: "LIVE",
    runtime: "0:41",
  },
  {
    id: "short-02",
    medium: "SHORTS",
    badge: "WIP",
    title: "New OP reaction",
    handle: "dango.daily",
    likes: "1.8K",
    comments: "74",
    time: "6h",
    action: "WATCH",
    tag: "LIVE",
    runtime: "0:28",
  },
  {
    id: "short-03",
    medium: "SHORTS",
    badge: "WIP",
    title: "Studio tour BTS",
    handle: "afterhours.studio",
    likes: "690",
    comments: "33",
    time: "1d",
    action: "WATCH",
    runtime: "0:52",
  },
  {
    id: "shop-01",
    medium: "SHOP",
    badge: "SHOP",
    title: "Holo tee — Signal Static",
    handle: "shop.dangodoki",
    likes: "320",
    comments: "18",
    time: "12h",
    action: "$28 • BUY",
    tag: "DROP",
  },
  {
    id: "shop-02",
    medium: "SHOP",
    badge: "SHOP",
    title: "Enamel pin set",
    handle: "shop.dangodoki",
    likes: "410",
    comments: "22",
    time: "1d",
    action: "$12 • BUY",
    tag: "DROP",
  },
  {
    id: "shop-03",
    medium: "SHOP",
    badge: "SHOP",
    title: "Badge pack — Collector set",
    handle: "dangodoki",
    likes: "540",
    comments: "31",
    time: "2d",
    action: "$9 • BUY",
    tag: "DROP",
  },
];
