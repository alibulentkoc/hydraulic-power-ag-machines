// Keeps the unit choice (US customary or SI) the same in the lesson tabs and in the embedded animations.
// The choice is stored in the browser under "hpam-units".
(function () {
  var KEY = "hpam-units";
  var LABEL = { us: "US customary", si: "SI (metric)" };
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function put(k) { try { localStorage.setItem(KEY, k); } catch (e) {} }
  function show(k) {
    document.querySelectorAll(".tabbed-labels > label").forEach(function (l) {
      if (l.textContent.trim() === LABEL[k]) { var i = document.getElementById(l.getAttribute("for")); if (i && !i.checked) i.checked = true; }
    });
  }
  function init() {
    var k = get(); if (k && LABEL[k]) show(k);
    document.querySelectorAll(".tabbed-labels > label").forEach(function (l) {
      l.addEventListener("click", function () {
        var t = l.textContent.trim(), k = t === LABEL.si ? "si" : t === LABEL.us ? "us" : null;
        if (k) { put(k); show(k); }
      });
    });
  }
  window.addEventListener("storage", function (e) { if (e.key === KEY && e.newValue) show(e.newValue); });
  if (typeof document$ !== "undefined") document$.subscribe(init); else document.addEventListener("DOMContentLoaded", init);
})();
