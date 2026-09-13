# milad-roohi.github.io

Personal / SiRIUS Lab academic site for **Dr. Milad Roohi** (University of Nebraska–Lincoln).

- **Live:** https://milad-roohi.github.io/ (after Pages is enabled)
- **Lab CMS:** https://sirius.unl.edu/
- **Content source:** Digital Mind `A-Research/82 Website and Social Media/2026-SiRIUS-Website-Content/`

## Design

Single-page static site (HTML/CSS/JS, no build step). Editorial academic layout: warm off-white paper,
deep ink text, restrained academic red accent, Newsreader (serif) with Source Sans 3 (sans).
Portrait-led introduction, four expandable research areas, compact funding list, searchable and
year-filterable publications, news, about, and join sections.

Files:

- `index.html` – all content and structure (works without JavaScript)
- `styles.css` – theme tokens, layout, responsive and reduced-motion rules
- `script.js` – progressive enhancement only: mobile menu (aria-expanded, Escape, close on link),
  publication search and year filter with a live result count, and deep-link reveal for collapsed
  research areas and filtered publications
- `assets/milad-roohi.jpg` – portrait

Stable anchors (keep when editing): `#research`, `#funding`, `#publications`, `#news`, `#about`, `#join`,
`#talks`, `#theme-*` research areas, `#fund-*` projects, `#pub-*` publications.

Content status: reviewed against the CV (TP snapshot) on September 12, 2026. Works and presentation counts
follow the CV; citation count and h-index are Google Scholar figures dated June 2026 and are labeled as such on the site.

## Update workflow

1. Edit CV (`cv_tp.tex`) and/or website content pack markdown.
2. Update `index.html` publications / news / research blurbs (add `data-year` on new publication entries and a `.pub-year` group if a new year is needed).
3. Preview locally, review the changes, then publish through the configured GitHub Pages branch (the redesign was developed on `codex/professional-redesign` from `site-2026`; do not push directly to the Pages branch without review).
4. Optionally mirror key facts into UNL Herbie (`sirius.unl.edu`) manually.

## Local preview

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
```
