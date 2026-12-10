# Kids' Animal Web App

A small static web app for kids: 50 cute animal illustrations in a
searchable grid. Tap any animal to see it big.

- `index.html` — page shell
- `styles.css` — bright, kid-friendly, mobile-first styling
- `app.js` — grid rendering, search filter, detail modal
- `images/` — 50 animal illustrations (`.webp`, ~14 MB total), clean
  names like `lion.webp`, copied from `/home/kzn/animals`

No build step, no backend. Serve the folder with any static file server,
e.g. `python3 -m http.server 8000` and open http://localhost:8000/.
