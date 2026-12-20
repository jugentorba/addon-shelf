# Addon Shelf — safe addons for Nuvio

A small installable web app (PWA) that makes finding addons for Nuvio simple. Live at:

**https://jugentorba.github.io/addon-shelf/**

## What it does

- 77 curated addons across catalogs & metadata (36), subtitles (36), ratings & trailers (4) and discovery (1)
- **Preference filters:**
  - **Content** — Movies, Series, Anime
  - **Adds** — Catalogs, Metadata, Subtitles, Ratings, Trailers, Recommendations
  - **Setup** — Ready to paste vs Needs setup
  - **Working only** — hide addons whose manifest did not answer
- category tabs and free-text search
- live manifest check with latency ("Online" / "Can't verify here" for hosts that block browser checks / "Unreachable here")
- one tap to copy the install link, or open the addon's setup page
- built-in install steps for Nuvio

It only lists non-stream addons (catalogs, metadata, subtitles, ratings, trailers, recommendations). Stream scrapers and unlicensed video sources are intentionally excluded. "Streaming Catalogs" and similar entries only add rows showing what is trending on each service; they do not play or download anything. Sources for the list are the official Stremio addon collections and the Cinemeta community addon catalog; entries that were unreachable were left out.

## Run it on your Mac

Double-click `start.command`, or run:

```bash
cd /Users/jugentorba/prova/nuvio-addons
python3 -m http.server 8123
```

Then open <http://localhost:8123>. The script also prints a `http://192.168.x.x:8123` address you can open on a phone on the same Wi-Fi.

## Install it on your phone's home screen

Open the live link above on your phone:

- **iPhone (Safari):** Share → Add to Home Screen.
- **Android (Chrome):** Menu → Install app / Add to Home screen.

It opens full-screen from the home screen and keeps working offline.

## Updating the live site

The site is hosted with GitHub Pages from `jugentorba/addon-shelf` (`main` branch):

```bash
cd /Users/jugentorba/prova/nuvio-addons
git add -A && git commit -m "Update addons" && git push
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, filters and install guide |
| `styles.css` | Dark responsive styling |
| `addons.js` | Curated addon list + filter option lists (edit this to add/remove addons) |
| `app.js` | Search, preference filters, manifest checks, copy-to-clipboard |
| `manifest.webmanifest` | PWA metadata for home-screen install |
| `sw.js` | Offline cache (network-first) for the app shell |
| `icons/` | App icons (192, 512, maskable) |

## Notes

- "Online" means the addon's `manifest.json` answered the browser and returned a valid manifest. If a host blocks browser requests (CORS), the app retries with an opaque request and shows "Can't verify here" — the addon can still be installed in Nuvio.
- Configurable addons (AIO Metadata, Streaming Catalogs, SubMaker, etc.) give you a personal install link after you pick settings on their setup page. The copied link on the card is the default one.
- Addon links belong to their respective authors. Addon Shelf is not affiliated with Nuvio.
