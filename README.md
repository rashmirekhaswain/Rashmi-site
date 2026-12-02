# Rashmi Rekha Swain — academic website

A fast, accessible, single-page academic site. Plain HTML, CSS and JavaScript:
**no build step, no framework, no trackers, no external requests** (fonts are bundled).
The whole folder is roughly 300 KB zipped, most of it fonts and the share image.

```
index.html               page shell + SEO / social metadata
content/site-data.js     ★ ALL your content lives here — this is the file you edit
css/style.css            colours, fonts and layout (design tokens at the top)
css/fonts.css            self-hosted Newsreader + Source Sans 3
js/components.js         reusable components: Hero, About, Research, Activities, Contact …
js/publications.js       publication list, filters, search, abstracts
js/graph.js              the interactive Kempe-chain graph in the opening section
js/main.js               assembles the page
assets/                  photo.jpg, favicon, og-image.png (social preview), fonts/
examples/                sample-publications.js (fake placeholders: template and preview)
robots.txt, sitemap.xml  search-engine helpers (update the address — see below)
```

## 1. Preview it

Any static file server works. From inside this folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(or `npx serve`, or the VS Code “Live Server” extension). Opening `index.html` by
double-clicking also works in most browsers.

To see what a full publication list looks like, open **`http://localhost:8000/?demo`**.
It loads the clearly-labelled *sample* entries from `examples/`; they are not real papers
and never appear without `?demo`.

## 2. Update your content

Open **`content/site-data.js`**. It is commented throughout. Rules of thumb:

* **Empty means hidden.** A blank field, empty list, or empty section simply does not appear.
  (Talks, teaching and service are empty now, so those blocks are hidden.)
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
  If you later want LaTeX rendering, add KaTeX to `index.html`.

## 3. Colours, fonts, graph

* Colours and fonts: variables at the top of `css/style.css` (`--paper`, `--ink`, `--teal`, `--copper` …).
* The hero graph (`js/graph.js`): hovering a vertex highlights its **Kempe chain**, the connected
  set of vertices using only its colour and one other; clicking swaps those two colours,
  and the colouring always stays proper. A keyboard-accessible button does the same.
  With `prefers-reduced-motion`, nothing moves or animates.

## 4. Deploy (free options)

Upload the whole folder as-is: it is already a finished static site.

* **GitHub Pages:** create a repository (e.g. `rashmi-swain.github.io`), upload these files,
  then *Settings → Pages → Deploy from branch → main / root*.
* **Netlify / Cloudflare Pages:** drag the folder onto the dashboard (no build command, publish directory `/`).
* **Institute web space:** copy the files to your public_html / web directory.

**After you know your web address,** replace `https://YOUR-DOMAIN.example/` in:
`index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD), `robots.txt`, `sitemap.xml`,
and set `site.url` in `content/site-data.js`. Then test the preview card by sharing the link in a chat.
You may delete the `examples/` folder before publishing (it is only used by `?demo`).

## 5. Accessibility and performance notes

* Semantic landmarks, skip link, one `<h1>`, visible keyboard focus, no keyboard traps.
* All text meets WCAG AA contrast (≥ 4.5:1). Publication status is shown by text *and* shape
  (filled / half / dashed), never colour alone; the graph's vertex colours also differ by marker.
* Animations are tiny (CSS transitions and a short spring on the graph) and fully disabled for
  reduced-motion users. No images other than the portrait; fonts are Latin-subset WOFF2 with `font-display: swap`.
* Content is rendered by JavaScript from `site-data.js`; a `<noscript>` fallback carries your
  name, affiliation and email. Search engines run JavaScript, but if you want maximum indexing
  later, a small pre-render step can be added without changing the data file.

## Licences

Fonts: Newsreader and Source Sans 3 (SIL Open Font License 1.1, see `assets/fonts/LICENSE-*.txt`).
