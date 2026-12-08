export const site = {
  name: "Dangodoki",
  tagline: "Indie anime, manga, and art in one discoverable hub.",
} as const;

export const navLinks = [
  { label: "Trending", href: "#trending" },
  { label: "Shorts", href: "#shorts" },
  { label: "Categories", href: "#categories" },
] as const;

export const hero = {
  eyebrow: "Indie anime, all in one place",
  title: "Your next favorite story starts here.",
  description:
    "Dangodoki brings indie anime, manga, and art into one discoverable hub. Find new worlds, support creators, and keep everything you love in one place.",
  meta: ["Featured", "2026", "Indie", "Anime • Manga • Art"],
  primaryCta: { label: "Start exploring", href: "#trending" },
  secondaryCta: { label: "See shorts", href: "#shorts" },
} as const;

export const heroCarouselItems = [
  {
    title: "Midnight Radio",
    kind: "anime",
    category: "Sci-fi • 24 EPS",
    rating: "4.9",
    progress: 72,
    badge: "EP 04",
    tone: "primary",
  },
  {
    title: "Paper Cranes",
    kind: "manga",
    category: "Slice of life • Ongoing",
    rating: "4.8",
    progress: 45,
    badge: "Ch. 18",
    tone: "accent",
  },
  {
    title: "Neon Shrine",
    kind: "art",
    category: "Gallery • 36 pieces",
    rating: "4.7",
    progress: 30,
    badge: "New",
    tone: "light",
  },
  {
    title: "Static Bloom",
    kind: "anime",
    category: "Thriller • 12 EPS",
    rating: "4.6",
    progress: 88,
    badge: "EP 11",
    tone: "accent",
  },
  {
    title: "Moonlit Signals",
    kind: "manga",
    category: "Mystery • 3 volumes",
    rating: "4.9",
    progress: 61,
    badge: "Vol. 2",
    tone: "primary",
  },
  {
    title: "Chrome Petals",
    kind: "art",
    category: "Portfolio • Y2K series",
    rating: "4.8",
    progress: 20,
    badge: "Drop 02",
    tone: "accent",
  },
  {
    title: "After Hours",
    kind: "anime",
    category: "Noir • 8 EPS",
    rating: "4.5",
    progress: 100,
    badge: "Complete",
    tone: "light",
  },
  {
    title: "Velvet Circuit",
    kind: "manga",
    category: "Cyberpunk • Ongoing",
    rating: "4.7",
    progress: 54,
    badge: "Ch. 42",
    tone: "primary",
  },
  {
    title: "Paper Satellites",
    kind: "art",
    category: "Illustration • 52 works",
    rating: "4.9",
    progress: 12,
    badge: "New",
    tone: "accent",
  },
  {
    title: "Ultraviolet Hearts",
    kind: "anime",
    category: "Romance • 16 EPS",
    rating: "4.8",
    progress: 66,
    badge: "EP 09",
    tone: "light",
  },
] as const;

