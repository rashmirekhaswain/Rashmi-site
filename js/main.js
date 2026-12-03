/* Page assembly: reads window.SITE_DATA, renders each section, wires up navigation. */
(function () {
  "use strict";

  function start() {
    var data = window.SITE_DATA, S = window.Site, ui = S.ui;
    if (!data) { console.error("content/site-data.js did not load."); return; }

    /* Optional preview: index.html?demo loads examples/sample-publications.js so you can
       see how a full publication list looks. Sample entries are clearly labelled as fake. */
    var demo = /[?&]demo\b/.test(location.search);
    if (demo) {
      var s = document.createElement("script");
      s.src = "examples/sample-publications.js";
      s.onload = function () {
        if (window.SAMPLE_PUBLICATIONS) {
          data.publications = window.SAMPLE_PUBLICATIONS;
          var b = document.createElement("div");
          b.className = "demo-banner"; b.setAttribute("role", "note");
          b.textContent = "Layout preview: the publications shown below are placeholder samples, not real papers. Remove ?demo from the address to see your actual content.";
          document.body.insertBefore(b, document.body.firstChild);
        }
        build(data, S, ui);
      };
      s.onerror = function () { build(data, S, ui); };
      document.head.appendChild(s);
    } else {
      build(data, S, ui);
    }
  }

  function build(data, S, ui) {
    var $ = function (id) { return document.getElementById(id); };
    var hasActs = ui.activityBlocks(data).length > 0;
    var present = {
      about: true, research: ui.list(data.research.themes).length > 0,
      publications: true, activities: hasActs, contact: true
    };

    document.title = data.person.name + " — Graph theory · " + data.person.institutionShort;
    var brand = document.querySelector('[data-bind="brand"]'); if (brand) brand.textContent = data.person.name;

    var nav = $("site-nav");
    nav.appendChild(ui.Nav(data, present));

    $("intro").appendChild(ui.Hero(data));
    $("about").appendChild(ui.About(data));

    if (present.research) $("research").appendChild(ui.Research(data)); else $("research").remove();
    S.publications.render(data, $("publications"));
    if (hasActs) $("activities").appendChild(ui.Activities(data)); else $("activities").remove();
    $("contact").appendChild(ui.Contact(data));

    var f = $("footer"); ui.Footer(data).forEach(function (n) { if (n) f.appendChild(n); });

    S.graph.mount($("graph-mount"));
    trackActiveSection(nav);

    if (/^#pub-/.test(location.hash)) setTimeout(function () { S.publications.goTo(location.hash.slice(5)); }, 50);
  }

  /* Mark the nav link of the section being read (aria-current), lightweight. */
  function trackActiveSection(nav) {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    [].forEach.call(nav.querySelectorAll("a[data-section]"), function (a) { links[a.dataset.section] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
        var a = links[e.target.id]; if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    Object.keys(links).forEach(function (k) { var s = document.getElementById(k); if (s) io.observe(s); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
