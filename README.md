# Beit Prod Guide

Free tools from Beit Prod. Each app lives in its own folder:

- `/` the Guide home page
- `/heliotrope/` sun path, golden hour, blue hour, moon, live compass and camera view
- `/film/` Film Companion: reciprocity timer, push/pull, sunny 16, roll log, stock library
- `/eras/` Design Era Finder: eras, designers, pieces, identifier

Plain HTML, CSS and JavaScript, with no build step. Host the folder on any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages).
HTTPS is required for GPS, compass and camera.
Installable as a home-screen app (manifest.webmanifest + sw.js, which also lets it work offline).

To add a new guide: create a folder (e.g. `/sourcing/`), link it from `index.html`, and add its paths to `CORE` in `sw.js` (bump the CACHE name).
Fonts load from the Beit Prod Shopify CDN (Area, Clash Display).
