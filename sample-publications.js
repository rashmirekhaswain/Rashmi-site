/* ==========================================================================
   SAMPLE ENTRIES — PLACEHOLDERS ONLY, NOT REAL PAPERS.
   --------------------------------------------------------------------------
   Purpose: (1) preview how a full list looks — open  index.html?demo ;
            (2) a copy-and-paste template showing every available field.
   Copy a block into `publications` in content/site-data.js and replace every
   value with your own real information. You can delete this whole folder
   before deploying.
   ========================================================================== */

window.SAMPLE_PUBLICATIONS = [
  {
    id: "sample-published",
    title: "SAMPLE — Title of a published journal article",
    authors: ["Rashmi Rekha Swain", "A. Coauthor", "B. Coauthor"],
    venue: "Journal Name (volume, pages)",
    year: 2026,
    status: "published",                 // "published" | "accepted" | "preprint"
    topics: ["kempe", "structural"],     // ids from the research themes
    links: { pdf: "https://example.org/sample.pdf", doi: "10.0000/sample.doi", arxiv: "0000.00000", code: "https://example.org/code", slides: "" },
    abstract: "Placeholder abstract. Write two to five plain-text sentences describing the question, the main result and why it matters."
  },
  {
    id: "sample-accepted",
    title: "SAMPLE — Title of an accepted paper",
    authors: ["A. Coauthor", "Rashmi R. Swain"],
    venue: "Conference or journal name (to appear)",
    year: 2026,
    status: "accepted",
    topics: ["cops"],
    links: { pdf: "https://example.org/sample.pdf", doi: "", arxiv: "", code: "", slides: "https://example.org/slides.pdf" },
    abstract: "Placeholder abstract for an accepted paper."
  },
  {
    id: "sample-preprint",
    title: "SAMPLE — Title of a preprint",
    authors: ["Rashmi Rekha Swain"],
    venue: "arXiv:0000.00000",
    year: 2025,
    status: "preprint",
    topics: ["kempe"],
    links: { pdf: "", doi: "", arxiv: "0000.00000", code: "", slides: "" },
    abstract: "Placeholder abstract for a preprint."
  },
  {
    id: "sample-older",
    title: "SAMPLE — Title of an earlier publication without any abstract",
    authors: ["A. Coauthor", "Rashmi Rekha Swain"],
    venue: "Proceedings name",
    year: 2025,
    status: "published",
    topics: ["structural"],
    links: { pdf: "", doi: "10.0000/another.sample", arxiv: "", code: "", slides: "" },
    abstract: ""
  }
];
