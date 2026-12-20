# Addon Shelf — safe addons for Nuvio

A small installable web app (PWA) that makes finding addons for Nuvio simple:

- browse catalogues, metadata, subtitles, ratings/trailers and recommendation addons
- search or filter by category
- live manifest check with latency ("Online" / "Unreachable here")
- one tap to copy the install link, or open the addon's setup page
- built-in install steps for Nuvio

It only lists non-stream addons (catalogues, metadata, subtitles, ratings, trailers, recommendations). Stream scrapers and unlicensed video sources are intentionally excluded.

## Run it on your Mac

Double-click `start.command`, or run:

```bash
cd /Users/jugentorba/prova/nuvio-addons
python3 -m http.server 8123
```

Then open <http://localhost:8123>. The script also prints a `http://192.168.x.x:8123` address you can open on a phone connected to the same Wi-Fi.

## Install it on your phone's home screen

The app needs to be served over HTTPS (or localhost) for "Add to Home Screen" and offline caching to work properly.

**Quickest option — free static hosting:**

1. Go to <https://app.netlify.com/drop> (or Cloudflare Pages / GitHub Pages).
2. Drag the whole `nuvio-addons` folder onto the page.
3. Open the URL it gives you on your phone.
   - **iPhone (Safari):** Share → Add to Home Screen.
   - **Android (Chrome):** Menu → Install app / Add to Home screen.

It then opens full-screen from your home screen like a normal app.

## Why a PWA and not an APK/IPA

- iOS does not allow installing arbitrary IPAs from the web; PWAs install from Safari with "Add to Home Screen" and need no signing or sideloading.
- Android installs PWAs the same way, no APK sideloading or unknown-sources permission needed.
- One codebase works on both. If you later want a real Android APK, the same site can be wrapped with Capacitor or a Trusted Web Activity, but the PWA already gives you the icon and full-screen experience.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and install guide |
| `styles.css` | Dark responsive styling |
| `addons.js` | Curated addon list (edit this to add/remove addons) |
| `app.js` | Search, filters, manifest checks, copy-to-clipboard |
| `manifest.webmanifest` | PWA metadata for home-screen install |
| `sw.js` | Offline cache for the app shell |
| `icons/` | App icons (192, 512, maskable) |

## Notes

- "Online" means the addon's `manifest.json` answered the browser and returned a valid manifest. If a host blocks browser requests (CORS), it can show "Unreachable here" even though it still works in Nuvio — open it in a normal browser tab to double-check.
- Configurable addons (AIO Metadata, TMDB, SubMaker, etc.) give you a personal install link after you pick settings on their setup page. The copied link on the card is the default one.
- Addon links belong to their respective authors. Addon Shelf is not affiliated with Nuvio.
