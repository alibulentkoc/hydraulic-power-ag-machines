// Quick quiz: turns each <div class="kq"> into a clickable question.
// Authoring: data-ok on the div gives the number of the correct option (1 = first). Inside: a question
// paragraph, a list of options and an explanation paragraph with class "why". Unlimited tries. No data is stored or sent.
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  function build() {
    var qs = Array.prototype.slice.call(document.querySelectorAll(".kq"));
    if (!qs.length) return;
    var bar = document.createElement("div"); bar.className = "kq-score"; bar.setAttribute("aria-live", "polite");
    var txt = document.createElement("span"), again = document.createElement("button");
    again.type = "button"; again.textContent = "Start over";
    bar.appendChild(txt); bar.appendChild(again);
    qs[qs.length - 1].insertAdjacentElement("afterend", bar);
    var state = qs.map(function () { return { done: false, first: null }; });
    function score() {
      var done = state.filter(function (s) { return s.done; }).length, first = state.filter(function (s) { return s.first === true; }).length;
      txt.textContent = "Answered " + done + " of " + qs.length + ". Correct on the first try: " + first + ".";
    }
    qs.forEach(function (q, i) {
      var list = q.querySelector("ul"); if (!list) return;
      var box = document.createElement("div"); box.className = "kq-opts"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Answers for question " + (i + 1));
      var fb = document.createElement("p"); fb.className = "kq-fb"; fb.setAttribute("aria-live", "polite");
      var right = parseInt(q.getAttribute("data-ok"), 10);
      Array.prototype.slice.call(list.children).forEach(function (li, k) {
        var b = document.createElement("button"); b.type = "button"; b.className = "kq-opt";
        if (k + 1 === right) b.setAttribute("data-ok", "1");
        while (li.firstChild) b.appendChild(li.firstChild);
        b.addEventListener("click", function () {
          var s = state[i]; if (s.done) return;
          var ok = b.hasAttribute("data-ok");
          if (s.first === null) s.first = ok;
          if (ok) {
            s.done = true; b.classList.add("right"); q.classList.add("done");
            box.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
            fb.textContent = "Correct.";
          } else { b.classList.add("wrong"); b.disabled = true; fb.textContent = "Not quite. Try again."; }
          score();
        });
        box.appendChild(b);
      });
      list.replaceWith(box); box.insertAdjacentElement("afterend", fb);
    });
    again.addEventListener("click", function () {
      state.forEach(function (s) { s.done = false; s.first = null; });
      qs.forEach(function (q) {
        q.classList.remove("done");
        q.querySelectorAll(".kq-opt").forEach(function (b) { b.disabled = false; b.classList.remove("right", "wrong"); });
        var fb = q.querySelector(".kq-fb"); if (fb) fb.textContent = "";
      });
      score(); qs[0].scrollIntoView({ block: "center" });
    });
    score();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