export const trendingTitles = [
  {
    slug: "midnight-radio",
    title: "Midnight Radio",
    meta: "2026 • Sci-fi",
    rating: "98%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "A late-night pirate signal pulls an underground crew into a neon-drenched conspiracy above the city.",
  },
  {
    slug: "static-bloom",
    title: "Static Bloom",
    meta: "2026 • Thriller",
    rating: "96%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "A sound engineer starts hearing voices in corrupted broadcasts and uncovers a signal that should not exist.",
  },
  {
    slug: "velvet-circuit",
    title: "Velvet Circuit",
    meta: "2025 • Cyberpunk",
    rating: "94%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "Street racers trade chrome for secrets in a flooded district where every race is a contract.",
  },
  {
    slug: "after-hours",
    title: "After Hours",
    meta: "2025 • Noir",
    rating: "91%",
    episodes: "—",
    status: "COMPLETE",
    audio: "JPN",
    synopsis:
      "A night-shift fixer follows a cold case through rain-soaked alleys and broken promises.",
  },
  {
    slug: "ultraviolet-hearts",
    title: "Ultraviolet Hearts",
    meta: "2026 • Romance",
    rating: "97%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "Two rival performers fall for each other through songs written for everyone else.",
  },
  {
    slug: "paper-satellites",
    title: "Paper Satellites",
    meta: "2026 • Animation",
    rating: "93%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "ENG",
    synopsis:
      "Folded-paper satellites drift through ink-wash skies in a 52-piece indie animation film.",
  },
  {
    slug: "paper-cranes",
    title: "Paper Cranes",
    meta: "2026 • Drama",
    rating: "90%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN",
    synopsis:
      "A lonely origami artist discovers each folded crane carries a memory she was never meant to keep.",
  },
  {
    slug: "neon-shrine",
    title: "Neon Shrine",
    meta: "2026 • Art film",
    rating: "89%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "—",
    synopsis:
      "A wordless journey through shrine-light installations, stencil studies, and rain-slicked cityscapes.",
  },
  {
    slug: "moonlit-signals",
    title: "Moonlit Signals",
    meta: "2025 • Mystery",
    rating: "92%",
    episodes: "—",
    status: "COMPLETE",
    audio: "JPN/ENG",
    synopsis:
      "Two pen pals exchange coded star charts until a reply arrives from a telescope that burned down years ago.",
  },
  {
    slug: "chrome-petals",
    title: "Chrome Petals",
    meta: "2026 • Experimental",
    rating: "88%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "—",
    synopsis:
      "Liquid-chrome botanicals and Y2K interface fragments bloom across a single continuous tracking shot.",
  },
  {
    slug: "ghost-frequency",
    title: "Ghost Frequency",
    meta: "2026 • Horror",
    rating: "95%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "A late-night radio host answers a caller who has been dead for three years.",
  },
  {
    slug: "rust-hymn",
    title: "Rust Hymn",
    meta: "2025 • Post-apocalyptic",
    rating: "93%",
    episodes: "—",
    status: "COMPLETE",
    audio: "JPN",
    synopsis:
      "A salvager choir keeps the last power grid alive with songs forged from scrap metal.",
  },
  {
    slug: "low-orbit-bloom",
    title: "Low Orbit Bloom",
    meta: "2026 • Sci-fi",
    rating: "91%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "ENG",
    synopsis:
      "A gardener aboard a failing station grows the first flower that can survive re-entry.",
  },
  {
    slug: "signal-loss",
    title: "Signal Loss",
    meta: "2025 • Thriller",
    rating: "90%",
    episodes: "—",
    status: "COMPLETE",
    audio: "JPN/ENG",
    synopsis:
      "When every broadcast cuts out at 3:33, a projectionist races to find who is switching the signal.",
  },
  {
    slug: "concrete-romance",
    title: "Concrete Romance",
    meta: "2026 • Romance",
    rating: "89%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN",
    synopsis:
      "Two rooftop electricians fall in love one blackout at a time under the same dying billboard.",
  },
  {
    slug: "neon-requiem",
    title: "Neon Requiem",
    meta: "2026 • Action",
    rating: "94%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "A disgraced courier delivers one last package through a city that has outlawed neon.",
  },
  {
    slug: "hollow-frequency",
    title: "Hollow Frequency",
    meta: "2025 • Mystery",
    rating: "92%",
    episodes: "—",
    status: "COMPLETE",
    audio: "ENG",
    synopsis:
      "A podcast archivist finds an episode recorded from inside her own apartment six years ago.",
  },
  {
    slug: "iron-petals",
    title: "Iron Petals",
    meta: "2026 • Fantasy",
    rating: "88%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "A blacksmith princess folds scrap armor into blossoms that bloom only for the doomed.",
  },
  {
    slug: "graveyard-circuit",
    title: "Graveyard Circuit",
    meta: "2025 • Horror",
    rating: "87%",
    episodes: "—",
    status: "COMPLETE",
    audio: "JPN",
    synopsis:
      "An illegal street race winds through a decommissioned monorail loop after midnight.",
  },
  {
    slug: "mirage-static",
    title: "Mirage Static",
    meta: "2026 • Cyberpunk",
    rating: "96%",
    episodes: "—",
    status: "NOW SHOWING",
    audio: "JPN/ENG",
    synopsis:
      "A memory thief auctions other people's summers to buyers who cannot remember their own.",
  },
] as const;

