/* ==========================================================================
   SITE CONTENT — this is the only file you normally need to edit.
   --------------------------------------------------------------------------
   • Everything on the page is generated from this object.
   • Leave a field as "" (or an array as []) and it is simply not shown —
     empty sections disappear, empty links are hidden.
   • Lines marked  ✎ DRAFT  were written from your CV and research interests;
     please read them and make sure they sound like you and describe YOUR work.
   • Lines marked  ➜ ADD  are information I did not have. Nothing has been invented.
   ========================================================================== */

window.SITE_DATA = {

  /* ----- Site-level settings ------------------------------------------- */
  site: {
    // ➜ ADD once you know your address, e.g. "https://rashmi-swain.github.io/".
    //   Used for canonical/social-sharing links (also update index.html + sitemap.xml).
    url: "",
    // Shown in the footer. Change to e.g. "Last updated December 2026".
    lastUpdated: "December 2026"
  },

  /* ----- You ------------------------------------------------------------ */
  person: {
    name: "Rashmi Rekha Swain",
    // Alternative spellings used in author lists. They get highlighted automatically.
    nameVariants: ["R. R. Swain", "Rashmi R. Swain", "Swain, R. R.", "Swain, Rashmi Rekha"],
    position: "PhD researcher",
    department: "Department of Mathematics and Computing",
    institution: "Indian Institute of Technology (ISM) Dhanbad",
    institutionShort: "IIT (ISM) Dhanbad",
    institutionUrl: "https://www.iitism.ac.in/",
    location: "Dhanbad, Jharkhand, India",

    // ✎ DRAFT — one or two sentences shown beside the graph on the home screen.
    intro:
      "I work in structural graph theory and graph coloring. I am especially interested in how the structure of a graph influence its other parameters."
    // Set src to "" to hide the photograph (a monogram is shown instead).
    photo: {
      src: "assets/photo.jpg",
      alt: "Portrait of Rashmi Rekha Swain"
    },

    email: "rashmirekhaswain2000@gmail.com",

    // Path of your CV inside this folder, e.g. "assets/Rashmi-Rekha-Swain-CV.pdf".
    // ➜ ADD: put a PDF in the assets/ folder and enter its path here.
    // (Until then the CV button shows a muted “coming soon” state.)
    cv: "",

    // Scholarly and professional profiles. Empty ones are hidden.
    // ➜ ADD whichever you have: the Contact section lists every non-empty one.
    profiles: {
      linkedin: "https://www.linkedin.com/in/rashmi-rekha-swain-0321ba233",
      orcid: "",          // e.g. "https://orcid.org/0000-0000-0000-0000"
      googleScholar: "https://scholar.google.com/citations?user=Oxcko-4AAAAJ&hl=en",
      arxiv: "",          // author page URL, e.g. "https://arxiv.org/a/swain_r_1"
      dblp: "",
      mathscinet: "",
      zbmath: "",
      researchgate: "",
      github: ""
    }
  },

  /* ----- About & education --------------------------------------------- */
  about: {
    // ✎ DRAFT — each string is one paragraph. Replace with your own words.
    bio: [
      "I am a PhD researcher in the Department of Mathematics and Computing at the Indian Institute of Technology (ISM) Dhanbad. My research is in structural graph theory and graph coloring.",
      "Before moving to Dhanbad I completed an M.Sc. in Mathematics at Ravenshaw University (2022) and a B.Sc. in Mathematics at Berhampur University (2020)."
    ],

    // Optional: your supervisor(s). Hidden when empty.
    // ➜ ADD e.g. [{ name: "Prof. …", url: "https://…" }]
    supervisors: [{ name: "Dinabandhu Pradhan", url: "" }],

    // Newest first. `period` is free text. Empty `details` are hidden.
    education: [
      {
        degree: "PhD, Mathematics and Computing",
        institution: "Indian Institute of Technology (ISM) Dhanbad",
        period: "Current",             // ➜ ADD a start year, e.g. "2024 – present"
        details: [
          // ➜ ADD thesis title / area if you wish, e.g. "Thesis topic: …"
        ]
      },
      {
        degree: "M.Sc., Mathematics",
        institution: "Ravenshaw University",
        period: "2022",
        details: [
          "Graduated with 94.20%; fourth place in the Department of Mathematics.",
          "Selected for the Institute of Mathematics and Applications scholarship programme, 2020–2022."
        ]
      },
      {
        degree: "B.Sc., Mathematics",
        institution: "Berhampur University",
        period: "2020",
        details: [
          "Graduated with 89.30%; second place in the Department of Mathematics."
        ]
      }
    ]
  },

  /* ----- Research themes ------------------------------------------------
     Each theme has an `id`. A publication belongs to a theme when its
     `topics` list contains that id — the “Related papers” links under each
     theme, and the topic filters in Publications, are built automatically.
     ✎ DRAFT — the explanations below are general introductions to the topics;
     please adapt them so they reflect the specific questions you work on.   */
  research: {
    intro: "My work sits at the meeting point of structure and algorithms: understanding how the shape of a graph constrains what can be done on it.",
    themes: [
      {
        id: "kempe",
        title: "Graph colouring and Kempe connectedness",
        summary:
          "A proper colouring gives adjacent vertices different colours. A Kempe change picks two colours and swaps them along a connected piece of the graph where only those two colours appear (a Kempe chain); the result is again a proper colouring. A graph is Kempe connected when any two of its k-colourings can be linked by a sequence of such swaps, so the question is how rich the “space” of colourings really is. I am also interested in how many colours graphs from a hereditary class need, for example graphs with forbidden induced paths and cycles.",
        keywords: ["Kempe chains", "Kempe equivalence", "reconfiguration", "k-colourings", "chromatic bounds"]
      },
      {
        id: "cops",
        title: "Cops and Robbers",
        summary:
          "Cops and Robbers is a pursuit–evasion game on a graph: cops and a robber take turns moving along edges, and the cops win by catching the robber. The cop number of a graph is the fewest cops that can always win. Its value is tied closely to the structure of the graph, which makes the game a natural lens on that structure.",
        keywords: ["cop number", "pursuit–evasion", "cop-win graphs", "graph searching"]
      },
      {
        id: "structural",
        title: "Structural and algorithmic graph theory",
        summary:
          "Which structures must appear, or can be avoided, in graphs from a given family? Describing such families, for instance graphs that forbid certain induced subgraphs, often reveals when a problem becomes easy and when it stays hard, and links combinatorial structure to algorithms.",
        keywords: ["forbidden induced subgraphs", "hereditary graph classes", "graph algorithms", "combinatorics"]
      }
    ]
  },

  /* ----- Publications and preprints -------------------------------------
     ➜ ADD your papers here, one object per paper. Only list real work.
     status must be exactly one of:  "published" | "accepted" | "preprint"
     Copy a block from  examples/sample-publications.js  to see every field.
     Entries below come from your arXiv postings; add further papers as they appear. */
  publications: [
    {
      id: "gupta-pradhan-swain-2026-cop-number",
      title: "Cop number of P_k-free graphs without a claw or a fork",
      authors: ["Uttam K. Gupta", "Dinabandhu Pradhan", "Rashmi Rekha Swain"],
      venue: "arXiv:2610.20129 [math.CO]",
      year: 2026,
      status: "preprint",
      topics: ["cops", "structural"],
      links: { pdf: "https://arxiv.org/pdf/2610.20129", doi: "", arxiv: "2610.20129", code: "", slides: "" },
      // ✎ DRAFT summary based on the arXiv abstract (submitted 14 Oct 2026); reword if you like.
      abstract: "Building on earlier work of Liu and of Clow and Meger, we bound the cop number of graphs that forbid a path P_k together with a claw or a fork as induced subgraphs. We show that (P_k, claw)-free graphs have cop number at most ⌈(k−1)/2⌉, improving the previous bound, and that this drops to ⌈k/3⌉ when the graph contains a hole of length at least k−1. For (P_k, fork)-free graphs we prove a bound of ⌈2(k−1)/3⌉, and we show that (P_7, fork)-free graphs have cop number at most 3, which is tight."
    },
    {
      id: "gupta-pradhan-swain-2026-coloring",
      title: "Coloring (P_6, C_4)-free graphs with Δ − 1 colors",
      authors: ["Uttam K. Gupta", "Dinabandhu Pradhan", "Rashmi Rekha Swain"],
      venue: "arXiv:2607.12367 [math.CO]",
      year: 2026,
      status: "preprint",
      topics: ["kempe", "structural"],
      links: { pdf: "https://arxiv.org/pdf/2607.12367", doi: "", arxiv: "2607.12367", code: "", slides: "" },
      // ✎ DRAFT summary based on the arXiv abstract (submitted 14 Jul 2026); reword if you like.
      abstract: "We prove that every (P_6, C_4)-free graph G with maximum degree Δ(G) ≥ 9 and clique number ω(G) < Δ(G) can be coloured with Δ(G) − 1 colours."
    }
  ],

  /* ----- Talks, achievements, academic activities ----------------------
     Every list is optional: an empty list hides its block, and if all are
     empty the whole section disappears.  `year` may be left as "".        */
  activities: {
    invitedTalks: [
      // { title: "Talk title", venue: "Seminar / institution", year: 2026, link: "" }
    ],
    conferenceTalks: [
      // { title: "Talk title", venue: "Conference, City", year: 2026, link: "" }
    ],

    awards: [
      {
        title: "Rank holder certificate",
        issuer: "Berhampur University",
        year: "2020"                              // ➜ ADD year if you like
      },
      {
        title: "Rajya Puraskar",
        issuer: "The Bharat Scouts and Guides, Odisha State",
        year: "2015"                              // ➜ ADD year if you like
      },
      {
        title: "GATE 2023",
        issuer: "Graduate Aptitude Test in Engineering",
        year: 2023
      },
      {
        title: "IIT JAM 2021",
        issuer: "Joint Admission Test for M.Sc.",
        year: 2021
      }
    ],

    fellowships: [
      {
        title: "Institute of Mathematics and Applications scholarship programme",
        issuer: "Institute of Mathematics and Applications, BBSR, Odisha",                           // ➜ ADD awarding body wording if different
        year: "2020 – 2022"
      }
    ],

    // Courses, schools and workshops you attended.
    courses: [
      {
        // ➜ ADD the course title (e.g. "GIAN course: <title>"), the host institute and the instructor.
        title: "Global Initiative of Academic Networks (GIAN) course (Grade A)",
        where: "IIT (ISM) Dhanbad",
        year: 2025
      }
    ],

    teaching: [
  {
    title: "Data Structures using C++ (NMCC 519)",
    where: "IIT (ISM) Dhanbad",
    year: "2026–27"
  },
  {
    title: "Graph Algorithms (NMCD 305)",
    where: "IIT (ISM) Dhanbad",
    year: "2025–26"
  }
],
    service: [
      // { title: "Reviewer for …", where: "", year: "" }
    ]
  }
};
