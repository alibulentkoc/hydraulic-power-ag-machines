// Lets an embedded interactive set its own frame height, so it never needs an inner scroll bar.
window.addEventListener("message", function (e) {
  if (!e.data || e.data.type !== "explorer-height") return;
  document.querySelectorAll("iframe.interactive").forEach(function (f) {
    if (f.contentWindow === e.source) f.style.height = (e.data.h + 4) + "px";
  });
});
