window.SITE_DATA = {
  site: {
    url: "https://rashmirekhaswain.github.io/Rashmi-site/",
    lastUpdated: "December 2026"
  },

  person: {
    name: "Rashmi Rekha Swain",

    nameVariants: [
      "R. R. Swain",
      "Rashmi R. Swain",
      "Swain, R. R.",
      "Swain, Rashmi Rekha"
    ],

    position: "PhD researcher",
    department: "Department of Mathematics and Computing",
    institution: "Indian Institute of Technology (ISM) Dhanbad",
    institutionShort: "IIT (ISM) Dhanbad",
    institutionUrl: "https://www.iitism.ac.in/",
    location: "Dhanbad, Jharkhand, India",

    intro:
      "Hey, it's Rashmi! I work in structural graph theory and study different variants of graph coloring. So far, my research has focused on graph classes defined by forbidden induced subgraphs. It’s exciting to see how forbidding small configurations in a graph can influence it's other parameters. When can we turn one graph colouring into another through local colour swaps? How many cops does it take to catch a robber on a graph? I study how the patterns a graph contains or avoids shape the answers.",

    photo: {
      src: "assets/og-image.jpeg",
      alt: "Portrait of Rashmi Rekha Swain"
    },

    email: "rashmirekhaswain2000@gmail.com",

    // Add the path to your CV when it is available.
    cv: "",

    profiles: {
      linkedin: "https://www.linkedin.com/in/rashmi-rekha-swain-0321ba233",
      orcid: "",
      googleScholar: "https://scholar.google.com/citations?user=Oxcko-4AAAAJ&hl=en",
      arxiv: "",
      dblp: "",
      mathscinet: "",
      zbmath: "",
      researchgate: "",
      github: ""
    }
  },

  about: {
    bio: [
      "I am a PhD researcher in the Department of Mathematics and Computing at the Indian Institute of Technology (ISM) Dhanbad. My research is in structural graph theory and graph coloring.",
      "Before moving to Dhanbad I completed an M.Sc. in Mathematics at Ravenshaw University (2022) and a B.Sc. in Mathematics at Berhampur University (2020)."
    ],

    supervisors: [
      {
        name: "Dinabandhu Pradhan",
        url: ""
      }
    ],

    education: [
      {
        degree: "PhD, Mathematics and Computing",
        institution: "Indian Institute of Technology (ISM) Dhanbad",
        period: "Current",
        details: []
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

  research: {
    intro:
      "My work sits at the meeting point of structure and algorithms: understanding how the shape of a graph constrains what can be done on it.",

    themes: [
      {
        id: "kempe",
        title: "Graph colouring and Kempe connectedness",
        summary:
          "A proper colouring gives adjacent vertices different colours. A Kempe change picks two colours and swaps them along a connected piece of the graph where only those two colours appear (a Kempe chain); the result is again a proper colouring. A graph is Kempe connected when any two of its k-colourings can be linked by a sequence of such swaps, so the question is how rich the “space” of colourings really is. I am also interested in how many colours graphs from a hereditary class need, for example graphs with forbidden induced paths and cycles.",
        keywords: [
          "Kempe chains",
          "Kempe equivalence",
          "reconfiguration",
          "k-colourings",
          "chromatic bounds"
        ]
      },
      {
        id: "cops",
        title: "Cops and Robbers",
        summary:
          "Cops and Robbers is a pursuit–evasion game on a graph: cops and a robber take turns moving along edges, and the cops win by catching the robber. The cop number of a graph is the fewest cops that can always win. Its value is tied closely to the structure of the graph, which makes the game a natural lens on that structure.",
        keywords: [
          "cop number",
          "pursuit–evasion",
          "cop-win graphs",
          "graph searching"
        ]
      },
      {
        id: "structural",
        title: "Structural and algorithmic graph theory",
        summary:
          "Which structures must appear, or can be avoided, in graphs from a given family? Describing such families, for instance graphs that forbid certain induced subgraphs, often reveals when a problem becomes easy and when it stays hard, and links combinatorial structure to algorithms.",
        keywords: [
          "forbidden induced subgraphs",
          "hereditary graph classes",
          "graph algorithms",
          "combinatorics"
        ]
      }
    ]
  },

  publications: [
    {
      id: "gupta-pradhan-swain-2026-cop-number",
      title: "Cop number of P_k-free graphs without a claw or a fork",
      authors: [
        "Uttam K. Gupta",
        "Dinabandhu Pradhan",
        "Rashmi Rekha Swain"
      ],
      venue: "arXiv:2610.20129 [math.CO]",
      year: 2026,
      status: "preprint",
      topics: ["cops", "structural"],
      links: {
        pdf: "https://arxiv.org/pdf/2610.20129",
        doi: "",
        arxiv: "2610.20129",
        code: "",
        slides: ""
      },
      abstract:
        "Building on earlier work of Liu and of Clow and Meger, we bound the cop number of graphs that forbid a path P_k together with a claw or a fork as induced subgraphs. We show that (P_k, claw)-free graphs have cop number at most ⌈(k−1)/2⌉, improving the previous bound, and that this drops to ⌈k/3⌉ when the graph contains a hole of length at least k−1. For (P_k, fork)-free graphs we prove a bound of ⌈2(k−1)/3⌉, and we show that (P_7, fork)-free graphs have cop number at most 3, which is tight."
    },
    {
      id: "gupta-pradhan-swain-2026-coloring",
      title: "Coloring (P_6, C_4)-free graphs with Δ − 1 colors",
      authors: [
        "Uttam K. Gupta",
        "Dinabandhu Pradhan",
        "Rashmi Rekha Swain"
      ],
      venue: "arXiv:2607.12367 [math.CO]",
      year: 2026,
      status: "preprint",
      topics: ["kempe", "structural"],
      links: {
        pdf: "https://arxiv.org/pdf/2607.12367",
        doi: "",
        arxiv: "2607.12367",
        code: "",
        slides: ""
      },
      abstract:
        "We prove that every (P_6, C_4)-free graph G with maximum degree Δ(G) ≥ 9 and clique number ω(G) < Δ(G) can be coloured with Δ(G) − 1 colours."
    }
  ],

  activities: {
    invitedTalks: [],

    conferenceTalks: [],

    awards: [
      {
        title: "Rank holder certificate",
        issuer: "Berhampur University",
        year: "2020"
      },
      {
        title: "Rajya Puraskar",
        issuer: "The Bharat Scouts and Guides, Odisha State",
        year: "2015"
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
        issuer: "Institute of Mathematics and Applications, BBSR, Odisha",
        year: "2020 – 2022"
      }
    ],

    courses: [
      {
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

    service: []
  }
};
