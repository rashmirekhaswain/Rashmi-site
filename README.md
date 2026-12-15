# Rashmi Rekha Swain — academic website

A fast, accessible, multi-page academic site built with plain HTML, CSS and JavaScript.
The site uses bundled fonts and runs directly from a static server.
The whole folder is roughly 300 KB zipped, most of it fonts and the share image.

```
index.html               introduction and interactive graph
about.html               biography and education
research.html            research themes and related papers
publications.html        papers and preprints
activities.html          teaching, honours and other activities
contact.html             email, affiliation and profiles
content/site-data.js     ★ ALL your content lives here — this is the file you edit
css/style.css            colours, fonts and layout (design tokens at the top)
css/fonts.css            self-hosted Newsreader + Source Sans 3
js/components.js         reusable components: Hero, About, Research, Activities, Contact …
js/publications.js       publication list, filters, search, abstracts
js/graph.js              the interactive Kempe-chain graph in the opening section
js/main.js               renders the current page and redirects old section links
assets/                  photo.jpg, favicon, og-image.png (social preview), fonts/
examples/                sample-publications.js (fake placeholders: template and preview)
robots.txt, sitemap.xml  search-engine helpers
```

## 1. Preview it

Any static file server works. From inside this folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

The VS Code Live Server extension also works.

To see what a full publication list looks like, open **`http://localhost:8000/publications.html?demo`**.
It loads the clearly-labelled *sample* entries from `examples/`; they are not real papers
and never appear without `?demo`.

## 2. Update your content

Open **`content/site-data.js`**. It is commented throughout. Rules of thumb:

* **Empty means hidden.** Blank fields and empty lists are hidden. The navigation
  hides Research or Activities when the corresponding page has no entries.
* **Markers in the file:** `✎ DRAFT` = wording I wrote from your CV and research interests,
  so please check it describes *your* work; `➜ ADD` = information I did not have.
* **Add a paper:** copy a block from `examples/sample-publications.js` into `publications: [ … ]`.
  `status` must be exactly `"published"`, `"accepted"` or `"preprint"`. For links you can
  give a bare DOI (`10.1234/abc`) or arXiv id (`2401.01234`); full URLs work too.
  Put `topics: ["kempe"]` etc. (ids from your research themes) and the paper automatically
  appears under that theme in *Research* and in the topic filters.
* **Add the CV:** put the PDF in `assets/` (e.g. `assets/Rashmi-Rekha-Swain-CV.pdf`) and set
  `person.cv` to that path. The “Download CV” button then appears in the opening section and
  the top navigation. *(Your attached CV contains your phone number and city. I did not publish it;
  consider exporting a version without them.)*
* **Photograph:** `assets/photo.jpg` was cropped from your CV. Replace it with a better file
  (square, ≥ 480 px), or set `person.photo.src` to `""` to show a monogram instead.
* **Profiles:** fill in ORCID, Google Scholar, arXiv, dblp, MathSciNet, … under
  `person.profiles`; non-empty ones are listed in *Contact*.
* **Themes:** edit, add or remove entries under `research.themes`.
* **Maths in abstracts:** abstracts are plain text (Unicode such as ≤, ∈, χ(G) works).
  If you later want LaTeX rendering, add KaTeX to `publications.html`.

## 3. Colours, fonts, graph

* Colours and fonts: variables at the top of `css/style.css` (`--paper`, `--ink`, `--teal`, `--copper` …).
* The hero graph (`js/graph.js`): hovering a vertex highlights its **Kempe chain**, the connected
  set of vertices using only its colour and one other; clicking swaps those two colours,
  and the colouring always stays proper. A keyboard-accessible button does the same.
  With `prefers-reduced-motion`, nothing moves or animates.

## 4. Deploy (free options)

Upload changes to the repository root. The GitHub Pages workflow deploys commits to `main`.

* **Netlify / Cloudflare Pages:** drag the folder onto the dashboard (no build command, publish directory `/`).
* **Institute web space:** copy the files to your public_html / web directory.

If the site moves, update the canonical and sharing URLs in the HTML files, the URLs in
`robots.txt` and `sitemap.xml`, and `site.url` in `content/site-data.js`.
You may delete the `examples/` folder before publishing (it is only used by `?demo`).

## 5. Accessibility and performance notes

* Semantic landmarks, skip link, one `<h1>`, visible keyboard focus, no keyboard traps.
* All text meets WCAG AA contrast (≥ 4.5:1). Publication status is shown by text *and* shape
  (filled / half / dashed), never colour alone; the graph's vertex colours also differ by marker.
* Animations are tiny (CSS transitions and a short spring on the graph) and fully disabled for
  reduced-motion users. No images other than the portrait; fonts are Latin-subset WOFF2 with `font-display: swap`.
* Navigation links are in the HTML. JavaScript renders each page's content from `site-data.js`.
  The home page includes a short biography for readers with JavaScript disabled.

## Licences

Fonts: Newsreader and Source Sans 3 (SIL Open Font License 1.1, see `assets/fonts/LICENSE-*.txt`).
