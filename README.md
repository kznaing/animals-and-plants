# Animal & Plant Friends

A small static web app for kids: 100 cute animal illustrations and
100 plant illustrations in a searchable grid, with Animals and Plants
tabs. Tap any animal or plant to see it big, with a short
child-friendly description.

- `index.html` — page shell
- `styles.css` — bright, kid-friendly, mobile-first styling
- `app.js` — grid rendering, search filter, detail modal
- `images/` — 100 animal illustrations (`.webp`), clean names like
  `lion.webp`, copied from `/home/kzn/animals`
- `images/plants/` — 100 plant illustrations (`.webp`), copied from
  `/home/kzn/plants`
- `images/thumbs/` and `images/plants/thumbs/` — small 320px thumbnails
  used for the grid, so scrolling loads ~3 MB instead of ~67 MB; the
  detail modal still shows the full-size image

No build step, no backend. Serve the folder with any static file server,
e.g. `python3 -m http.server 8000` and open http://localhost:8000/.
