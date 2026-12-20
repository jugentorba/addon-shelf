// Addon Shelf — curated list of legal, non-stream addons for Nuvio.
// Nuvio uses the Stremio addon protocol, so each entry is just a manifest.json URL
// (plus an optional configure page where the addon builds a personal manifest link).
//
// Scope: catalogues, metadata, subtitles, ratings, trailers and recommendations only.
// Stream scrapers / unlicensed video sources are intentionally not included.

window.ADDON_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'catalogs', label: 'Catalogs & Metadata' },
  { id: 'subtitles', label: 'Subtitles' },
  { id: 'extras', label: 'Ratings & Trailers' },
  { id: 'discovery', label: 'Discovery' }
];

window.NUVIO_ADDONS = [
  {
    id: 'cinemeta',
    name: 'Cinemeta',
    category: 'catalogs',
    tags: ['Preinstalled'],
    description:
      'Official catalogues and metadata for movies and series (popular, new, featured, posters, descriptions, episodes).',
    note: 'Already preinstalled in Nuvio. Useful as a fallback if another metadata addon misses a title.',
    manifestUrl: 'https://v3-cinemeta.strem.io/manifest.json',
    configureUrl: null
  },
  {
    id: 'aiometadata',
    name: 'AIO Metadata',
    category: 'catalogs',
    tags: ['Configurable', 'Metadata'],
    description:
      'One metadata addon that pulls catalogues, artwork, descriptions and ratings from TMDB, TheTVDB, MyAnimeList and AniList.',
    note: 'Open setup, pick your metadata sources, then copy your personal manifest link into Nuvio.',
    manifestUrl: 'https://aiometadata.elfhosted.com/manifest.json',
    configureUrl: 'https://aiometadata.elfhosted.com/configure'
  },
  {
    id: 'tmdb',
    name: 'TMDB Addon',
    category: 'catalogs',
    tags: ['Configurable'],
    description:
      'TMDB-powered catalogues and rich metadata: popular and trending rows, browse by year and language, plus watchlists and ratings.',
    note: 'Open setup to choose language, catalogues and API key, then copy your personal manifest link.',
    manifestUrl: 'https://tmdb.elfhosted.com/manifest.json',
    configureUrl: 'https://tmdb.elfhosted.com/configure'
  },
  {
    id: 'tmdb-discover-plus',
    name: 'TMDB Discover+',
    category: 'catalogs',
    tags: ['Configurable'],
    description:
      'Build your own movie and TV catalogues with TMDB filters such as genre, year, rating and release date.',
    note: 'Open setup to create custom catalogue rows, then copy your personal manifest link.',
    manifestUrl: 'https://tmdb-discover-plus.elfhosted.com/manifest.json',
    configureUrl: 'https://tmdb-discover-plus.elfhosted.com/configure'
  },
  {
    id: 'anime-kitsu',
    name: 'Anime Kitsu',
    category: 'catalogs',
    tags: [],
    description:
      'Anime catalogues, metadata and subtitles from Kitsu: trending, top airing, most popular, highest rated and more.',
    note: null,
    manifestUrl: 'https://anime-kitsu.strem.fun/manifest.json',
    configureUrl: null
  },
  {
    id: 'opensubtitles-v3',
    name: 'OpenSubtitles v3',
    category: 'subtitles',
    tags: ['Preinstalled'],
    description:
      'The classic OpenSubtitles addon for movie and series subtitles in many languages.',
    note: 'Already preinstalled in Nuvio.',
    manifestUrl: 'https://opensubtitles-v3.strem.io/manifest.json',
    configureUrl: null
  },
  {
    id: 'opensubtitles-pro',
    name: 'OpenSubtitles PRO',
    category: 'subtitles',
    tags: ['Configurable'],
    description:
      'Ad-free and spam-free OpenSubtitles results with extra filtering options.',
    note: 'Open setup to choose languages and filters, then copy your personal manifest link.',
    manifestUrl: 'https://opensubtitlesv3-pro.dexter21767.com/manifest.json',
    configureUrl: 'https://opensubtitlesv3-pro.dexter21767.com/configure/'
  },
  {
    id: 'subdl',
    name: 'SubDL Subtitles',
    category: 'subtitles',
    tags: ['Configurable'],
    description:
      'Subtitle results from SubDL.com for movies, series and anime, with language selection.',
    note: 'Open setup to pick languages, then copy your personal manifest link.',
    manifestUrl: 'https://subdl.strem.top/manifest.json',
    configureUrl: 'https://subdl.strem.top/configure'
  },
  {
    id: 'submaker',
    name: 'SubMaker',
    category: 'subtitles',
    tags: ['Configurable'],
    description:
      'Fetches and translates subtitles using AI, and can generate subtitles from the audio when none exist.',
    note: 'Open setup to connect your provider and languages, then copy your personal manifest link.',
    manifestUrl: 'https://submaker.elfhosted.com/manifest.json',
    configureUrl: 'https://submaker.elfhosted.com/configure'
  },
  {
    id: 'ratings-aggregator',
    name: 'Ratings Aggregator',
    category: 'extras',
    tags: ['Configurable'],
    description:
      'Shows IMDb, TMDB, Metacritic, Common Sense Media and other scores together on the title page. Ratings only — it does not provide video streams.',
    note: 'Open setup to choose which ratings to show, then copy your personal manifest link.',
    manifestUrl: 'https://rating-aggregator.elfhosted.com/manifest.json',
    configureUrl: 'https://rating-aggregator.elfhosted.com/configure'
  },
  {
    id: 'streailer',
    name: 'Streailer',
    category: 'extras',
    tags: ['Configurable'],
    description:
      'Official trailers and season recaps with multi-language support, shown alongside the title.',
    note: 'Open setup to choose trailer language and options, then copy your personal manifest link.',
    manifestUrl: 'https://streailer.elfhosted.com/manifest.json',
    configureUrl: 'https://streailer.elfhosted.com/configure'
  },
  {
    id: 'watchly',
    name: 'Watchly',
    category: 'discovery',
    tags: ['Configurable'],
    description:
      'Personalised movie and series recommendations based on what is already in your library.',
    note: 'Open setup to connect your library, then copy your personal manifest link.',
    manifestUrl: 'https://watchly.elfhosted.com/manifest.json',
    configureUrl: 'https://watchly.elfhosted.com/configure'
  }
];
