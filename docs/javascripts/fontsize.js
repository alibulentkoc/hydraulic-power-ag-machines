// Text size buttons in the header of each page: smaller, normal, larger.
// The choice is kept in the browser (localStorage) and applies to all pages and to the animations.
(function () {
  "use strict";
  var KEY = "hp-text-size", STEPS = [0.85, 0.925, 1, 1.1, 1.2, 1.35, 1.5], i = 2;
  try { var v = parseInt(localStorage.getItem(KEY), 10); if (v >= 0 && v < STEPS.length) i = v; } catch (e) {}
  function apply() {
    document.documentElement.style.setProperty("--hp-fs", STEPS[i]);
    try { localStorage.setItem(KEY, String(i)); } catch (e) {}
    var b = document.querySelectorAll(".hp-fs button");
    if (b.length) { b[0].disabled = i === 0; b[2].disabled = i === STEPS.length - 1; }
    // tell the animation frames on this page
    document.querySelectorAll("iframe.interactive").forEach(function (f) { try { f.contentWindow.postMessage({ type: "hp-text-size", scale: STEPS[i] }, "*"); } catch (e) {} });
  }
  apply();
  document.addEventListener("DOMContentLoaded", function () {
    var inner = document.querySelector(".md-header__inner"); if (!inner) return;
    var box = document.createElement("div"); box.className = "hp-fs"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Text size");
    [["A-", "Make the text smaller", -1], ["A", "Normal text size", 0], ["A+", "Make the text larger", 1]].forEach(function (d) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = d[0]; b.title = d[1]; b.setAttribute("aria-label", d[1]);
      b.addEventListener("click", function () { i = d[2] === 0 ? 2 : Math.max(0, Math.min(STEPS.length - 1, i + d[2])); apply(); });
      box.appendChild(b);
    });
    var search = inner.querySelector(".md-search") || inner.querySelector("[for='__search']");
    inner.insertBefore(box, search || null);
    apply();
  });
  window.addEventListener("message", function (e) { if (e.data && e.data.type === "hp-text-size-ask" && e.source) e.source.postMessage({ type: "hp-text-size", scale: STEPS[i] }, "*"); });
})();