export const shorts = [
  { title: "Neon alley loop", creator: "@pixelwitch", views: "1.2M", duration: "0:34" },
  { title: "Cosplay test fit", creator: "@mika.frames", views: "842K", duration: "0:41" },
  { title: "New OP reaction", creator: "@dango.daily", views: "2.1M", duration: "0:28" },
  { title: "Studio tour BTS", creator: "@afterhours.studio", views: "690K", duration: "0:52" },
  { title: "Merch unboxing", creator: "@shop.dangodoki", views: "1.5M", duration: "0:37" },
  { title: "Speedpaint: shrine", creator: "@neonshrine.art", views: "980K", duration: "0:45" },
  { title: "Game lobby moments", creator: "@voidrun.gg", views: "1.8M", duration: "0:31" },
  { title: "Sponsor break: Orbit", creator: "@dangodoki", views: "3.4M", duration: "0:15" },
  { title: "Manga panel breakdown", creator: "@papercanes", views: "760K", duration: "0:49" },
  { title: "Cosplay wig styling", creator: "@mika.frames", views: "1.1M", duration: "0:44" },
  { title: "Anime recap 60s", creator: "@dango.daily", views: "2.7M", duration: "1:00" },
  { title: "Art trade timelapse", creator: "@chrome.petals", views: "540K", duration: "0:58" },
  { title: "Gaming clip: final boss", creator: "@voidrun.gg", views: "1.3M", duration: "0:33" },
  { title: "Merch drop preview", creator: "@shop.dangodoki", views: "2.2M", duration: "0:22" },
  { title: "Sponsor AMA snippet", creator: "@dangodoki", views: "410K", duration: "0:47" },
  { title: "Cosplay photoshoot", creator: "@mika.frames", views: "1.6M", duration: "0:39" },
  { title: "Anime ending theory", creator: "@dango.daily", views: "980K", duration: "0:55" },
  { title: "Gallery walkthrough", creator: "@neonshrine.art", views: "620K", duration: "0:42" },
  { title: "Gaming setup tour", creator: "@voidrun.gg", views: "890K", duration: "0:36" },
  { title: "Community art wall", creator: "@dangodoki", views: "1.4M", duration: "0:29" },
] as const;

export const categoryRows = [
  {
    title: "Cosplay",
    icon: "cosplay",
    items: [
      { title: "Mika's shrine fit", meta: "Convention look", badge: "Hot" },
      { title: "Wig styling 101", meta: "Tutorial", badge: "Tutorial" },
      { title: "Convention prep", meta: "Checklist", badge: "Guide" },
      { title: "Photoshoot reel", meta: "Behind the scenes", badge: "New" },
    ],
  },
  {
    title: "Anime",
    icon: "anime",
    items: [
      { title: "Midnight Radio", meta: "Sci-fi • 24 EPS", badge: "Trending" },
      { title: "Static Bloom", meta: "Thriller • 12 EPS", badge: "New" },
      { title: "Ultraviolet Hearts", meta: "Romance • 16 EPS", badge: "Popular" },
      { title: "After Hours", meta: "Noir • 8 EPS", badge: "Complete" },
    ],
  },
  {
    title: "Art",
    icon: "art",
    items: [
      { title: "Neon Shrine", meta: "Gallery • 36 pieces", badge: "Gallery" },
      { title: "Chrome Petals", meta: "Y2K series", badge: "Drop" },
      { title: "Paper Satellites", meta: "52 works", badge: "New" },
      { title: "Speedpaint", meta: "Process video", badge: "Tutorial" },
    ],
  },
  {
    title: "Merch shop",
    icon: "merch",
    items: [
      { title: "Enamel pin set", meta: "4 pins", badge: "$12" },
      { title: "Holo tee", meta: "Size S–XL", badge: "$28" },
      { title: "Badge pack", meta: "Collector set", badge: "$9" },
      { title: "Print bundle", meta: "3 posters", badge: "$35" },
    ],
  },
  {
    title: "Gaming",
    icon: "gaming",
    items: [
      { title: "Voidrun clip", meta: "Gameplay moment", badge: "Clip" },
      { title: "Final boss guide", meta: "Strategy", badge: "Guide" },
      { title: "Lobby moments", meta: "Community plays", badge: "Hot" },
      { title: "Setup tour", meta: "Battlestation", badge: "Tour" },
    ],
  },
  {
    title: "Sponsors",
    icon: "sponsors",
    items: [
      { title: "Orbit Energy", meta: "Creator fuel partner", badge: "Sponsored" },
      { title: "Pixel Forge", meta: "Hardware sponsor", badge: "Partner" },
      { title: "Kairo Audio", meta: "Sound partner", badge: "Sponsored" },
      { title: "Neon Labs", meta: "Community sponsor", badge: "Partner" },
    ],
  },
] as const;

