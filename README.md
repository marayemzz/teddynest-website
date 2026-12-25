# TeddyNest website

The website of TeddyNest, a fictional nursery and kindergarten in New Cairo. It is a portfolio concept, not a real school.

It has 11 pages in English and Arabic: home, our school, programs, life at school, admissions, visit and contact, careers, parent portal, apply online, book a tour and the privacy notice.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer. There is nothing to install.

```
npm run dev     # http://localhost:4173, rebuilds when you save
npm run build   # writes the finished site to dist/
```

## Change it

| What | Where |
| --- | --- |
| Text of a page | `src/pages.mjs`: every text is `t('English', 'Arabic')` |
| Sections used on several pages (stages, activities, day, admission steps, FAQ, visit) | `src/sections.mjs` |
| Header, menu and footer | `src/layout.mjs` |
| Colors, type, spacing and animations | `src/styles.css` |
| Connected steps, the walking bear, page changes and forms | `src/site.js` |
| Icons and illustrations | `src/art/` |
| Photos and fonts | `public/` |

## Animation

- **Connected steps**: a list with the class `journey` gets a path drawn through its `.node` elements. The bear walks it as the page scrolls. The path is horizontal on desktop and vertical below 1000px, and it mirrors in Arabic.
- **Icons** move all the time while they are on screen.
- **Changing pages** plays a short hop of the bear.
- The **Pause animations** button in the footer stops everything, and so does the reduced motion setting of the device.

## Forms

The forms are demos and send nothing. The application form keeps a draft in the visitor's own browser until it is submitted.

## Publishing

Each push to `main` publishes the site with GitHub Pages (`.github/workflows/pages.yml`). In the repository's Settings, under Pages, **Source** must be **GitHub Actions**.
