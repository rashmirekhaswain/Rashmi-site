/* ==========================================================================
   Publications and preprints: grouped by year, filterable by status / topic /
   free text, with expandable abstracts. Data comes from `publications` in
   content/site-data.js.
   ========================================================================== */
(function () {
  "use strict";
  var ui = window.Site.ui, h = ui.h, nonEmpty = ui.nonEmpty, list = ui.list, extLink = ui.extLink;

  var STATUS = {
    published: { label: "Published", glyph: "", help: "Appeared in a journal, proceedings or book." },
    accepted:  { label: "Accepted",  glyph: "", help: "Accepted for publication; not yet in print." },
    preprint:  { label: "Preprint",  glyph: "", help: "Public manuscript that has not been peer reviewed or accepted." }
  };

  function doiUrl(v) { return /^https?:/i.test(v) ? v : "https://doi.org/" + v.replace(/^doi:\s*/i, ""); }
  function arxivUrl(v) { return /^https?:/i.test(v) ? v : "https://arxiv.org/abs/" + v.replace(/^arxiv:\s*/i, ""); }

  function authorsNode(authors, mine) {
    var wrap = h("p", { class: "pub-authors" });
    list(authors).forEach(function (a, i) {
      if (i) wrap.appendChild(document.createTextNode(i === authors.length - 1 ? " and " : ", "));
      var isMe = mine.indexOf(String(a).trim().toLowerCase()) !== -1;
      wrap.appendChild(isMe ? h("strong", { class: "me", text: a }) : document.createTextNode(a));
    });
    return wrap;
  }

  function linkRow(p) {
    var l = p.links || {}, items = [];
    if (nonEmpty(l.pdf)) items.push(extLink(l.pdf, "PDF"));
    if (nonEmpty(l.doi)) items.push(extLink(doiUrl(l.doi), "DOI"));
    if (nonEmpty(l.arxiv)) items.push(extLink(arxivUrl(l.arxiv), "arXiv"));
    if (nonEmpty(l.code)) items.push(extLink(l.code, "Code"));
    if (nonEmpty(l.slides)) items.push(extLink(l.slides, "Slides"));
    items = items.filter(Boolean);
    if (!items.length) return null;
    return h("ul", { class: "pub-links", "aria-label": "Links for this paper" }, items.map(function (a) { return h("li", null, a); }));
  }

  function entry(p, themeTitles, mine) {
    var st = STATUS[p.status];
    if (!st) console.warn("publications.js: unknown status for “" + p.title + "” — use published, accepted or preprint.");
    var badge = h("span", { class: "badge badge--" + (st ? p.status : "unknown") }, [
      h("span", { class: "badge-glyph", "aria-hidden": "true", text: st ? st.glyph : "" }),
      st ? st.label : "Status not set"
    ]);
    var topics = list(p.topics).map(function (t) { return themeTitles[t]; }).filter(Boolean);
    var abs = nonEmpty(p.abstract)
      ? h("details", { class: "pub-abstract" }, [h("summary", null, h("span", { text: "Abstract" })), h("p", { text: p.abstract })])
      : null;

    return h("article", { class: "pub", id: "pub-" + p.id, dataset: { status: p.status || "", topics: list(p.topics).join(" ") }, "aria-labelledby": "pub-" + p.id + "-t" }, [
      h("div", { class: "pub-top" }, [badge,
        h("p", { class: "pub-venue" }, [nonEmpty(p.venue) ? p.venue : "", nonEmpty(p.venue) && p.year ? ", " : "", p.year ? String(p.year) : ""])
      ]),
      h("h4", { class: "pub-title", id: "pub-" + p.id + "-t", text: p.title }),
      authorsNode(p.authors, mine),
      topics.length ? h("ul", { class: "pub-topics", "aria-label": "Topics" }, topics.map(function (t) { return h("li", { text: t }); })) : null,
      linkRow(p),
      abs
    ]);
  }

  function render(data, mount) {
    var pubs = list(data.publications).filter(function (p) { return p && nonEmpty(p.title); });
    var themeTitles = {};
    list(data.research.themes).forEach(function (t) { themeTitles[t.id] = t.title; });
    var mine = [data.person.name].concat(list(data.person.nameVariants)).map(function (s) { return s.trim().toLowerCase(); });

    var wrap = h("div", { class: "wrap" });
    wrap.appendChild(ui.sectionHeading("publications-title", "Publications", "Papers and preprints",
      pubs.length ? "Grouped by year. Each entry states clearly whether it is published, accepted or a preprint." : null));
    mount.appendChild(wrap);

    if (!pubs.length) {
      var profile = data.person.profiles || {};
      var where = nonEmpty(profile.googleScholar) ? extLink(profile.googleScholar, "Google Scholar")
                : nonEmpty(profile.arxiv) ? extLink(profile.arxiv, "arXiv") : null;
      wrap.appendChild(h("div", { class: "empty" }, [
        h("p", { class: "empty-title", text: "No papers are listed yet." }),
        h("p", null, ["Publications and preprints will appear here, with links to the PDF, DOI, arXiv and code, as soon as they are available."
          + (where ? " Meanwhile, see " : ""), where, where ? "." : ""])
      ]));
      return;
    }

    /* --- newest first, then group by year ------------------------------ */
    pubs.sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
    var years = [];
    pubs.forEach(function (p) { var y = p.year || "Undated"; if (years.indexOf(y) === -1) years.push(y); });

    /* --- controls ------------------------------------------------------- */
    var state = { status: "all", topic: "all", q: "" };
    var usedStatuses = Object.keys(STATUS).filter(function (s) { return pubs.some(function (p) { return p.status === s; }); });
    var usedTopics = list(data.research.themes).filter(function (t) { return pubs.some(function (p) { return list(p.topics).indexOf(t.id) !== -1; }); });

    function chip(group, value, label, count) {
      var b = h("button", { type: "button", class: "chip-btn", "aria-pressed": value === "all" ? "true" : "false", dataset: { group: group, value: value } },
        [label, h("span", { class: "count", text: " " + count })]);
      return b;
    }
    var statusBar = usedStatuses.length > 1 ? h("div", { class: "filter-group", role: "group", "aria-label": "Filter by status" },
      [chip("status", "all", "All", pubs.length)].concat(usedStatuses.map(function (s) {
        return chip("status", s, STATUS[s].label, pubs.filter(function (p) { return p.status === s; }).length);
      }))) : null;
    var topicBar = usedTopics.length > 1 ? h("div", { class: "filter-group", role: "group", "aria-label": "Filter by topic" },
      [chip("topic", "all", "All topics", pubs.length)].concat(usedTopics.map(function (t) {
        return chip("topic", t.id, t.title, pubs.filter(function (p) { return list(p.topics).indexOf(t.id) !== -1; }).length);
      }))) : null;

    var search = h("input", { type: "search", id: "pub-search", class: "search", placeholder: "Search titles, authors, abstracts…", autocomplete: "off" });
    var status = h("p", { class: "result-count", role: "status", "aria-live": "polite" });
    var clear = h("button", { type: "button", class: "link-btn", hidden: "" }, "Clear filters");

    var legend = h("ul", { class: "status-key" }, usedStatuses.map(function (s) {
      return h("li", null, [h("span", { class: "badge badge--" + s }, [h("span", { class: "badge-glyph", "aria-hidden": "true", text: STATUS[s].glyph }), STATUS[s].label]), " " + STATUS[s].help]);
    }));

    wrap.appendChild(h("div", { class: "pub-controls" }, [
      h("div", { class: "search-wrap" }, [h("label", { for: "pub-search", class: "sr-only", text: "Search publications" }), search]),
      statusBar, topicBar,
      h("div", { class: "controls-foot" }, [status, clear])
    ]));
    wrap.appendChild(legend);

    /* --- list ----------------------------------------------------------- */
    var groups = h("div", { class: "pub-groups" });
    years.forEach(function (y) {
      var sec = h("section", { class: "year-group", dataset: { year: y }, "aria-labelledby": "year-" + y }, [
        h("h3", { class: "year", id: "year-" + y, text: String(y) }),
        h("div", { class: "year-list" }, pubs.filter(function (p) { return (p.year || "Undated") === y; }).map(function (p) { return entry(p, themeTitles, mine); }))
      ]);
      groups.appendChild(sec);
    });
    var none = h("p", { class: "empty empty--inline", hidden: "" }, "No entries match these filters.");
    wrap.appendChild(groups); wrap.appendChild(none);

    /* --- filtering ------------------------------------------------------ */
    var haystack = {};
    pubs.forEach(function (p) {
      haystack[p.id] = [p.title, list(p.authors).join(" "), p.venue, p.abstract, list(p.topics).map(function (t) { return themeTitles[t]; }).join(" ")].join(" ").toLowerCase();
    });

    function apply() {
      var q = state.q.trim().toLowerCase(), shown = 0;
      pubs.forEach(function (p) {
        var el = document.getElementById("pub-" + p.id);
        var ok = (state.status === "all" || p.status === state.status)
              && (state.topic === "all" || list(p.topics).indexOf(state.topic) !== -1)
              && (!q || q.split(/\s+/).every(function (w) { return haystack[p.id].indexOf(w) !== -1; }));
        el.hidden = !ok; if (ok) shown++;
      });
      [].forEach.call(groups.children, function (g) {
        g.hidden = !g.querySelector(".pub:not([hidden])");
      });
      var filtered = state.status !== "all" || state.topic !== "all" || q !== "";
      status.textContent = filtered ? (shown + " of " + pubs.length + (pubs.length === 1 ? " entry" : " entries")) : (pubs.length + (pubs.length === 1 ? " entry" : " entries"));
      clear.hidden = !filtered;
      none.hidden = shown !== 0;
      [].forEach.call(wrap.querySelectorAll(".chip-btn"), function (b) {
        b.setAttribute("aria-pressed", String(state[b.dataset.group] === b.dataset.value));
      });
    }
    wrap.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest(".chip-btn");
      if (!b) return;
      state[b.dataset.group] = b.dataset.value; apply();
    });
    search.addEventListener("input", function () { state.q = search.value; apply(); });
    clear.addEventListener("click", function () { state = { status: "all", topic: "all", q: "" }; search.value = ""; apply(); search.focus(); });
    apply();
  }

  /* Jump to an entry from the “Related papers” links, even if filtered out. */
  function goTo(id) {
    var el = document.getElementById("pub-" + id);
    if (!el) return;
    if (el.hidden) { var c = document.querySelector(".pub-controls .link-btn"); if (c) c.click(); }
    el.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    var s = el.querySelector("a, summary"); if (s) s.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-goto]");
    if (!a) return;
    ev.preventDefault(); history.replaceState(null, "", "#pub-" + a.dataset.goto); goTo(a.dataset.goto);
  });

  window.Site.publications = { render: render, goTo: goTo };
})();