export const sections = {
  trending: {
    eyebrow: "01 // TRENDING",
    title: "Trending",
  },
  shorts: {
    eyebrow: "02 // SHORTS",
    title: "60 seconds of dangodoki",
    description:
      "Quick hits, cosplay fittings, art drops, gaming clips, and sponsor moments in one swipeable rail.",
  },
  categories: {
    eyebrow: "03 // BROWSE",
    title: "Pick your poison",
    description:
      "Jump into cosplay, anime, art, merch, gaming, and sponsor picks without losing your place.",
  },
  features: {
    eyebrow: "04 // WHY DAN GODOKI",
    title: "A hub built for indie stories",
    description:
      "Stream, read, and discover without bouncing between disconnected apps. Every part of the experience is designed around emerging creators.",
  },
  trust: {
    eyebrow: "05 // TRUST & ANSWERS",
    title: "Made for fans, fair to creators",
    description:
      "Dangodoki keeps discovery human, credits creators clearly, and stays free to explore from day one.",
  },
} as const;

export const features = [
  {
    id: "stream",
    title: "Stream indie anime",
    description:
      "Discover hard-to-find series from emerging studios, with curated collections instead of endless algorithm feeds.",
  },
  {
    id: "manga",
    title: "Read manga anywhere",
    description:
      "Browse creator-friendly manga shelves and pick up new chapters across devices without juggling five apps.",
  },
  {
    id: "gallery",
    title: "Discover new artists",
    description:
      "Explore galleries, portfolios, and visual stories from independent artists building the next wave of anime culture.",
  },
] as const;

export const trustPoints = [
  {
    title: "Curated by humans",
    description: "Every collection is selected for taste, context, and creator support.",
  },
  {
    title: "Indie-first",
    description: "We spotlight emerging studios and artists before the mainstream catches up.",
  },
  {
    title: "Free to browse",
    description: "Explore the catalog, galleries, and community picks without a paywall.",
  },
] as const;

export const faqs = [
  {
    question: "What is Dangodoki?",
    answer:
      "Dangodoki is a hub for indie anime, manga, and art. It brings streaming picks, reading shelves, and creator galleries into one place.",
  },
  {
    question: "Is it free to use?",
    answer:
      "Browsing the catalog and exploring community picks is free. Any future premium features will always keep a generous free tier.",
  },
  {
    question: "How are titles selected?",
    answer:
      "Our editors and community curators prioritize originality, craft, and creator-friendly projects over pure popularity.",
  },
  {
    question: "Can creators submit work?",
    answer:
      "Yes. Indie studios, mangaka, and artists can submit projects for review through our creator program.",
  },
] as const;

export const footerLinkGroups = [
  {
    title: "Explore",
    links: navLinks,
  },
  {
    title: "Watch",
    links: [
      { label: "Midnight Radio", href: "/watch/midnight-radio" },
      { label: "Static Bloom", href: "/watch/static-bloom" },
      { label: "Velvet Circuit", href: "/watch/velvet-circuit" },
    ],
  },
] as const;

export const socialLinks = [
  { label: "Community", href: "#", icon: "globe" },
  { label: "Updates", href: "#", icon: "at-sign" },
  { label: "Share", href: "#", icon: "share" },
] as const;
