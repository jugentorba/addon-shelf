// Addon Shelf — curated list of legal, non-stream addons for Nuvio.
// Nuvio uses the Stremio addon protocol, so each entry is just a manifest.json URL
// (plus an optional configure page where the addon builds a personal manifest link).
//
// Scope: catalogues, metadata, subtitles, ratings, trailers and recommendations only.
// Stream scrapers / unlicensed video sources are intentionally not included.
//
// Fields:
//   category  : catalogs | subtitles | extras | discovery   (top-level tab)
//   types     : movie | series | anime                      (preference filter)
//   provides  : catalogs | metadata | subtitles | ratings | trailers | recommendations
//   tags      : free labels (e.g. Preinstalled)
//   manifestUrl / configureUrl

window.ADDON_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'catalogs', label: 'Catalogs & Metadata' },
  { id: 'subtitles', label: 'Subtitles' },
  { id: 'extras', label: 'Ratings & Trailers' },
  { id: 'discovery', label: 'Discovery' }
];

window.ADDON_TYPES = [
  { id: 'any', label: 'Any' },
  { id: 'movie', label: 'Movies' },
  { id: 'series', label: 'Series' },
  { id: 'anime', label: 'Anime' }
];

window.ADDON_PROVIDES = [
  { id: 'any', label: 'Any' },
  { id: 'catalogs', label: 'Catalogs' },
  { id: 'metadata', label: 'Metadata' },
  { id: 'subtitles', label: 'Subtitles' },
  { id: 'ratings', label: 'Ratings' },
  { id: 'trailers', label: 'Trailers' },
  { id: 'recommendations', label: 'Recommendations' }
];

window.ADDON_SETUP = [
  { id: 'any', label: 'Any' },
  { id: 'ready', label: 'Ready to paste' },
  { id: 'configurable', label: 'Needs setup' }
];

