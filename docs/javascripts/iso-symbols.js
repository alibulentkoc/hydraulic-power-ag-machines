// ISO 1219-1 style symbols shared by the circuit diagrams in this book.
// Each function returns SVG markup at fixed drawing coordinates; wrap it in a <g transform> to move it.
// The page that uses them must define the arrow marker with id "ia".
(function () {
  "use strict";
  function T(x, y, t, a, extra) { return '<text x="' + x + '" y="' + y + '" font-size="13" text-anchor="' + (a || "start") + '"' + (extra || "") + '>' + t + '</text>'; }
  var K = ' stroke="#24292f" stroke-width="2" fill="none"';
  var SYM = {
    tank: function (x) { return '<path d="M' + (x - 16) + ',468 v12 h32 v-12"' + K + '/>'; },
    pump: function () { return '<circle cx="200" cy="420" r="22" fill="#ffffff" stroke="#24292f" stroke-width="2"/><path d="M200,398 l-8,13 h16 z" fill="#24292f"/>'; },
    engine: function () { return '<rect x="118" y="404" width="32" height="32" fill="#ffffff" stroke="#24292f" stroke-width="2"/><text x="134" y="425" font-size="15" text-anchor="middle" font-weight="700">M</text><path d="M150,417 H178 M150,423 H178"' + K + '/>'; },
    // Electric motor: a circle with the letter M, joined to the pump by a shaft (two parallel lines).
    motor: function () { return '<circle cx="134" cy="420" r="17" fill="#ffffff" stroke="#24292f" stroke-width="2"/><text x="134" y="425" font-size="15" text-anchor="middle" font-weight="700">M</text><path d="M151,417 H178 M151,423 H178"' + K + '/>'; },
    gauge: function () { return '<circle cx="260" cy="340" r="14" fill="#ffffff" stroke="#24292f" stroke-width="2"/><line x1="252" y1="348" x2="268" y2="332" stroke="#24292f" stroke-width="2" marker-end="url(#ia)"/>'; },
    relief: function (open) {
      // Normally closed: the arrow sits off the flow line, on the pilot side. Pilot pressure (dashed line,
      // from the inlet) pushes against the spring; when it wins, the arrow lines up with the ports.
      var x = open ? 360 : 349;
      return '<rect x="340" y="410" width="40" height="40" fill="#ffffff" stroke="#24292f" stroke-width="2"/>' +
        '<line x1="' + x + '" y1="415" x2="' + x + '" y2="445" stroke="#24292f" stroke-width="2" marker-end="url(#ia)"/>' +
        '<path d="M380,430 l3,-8 l6,16 l6,-16 l6,16 l6,-16 l3,8"' + K + '/>' +
        '<line x1="381" y1="449" x2="412" y2="409" stroke="#24292f" stroke-width="1.5" marker-end="url(#ia)"/>' +
        '<path d="M360,396 H318 V430 H340" stroke="#24292f" stroke-width="1.5" fill="none" stroke-dasharray="6 4"/>';
    },
    filter: function () { return '<path d="M545,410 l15,15 l-15,15 l-15,-15 z" fill="#ffffff" stroke="#24292f" stroke-width="2"/><line x1="530" y1="425" x2="560" y2="425" stroke="#24292f" stroke-width="1.5" stroke-dasharray="4 3"/>'; },
    dcv: function (shift) {
      var b = 440 + shift, y = 280, o = "";
      for (var i = 0; i < 3; i++) o += '<rect x="' + (b + i * 60) + '" y="' + y + '" width="60" height="60" fill="#ffffff" stroke="#24292f" stroke-width="2"/>';
      // left box: P to A, B to T
      o += '<line x1="' + (b + 15) + '" y1="338" x2="' + (b + 15) + '" y2="284" stroke="#24292f" stroke-width="2" marker-end="url(#ia)"/>';
      o += '<line x1="' + (b + 45) + '" y1="282" x2="' + (b + 45) + '" y2="336" stroke="#24292f" stroke-width="2" marker-end="url(#ia)"/>';
      // center box: P to T joined, A and B blocked (tandem center)
      var c = b + 60;
      o += '<path d="M' + (c + 15) + ',340 V318 H' + (c + 45) + ' V340 M' + (c + 15) + ',280 V292 M' + (c + 8) + ',292 H' + (c + 22) + ' M' + (c + 45) + ',280 V292 M' + (c + 38) + ',292 H' + (c + 52) + '"' + K + '/>';
      // right box: P to B, A to T (crossed)
      var r = b + 120;
      o += '<line x1="' + (r + 15) + '" y1="338" x2="' + (r + 44) + '" y2="284" stroke="#24292f" stroke-width="2" marker-end="url(#ia)"/>';
      o += '<line x1="' + (r + 15) + '" y1="282" x2="' + (r + 44) + '" y2="336" stroke="#24292f" stroke-width="2" marker-end="url(#ia)"/>';
      // right end: centering spring. Left end: centering spring (lower half) and hand lever (upper half).
      o += '<path d="M' + (b + 180) + ',310 l3,-8 l6,16 l6,-16 l6,16 l6,-16 l3,8"' + K + '/>';
      o += '<path d="M' + b + ',325 l-3,-8 l-6,16 l-6,-16 l-6,16 l-6,-16 l-3,8"' + K + '/>';
      o += '<path d="M' + b + ',295 h-16 M' + (b - 10) + ',303 L' + (b - 26) + ',275"' + K + '/><circle cx="' + (b - 28) + '" cy="272" r="4" fill="#ffffff" stroke="#24292f" stroke-width="2"/>';
      return o;
    },
    cyl: function (pos, aCol, bCol, loadTxt) {
      var px = 490 + 80 * pos, o = "";
      if (aCol) o += '<rect x="471" y="91" width="' + (px - 471).toFixed(1) + '" height="48" fill="' + aCol + '" opacity="0.75"/><rect x="' + px.toFixed(1) + '" y="91" width="' + (609 - px).toFixed(1) + '" height="48" fill="' + bCol + '" opacity="0.75"/>';
      o += '<rect x="470" y="90" width="140" height="50"' + K + '/>';
      o += '<rect x="' + px.toFixed(1) + '" y="110" width="150" height="10" fill="#ffffff" stroke="#24292f" stroke-width="2"/>';
      o += '<line x1="' + px.toFixed(1) + '" y1="90" x2="' + px.toFixed(1) + '" y2="140" stroke="#24292f" stroke-width="6"/>';
      if (loadTxt) o += '<rect x="' + (px + 150).toFixed(1) + '" y="95" width="46" height="40" fill="#e8d8b0" stroke="#7a5c12"/>' + T((px + 173).toFixed(1), 120, "Load", "middle");
      return o;
    }
  };
  SYM.K = K; SYM.T = T;
  window.HPAM_SYM = SYM;
})();
