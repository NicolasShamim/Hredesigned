# Helicus — website redesign

A complete, static redesign of [helicus.com](https://helicus.com), centred on the Helicus **Drone Cargo Port (DCP)** and Helicus containers.
Plain HTML, CSS and vanilla JavaScript. No framework, no build step, no runtime dependencies beyond Google Fonts.

**Live:** https://nicolasshamim.github.io/Helicus/

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `drone-cargo-port.html` | Drone Cargo Port (DCP) product page |
| `drone-transport.html` | Drone transport: healthcare, maritime, custom routes |
| `integrated-logistics.html` | DCP, adapted payloads, pneumatic tube system |
| `authorisations.html` | Flying under the Helicus LUC |
| `operator-tools.html` | C2C Command & Control Center |
| `about-us.html` | Story, ecosystem and team (bios open in a dialog) |
| `news.html` | Newsroom with year filter and archive |
| `faq.html` | FAQ with search (General, Safety, Privacy) |
| `contact.html` | Contact details and enquiry form |
| `privacy-notice.html` | Privacy notice |
| `404.html` | Not-found page |

## Structure

```
/
├── index.html … privacy-notice.html, 404.html
├── assets/
│   ├── css/style.css        design system + all page styles (commented sections)
│   ├── js/main.js           shared interactions (nav, reveals, parallax, filters, dialogs, form)
│   ├── images/              optimised images (see below)
│   │   └── sources.txt      image manifest: local path | helicus.com source | max width
│   └── fonts/               (fonts are loaded from Google Fonts: Manrope + Inter)
├── tools/fetch-images.sh    downloads + optimises the images in sources.txt
└── .github/workflows/publish.yml
```

## Images

All imagery comes from the existing helicus.com media library — nothing is stock.
`assets/images/sources.txt` lists every image the site uses and where it comes from.
On every push to `main`, the **Publish site** workflow downloads any image that isn't in the repository yet,
resizes and compresses it with ImageMagick, and commits it. Until a local copy exists, each `<img>` falls back
to the original helicus.com URL automatically (`data-fallback`).

To replace an image, overwrite the file in `assets/images/` with the same name (or edit the path in the HTML).
To fetch images locally: `bash tools/fetch-images.sh` (needs `curl`, optionally ImageMagick).

## Publishing

The workflow mirrors `main` to the `gh-pages` branch. GitHub Pages serves that branch
(Settings → Pages → Source: *Deploy from a branch* → `gh-pages` / `root`).

## Design notes

- **Palette:** ink `#0a0e1a`, Helicus navy `#202c5d`, signal cyan `#1bb0ce` (used sparingly), technical white `#f3f3f0`.
- **Type:** Manrope (light display headlines, tight tracking) + Inter (body, labels).
- **Motion:** IntersectionObserver reveals, masked image reveals, subtle hero parallax, cross-document view transitions.
  Everything is disabled under `prefers-reduced-motion`. No WebGL, no animation libraries, no scroll hijacking.
- Factual content (specs, dates, figures) is taken from helicus.com. The status cards on the Authorisations page
  reproduce the illustrative UI of the current site and are labelled as example data.