window.NUVIO_ADDONS = [
  // ---------------------------------------------------------------- catalogs
  {
    id: 'cinemeta',
    name: 'Cinemeta',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs', 'metadata'],
    tags: ['Preinstalled'],
    description:
      'Official catalogues and metadata for movies and series: popular, new, featured, posters, descriptions and episode lists.',
    note: 'Already preinstalled in Nuvio. Useful as a fallback if another metadata addon misses a title.',
    manifestUrl: 'https://v3-cinemeta.strem.io/manifest.json',
    configureUrl: null
  },
  {
    id: 'aiometadata',
    name: 'AIO Metadata',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'One metadata addon that pulls catalogues, artwork, descriptions and ratings from TMDB, TheTVDB, MyAnimeList and AniList.',
    note: 'Open setup, pick your metadata sources, then copy your personal manifest link into Nuvio.',
    manifestUrl: 'https://aiometadata.elfhosted.com/manifest.json',
    configureUrl: 'https://aiometadata.elfhosted.com/configure'
  },
  {
    id: 'tmdb',
    name: 'The Movie Database Addon',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'TMDB-powered catalogues and rich metadata: popular and trending rows, browse by year and language, watchlists, ratings and IMDb integration.',
    note: 'Open setup to choose language, catalogues and API key, then copy your personal manifest link.',
    manifestUrl: 'https://tmdb.elfhosted.com/manifest.json',
    configureUrl: 'https://tmdb.elfhosted.com/configure'
  },
  {
    id: 'tmdb-discover-plus',
    name: 'TMDB Discover+',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Build your own movie and TV catalogues with TMDB filters such as genre, year, rating and release date.',
    note: 'Open setup to create custom catalogue rows, then copy your personal manifest link.',
    manifestUrl: 'https://tmdb-discover-plus.elfhosted.com/manifest.json',
    configureUrl: 'https://tmdb-discover-plus.elfhosted.com/configure'
  },
  {
    id: 'streaming-catalogs',
    name: 'Streaming Catalogs',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Trending movies and series rows for Netflix, HBO Max, Disney+, Apple TV+, Prime Video and more streaming services. Catalog rows only — it does not stream anything.',
    note: 'Open setup to choose which streaming services appear on your home screen, then copy your personal manifest link.',
    manifestUrl: 'https://7a82163c306e-stremio-netflix-catalog-addon.baby-beamup.club/manifest.json',
    configureUrl: 'https://7a82163c306e-stremio-netflix-catalog-addon.baby-beamup.club/configure'
  },
  {
    id: 'imdb-catalogs',
    name: 'IMDB Catalogs',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'IMDb movie and series lists and charts as catalog rows, with optional RPDB rating posters.',
    note: 'Open setup to pick lists and options, then copy your personal manifest link.',
    manifestUrl: 'https://1fe84bc728af-imdb-catalogs.baby-beamup.club/manifest.json',
    configureUrl: 'https://1fe84bc728af-imdb-catalogs.baby-beamup.club/configure'
  },
  {
    id: 'rotten-tomatoes',
    name: 'Rotten Tomatoes',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Certified Fresh movies and the best TV shows from Rotten Tomatoes as catalog rows.',
    note: 'Open setup to choose catalogs and options, then copy your personal manifest link.',
    manifestUrl: 'https://7a82163c306e-rottentomatoes.baby-beamup.club/manifest.json',
    configureUrl: 'https://7a82163c306e-rottentomatoes.baby-beamup.club/configure'
  },
  {
    id: 'mdblist',
    name: 'MDBList',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Add your MDBList custom lists and charts as catalog rows, optionally with RPDB rating posters.',
    note: 'Open setup to connect MDBList, then copy your personal manifest link.',
    manifestUrl: 'https://1fe84bc728af-stremio-mdblist.baby-beamup.club/manifest.json',
    configureUrl: 'https://1fe84bc728af-stremio-mdblist.baby-beamup.club/configure'
  },
  {
    id: 'simkl-watchlists',
    name: 'Simkl Watchlists',
    category: 'catalogs',
    types: ['movie', 'series', 'anime'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Shows your Simkl watchlists (plan to watch, watching, completed and more) as Nuvio catalog rows.',
    note: 'Open setup to connect your Simkl account, then copy your personal manifest link.',
    manifestUrl: 'https://stremio-simkl-backend.nktfh100.com/manifest.json',
    configureUrl: 'https://stremio-simkl-backend.nktfh100.com/configure'
  },
  {
    id: 'catalog-builder',
    name: 'Catalog Builder',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Pick and arrange which catalog rows you want from the catalogues you already use, so your home screen shows only what you like.',
    note: 'Open setup to select and order catalogs, then copy your personal manifest link.',
    manifestUrl: 'https://1fe84bc728af-catalog-builder.baby-beamup.club/manifest.json',
    configureUrl: 'https://1fe84bc728af-catalog-builder.baby-beamup.club/configure'
  },
  {
    id: 'stremboxd',
    name: 'Stremboxd',
    category: 'catalogs',
    types: ['movie'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'Letterboxd for Nuvio: popular films, Top 250, watchlists, custom lists and genre or decade filters.',
    note: 'Open setup to choose lists and connect Letterboxd, then copy your personal manifest link.',
    manifestUrl: 'https://api.stremboxd.com/manifest.json',
    configureUrl: 'https://api.stremboxd.com/configure'
  },
  {
    id: 'release-radar',
    name: 'Digital Release Radar',
    category: 'catalogs',
    types: ['movie'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Recently released and upcoming digital movie releases, with region-by-region rows.',
    note: 'Open setup to pick your regions, then copy your personal manifest link.',
    manifestUrl: 'https://release-notifier.yoshevbot.uk/manifest.json',
    configureUrl: 'https://release-notifier.yoshevbot.uk/configure'
  },
  {
    id: 'mubi',
    name: 'Mubi Catalog',
    category: 'catalogs',
    types: ['movie'],
    provides: ['catalogs'],
    tags: [],
    description: 'MUBI film of the day and MUBI archive as ready-to-use catalog rows.',
    note: null,
    manifestUrl: 'https://mubi2stremio.adiba.ro/manifest.json',
    configureUrl: null
  },
  {
    id: 'anime-kitsu',
    name: 'Anime Kitsu',
    category: 'catalogs',
    types: ['anime', 'movie', 'series'],
    provides: ['catalogs', 'metadata', 'subtitles'],
    tags: [],
    description:
      'Anime catalogues, metadata and subtitles from Kitsu: trending, top airing, most popular, highest rated and more.',
    note: null,
    manifestUrl: 'https://anime-kitsu.strem.fun/manifest.json',
    configureUrl: null
  },
  {
    id: 'anime-catalogs',
    name: 'Anime Catalogs',
    category: 'catalogs',
    types: ['anime', 'movie', 'series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'Anime catalogues and metadata from MyAnimeList, AniDB, AniList, Kitsu, aniSearch and LiveChart.',
    note: 'Open setup to choose which anime sources and lists to show, then copy your personal manifest link.',
    manifestUrl: 'https://1fe84bc728af-stremio-anime-catalogs.baby-beamup.club/manifest.json',
    configureUrl: 'https://1fe84bc728af-stremio-anime-catalogs.baby-beamup.club/configure'
  },
  {
    id: 'anime-seasons',
    name: 'Anime Seasons (with ratings)',
    category: 'catalogs',
    types: ['anime', 'movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Catalogs showing the newest anime movie and series releases, optionally with RPDB rating posters.',
    note: 'Open setup to choose seasons and poster options, then copy your personal manifest link.',
    manifestUrl: 'https://1fe84bc728af-anime-seasons.baby-beamup.club/manifest.json',
    configureUrl: 'https://1fe84bc728af-anime-seasons.baby-beamup.club/configure'
  },
  {
    id: 'marvel-universe',
    name: 'Marvel Universe',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'Marvel films and series in MCU viewing order, plus themed collections. Catalog addon only — no streams.',
    note: 'Open setup to pick collections and language, then copy your personal manifest link.',
    manifestUrl: 'https://marvel-universe-stremio.onrender.com/manifest.json',
    configureUrl: 'https://marvel-universe-stremio.onrender.com/configure'
  },
  {
    id: 'mcu-timeline',
    name: 'MCU Timeline',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'The complete MCU in official chronological order, auto-refreshed from a maintained list.',
    note: null,
    manifestUrl: 'https://0f9587522331-mcu-timeline-stremio-addon.baby-beamup.club/manifest.json',
    configureUrl: null
  },
  {
    id: 'toast-translator',
    name: 'Toast Translator',
    category: 'catalogs',
    types: ['movie', 'series', 'anime'],
    provides: ['metadata'],
    tags: [],
    description:
      'Translates catalog titles and descriptions from catalog addons you already use (Cinemeta, Streaming Catalogs, IMDb, anime and more) into your language.',
    note: 'Open setup, pick your language and the addons to translate, then copy your personal manifest link.',
    manifestUrl: 'https://toast-translator.elfhosted.com/manifest.json',
    configureUrl: 'https://toast-translator.elfhosted.com/configure'
  },

  // --------------------------------------------------------------- subtitles
  {
    id: 'opensubtitles-v3',
    name: 'OpenSubtitles v3',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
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
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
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
    types: ['movie', 'series', 'anime'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitle results from SubDL.com for movies, series and anime, with language selection.',
    note: 'Open setup to pick languages, then copy your personal manifest link.',
    manifestUrl: 'https://subdl.strem.top/manifest.json',
    configureUrl: 'https://subdl.strem.top/configure'
  },
  {
    id: 'subdl-official',
    name: 'SubDL Official Subtitles',
    category: 'subtitles',
    types: ['movie', 'series', 'anime'],
    provides: ['subtitles'],
    tags: [],
    description:
      'The official SubDL addon for movie, series and anime subtitles. SubDL Plus and Pro users can also request missing subtitles.',
    note: 'Open setup to choose languages and account options, then copy your personal manifest link.',
    manifestUrl: 'https://api3.subdl.com/manifest.json',
    configureUrl: 'https://api3.subdl.com/configure'
  },
  {
    id: 'subsource',
    name: 'SubSource Subtitles',
    category: 'subtitles',
    types: ['movie', 'series', 'anime'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitle results from SubSource.net for movies, series and anime.',
    note: 'Open setup to choose languages and provider, then copy your personal manifest link.',
    manifestUrl: 'https://subsource.strem.top/manifest.json',
    configureUrl: 'https://subsource.strem.top/configure'
  },
  {
    id: 'community-subtitles',
    name: 'Stremio Community Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Community-driven subtitle addon with user accounts, subtitle uploads and language preferences.',
    note: 'Open setup to choose languages and account options, then copy your personal manifest link.',
    manifestUrl: 'https://stremio-community-subtitles.top/manifest.json',
    configureUrl: 'https://stremio-community-subtitles.top/configure'
  },
  {
    id: 'submaker',
    name: 'SubMaker',
    category: 'subtitles',
    types: ['movie', 'series', 'anime'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Fetches and translates subtitles using AI, and can generate subtitles from the audio when none exist.',
    note: 'Open setup to connect your provider and languages, then copy your personal manifest link.',
    manifestUrl: 'https://submaker.elfhosted.com/manifest.json',
    configureUrl: 'https://submaker.elfhosted.com/configure'
  },
  {
    id: 'subtitle-sync',
    name: 'Subtitle Sync',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Finds subtitles in your language and times them to the exact file you are playing, fixing out-of-sync results.',
    note: 'Open setup to choose languages and sync options, then copy your personal manifest link.',
    manifestUrl: 'https://subtitlesync.stream/manifest.json',
    configureUrl: 'https://subtitlesync.stream/configure'
  },
  {
    id: 'subsync',
    name: 'SubSync',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Fixes subtitles that drift out of sync because they were timed for a different frame rate or release.',
    note: 'Open setup to choose languages and sync options, then copy your personal manifest link.',
    manifestUrl: 'https://aa70b04b669d-subsync.baby-beamup.club/manifest.json',
    configureUrl: 'https://aa70b04b669d-subsync.baby-beamup.club/configure'
  },
  {
    id: 'auto-sub-translate',
    name: 'Auto Subtitle Translate',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Takes subtitles from OpenSubtitles and translates them into your preferred language automatically.',
    note: 'Open setup to choose source and target languages, then copy your personal manifest link.',
    manifestUrl: 'https://stremio-translate.geanpedro.com.br/manifest.json',
    configureUrl: 'https://stremio-translate.geanpedro.com.br/configure'
  },
  {
    id: 'multisub',
    name: 'MultiSub',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'AI subtitle translator and dual (bilingual) subtitles in 50+ languages, with no API key needed.',
    note: 'Open setup to choose languages and subtitle style, then copy your personal manifest link.',
    manifestUrl: 'https://www.multisub.org/manifest.json',
    configureUrl: 'https://www.multisub.org/configure'
  },

  // ---------------------------------------------------------- ratings/trailers
  {
    id: 'ratings-aggregator',
    name: 'Ratings Aggregator',
    category: 'extras',
    types: ['movie', 'series'],
    provides: ['ratings'],
    tags: [],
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
    types: ['movie', 'series'],
    provides: ['trailers'],
    tags: [],
    description:
      'Official trailers and season recaps with multi-language support, shown alongside the title.',
    note: 'Open setup to choose trailer language and options, then copy your personal manifest link.',
    manifestUrl: 'https://streailer.elfhosted.com/manifest.json',
    configureUrl: 'https://streailer.elfhosted.com/configure'
  },
  {
    id: 'rpdb-catalogs',
    name: 'RPDB Catalogs',
    category: 'extras',
    types: ['movie', 'series'],
    provides: ['catalogs', 'ratings'],
    tags: [],
    description:
      'Catalog rows that track new, popular and best releases, with rating badges from popular rating sites added to the posters (RatingPosterDB).',
    note: 'Open setup to choose catalogs and poster style, then copy your personal manifest link.',
    manifestUrl: 'https://1fe84bc728af-rpdb.baby-beamup.club/manifest.json',
    configureUrl: 'https://1fe84bc728af-rpdb.baby-beamup.club/configure'
  },

  // --------------------------------------------------------------- discovery
  {
    id: 'watchly',
    name: 'Watchly',
    category: 'discovery',
    types: ['movie', 'series'],
    provides: ['recommendations'],
    tags: [],
    description:
      'Personalised movie and series recommendations based on what is already in your library.',
    note: 'Open setup to connect your library, then copy your personal manifest link.',
    manifestUrl: 'https://watchly.elfhosted.com/manifest.json',
    configureUrl: 'https://watchly.elfhosted.com/configure'
  },

  // ------------------------------------------------- more catalogs & metadata
  {
    id: 'aiocatalogs',
    name: 'AIOCatalogs',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Combines multiple catalog addons into one addon with a configuration page for picking and arranging the catalogs you want.',
    note: 'Open setup to choose catalog sources and order, then copy your personal manifest link.',
    manifestUrl: 'https://aio.pantelx.com/manifest.json',
    configureUrl: 'https://aio.pantelx.com/configure'
  },
  {
    id: 'animaze',
    name: 'Animaze',
    category: 'catalogs',
    types: ['anime', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'A weekly updated catalog of top anime series pulled from AniList and Ranker.',
    note: 'Open setup to choose which anime rows to show, then copy your personal manifest link.',
    manifestUrl: 'https://animaze-fohz.onrender.com/manifest.json',
    configureUrl: 'https://animaze-fohz.onrender.com/configure'
  },
  {
    id: 'animes-season',
    name: "Animes' Season",
    category: 'catalogs',
    types: ['anime', 'movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'A catalog addon that lists the latest anime seasons so you can see what is currently airing.',
    note: null,
    manifestUrl: 'https://victorgveloso.github.io/animes-season-addon/manifest.json',
    configureUrl: null
  },
  {
    id: 'channel-rewind',
    name: 'Channel Rewind — Disney',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Walt Disney Pictures films, Disney Channel originals, and Disney and Pixar animation as catalog rows.',
    note: null,
    manifestUrl: 'https://channel-rewind-collection.pages.dev/manifest.json',
    configureUrl: null
  },
  {
    id: 'christmas-movies',
    name: 'Christmas Movies',
    category: 'catalogs',
    types: ['movie'],
    provides: ['catalogs'],
    tags: [],
    description:
      'A seasonal Cinemeta catalog row of popular Christmas movies.',
    note: null,
    manifestUrl: 'https://cinemeta-catalogs.strem.io/christmaspopular/manifest.json',
    configureUrl: null
  },
  {
    id: 'disney-es',
    name: 'Disney · Animación y Pixar (ES)',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Spanish-language catalog rows for Disney and Pixar animation, organized by release and franchise. Catalog only — no playback or links.',
    note: null,
    manifestUrl: 'https://yancha10.github.io/stremio-dragonball-es-catalog/disney/manifest.json',
    configureUrl: null
  },
  {
    id: 'dragon-ball-es',
    name: 'Dragon Ball ES — Cronología',
    category: 'catalogs',
    types: ['anime', 'movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Spanish-language Dragon Ball catalog with a main viewing-order tab mixing series, movies, specials, OVAs and alternate timelines. Catalog only.',
    note: null,
    manifestUrl: 'https://yancha10.github.io/stremio-dragonball-es-catalog/manifest.json',
    configureUrl: null
  },
  {
    id: 'looney-tunes-es',
    name: 'Looney Tunes · Clásicos y más (ES)',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Spanish-language catalog of Looney Tunes and Merrie Melodies shorts, movies and series by decade. Catalog only — no playback or links.',
    note: null,
    manifestUrl: 'https://yancha10.github.io/stremio-dragonball-es-catalog/looney/manifest.json',
    configureUrl: null
  },
  {
    id: 'pixar-es',
    name: 'Pixar · Filmografía (ES)',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Spanish-language Pixar filmography catalog rows organized by release and franchise. Catalog only — no playback or links.',
    note: null,
    manifestUrl: 'https://yancha10.github.io/stremio-dragonball-es-catalog/pixar/manifest.json',
    configureUrl: null
  },
  {
    id: 'myshows',
    name: 'MyShows Lists',
    category: 'catalogs',
    types: ['series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Turns your MyShows.me profile lists into Nuvio catalog rows for tracking series.',
    note: 'Open setup to connect your MyShows profile, then copy your personal manifest link.',
    manifestUrl: 'https://d882a1b1dbbf-myshows-stremio-addon.baby-beamup.club/manifest.json',
    configureUrl: 'https://d882a1b1dbbf-myshows-stremio-addon.baby-beamup.club/configure'
  },
  {
    id: 'ott-catalog',
    name: 'OTTCatalog',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'Catalog of movies and TV shows available on OTT platforms such as Netflix, Prime Video and Disney+ Hotstar.',
    note: null,
    manifestUrl: 'https://5c338d22c948-ott-catalog.baby-beamup.club/manifest.json',
    configureUrl: null
  },
  {
    id: 'random-movie',
    name: 'Random Movie',
    category: 'catalogs',
    types: ['movie'],
    provides: ['catalogs'],
    tags: [],
    description:
      'A “pick a random movie” catalog row. Configure it whenever you want a fresh random pick.',
    note: 'Open setup to generate a new random pick, then copy your personal manifest link.',
    manifestUrl: 'https://1fe84bc728af-random-movie.baby-beamup.club/manifest.json',
    configureUrl: 'https://1fe84bc728af-random-movie.baby-beamup.club/configure'
  },
  {
    id: 'stremio-stats',
    name: 'Stremio Stats',
    category: 'catalogs',
    types: ['movie'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'Your viewing stats as catalog rows: films watched, hours, favourite genres and directors, days and times.',
    note: 'Open setup to view the full dashboard and copy your personal manifest link.',
    manifestUrl: 'https://stremiostats.stream/manifest.json',
    configureUrl: 'https://stremiostats.stream/configure'
  },
  {
    id: 'tmdb-alternatives',
    name: 'TMDB Alternatives',
    category: 'catalogs',
    types: ['series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'Catalogs for selected series (Netflix and similar) in alternative viewing order.',
    note: null,
    manifestUrl: 'https://24dfd6fd4287-stremio-tmdb.baby-beamup.club/manifest.json',
    configureUrl: null
  },
  {
    id: 'watch-calendar',
    name: 'Watch Calendar',
    category: 'catalogs',
    types: ['series'],
    provides: ['catalogs', 'metadata'],
    tags: [],
    description:
      'Browse your watch history grouped by day on a calendar, so you can see what you watched and when.',
    note: 'Open setup to connect your history, then copy your personal manifest link.',
    manifestUrl: 'https://671b48e0b461-stremio-watch-calendar.baby-beamup.club/manifest.json',
    configureUrl: 'https://671b48e0b461-stremio-watch-calendar.baby-beamup.club/configure'
  },
  {
    id: 'watch-history',
    name: 'Watch History',
    category: 'catalogs',
    types: ['movie', 'series'],
    provides: ['catalogs'],
    tags: [],
    description:
      'Everything you have watched as filterable rows, including imported or manually marked titles.',
    note: 'Open setup to choose filters and options, then copy your personal manifest link.',
    manifestUrl: 'https://mycelium.myceliation.workers.dev/history/manifest.json',
    configureUrl: 'https://mycelium.myceliation.workers.dev/configure'
  },
  {
    id: 'syncribullet',
    name: 'Syncribullet',
    category: 'catalogs',
    types: ['anime', 'movie', 'series'],
    provides: ['catalogs', 'metadata', 'subtitles'],
    tags: [],
    description:
      'Anime catalog, metadata and subtitle addon that mixes your sync lists into one place.',
    note: 'Open setup to connect your accounts and pick lists, then copy your personal manifest link.',
    manifestUrl: 'https://56bca7d190fc-syncribullet.baby-beamup.club/manifest.json',
    configureUrl: 'https://56bca7d190fc-syncribullet.baby-beamup.club/configure'
  },

  // ------------------------------------------------------- more subtitles
  {
    id: 'aio-subtitle-pro',
    name: 'AIO Subtitle PRO',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitle addon using OpenSubtitles PRO, with AI context-aware translation, bilingual subtitles and SDH support.',
    note: 'Open setup to choose languages and options, then copy your personal manifest link.',
    manifestUrl: 'https://aiosubtitle.org/stremio/manifest.json',
    configureUrl: 'https://aiosubtitle.org/stremio/configure'
  },
  {
    id: 'addic7ed',
    name: 'Addic7ed Subtitles',
    category: 'subtitles',
    types: ['series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles for TV series from Addic7ed, by dexter21767.',
    note: 'Open setup to choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://2ecbbd610840-addic7ed.baby-beamup.club/manifest.json',
    configureUrl: 'https://2ecbbd610840-addic7ed.baby-beamup.club/configure'
  },
  {
    id: 'animeo',
    name: 'Animeo',
    category: 'subtitles',
    types: ['anime', 'movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Anime-focused subtitle addon that also lets you track your anime progress with AniList.',
    note: 'Open setup to connect AniList and choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://7a625ac658ec-animeo.baby-beamup.club/manifest.json',
    configureUrl: 'https://7a625ac658ec-animeo.baby-beamup.club/configure'
  },
  {
    id: 'auto-sub-translate-deepl',
    name: 'Auto Subtitle Translate (DeepL)',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Takes subtitles from OpenSubtitles and translates them into your preferred language using DeepL.',
    note: 'Open setup to choose source and target languages, then copy your personal manifest link.',
    manifestUrl: 'https://deeplsubtitle.sonsuzanime.com/manifest.json',
    configureUrl: 'https://deeplsubtitle.sonsuzanime.com/configure'
  },
  {
    id: 'buta-no-subs',
    name: 'Buta No Subs',
    category: 'subtitles',
    types: ['anime', 'movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Adds Japanese subtitles from Jimaku and Kitsunekko — handy for anime.',
    note: null,
    manifestUrl: 'https://buta-no-subs-stremio-addon.onrender.com/manifest.json',
    configureUrl: null
  },
  {
    id: 'dual-subs',
    name: 'Dual Subs',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Two subtitle languages at once, aligned so they stay in sync: your own language plus the one you are learning.',
    note: 'Open setup at dualsubs.vagames.net/go (about a minute), then copy your personal manifest link.',
    manifestUrl: 'https://dualsubs.vagames.net/manifest.json',
    configureUrl: 'https://dualsubs.vagames.net/go'
  },
  {
    id: 'gtsubs',
    name: 'GTSubs',
    category: 'subtitles',
    types: ['movie', 'series', 'anime'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Auto-translates subtitles using Google Translate.',
    note: 'Open setup to choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://gtsubs.strem.top/manifest.json',
    configureUrl: 'https://gtsubs.strem.top/configure'
  },
  {
    id: 'heb-subs',
    name: 'Heb Subs Premium',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Hebrew subtitles from several subtitle sites combined into one addon.',
    note: 'Open setup to choose sources and options, then copy your personal manifest link.',
    manifestUrl: 'https://stremiohebsubs.onrender.com/manifest.json',
    configureUrl: 'https://stremiohebsubs.onrender.com/configure'
  },
  {
    id: 'jimaku',
    name: 'Jimaku Subtitles v2',
    category: 'subtitles',
    types: ['anime', 'movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Japanese subtitles for anime from the Jimaku.cc community database. Works best together with an anime metadata addon such as Anime Kitsu.',
    note: 'Open setup to choose options, then copy your personal manifest link.',
    manifestUrl: 'https://56bf09e9ba27-jimaku-subs-stremiov2.baby-beamup.club/manifest.json',
    configureUrl: 'https://56bf09e9ba27-jimaku-subs-stremiov2.baby-beamup.club/configure'
  },
  {
    id: 'kontyx',
    name: 'KONTYX Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Hybrid subtitle addon with instant results and AI translations ready within seconds for missing languages.',
    note: 'Open setup to see how it works and generate your manifest link.',
    manifestUrl: 'https://subs.kontyx.gr/stremio/v2/manifest.json',
    configureUrl: 'https://subs.kontyx.gr/stremio/v2/configure'
  },
  {
    id: 'ktuvit',
    name: 'Ktuvit.me Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Hebrew subtitles from Ktuvit.me (unofficial addon by Maor Development).',
    note: null,
    manifestUrl: 'https://4b139a4b7f94-ktuvit-stremio.baby-beamup.club/manifest.json',
    configureUrl: null
  },
  {
    id: 'legendasdivx',
    name: 'LegendasDivx.pt',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Portuguese subtitles from LegendasDivx.pt.',
    note: 'Open setup to choose languages and options, then copy your personal manifest link.',
    manifestUrl: 'https://e1d6cc1ff4a7-legendasdivx-stremio.baby-beamup.club/manifest.json',
    configureUrl: 'https://e1d6cc1ff4a7-legendasdivx-stremio.baby-beamup.club/configure'
  },
  {
    id: 'opensubtitles-org',
    name: 'OpenSubtitles.org Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles from opensubtitles.org, by dexter21767.',
    note: 'Open setup to choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://2ecbbd610840-opensubtitles.baby-beamup.club/manifest.json',
    configureUrl: 'https://2ecbbd610840-opensubtitles.baby-beamup.club/configure'
  },
  {
    id: 'persian-subs',
    name: 'Persian Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Persian (Farsi) subtitles from the SubSource API.',
    note: null,
    manifestUrl: 'https://stremio.alirostami.com/subtitles/manifest.json',
    configureUrl: null
  },
  {
    id: 'pgssubtitle',
    name: 'PGSSUBTITLE',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Local subtitles imported from OpenSubtitles, SubSource, Subscene, Community Subs and more; supports .srt, .vtt, .ass and .sub files.',
    note: null,
    manifestUrl: 'https://pgssubtitle.onrender.com/manifest.json',
    configureUrl: null
  },
  {
    id: 'podnapisi',
    name: 'Podnapisi Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles from Podnapisi, by dexter21767.',
    note: 'Open setup to choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://2ecbbd610840-podnapisi.baby-beamup.club/manifest.json',
    configureUrl: 'https://2ecbbd610840-podnapisi.baby-beamup.club/configure'
  },
  {
    id: 'rosettasubs',
    name: 'RosettaSubs',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles in 30+ languages from OpenSubtitles, SubDL and Wyzie, with dual-language immersion tracks and AI translation when a language is missing.',
    note: 'Open setup to choose languages and options, then copy your personal manifest link.',
    manifestUrl: 'https://rosettasubs.onrender.com/manifest.json',
    configureUrl: 'https://rosettasubs.onrender.com/configure'
  },
  {
    id: 'subsro',
    name: 'Subs.ro Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Romanian subtitles from Subs.ro (unofficial addon).',
    note: 'Open setup to choose languages and options, then copy your personal manifest link.',
    manifestUrl: 'https://cdcd7719a6b3-stremio-subs-ro.baby-beamup.club/manifest.json',
    configureUrl: 'https://cdcd7719a6b3-stremio-subs-ro.baby-beamup.club/configure'
  },
  {
    id: 'subscene',
    name: 'Subscene Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles from Subscene, by dexter21767.',
    note: 'Open setup to choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://2ecbbd610840-subscene.baby-beamup.club/manifest.json',
    configureUrl: 'https://2ecbbd610840-subscene.baby-beamup.club/configure'
  },
  {
    id: 'subtito',
    name: 'Subtito',
    category: 'subtitles',
    types: ['anime', 'movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'AI-translated subtitles in your language for movies, series and anime.',
    note: 'Open setup to choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://subtito.com/manifest.json',
    configureUrl: 'https://subtito.com/configure'
  },
  {
    id: 'thesubtitledb',
    name: 'TheSubtitleDB',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles from TheSubtitleDB, a corpus of over ten million subtitle files.',
    note: 'Open setup to choose languages and options, then copy your personal manifest link.',
    manifestUrl: 'https://api.thesubtitledb.org/integrations/stremio/manifest.json',
    configureUrl: 'https://api.thesubtitledb.org/integrations/stremio/configure'
  },
  {
    id: 'titlovi',
    name: 'Titlovi.com Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles from Titlovi.com — a community addon by CoRySus (Balkan languages).',
    note: 'Open setup to choose languages and options, then copy your personal manifest link.',
    manifestUrl: 'https://subtitles.mooo.com/manifest.json',
    configureUrl: 'https://subtitles.mooo.com/configure'
  },
  {
    id: 'turkcealtyazi',
    name: 'TurkceAltyazi.Org',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Turkish subtitles from TurkceAltyazi.org.',
    note: 'Open setup to choose options, then copy your personal manifest link.',
    manifestUrl: 'https://5a0d1888fa64-turkcealtyaziorg.baby-beamup.club/manifest.json',
    configureUrl: 'https://5a0d1888fa64-turkcealtyaziorg.baby-beamup.club/configure'
  },
  {
    id: 'wizdom',
    name: 'Wizdom Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Hebrew subtitles from wizdom.xyz (unofficial addon by Maor Development).',
    note: null,
    manifestUrl: 'https://4b139a4b7f94-wizdom-stremio-v2.baby-beamup.club/manifest.json',
    configureUrl: null
  },
  {
    id: 'yifysubtitles',
    name: 'YIFY Subtitles',
    category: 'subtitles',
    types: ['movie', 'series'],
    provides: ['subtitles'],
    tags: [],
    description:
      'Subtitles from YIFY Subtitles, by dexter21767.',
    note: 'Open setup to choose languages, then copy your personal manifest link.',
    manifestUrl: 'https://2ecbbd610840-yifysubtitles.baby-beamup.club/manifest.json',
    configureUrl: 'https://2ecbbd610840-yifysubtitles.baby-beamup.club/configure'
  },

  // ------------------------------------------------------ more ratings/extras
  {
    id: 'cinemeta-ratings',
    name: 'Cinemeta (with ratings)',
    category: 'extras',
    types: ['movie', 'series'],
    provides: ['catalogs', 'metadata', 'ratings'],
    tags: [],
    description:
      'Cinemeta catalogues and metadata with rating badges added to posters through RatingPosterDB. Requires a paid RPDB key.',
    note: 'Open setup to enter your RPDB key and poster options, then copy your personal manifest link.',
    manifestUrl: 'https://cinemeta.ratingposterdb.com/manifest.json',
    configureUrl: 'https://cinemeta.ratingposterdb.com/configure'
  }
];
