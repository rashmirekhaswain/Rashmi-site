/* ==========================================================================
   Reusable components.
   Each function takes data from content/site-data.js and returns DOM nodes.
   Text is always inserted with textContent, never as HTML, so content can
   never break the page. Everything is exposed on window.Site.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- tiny DOM helper ------------------------------------------- */
  function h(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "dataset") Object.keys(v).forEach(function (d) { node.dataset[d] = v[d]; });
        else if (k.slice(0, 2) === "on" && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    [].concat(children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function nonEmpty(v) { return v !== undefined && v !== null && String(v).trim() !== ""; }
  function list(v) { return Array.isArray(v) ? v : []; }
  function isSafeUrl(u) { return /^(https?:\/\/|mailto:|assets\/|\.\/|#|\/)/i.test(String(u).trim()); }

  function extLink(href, label, cls) {
    if (!nonEmpty(href) || !isSafeUrl(href)) return null;
    var external = /^https?:/i.test(href);
    return h("a", {
      href: href, class: cls || null,
      target: external ? "_blank" : null,
      rel: external ? "noopener noreferrer" : null
    }, [label].concat(external ? [h("span", { class: "sr-only", text: " (opens in a new tab)" })] : []));
  }

  function sectionHeading(id, eyebrow, title, intro) {
    return h("header", { class: "section-head" }, [
      h("p", { class: "eyebrow", text: eyebrow }),
      h("h2", { id: id, text: title }),
      nonEmpty(intro) ? h("p", { class: "section-intro", text: intro }) : null
    ]);
  }

  var PROFILE_LABELS = {
    linkedin: "LinkedIn", orcid: "ORCID", googleScholar: "Google Scholar", arxiv: "arXiv",
    dblp: "dblp", mathscinet: "MathSciNet", zbmath: "zbMATH Open", researchgate: "ResearchGate", github: "GitHub"
  };

  /* ---------- Navigation ------------------------------------------------ */
  function Nav(data, present) {
    var items = [
      ["about", "About"], ["research", "Research"], ["publications", "Publications"],
      ["activities", "Activities"], ["contact", "Contact"]
    ].filter(function (i) { return present[i[0]]; });
    var frag = document.createDocumentFragment();
    var ul = h("ul", { class: "nav-list" }, items.map(function (i) {
      return h("li", null, h("a", { href: "#" + i[0], dataset: { section: i[0] }, text: i[1] }));
    }));
    if (nonEmpty(data.person.cv)) {
      ul.appendChild(h("li", null, h("a", { class: "nav-cv", href: data.person.cv, download: "", text: "CV" })));
    }
    frag.appendChild(ul);
    return frag;
  }

  /* ---------- Hero ------------------------------------------------------ */
  function Hero(data) {
    var p = data.person;
    var initials = p.name.split(/\s+/).map(function (w) { return w[0]; }).filter(Boolean);
    initials = (initials[0] || "") + (initials.length > 1 ? initials[initials.length - 1] : "");

    var portrait = nonEmpty(p.photo && p.photo.src)
      ? h("figure", { class: "portrait" }, h("img", { src: p.photo.src, alt: p.photo.alt || ("Portrait of " + p.name), width: 480, height: 480, decoding: "async", fetchpriority: "high" }))
      : h("div", { class: "portrait portrait--monogram", "aria-hidden": "true", text: initials });

    var cvLink = nonEmpty(p.cv)
      ? h("a", { class: "btn btn--ghost", href: p.cv, download: "" }, [h("span", { text: "Download CV" }), h("span", { class: "sr-only", text: " (PDF)" })])
      : h("span", { class: "btn btn--ghost is-disabled", "aria-disabled": "true", title: "The CV file has not been added yet" }, "CV · coming soon");

    var interestTags = list(data.research.themes).map(function (t) { return h("li", { text: t.title }); });

    var text = h("div", { class: "hero-text" }, [
      h("div", { class: "identity" }, [
        portrait,
        h("p", { class: "eyebrow", text: p.position + " · Graph theory" })
      ]),
      h("h1", { id: "hero-title", text: p.name }),
      h("p", { class: "affil" }, [
        p.department + ", ",
        nonEmpty(p.institutionUrl) ? extLink(p.institutionUrl, p.institution) : p.institution
      ]),
      nonEmpty(p.intro) ? h("p", { class: "lede", text: p.intro }) : null,
      interestTags.length ? h("ul", { class: "chips", "aria-label": "Research areas" }, interestTags) : null,
      h("div", { class: "cta" }, [
        h("a", { class: "btn btn--primary", href: "#publications", text: "Publications" }),
        cvLink,
        h("a", { class: "btn btn--ghost", href: "#contact", text: "Contact" })
      ])
    ]);

    var graphBox = h("div", { class: "hero-graph", id: "graph-mount" });
    return h("div", { class: "wrap hero-grid" }, [text, graphBox]);
  }

  /* ---------- About & education ----------------------------------------- */
  function About(data) {
    var a = data.about;
    var bio = list(a.bio).filter(nonEmpty).map(function (t) { return h("p", { text: t }); });
    var sup = list(a.supervisors).filter(function (s) { return nonEmpty(s.name); });
    var supNode = sup.length ? h("p", { class: "supervisors" }, [
      h("strong", { text: sup.length > 1 ? "Supervisors: " : "Supervisor: " })
    ].concat(sup.map(function (s, i) {
      return h("span", null, [i ? ", " : "", nonEmpty(s.url) ? extLink(s.url, s.name) : s.name]);
    }))) : null;

    var edu = list(a.education).map(function (e) {
      var details = list(e.details).filter(nonEmpty);
      return h("li", { class: "tl-item" }, [
        h("p", { class: "tl-when", text: e.period || "" }),
        h("div", { class: "tl-body" }, [
          h("h4", { text: e.degree }),
          h("p", { class: "tl-where", text: e.institution }),
          details.length ? h("ul", { class: "tl-details" }, details.map(function (d) { return h("li", { text: d }); })) : null
        ])
      ]);
    });

    return h("div", { class: "wrap" }, [
      sectionHeading("about-title", "About", "Background and education"),
      h("div", { class: "about-grid" }, [
        h("div", { class: "prose" }, bio.concat([supNode])),
        edu.length ? h("div", { class: "education" }, [
          h("h3", { class: "mini-title", text: "Education" }),
          h("ol", { class: "timeline" }, edu)
        ]) : null
      ])
    ]);
  }

  /* ---------- Research -------------------------------------------------- */
  function Research(data) {
    var pubs = list(data.publications);
    var cards = list(data.research.themes).map(function (t) {
      var related = pubs.filter(function (p) { return list(p.topics).indexOf(t.id) !== -1; })
        .sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
      return h("article", { class: "theme", id: "theme-" + t.id }, [
        h("h3", { text: t.title }),
        h("p", { text: t.summary }),
        list(t.keywords).length ? h("ul", { class: "keywords", "aria-label": "Keywords" }, t.keywords.map(function (k) { return h("li", { text: k }); })) : null,
        related.length ? h("div", { class: "theme-papers" }, [
          h("h4", { text: "Related papers" }),
          h("ul", null, related.map(function (p) {
            return h("li", null, h("a", { href: "#pub-" + p.id, dataset: { goto: p.id }, text: p.title }));
          }))
        ]) : null
      ]);
    });
    return h("div", { class: "wrap" }, [
      sectionHeading("research-title", "Research", "Themes", data.research.intro),
      h("div", { class: "themes" }, cards)
    ]);
  }

  /* ---------- Activities ------------------------------------------------- */
  var ACT_BLOCKS = [
    { key: "invitedTalks", title: "Invited talks", sub: "venue" },
    { key: "conferenceTalks", title: "Conference presentations", sub: "venue" },
    { key: "awards", title: "Awards and honours", sub: "issuer" },
    { key: "fellowships", title: "Fellowships and scholarships", sub: "issuer" },
    { key: "teaching", title: "Teaching", sub: "where" },
    { key: "service", title: "Academic service", sub: "where" }
  ];

  function activityBlocks(data) {
    return ACT_BLOCKS.filter(function (b) { return list(data.activities[b.key]).length > 0; });
  }

  function Activities(data) {
    var blocks = activityBlocks(data).map(function (b) {
      var anyYear = data.activities[b.key].some(function (it) { return nonEmpty(it.year); });
      var items = data.activities[b.key].map(function (it) {
        var title = nonEmpty(it.link) ? extLink(it.link, it.title) : it.title;
        return h("li", { class: "act-item" }, [
          h("span", { class: "act-year", text: nonEmpty(it.year) ? String(it.year) : "" }),
          h("div", null, [
            h("p", { class: "act-title" }, title),
            nonEmpty(it[b.sub]) ? h("p", { class: "act-sub", text: it[b.sub] }) : null
          ])
        ]);
      });
      return h("article", { class: "act-block" + (anyYear ? " has-years" : "") }, [h("h3", { text: b.title }), h("ul", { class: "act-list" }, items)]);
    });
    return h("div", { class: "wrap" }, [
      sectionHeading("activities-title", "Activities", "Talks, honours and academic life"),
      h("div", { class: "act-grid" }, blocks)
    ]);
  }

  /* ---------- Contact --------------------------------------------------- */
  function Contact(data) {
    var p = data.person;
    var profiles = Object.keys(p.profiles || {}).filter(function (k) { return nonEmpty(p.profiles[k]); })
      .map(function (k) {
        return h("li", null, extLink(p.profiles[k], PROFILE_LABELS[k] || k));
      });
    return h("div", { class: "wrap" }, [
      sectionHeading("contact-title", "Contact", "Get in touch", "I am glad to hear from fellow researchers, prospective collaborators and anyone curious about graph theory."),
      h("div", { class: "contact-grid" }, [
        h("div", null, [
          h("h3", { class: "mini-title", text: "Email" }),
          h("p", { class: "contact-email" }, h("a", { href: "mailto:" + p.email, text: p.email })),
          h("h3", { class: "mini-title", text: "Affiliation" }),
          h("address", { class: "affil-block" }, [
            h("span", { text: p.position }), h("br"),
            h("span", { text: p.department }), h("br"),
            h("span", { text: p.institution }), h("br"),
            h("span", { text: p.location })
          ])
        ]),
        profiles.length ? h("div", null, [
          h("h3", { class: "mini-title", text: "Profiles" }),
          h("ul", { class: "profile-links" }, profiles)
        ]) : null
      ])
    ]);
  }

  /* ---------- Footer ---------------------------------------------------- */
  function Footer(data) {
    var year = new Date().getFullYear();
    return [
      h("p", { text: "© " + year + " " + data.person.name }),
      nonEmpty(data.site.lastUpdated) ? h("p", { text: "Last updated " + data.site.lastUpdated }) : null,
      h("p", null, h("a", { href: "#top", text: "Back to top ↑" }))
    ];
  }

  window.Site = window.Site || {};
  window.Site.ui = {
    h: h, nonEmpty: nonEmpty, list: list, extLink: extLink, sectionHeading: sectionHeading,
    Nav: Nav, Hero: Hero, About: About, Research: Research, Activities: Activities,
    Contact: Contact, Footer: Footer, activityBlocks: activityBlocks
  };
})();
