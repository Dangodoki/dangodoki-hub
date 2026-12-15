import type { CoverScene } from "@/components/CoverArt";

export type CategorySlug =
  | "manga"
  | "art"
  | "shorts"
  | "cosplay"
  | "shop"
  | "music";

export type CategoryItem = {
  title: string;
  meta: string;
  badge: string;
  scene: CoverScene;
  href?: string;
};

export type CategoryDef = {
  slug: CategorySlug;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  stats: readonly { label: string; value: string }[];
  chips: readonly string[];
  featured: {
    title: string;
    handle: string;
    scene: CoverScene;
    meta: string;
    badge: string;
    href?: string;
  };
  items: readonly CategoryItem[];
  cta: { label: string; href: string };
};

export const categories: Record<CategorySlug, CategoryDef> = {
  manga: {
    slug: "manga",
    label: "Manga",
    eyebrow: "[ Serial shelf // weekly chapters ]",
    title: "Manga",
    description:
      "Follow ongoing series, one-shots, and side stories from indie mangaka. New chapters drop every week — read anywhere, support the creator.",
    stats: [
      { label: "Series live", value: "20" },
      { label: "Chapters this week", value: "+46" },
      { label: "Avg. update", value: "Fri" },
      { label: "Creators", value: "14" },
    ],
    chips: ["ONGOING", "ONE_SHOT", "SIDE_STORY", "GAIDEN"],
    featured: {
      title: "Paper Cranes — Ch.18 'The Folded Memory'",
      handle: "papercanes",
      scene: "paper-cranes",
      meta: "18 chapters • updated 2h ago • 742 likes",
      badge: "WEEKLY DROP",
      href: "/watch/paper-cranes",
    },
    items: [
      {
        title: "Moonlit Signals Vol.3",
        meta: "Mystery • 18 chapters",
        badge: "SERIAL",
        scene: "moonlit-signals",
        href: "/watch/moonlit-signals",
      },
      {
        title: "Ink Wash Anthology",
        meta: "24 pages • one-shot",
        badge: "ONE_SHOT",
        scene: "ink-wash",
        href: "/watch/paper-satellites",
      },
      {
        title: "Cel Rain Gaiden",
        meta: "10 chapters • side story",
        badge: "GAIDEN",
        scene: "cel-rain",
        href: "/watch/static-bloom",
      },
      {
        title: "Hollow Frequency Notes",
        meta: "Podcast-manga hybrid",
        badge: "NEW",
        scene: "vhs-static",
        href: "/watch/hollow-frequency",
      },
      {
        title: "Graveyard Circuit",
        meta: "Horror • complete",
        badge: "COMPLETE",
        scene: "crane-poster",
        href: "/watch/graveyard-circuit",
      },
      {
        title: "Iron Petals",
        meta: "Fantasy • ongoing",
        badge: "ONGOING",
        scene: "frame-breakdown",
        href: "/watch/iron-petals",
      },
    ],
    cta: { label: "[ + READ LATEST ]", href: "/#feed" },
  },
  art: {
    slug: "art",
    label: "Art",
    eyebrow: "[ Gallery // creator drops ]",
    title: "Art",
    description:
      "Browse galleries, portfolios, and visual stories from independent artists. Buy originals, watch process videos, and commission the makers.",
    stats: [
      { label: "Pieces live", value: "36" },
      { label: "New drops", value: "+12/wk" },
      { label: "Galleries", value: "9" },
      { label: "Open commissions", value: "7" },
    ],
    chips: ["GALLERY", "DROP", "COMMISSION", "SPEEDPAINT"],
    featured: {
      title: "Neon Shrine — 36 piece retrospective",
      handle: "neonshrine.art",
      scene: "neon-shrine",
      meta: "36 pieces • gallery drop • buy originals",
      badge: "FEATURED",
      href: "/watch/neon-shrine",
    },
    items: [
      {
        title: "Chrome Petals Y2K Series",
        meta: "10 pieces • drop 02",
        badge: "DROP",
        scene: "chrome-petals",
        href: "/watch/chrome-petals",
      },
      {
        title: "Ink Wash Originals",
        meta: "12 pieces • from $9",
        badge: "GALLERY",
        scene: "ink-wash",
        href: "/watch/paper-satellites",
      },
      {
        title: "Speedpaint: Shrine Study",
        meta: "Process video • 8 min",
        badge: "SPEEDPAINT",
        scene: "speedpaint",
        href: "/watch/neon-shrine",
      },
      {
        title: "Rooftop Signal Prints",
        meta: "8 pieces • from $14",
        badge: "PRINT",
        scene: "rooftop-signal",
        href: "/watch/concrete-romance",
      },
      {
        title: "Frame Breakdown: Static Bloom",
        meta: "Animation breakdown",
        badge: "BREAKDOWN",
        scene: "frame-breakdown",
        href: "/watch/static-bloom",
      },
      {
        title: "Crane Poster Series",
        meta: "Letterpress • 6 posters",
        badge: "DROP",
        scene: "crane-poster",
        href: "/watch/paper-cranes",
      },
    ],
    cta: { label: "[ + OPEN GALLERY ]", href: "/watch/neon-shrine" },
  },
  shorts: {
    slug: "shorts",
    label: "Shorts",
    eyebrow: "[ Quick hits // swipe feed ]",
    title: "Shorts",
    description:
      "Quick hits under a minute — cosplay fittings, art drops, gaming clips, reactions, and sponsor moments in one swipeable rail.",
    stats: [
      { label: "Clips live", value: "20" },
      { label: "Avg. length", value: "0:42" },
      { label: "Views this week", value: "14M" },
      { label: "New daily", value: "+6" },
    ],
    chips: ["CLIP", "REACTION", "BTS", "VLOG"],
    featured: {
      title: "Cosplay test fit — shrine build",
      handle: "mika.frames",
      scene: "cosplay-fit",
      meta: "0:41 • 2.1K likes • LIVE tag",
      badge: "HOT",
      href: "/watch/after-hours",
    },
    items: [
      {
        title: "New OP reaction",
        meta: "0:28 • 1.8K likes",
        badge: "REACTION",
        scene: "op-reaction",
        href: "/watch/static-bloom",
      },
      {
        title: "Studio tour BTS",
        meta: "0:52 • 690 likes",
        badge: "BTS",
        scene: "studio-tour",
        href: "/watch/after-hours",
      },
      {
        title: "Anime recap 60s",
        meta: "1:00 • 2.7M views",
        badge: "CLIP",
        scene: "dango-loop",
        href: "/watch/midnight-radio",
      },
      {
        title: "Merch unboxing",
        meta: "0:37 • 1.5M views",
        badge: "DROP",
        scene: "holo-tee",
        href: "/#shop",
      },
      {
        title: "Gaming clip: final boss",
        meta: "0:33 • 1.3M views",
        badge: "CLIP",
        scene: "vhs-static",
        href: "/watch/velvet-circuit",
      },
      {
        title: "Community art wall",
        meta: "0:29 • 1.4M views",
        badge: "COMMUNITY",
        scene: "neon-alley",
        href: "/watch/neon-shrine",
      },
    ],
    cta: { label: "[ + SWIPE FEED ]", href: "/#shorts" },
  },
  cosplay: {
    slug: "cosplay",
    label: "Cosplay",
    eyebrow: "[ Fits // builds // conventions ]",
    title: "Cosplay",
    description:
      "Watch creators build, test, and debut cosplay fits. Vote on the next character, catch convention vlogs, and commission your own build.",
    stats: [
      { label: "Fits live", value: "12" },
      { label: "Builds in progress", value: "5" },
      { label: "Next vote", value: "48h" },
      { label: "Creators", value: "8" },
    ],
    chips: ["FIT", "BUILD", "VOTE", "CONTEST"],
    featured: {
      title: "Mika's shrine fit — full debut",
      handle: "mika.frames",
      scene: "cosplay-fit",
      meta: "Convention look • photoshoot reel live",
      badge: "LIVE",
      href: "/watch/after-hours",
    },
    items: [
      {
        title: "Wig styling 101",
        meta: "Tutorial • 12 min",
        badge: "TUTORIAL",
        scene: "chibi-turn",
        href: "/#categories",
      },
      {
        title: "Convention prep checklist",
        meta: "Guide • community made",
        badge: "GUIDE",
        scene: "rooftop-signal",
        href: "/#categories",
      },
      {
        title: "Photoshoot reel — vol.3",
        meta: "Behind the scenes",
        badge: "NEW",
        scene: "neon-alley",
        href: "/watch/neon-requiem",
      },
      {
        title: "Armor build timelapse",
        meta: "Foam + worbla • 3 parts",
        badge: "BUILD",
        scene: "frame-breakdown",
        href: "/#categories",
      },
      {
        title: "Convention vlog vol.2",
        meta: "14 min • hall tour",
        badge: "VLOG",
        scene: "vhs-static",
        href: "/watch/graveyard-circuit",
      },
      {
        title: "Vote: next character",
        meta: "Community poll • 48h left",
        badge: "VOTE",
        scene: "dango-loop",
        href: "/#categories",
      },
    ],
    cta: { label: "[ + CAST YOUR VOTE ]", href: "/#categories" },
  },
  shop: {
    slug: "shop",
    label: "Shop",
    eyebrow: "[ Merch rack // weekly drops ]",
    title: "Shop",
    description:
      "Official Dangodoki merch and creator-made goods. New stock every Friday, worldwide shipping, buyer protection on every order.",
    stats: [
      { label: "Items live", value: "24" },
      { label: "New stock", value: "Fri" },
      { label: "Avg. ship", value: "5d" },
      { label: "Rating", value: "4.9" },
    ],
    chips: ["APPAREL", "PINS", "POSTERS", "BUNDLES"],
    featured: {
      title: "Holo tee — Signal Static",
      handle: "shop.dangodoki",
      scene: "holo-tee",
      meta: "$28 • sizes S–XL • 320 likes",
      badge: "DROP",
    },
    items: [
      {
        title: "Enamel pin set",
        meta: "$12 • 6 pieces",
        badge: "PINS",
        scene: "enamel-pins",
      },
      {
        title: "Badge pack — collector set",
        meta: "$9 • 12 pcs",
        badge: "COLLECTOR",
        scene: "badge-pack",
      },
      {
        title: "Print bundle — 3 posters",
        meta: "$35 • letterpress",
        badge: "POSTERS",
        scene: "crane-poster",
      },
      {
        title: "Holo tee — Chrome Petals",
        meta: "$30 • sizes S–XL",
        badge: "APPAREL",
        scene: "chrome-petals",
      },
      {
        title: "Vinyl sticker pack",
        meta: "$6 • 8 designs",
        badge: "STICKERS",
        scene: "neon-shrine",
      },
      {
        title: "Zine — After Hours vol.1",
        meta: "$14 • 32 pages",
        badge: "ZINE",
        scene: "ink-wash",
      },
    ],
    cta: { label: "[ + BROWSE ALL DROPS ]", href: "/#shop" },
  },
  music: {
    slug: "music",
    label: "Music",
    eyebrow: "[ Sound desk // artist features ]",
    title: "Music",
    description:
      "Original scores, lo-fi channels, and artist features from the Dangodoki sound desk. Submit a track or request a feature.",
    stats: [
      { label: "Artists", value: "11" },
      { label: "Tracks live", value: "34" },
      { label: "Features open", value: "4" },
      { label: "Listeners", value: "8.2K" },
    ],
    chips: ["SCORE", "LO_FI", "FEATURE", "REMIX"],
    featured: {
      title: "Midnight Radio — original score session",
      handle: "kairo.audio",
      scene: "midnight-radio",
      meta: "Live scoring • 3.1K listeners • stems in chat",
      badge: "LIVE",
      href: "/watch/midnight-radio",
    },
    items: [
      {
        title: "Ghost Frequency — theme suite",
        meta: "3 tracks • horror score",
        badge: "SCORE",
        scene: "static-bloom",
        href: "/watch/ghost-frequency",
      },
      {
        title: "Lo-fi shrine loops",
        meta: "12 beats • rain study",
        badge: "LO_FI",
        scene: "dango-loop",
        href: "/watch/moonlit-signals",
      },
      {
        title: "Neon Requiem — vocal cut",
        meta: "Single • out now",
        badge: "FEATURE",
        scene: "neon-alley",
        href: "/watch/neon-requiem",
      },
      {
        title: "Rust Hymn — choral piece",
        meta: "Choir recording • live session",
        badge: "SCORE",
        scene: "rooftop-signal",
        href: "/watch/rust-hymn",
      },
      {
        title: "Signal Loss — glitch remix",
        meta: "Fan remix • stems open",
        badge: "REMIX",
        scene: "vhs-static",
        href: "/watch/signal-loss",
      },
      {
        title: "Paper Satellites — music box",
        meta: "8-bit arrangement",
        badge: "FEATURE",
        scene: "cel-rain",
        href: "/watch/paper-satellites",
      },
    ],
    cta: { label: "[ + SUBMIT A TRACK ]", href: "/#feed" },
  },
};

export const categoryList = Object.values(categories);
