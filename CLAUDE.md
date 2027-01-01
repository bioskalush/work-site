# work.dutchak.site

Static client-facing site, GitHub Pages from `main` root. Ukrainian `index.html`, `en.html`, `ru.html` are generated: edit `src/texts.mjs` or `src/build.mjs`, then run `node src/build.mjs` (no dependencies) and commit the output.

- Prices live only in `prices.js` (EUR in all languages) and are read at runtime, so a price change needs no build.
- V_Dent has no link until it is on the clinic's main domain.
- Real works only: no invented clients, reviews or numbers. No IP addresses in pictures.
- Never describe Movnyk as an "AI teacher" or "conversations with AI".
- Palette: graphite and warm orange, no blue of our own. Fonts are self-hosted, Latin and Cyrillic.
