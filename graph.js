/* ==========================================================================
   Hero graph: a small, properly 3-coloured graph that demonstrates a Kempe
   chain, the object at the heart of “Kempe connectedness”.

   • Hover (or touch) a vertex  → its Kempe chain is highlighted: the connected
     set of vertices that use only that vertex's colour and one other colour.
   • Click / tap a vertex       → the two colours are swapped along the chain
     (a Kempe change). The colouring is always still proper.
   • “Try a Kempe swap” button  → the same, for keyboard and screen-reader users.
   • Vertices lean very slightly toward the pointer. With prefers-reduced-motion
     there is no movement and no transition; the highlight still works.
   ========================================================================== */
(function () {
  "use strict";
  var SVGNS = "http://www.w3.org/2000/svg";
  var W = 440, H = 400;

  // vertex positions, edges, and an initial proper 3-colouring
  var POS = [[70,190],[130,90],[230,60],[330,95],[385,190],[340,290],[240,335],[130,300],[160,190],[250,160],[300,225],[200,260]];
  var EDGES = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[1,8],[1,9],[2,9],[4,10],[5,10],[5,11],[7,11],[8,9],[9,10],[10,11]];
  var START = [0,1,2,0,1,0,1,2,2,0,2,1];
  var COLOUR_NAMES = ["teal", "copper", "ink"];

  var N = POS.length;
  var adj = POS.map(function () { return []; });
  EDGES.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });

  function isProper(col) { return EDGES.every(function (e) { return col[e[0]] !== col[e[1]]; }); }

  // connected component of v in the subgraph induced by colours c1 and c2
  function chainOf(col, v, c2) {
    var c1 = col[v], seen = {}, stack = [v], out = [];
    seen[v] = true;
    while (stack.length) {
      var u = stack.pop(); out.push(u);
      adj[u].forEach(function (w) {
        if (!seen[w] && (col[w] === c1 || col[w] === c2)) { seen[w] = true; stack.push(w); }
      });
    }
    return out;
  }

  // Of the two possible partner colours, prefer a chain with at least two vertices,
  // and among those the shorter one, so a swap is visible but not a mere renaming.
  function bestChain(col, v) {
    var options = [0, 1, 2].filter(function (c) { return c !== col[v]; }).map(function (c2) {
      return { c2: c2, verts: chainOf(col, v, c2) };
    });
    options.sort(function (a, b) {
      var ga = a.verts.length >= 2 ? 0 : 1, gb = b.verts.length >= 2 ? 0 : 1;
      return ga - gb || a.verts.length - b.verts.length;
    });
    return options[0];
  }

  function svg(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function mount(container) {
    if (!container) return;
    var col = START.slice();
    if (!isProper(col)) { console.warn("graph.js: starting colouring is not proper"); return; }

    var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    var reduced = mq.matches;
    var onMq = function (e) { reduced = e.matches; if (reduced) { cur = POS.map(function (p) { return p.slice(); }); paint(); } };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq);

    /* --- build DOM ------------------------------------------------------ */
    var fig = document.createElement("figure");
    fig.className = "graph-figure";

    var root = svg("svg", {
      viewBox: "0 0 " + W + " " + H, class: "graph", role: "img",
      "aria-label": "A small graph with twelve vertices coloured teal, copper and ink so that adjacent vertices never share a colour. Hovering over a vertex highlights its Kempe chain; clicking swaps the two colours along that chain."
    });

    var gEdges = svg("g", { class: "g-edges" });
    var gNodes = svg("g", { class: "g-nodes" });
    var edgeEls = EDGES.map(function (e) {
      var l = svg("line", { class: "g-edge" });
      gEdges.appendChild(l); return l;
    });
    var nodeEls = POS.map(function (p, i) {
      var g = svg("g", { class: "g-node" });
      g.appendChild(svg("circle", { class: "g-halo", r: 15 }));
      g.appendChild(svg("circle", { class: "g-dot", r: 9 }));
      g.appendChild(svg("circle", { class: "g-mark", r: 3 }));
      gNodes.appendChild(g); return g;
    });
    root.appendChild(gEdges); root.appendChild(gNodes);

    var legend = document.createElement("ul");
    legend.className = "graph-legend";
    legend.setAttribute("aria-hidden", "true");
    COLOUR_NAMES.forEach(function (name, i) {
      var li = document.createElement("li");
      var sw = document.createElement("span"); sw.className = "swatch swatch--" + i;
      li.appendChild(sw); li.appendChild(document.createTextNode(name));
      legend.appendChild(li);
    });

    var cap = document.createElement("figcaption");
    cap.className = "graph-caption";
    cap.innerHTML = "";
    var capText = document.createElement("p");
    capText.textContent = "A properly 3-coloured graph. Hover over a vertex to see its Kempe chain; click to swap the two colours along it. The colouring stays proper.";
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "btn btn--small btn--ghost"; btn.textContent = "Try a Kempe swap";
    var live = document.createElement("p");
    live.className = "sr-only"; live.setAttribute("aria-live", "polite");
    var row = document.createElement("div"); row.className = "graph-actions";
    row.appendChild(btn); row.appendChild(legend);
    cap.appendChild(capText); cap.appendChild(row); cap.appendChild(live);

    fig.appendChild(root); fig.appendChild(cap);
    container.appendChild(fig);

    /* --- state ---------------------------------------------------------- */
    var cur = POS.map(function (p) { return p.slice(); });
    var pointer = null, raf = 0, hover = -1, timers = [];

    function paint() {
      EDGES.forEach(function (e, i) {
        var a = cur[e[0]], b = cur[e[1]], l = edgeEls[i];
        l.setAttribute("x1", a[0].toFixed(1)); l.setAttribute("y1", a[1].toFixed(1));
        l.setAttribute("x2", b[0].toFixed(1)); l.setAttribute("y2", b[1].toFixed(1));
      });
      nodeEls.forEach(function (g, i) {
        g.setAttribute("transform", "translate(" + cur[i][0].toFixed(1) + " " + cur[i][1].toFixed(1) + ")");
      });
    }
    function paintColours() {
      nodeEls.forEach(function (g, i) { g.setAttribute("data-c", col[i]); });
    }

    function highlight(v) {
      clearHighlight();
      if (v < 0) return;
      var ch = bestChain(col, v);
      var inChain = {};
      ch.verts.forEach(function (u) { inChain[u] = true; nodeEls[u].classList.add("is-chain"); });
      EDGES.forEach(function (e, i) { if (inChain[e[0]] && inChain[e[1]]) edgeEls[i].classList.add("is-chain"); });
      root.classList.add("has-chain");
      return ch;
    }
    function clearHighlight() {
      root.classList.remove("has-chain");
      nodeEls.forEach(function (g) { g.classList.remove("is-chain"); });
      edgeEls.forEach(function (l) { l.classList.remove("is-chain"); });
    }

    function swap(v) {
      var ch = bestChain(col, v), c1 = col[v], c2 = ch.c2;
      ch.verts.forEach(function (u) { col[u] = (col[u] === c1) ? c2 : c1; });
      if (!isProper(col)) { // cannot happen for a Kempe change; guard anyway
        ch.verts.forEach(function (u) { col[u] = (col[u] === c1) ? c2 : c1; });
        return null;
      }
      paintColours();
      return { c1: c1, c2: c2, size: ch.verts.length };
    }
    function announce(r) {
      if (!r) return;
      live.textContent = "Swapped " + COLOUR_NAMES[r.c1] + " and " + COLOUR_NAMES[r.c2] + " along a chain of " + r.size + (r.size === 1 ? " vertex." : " vertices.");
    }
    function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); }
    function cancelTimers() { timers.forEach(clearTimeout); timers = []; }

    /* --- pointer interaction ------------------------------------------- */
    function toSvg(ev) {
      var r = root.getBoundingClientRect();
      return [(ev.clientX - r.left) * W / r.width, (ev.clientY - r.top) * H / r.height];
    }
    function nearest(pt, maxD) {
      var best = -1, bd = maxD * maxD;
      cur.forEach(function (p, i) {
        var dx = p[0] - pt[0], dy = p[1] - pt[1], d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    }

    function tick() {
      raf = 0;
      var moving = false, R = 120, PULL = 13;
      for (var i = 0; i < N; i++) {
        var hx = POS[i][0], hy = POS[i][1], tx = hx, ty = hy;
        if (pointer && !reduced) {
          var dx = pointer[0] - hx, dy = pointer[1] - hy, d = Math.sqrt(dx * dx + dy * dy);
          if (d < R && d > 0.5) { var f = Math.pow(1 - d / R, 2) * PULL; tx = hx + dx / d * f; ty = hy + dy / d * f; }
        }
        var ex = tx - cur[i][0], ey = ty - cur[i][1];
        if (Math.abs(ex) > 0.04 || Math.abs(ey) > 0.04) { cur[i][0] += ex * 0.14; cur[i][1] += ey * 0.14; moving = true; }
        else { cur[i][0] = tx; cur[i][1] = ty; }
      }
      paint();
      if (moving) raf = requestAnimationFrame(tick);
    }
    function kick() { if (!reduced && !raf) raf = requestAnimationFrame(tick); }

    root.addEventListener("pointermove", function (ev) {
      pointer = toSvg(ev);
      var v = nearest(pointer, 26);
      if (v !== hover) { hover = v; cancelTimers(); highlight(v); root.classList.toggle("is-pointing", v >= 0); }
      kick();
    });
    root.addEventListener("pointerleave", function () {
      pointer = null; hover = -1; clearHighlight(); root.classList.remove("is-pointing"); kick();
    });
    root.addEventListener("pointerdown", function (ev) {
      var pt = toSvg(ev), v = nearest(pt, 30);
      if (v < 0) return;
      cancelTimers();
      highlight(v);
      announce(swap(v));
      if (ev.pointerType !== "mouse") later(clearHighlight, 1100);
    });

    /* --- keyboard / assistive alternative ------------------------------ */
    var seq = [9, 5, 1, 10, 7, 2, 11, 4, 8, 0, 6, 3], k = 0;
    btn.addEventListener("click", function () {
      cancelTimers();
      var v = seq[k++ % seq.length];
      highlight(v);
      later(function () { announce(swap(v)); later(clearHighlight, 900); }, reduced ? 0 : 650);
    });

    paintColours(); paint();
  }

  window.Site = window.Site || {};
  window.Site.graph = { mount: mount, _internals: { POS: POS, EDGES: EDGES, START: START, chainOf: chainOf, bestChain: bestChain, isProper: isProper } };
})();
