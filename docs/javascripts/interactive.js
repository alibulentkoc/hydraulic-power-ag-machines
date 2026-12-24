// Shared helpers for the stand-alone animation pages (Chapter 3 onward).
// Units choice, sliders, the prediction box, drawing text size and the frame height report.
window.HPAM = (function () {
  "use strict";
  var KEY = "hpam-units";
  function $(id) { return document.getElementById(id); }
  function fmt(x, d) { return (+x).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  var still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var api = { $: $, fmt: fmt, still: still, FS: 15 };

  // Text in a drawing. The size follows api.FS, which fit() sets for the current drawing width.
  api.T = function (x, y, t, anchor, extra) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + api.FS + '" text-anchor="' + (anchor || "start") + '"' + (extra || "") + '>' + t + '</text>';
  };
  // Keep drawing text near 12.5 px on the screen, between base and cap (in drawing units).
  api.fit = function (id, vbW, vbH, base, cap) {
    var e = $(id), k = Math.min((e.clientWidth || vbW) / vbW, (e.clientHeight || vbH) / vbH);
    api.FS = Math.round(Math.max(base, Math.min(cap, 12.5 / k)));
    return api.FS;
  };
  // A pipe with an outline, an oil color and moving dashes when flow is not zero.
  api.pipe = function (pts, color, flow, phase, w) {
    w = w || 8;
    var d = "M" + pts.map(function (p) { return p[0] + "," + p[1]; }).join(" L");
    var o = '<path d="' + d + '" stroke="#24292f" stroke-width="' + (w + 5) + '" fill="none" stroke-linejoin="round"/>';
    o += '<path d="' + d + '" stroke="' + color + '" stroke-width="' + w + '" fill="none" stroke-linejoin="round"/>';
    if (flow) o += '<path d="' + d + '" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-dasharray="7 7" stroke-dashoffset="' + (-flow * phase).toFixed(1) + '"/>';
    return o;
  };
  // Orifice in the style of ISO 1219-1: the flow line between two arcs. A diagonal arrow makes it an
  // adjustable orifice (needle valve, flow control valve). o: horiz, s (scale), L (half length), fixed.
  api.orifice = function (x, y, o) {
    o = o || {};
    var s = o.s || 1, L = o.L || 20, e = 10 * s, a = 14 * s, r = 19 * s, h = o.horiz, K = ' stroke="#24292f" stroke-width="2" fill="none"/>';
    var g = '<rect x="' + (x - (h ? L : a)) + '" y="' + (y - (h ? a : L)) + '" width="' + 2 * (h ? L : a) + '" height="' + 2 * (h ? a : L) + '" fill="#ffffff"/>';
    function P(u, v) { return h ? (x + u) + "," + (y + v) : (x + v) + "," + (y + u); }   // u along the line, v across it
    g += '<path d="M' + P(-L, 0) + " L" + P(L, 0) + " M" + P(-e, -a) + " Q" + P(0, 0) + " " + P(e, -a) + " M" + P(-e, a) + " Q" + P(0, 0) + " " + P(e, a) + '"' + K;
    if (!o.fixed) g += '<path d="M' + (x - r) + "," + (y + r) + " L" + (x + r - 4) + "," + (y - r + 4) + '"' + K + '<path d="M' + (x + r) + "," + (y - r) + ' l-10,3 l7,7 z" fill="#24292f"/>';
    return g;
  };
  // Slider with a number box: ids key+"r" and key+"n". Returns a setter. cb(value) runs after each change.
  api.slider = function (key, cb) {
    var r = $(key + "r"), n = $(key + "n"), cur = 0;
    function set(x) { x = Math.min(+n.max, Math.max(+n.min, isNaN(x) ? cur : x)); cur = x; r.value = x; n.value = x; if (cb) cb(x); }
    r.addEventListener("input", function () { set(parseFloat(r.value)); });
    n.addEventListener("change", function () { set(parseFloat(n.value)); });
    set.range = function (a) { [r, n].forEach(function (el) { el.min = a[0]; el.max = a[1]; el.step = a[2]; }); var u = $(key + "u"); if (u && a[4]) u.textContent = a[4]; };
    return set;
  };
  // Units: buttons with data-units="us" or "si". apply(key) must load that unit system and reset the page.
  api.units = function (apply) {
    var cur = "us";
    function use(k, keep) {
      cur = k === "si" ? "si" : "us";
      document.querySelectorAll("[data-units]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-units") === cur)); });
      if (!keep) { try { localStorage.setItem(KEY, cur); } catch (e) {} }
      apply(cur);
    }
    document.querySelectorAll("[data-units]").forEach(function (b) { b.addEventListener("click", function () { use(b.getAttribute("data-units")); }); });
    window.addEventListener("storage", function (e) { if (e.key === KEY && e.newValue && e.newValue !== cur) use(e.newValue, true); });
    var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    use(saved || "us", true);
    return use;
  };
  // Prediction box: radios named "pred", button #checkPred, feedback #predFb.
  api.predict = function (correct, right, wrong, why) {
    $("checkPred").addEventListener("click", function () {
      var sel = document.querySelector("input[name=pred]:checked"), fb = $("predFb");
      if (!sel) { fb.textContent = "Choose one answer first."; return; }
      fb.textContent = (sel.value === correct ? right : wrong) + " " + why;
    });
  };
  api.clearPredict = function () { document.querySelectorAll("input[name=pred]").forEach(function (r) { r.checked = false; }); $("predFb").textContent = ""; };
  // ISO 1219-1 pressure relief valve on a vertical line: inlet above, outlet below, box 40 by 40 centered at (x, y).
  // Closed: the arrow sits beside the flow line. Open: the arrow is in line with the ports.
  // Spring with an adjustment arrow at the right. Dashed pilot line from the inlet to the left side.
  api.relief = function (x, y, open) {
    var K = ' stroke="#24292f" stroke-width="2" fill="none"', ax = open ? x : x - 11;
    return '<rect x="' + (x - 20) + '" y="' + (y - 20) + '" width="40" height="40" fill="#ffffff" stroke="#24292f" stroke-width="2"/>' +
      '<line x1="' + ax + '" y1="' + (y - 15) + '" x2="' + ax + '" y2="' + (y + 8) + '" stroke="#24292f" stroke-width="2"/><path d="M' + ax + ',' + (y + 16) + ' l-5,-10 h10 z" fill="#24292f"/>' +
      '<path d="M' + (x + 20) + ',' + y + ' l3,-7 l6,14 l6,-14 l6,14 l6,-14 l3,7"' + K + '/>' +
      '<line x1="' + (x + 23) + '" y1="' + (y + 17) + '" x2="' + (x + 45) + '" y2="' + (y - 13) + '" stroke="#24292f" stroke-width="1.5"/><path d="M' + (x + 49) + ',' + (y - 18) + ' l-9,3 l6,5 z" fill="#24292f"/>' +
      '<path d="M' + x + ',' + (y - 30) + ' H' + (x - 32) + ' V' + y + ' H' + (x - 20) + '" stroke="#24292f" stroke-width="1.5" fill="none" stroke-dasharray="6 4"/>';
  };
  // ISO 1219-1 pressure control valve on a vertical line (inlet above, outlet below), box 40 by 40 centered at (x, y).
  // o.open: the arrow is in line with the ports (normally open valve, or a valve that has opened).
  // o.pilot: "in" senses the inlet (relief, sequence, counterbalance); "out" senses the outlet (reducing).
  // o.drain: a drain line from the spring side to a reservoir symbol. o.rot: turn the symbol, in degrees.
  api.pvalve = function (x, y, o) {
    o = o || {};
    var K = ' stroke="#24292f" stroke-width="2" fill="none"', ax = o.open ? x : x - 11, py = o.pilot === "out" ? y + 30 : y - 30;
    var g = '<rect x="' + (x - 20) + '" y="' + (y - 20) + '" width="40" height="40" fill="#fff3c4" stroke="#24292f" stroke-width="2"/>' +
      '<line x1="' + ax + '" y1="' + (y - 15) + '" x2="' + ax + '" y2="' + (y + 8) + '" stroke="#24292f" stroke-width="2"/><path d="M' + ax + ',' + (y + 16) + ' l-5,-10 h10 z" fill="#24292f"/>' +
      '<path d="M' + (x + 20) + ',' + y + ' l3,-7 l6,14 l6,-14 l6,14 l6,-14 l3,7"' + K + '/>' +
      '<line x1="' + (x + 23) + '" y1="' + (y + 17) + '" x2="' + (x + 45) + '" y2="' + (y - 13) + '" stroke="#24292f" stroke-width="1.5"/><path d="M' + (x + 49) + ',' + (y - 18) + ' l-9,3 l6,5 z" fill="#24292f"/>' +
      '<path d="M' + x + ',' + py + ' H' + (x - 32) + ' V' + y + ' H' + (x - 20) + '" stroke="#24292f" stroke-width="1.5" fill="none" stroke-dasharray="6 4"/>';
    if (o.drain) g += '<path d="M' + (x + 52) + ',' + (y + 4) + ' V' + (y + 30) + '" stroke="#24292f" stroke-width="1.5" fill="none" stroke-dasharray="6 4"/><path d="M' + (x + 44) + ',' + (y + 30) + ' v7 h16 v-7"' + K + '/>';
    return o.rot ? '<g transform="rotate(' + o.rot + ' ' + x + ' ' + y + ')">' + g + '</g>' : g;
  };
  // Result tiles: rows of [label, value, class]. Class is "", "ok", "warn" or "bad".
  api.tiles = function (id, rows) {
    document.documentElement.classList.add("has-tiles");
    $(id).innerHTML = rows.map(function (r) { return '<div class="tile ' + (r[2] || "") + '"><span class="lab">' + r[0] + '</span><span class="val">' + r[1] + '</span></div>'; }).join("");
  };
  // Tell the lesson page how tall this frame is.
  var lastH = 0, prevH = 0, lastT = 0, holdUntil = 0, flips = 0;
  api.report = function () {
    var h = Math.ceil(document.body.getBoundingClientRect().height);
    if (window.parent === window || Math.abs(h - lastH) <= 2) return;
    var now = Date.now();
    // Guard: if the height goes back and forth between two values several times, keep the larger one.
    if (Math.abs(h - prevH) <= 2 && now - lastT < 1500) { if (++flips >= 3) holdUntil = now + 60000; } else flips = 0;
    if (now < holdUntil && h < lastH) return;
    prevH = lastH; lastH = h; lastT = now;
    window.parent.postMessage({ type: "explorer-height", h: h }, "*");
  };
  api.onResize = function () {};
  // In a lesson, the frame takes the height of its content. A vertical scroll bar inside the frame would change
  // the width, then the height, and the frame would jump without end. So the frame never shows one.
  if (window.parent !== window) document.documentElement.style.overflowY = "hidden";
  window.addEventListener("load", api.report);
  window.addEventListener("resize", function () { api.onResize(); api.report(); });
  document.addEventListener("click", function () { setTimeout(api.report, 50); });
  // Tiles made from rows of the results table: <tbody id="out" data-tiles="1,3,5"> (row numbers start at 0).
  // A page that fills its own tiles can name the table rows that the tiles repeat: data-tiles-hide="2,3".
  // On a wide screen these rows are hidden from view (not from screen readers), so the page stays short.
  document.addEventListener("DOMContentLoaded", function () {
    var out = $("out"); if (!out) return;
    var pick = out.getAttribute("data-tiles"), hide = out.getAttribute("data-tiles-hide") || pick, draw = document.querySelector(".drawing");
    if (!hide || !draw) return;
    var idx = pick ? pick.split(",").map(Number) : [], hid = hide.split(",").map(Number);
    if (pick && !$("tiles")) {
      var box = document.createElement("div"); box.className = "tiles"; box.id = "tiles"; box.setAttribute("aria-hidden", "true");
      draw.insertAdjacentElement("afterend", box);
    }
    function fill() {
      var tr = out.querySelectorAll("tr"), rows = [];
      hid.forEach(function (i) { if (tr[i]) tr[i].classList.add("in-tile"); });
      if (pick) {
        idx.forEach(function (i) { if (tr[i]) rows.push([tr[i].children[0].textContent.split(" = ")[0].split(" (")[0], tr[i].children[1].innerHTML]); });
        api.tiles("tiles", rows);
      }
      api.report();
    }
    new MutationObserver(fill).observe(out, { childList: true });
    fill();
  });
  document.addEventListener("DOMContentLoaded", function () {
    var alone = window.parent === window, box = $("predBox");
    if (alone) document.documentElement.classList.add("standalone");
    if (box) { if (alone && window.innerHeight < 860) box.removeAttribute("open"); box.addEventListener("toggle", function () { setTimeout(api.report, 50); }); }
  });
  return api;
})();
