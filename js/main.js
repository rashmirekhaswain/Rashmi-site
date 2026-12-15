/* Render the current page from content/site-data.js. */
(function () {
  "use strict";

  function redirectFromHome(demo) {
    var hash = location.hash;
    var section = /^#(about|research|publications|activities|contact)(?:-title)?$/.exec(hash);
    var destination = section ? section[1] : null;

    if (/^#theme-/.test(hash)) destination = "research";
    if (/^#(?:pub|year)-/.test(hash) || (demo && !destination)) destination = "publications";
    if (!destination) return false;

    location.replace(destination + ".html" + location.search + (section ? "" : hash));
    return true;
  }

  function start() {
    var data = window.SITE_DATA;
    if (!data) { console.error("content/site-data.js did not load."); return; }

    var section = document.querySelector("main > section");
    var demo = new URLSearchParams(location.search).has("demo");
    if (section.id === "intro" && redirectFromHome(demo)) return;
    if (section.id !== "publications" || !demo) {
      render(data, section);
      return;
    }

    var script = document.createElement("script");
    script.src = "examples/sample-publications.js";
    script.onload = function () {
      if (window.SAMPLE_PUBLICATIONS) {
        data.publications = window.SAMPLE_PUBLICATIONS;
        var banner = window.Site.ui.h("div", {
          class: "demo-banner",
          role: "note",
          text: "Sample publications for the layout preview. Remove ?demo from the address to see the real list."
        });
        document.body.prepend(banner);
      }
      render(data, section);
    };
    script.onerror = function () { render(data, section); };
    document.head.appendChild(script);
  }

  function render(data, section) {
    var S = window.Site, ui = S.ui;
    var brand = document.querySelector('[data-bind="brand"]');
    brand.textContent = data.person.name;

    var nav = document.querySelector("#site-nav .nav-list");
    nav.querySelector('[data-page="research"]').hidden = !ui.list(data.research.themes).length;
    nav.querySelector('[data-page="activities"]').hidden = !ui.activityBlocks(data).length;
    if (ui.nonEmpty(data.person.cv)) {
      nav.appendChild(ui.h("li", null, ui.h("a", {
        class: "nav-cv", href: data.person.cv, download: "", text: "CV"
      })));
    }

    if (section.id === "publications") {
      S.publications.render(data, section);
    } else {
      var components = {
        intro: ui.Hero,
        about: ui.About,
        research: ui.Research,
        activities: ui.Activities,
        contact: ui.Contact
      };
      section.appendChild(components[section.id](data));
    }

    if (section.id === "intro") S.graph.mount(document.getElementById("graph-mount"));

    var footer = document.getElementById("footer");
    ui.Footer(data).forEach(function (node) { if (node) footer.appendChild(node); });

    function jumpToFragment() {
      var target = document.getElementById(location.hash.slice(1));
      if (!target || !section.contains(target) || target === section) return;
      if (section.id === "publications" && target.classList.contains("pub")) {
        S.publications.goTo(target.id.slice(4));
      } else {
        target.scrollIntoView();
      }
    }

    requestAnimationFrame(jumpToFragment);
    window.addEventListener("hashchange", jumpToFragment);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
