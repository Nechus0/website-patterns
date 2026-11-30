/* Website-Patterns – Illustrationen.
   Jede Variante als kleines, scharfes SVG (nur Token-Farben, Hell/Dunkel automatisch).
   Koordinaten: Seite 212 × 126 innerhalb einer 240 × 150-Fläche. */
(function () {
  "use strict";
  var W = 212, H = 126;
  var R = function (x, y, w, h, c, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 2 : rx) + '" class="' + c + '"/>'; };
  var B = function (x, y, w, c, h) { return R(x, y, w, h || 4, c || "m", (h || 4) / 2); };
  var C = function (x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + c + '"/>'; };
  var Pa = function (d, c) { return '<path d="' + d + '" class="' + c + '"/>'; };
  var Tx = function (x, y, s, size, c, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" class="' + (c || "tk") + '" font-size="' + (size || 9) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + (weight ? ' font-weight="' + weight + '"' : "") + ">" + s + "</text>";
  };
  var ICONS = (window.WP && WP.icons) || { sets: [], alts: [], ph: {} };
  // Phosphor-Icon (viewBox 256) an Position x,y mit Größe s
  var ph = function (name, x, y, s, c, w) {
    var p = ((ICONS.ph || {})[name] || {})[w || "regular"] || "";
    return '<svg x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" viewBox="0 0 256 256" class="ph ' + (c || "ik") + '">' + p + "</svg>";
  };
  var setIcon = function (set, i, x, y, s, c) {
    return '<svg x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" ' + set.attrs + ' class="' + (c || "ik") + '">' + set.icons[i] + "</svg>";
  };
  var page = function (body) { return '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="6" class="bg"/>' + body + '<rect x=".5" y=".5" width="' + (W - 1) + '" height="' + (H - 1) + '" rx="6" class="ln"/>'; };
  var svg = function (body, bare) {
    return '<svg class="art" viewBox="0 0 240 150" aria-hidden="true" focusable="false"><g transform="translate(14 12)">' + (bare ? body : page(body)) + "</g></svg>";
  };
  var logo = function (x, y) { return R(x, y, 7, 7, "k", 2) + B(x + 10, y + 1.5, 20, "k"); };
  var hdr = function (extra) { return R(0, 0, W, 20, "bg", 0) + logo(9, 6.5) + (extra || "") + R(0, 20, W, 1, "bd", 0); };
  var navBars = function (x, y, n, gap) { var s = ""; for (var i = 0; i < n; i++) s += B(x + i * (gap || 22), y, 16); return s; };
  var lines = function (x, y, ws, c, gap) { return ws.map(function (w, i) { return B(x, y + i * (gap || 8), w, c); }).join(""); };
  var field = function (x, y, w, h) { return R(x, y, w, h || 14, "f", 3); };
  var btn = function (x, y, w, h, c, rx, label, tc, size) {
    return R(x, y, w, h, c, rx == null ? 3 : rx) + (label ? Tx(x + w / 2, y + h / 2 + (size || 8) * 0.36, label, size || 8, tc || "ton", "middle", 600) : "");
  };
  var faint = function (body) { return '<g opacity=".45">' + body + "</g>"; };
  var check = function (x, y, c) { return Pa("M" + x + " " + (y + 4) + " l3 3 l6 -6", c || "sk-on"); };
  var phone = function (inner) {
    return R(70, 0, 72, 126, "f", 10) + '<g transform="translate(74 6)">' + inner + "</g>" + R(97, 3, 18, 2.5, "bd", 1.2);
  };
  var PW = 64, PH = 114; // Telefonfläche

  /* ------------------------------------------------------------------ */
  var A = {};

  A.LY = function (n) {
    if (n === 1) return hdr(navBars(120, 8, 4)) + B(56, 32, 70, "k", 7) + lines(56, 46, [100, 92, 96, 70]) + R(56, 82, 100, 34, "pn", 3);
    if (n === 2) return hdr(navBars(120, 8, 4)) + R(0, 21, 54, 105, "sb", 0) + B(10, 30, 30) + R(6, 38, 42, 10, "as", 3) + B(10, 41, 28, "a") + lines(10, 54, [34, 26, 32, 28], "m", 10) +
      B(66, 32, 80, "k", 7) + lines(66, 46, [130, 120, 126]) + R(66, 74, 64, 40, "pn", 3) + R(136, 74, 64, 40, "pn", 3);
    if (n === 3) return hdr(navBars(120, 8, 4)) + R(0, 21, 44, 105, "sb", 0) + lines(8, 32, [26, 22, 28, 20]) + B(54, 32, 60, "k", 7) + lines(54, 46, [100, 94, 98, 90, 96, 70]) +
      R(162, 30, 42, 36, "pn", 3) + R(162, 72, 42, 36, "pn", 3);
    return R(0, 0, 106, H, "as", 0) + B(14, 40, 70, "k", 8) + B(14, 54, 54, "k", 8) + lines(14, 70, [76, 64]) + btn(14, 90, 46, 14, "a", 3) +
      B(122, 26, 40, "k", 6) + B(122, 40, 24, "km") + field(122, 46, 76) + B(122, 66, 24, "km") + field(122, 72, 76) + btn(122, 96, 76, 14, "a", 3);
  };

  A.GR = function (n) {
    var s = "";
    if (n === 1) { for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) { var x = 10 + c * 66, y = 10 + r * 56; s += R(x, y, 60, 50, "f", 4) + R(x, y, 60, 24, "pn", 4) + R(x, y + 20, 60, 4, "pn", 0) + B(x + 6, y + 30, 38, "k") + B(x + 6, y + 38, 46); } return s; }
    if (n === 2) return R(10, 10, 96, 106, "as", 6) + B(20, 86, 54, "k", 7) + B(20, 99, 40, "m") + R(112, 10, 90, 50, "pn", 6) + R(112, 66, 42, 50, "pn", 6) + R(160, 66, 42, 50, "a", 6) + B(168, 102, 24, "ton");
    if (n === 3) return R(10, 10, 92, 48, "pn", 4) + B(114, 18, 64, "k", 6) + lines(114, 30, [86, 80, 60]) + B(10, 76, 64, "k", 6) + lines(10, 88, [86, 80, 60]) + R(110, 68, 92, 48, "pn", 4);
    for (var i = 0; i < 5; i++) { var yy = 8 + i * 23.5; s += R(10, yy, 16, 16, "as", 4) + B(32, yy + 3, 80, "k") + B(32, yy + 10, 120) + B(178, yy + 6, 24, "km") + (i < 4 ? R(10, yy + 20.5, 192, 1, "bd", 0) : ""); }
    return s;
  };

  A.AS = function (n) {
    var rows = function (x, y, w) { var s = ""; for (var i = 0; i < 5; i++) s += R(x, y + i * 14, w, 1, "bd", 0) + B(x + 4, y + 5 + i * 14, 40) + B(x + 60, y + 5 + i * 14, 50) + B(x + w - 24, y + 5 + i * 14, 18, "km"); return s; };
    if (n === 1) return R(0, 0, W, 18, "pn", 0) + logo(8, 5.5) + C(198, 9, 5, "as") + R(0, 18, 50, 108, "sb", 0) + R(5, 36, 40, 10, "as", 3) + lines(10, 28, [28, 30, 24, 30, 22], "m", 10) +
      B(60, 28, 56, "k", 7) + btn(170, 25, 32, 13, "a", 3, "Neu") + rows(60, 46, 142);
    return R(0, 0, 24, H, "sb", 0) + R(6, 6, 12, 12, "k", 3) + R(5, 30, 14, 14, "a", 4) + R(7, 52, 10, 10, "m", 3) + R(7, 70, 10, 10, "m", 3) + R(7, 88, 10, 10, "m", 3) +
      B(36, 14, 60, "k", 7) + btn(170, 11, 32, 13, "a", 3, "Neu") + rows(36, 32, 166);
  };

  A.HD = function (n) {
    var hero = faint(B(20, 52, 90, "k", 8) + B(20, 66, 70, "k", 8) + lines(20, 84, [110, 96]) + R(130, 46, 70, 64, "pn", 4));
    var base = R(0, 34, W, 1, "bd", 0) + hero;
    if (n === 1) return logo(12, 13) + navBars(102, 15, 3) + btn(170, 10, 32, 14, "a", 3, "Termin", "ton", 7) + base;
    if (n === 2) return logo(12, 13) + navBars(72, 15, 3) + btn(140, 10, 26, 14, "f", 3) + btn(170, 10, 32, 14, "a", 3, "Start", "ton", 7) + base;
    if (n === 3) return R(0, 0, W, 11, "sb", 0) + B(130, 4, 18, "km", 3) + B(152, 4, 22, "km", 3) + B(178, 4, 22, "km", 3) + logo(12, 18) + navBars(92, 20, 4, 20) + btn(176, 15, 28, 13, "a", 3) + R(0, 34, W, 1, "bd", 0) + faint(B(20, 52, 90, "k", 8) + lines(20, 68, [110, 96]) + R(130, 46, 70, 64, "pn", 4));
    return B(20, 15, 16) + B(42, 15, 16) + R(101, 9, 10, 10, "k", 3) + B(150, 15, 16) + B(172, 15, 16) + base;
  };

  A.HR = function (n) {
    var top = R(0, 0, W, 16, "bg", 0) + logo(9, 4.5) + navBars(132, 6, 3, 22) + R(0, 16, W, 1, "bd", 0);
    if (n === 1) return top + B(46, 38, 120, "k", 9) + B(66, 52, 80, "k", 9) + lines(56, 70, [100], "m") + B(66, 78, 80) + btn(80, 92, 52, 15, "a", 3, "Loslegen", "ton", 7);
    if (n === 2) return top + B(14, 40, 80, "k", 8) + B(14, 53, 64, "k", 8) + lines(14, 70, [86, 76]) + btn(14, 88, 46, 14, "a", 3) +
      R(110, 26, 90, 88, "as", 5) + Pa("M118 106 l22 -26 l14 14 l10 -10 l28 22 z", "a o5") + C(180, 46, 8, "a o5");
    if (n === 3) return R(0, 0, W, H, "a", 6) + Pa("M0 126 l50 -46 l30 24 l40 -40 l92 62 z", "on o2") + C(170, 34, 12, "on o2") + logo(9, 6).replace(/class="k"/g, 'class="on"') +
      B(30, 46, 120, "on", 10) + B(30, 62, 90, "on", 10) + btn(30, 84, 56, 16, "bg", 8, "Jetzt starten", "ta", 7);
    return top + B(46, 36, 120, "k", 9) + B(70, 50, 72, "k", 9) + R(30, 72, 152, 22, "f", 11) + ph("magnifying-glass", 38, 77, 12, "ik") + B(56, 81, 60, "m") + btn(146, 75, 32, 16, "a", 8, "Suchen", "ton", 7);
  };

  A.FT = function (n) {
    var above = faint(B(16, 14, 80, "k", 7) + lines(16, 28, [170, 160, 176]) + R(16, 52, 84, 30, "pn", 3) + R(112, 52, 84, 30, "pn", 3));
    if (n === 1) return above + R(0, 104, W, 1, "bd", 0) + B(14, 113, 60, "km") + B(130, 113, 18, "km") + B(152, 113, 20, "km") + B(176, 113, 22, "km");
    if (n === 2) { var s = faint(B(16, 14, 80, "k", 7) + lines(16, 28, [170, 160])) + R(0, 50, W, 76, "sb", 0) + R(0, 50, W, 1, "bd", 0); for (var c = 0; c < 4; c++) s += B(14 + c * 50, 62, 28, "k") + lines(14 + c * 50, 74, [36, 30, 34, 26]); return s + R(14, 112, 184, 1, "bd", 0) + B(14, 117, 50, "km", 3); }
    return faint(B(16, 12, 80, "k", 7) + lines(16, 26, [170, 150])) + R(0, 40, W, 44, "as", 0) + B(16, 52, 96, "k", 8) + B(16, 66, 70, "m") + btn(146, 54, 52, 16, "a", 3, "Kontakt", "ton", 7) +
      R(0, 84, W, 42, "sb", 0) + lines(16, 96, [40, 32]) + lines(80, 96, [40, 34]) + B(150, 110, 48, "km", 3);
  };

  A.MN = function (n) {
    var base = hdr(B(100, 8, 16) + B(124, 8, 22, "a") + B(152, 8, 16) + B(176, 8, 16)) + faint(B(16, 40, 90, "k", 8) + lines(16, 56, [120, 100]) + R(16, 76, 180, 40, "pn", 4));
    if (n === 1) return base + R(118, 24, 66, 60, "f", 5) + R(122, 30, 58, 11, "as", 3) + lines(127, 33.5, [40], "a") + lines(127, 47, [44, 36, 42], "m", 11);
    if (n === 2) { var s = base + R(10, 24, 192, 82, "f", 6); for (var c = 0; c < 3; c++) s += B(20 + c * 50, 34, 30, "k") + lines(20 + c * 50, 46, [36, 30, 38, 28], "m", 10); return s + R(160, 32, 34, 66, "as", 4) + B(166, 84, 22, "a"); }
    if (n === 3) return hdr() + B(14, 32, 30, "a") + R(12, 40, 34, 2, "a", 1) + B(56, 32, 30) + B(98, 32, 30) + B(140, 32, 30) + R(0, 44, W, 1, "bd", 0) + faint(B(16, 58, 90, "k", 8) + lines(16, 74, [140, 120, 130]));
    return hdr(navBars(96, 8, 3) + C(196, 10, 6, "as") + C(196, 10, 6, "ln")) + faint(B(16, 40, 90, "k", 8) + lines(16, 56, [120, 100])) +
      R(130, 22, 76, 78, "f", 5) + B(138, 30, 40, "k") + B(138, 38, 52, "km", 3) + R(130, 46, 76, 1, "bd", 0) + lines(138, 54, [44, 50, 38], "m", 11) + R(130, 86, 76, 1, "bd", 0) + B(138, 91, 34, "d");
  };

  A.SN = function (n) {
    var content = faint(B(80, 16, 80, "k", 8) + lines(80, 32, [116, 100, 110]) + R(80, 60, 56, 44, "pn", 4) + R(142, 60, 56, 44, "pn", 4));
    if (n === 1) { var s = R(0, 0, 66, H, "sb", 0) + logo(8, 8) + content; for (var i = 0; i < 7; i++) s += (i === 2 ? R(5, 25 + i * 13, 56, 11, "as", 3) + B(11, 28.5 + i * 13, 34, "a") : B(11, 28.5 + i * 13, [30, 36, 34, 28, 38, 26, 32][i])); return s; }
    if (n === 2) return R(0, 0, 66, H, "sb", 0) + logo(8, 8) + content + B(8, 28, 26, "km", 3) + lines(10, 37, [34, 40], "m", 11) + R(12, 56, 1, 26, "bd", 0) + R(16, 57, 44, 10, "as", 3) + B(20, 60, 28, "a") + B(20, 73, 30) +
      B(8, 92, 30, "km", 3) + lines(10, 101, [36, 30], "m", 11);
    return R(0, 0, 24, H, "sb", 0) + R(6, 6, 12, 12, "k", 3) + R(5, 28, 14, 14, "as", 4) + R(8, 31, 8, 8, "a", 2) + R(7, 50, 10, 10, "m", 3) + R(7, 68, 10, 10, "m", 3) + R(7, 86, 10, 10, "m", 3) +
      R(28, 64, 46, 18, "k", 4) + Pa("M28 70 l-4 3 l4 3 z", "k") + B(34, 71, 32, "bg") + faint(B(86, 16, 80, "k", 8) + lines(86, 32, [110, 96, 104]) + R(86, 60, 110, 44, "pn", 4));
  };

  A.MB = function (n) {
    var hd = R(0, 0, PW, 14, "bg", 0) + R(0, 14, PW, 1, "bd", 0) + R(5, 5, 5, 5, "k", 1.5) + B(13, 6, 16, "k", 3);
    var cont = B(5, 22, 40, "k", 6) + lines(5, 33, [54, 48, 52], "m", 7) + R(5, 56, 54, 26, "pn", 3) + lines(5, 88, [50, 42], "m", 7);
    if (n === 1) return phone(hd + cont + R(0, 0, PW, PH, "sc", 6) + R(0, 0, 42, PH, "bg", 0) + R(5, 5, 5, 5, "k", 1.5) + R(4, 20, 34, 9, "as", 2) + B(8, 22.5, 20, "a") + lines(8, 36, [24, 28, 22, 26], "m", 10));
    if (n === 2) { var s = hd + cont + R(0, PH - 16, PW, 16, "sb", 0) + R(0, PH - 16, PW, 1, "bd", 0); [0, 1, 2, 3].forEach(function (i) { s += R(6 + i * 15, PH - 11, 7, 7, i === 0 ? "a" : "m", 2); }); return phone(s); }
    return phone(R(0, 0, PW, PH, "bg", 0) + Pa("M53 5 l6 6 M59 5 l-6 6", "sk") + B(6, 26, 38, "k", 7) + B(6, 40, 30, "k", 7) + B(6, 54, 42, "k", 7) + B(6, 68, 26, "k", 7) + btn(6, 92, 52, 12, "a", 3));
  };

  A.NV = function (n) {
    var body = faint(B(16, 44, 90, "k", 8) + lines(16, 60, [170, 150, 160, 120]) + R(16, 94, 180, 22, "pn", 4));
    if (n === 1) return B(16, 18, 22, "a") + Tx(43, 22, "›", 9, "tm") + B(50, 18, 28, "a") + Tx(83, 22, "›", 9, "tm") + B(90, 18, 30, "km") + R(0, 32, W, 1, "bd", 0) + body;
    if (n === 2) return B(16, 18, 30, "a") + R(14, 28, 34, 2, "a", 1) + B(60, 18, 30) + B(104, 18, 30) + B(148, 18, 30) + R(0, 30, W, 1, "bd", 0) + body;
    if (n === 3) return R(36, 12, 140, 22, "sb", 11) + R(38, 14, 46, 18, "f", 9) + B(48, 21, 26, "k") + B(98, 21, 26) + B(144, 21, 26) + body;
    var s = ""; for (var i = 0; i < 4; i++) s += R(16, 12 + i * 20, 180, 16, "pn", 3);
    ["‹", "1", "2", "3", "…", "9", "›"].forEach(function (t, i) { var x = 36 + i * 21; s += R(x, 98, 17, 17, i === 1 ? "a" : "f", 3) + Tx(x + 8.5, 110, t, 8, i === 1 ? "ton" : "tk", "middle", 600); });
    return s;
  };

  A.BT = function (n) {
    var card = R(26, 18, 160, 90, "f", 6) + B(38, 30, 70, "k", 6) + lines(38, 44, [130, 110]);
    var M = {
      1: btn(110, 80, 64, 18, "a", 3, "Speichern"),
      2: btn(40, 80, 54, 18, "k2", 3, "Zurück", "tbg") + '<g opacity=".35">' + btn(100, 80, 74, 18, "a", 3, "Weiter") + "</g>",
      3: Tx(142, 92, "Abbrechen", 8.5, "ta", "middle", 600),
      4: btn(112, 80, 62, 18, "do", 3, "Löschen", "td"),
      5: R(106, 80, 68, 18, "a", 3) + ph("pencil-simple", 113, 84, 10, "ion") + Tx(146, 92, "Bearbeiten", 8, "ton", "middle", 600),
      6: R(152, 79, 22, 20, "f", 4) + ph("share-network", 157, 83, 12, "ik"),
      7: btn(100, 80, 74, 18, "ao", 3, "Vorlage laden", "ta"),
      8: btn(96, 80, 78, 18, "d", 3, "Endgültig löschen"),
      9: Tx(144, 92, "Entfernen", 8.5, "td", "middle", 600)
    };
    return card + (M[n] || "");
  };

  A.BS = function (n) {
    var L = "Termin buchen", x = 56, y = 52, w = 100, h = 24;
    var bg = faint(B(16, 16, 80, "k", 7) + lines(16, 30, [150, 130]));
    var M = {
      1: btn(x, y, w, h, "a", 4, L, "ton", 9), 2: btn(x, y, w, h, "a", 8, L, "ton", 9), 3: btn(x, y, w, h, "a", 12, L, "ton", 9), 4: btn(x, y, w, h, "a", 0, L, "ton", 9),
      5: btn(x, y, w, h, "ao", 4, L, "ta", 9), 6: btn(x, y, w, h, "as", 4, L, "ta", 9), 7: Tx(106, 68, L, 9.5, "ta", "middle", 600),
      8: Tx(106, 68, L, 9.5, "ta", "middle", 500) + R(72, 70, 68, 1, "a", 0), 9: Tx(100, 68, L, 9.5, "ta", "middle", 600) + Pa("M137 64.5 h9 m-3.5 -3.5 l3.5 3.5 l-3.5 3.5", "sk-a"),
      10: '<g class="sh">' + btn(x, y, w, h, "a", 4, L, "ton", 9) + "</g>",
      11: R(x, y, w + 8, h, "a", 4) + ph("pencil-simple", x + 9, y + 6, 12, "ion") + Tx(x + 62, y + 15.5, L, 9, "ton", "middle", 600),
      12: R(x, y, w + 8, h, "a", 4) + Tx(x + 46, y + 15.5, L, 9, "ton", "middle", 600) + Pa("M" + (x + 88) + " " + (y + 12) + " h9 m-3.5 -3.5 l3.5 3.5 l-3.5 3.5", "sk-on"),
      13: C(106, 64, 15, "a") + Pa("M106 57 v14 M99 64 h14", "sk-on"),
      14: R(91, 49, 30, 30, "a", 3) + Pa("M106 57 v14 M99 64 h14", "sk-on"),
      15: R(x, y, 88, h, "a", 4) + Tx(x + 44, y + 15.5, "Speichern", 9, "ton", "middle", 600) + R(x + 90, y, 22, h, "a", 4) + Pa("M" + (x + 96) + " " + (y + 10) + " l5 5 l5 -5", "sk-on"),
      16: R(70, y, 34, h, "ao", 4) + R(71.5, y + 1.5, 31, h - 3, "as", 3) + Tx(87, y + 16, "B", 10, "ta", "middle", 700) + btn(108, y, 34, h, "f", 4, "I", "tk", 10),
      17: R(46, y, 120, h, "f", 4) + R(46, y, 40, h, "as", 4) + Tx(66, y + 15.5, "Tag", 8.5, "ta", "middle", 600) + R(86, y, 1, h, "bd", 0) + Tx(106, y + 15.5, "Woche", 8.5, "tk", "middle") + R(126, y, 1, h, "bd", 0) + Tx(146, y + 15.5, "Monat", 8.5, "tk", "middle"),
      18: R(30, 32, 152, 70, "f", 6) + B(40, 42, 60, "k", 6) + B(40, 54, 120) + btn(40, 72, 132, 20, "a", 4, L, "ton", 9),
      19: btn(52, 56, 48, 16, "a", 3, "Neu", "ton", 7) + btn(104, 56, 54, 16, "f", 3, "Filter", "tk", 7),
      20: (function () { var s = ""; for (var i = 0; i < 4; i++) s += R(16, 50 + i * 18, 180, 14, "pn", 3); return s; })() + '<g class="sh">' + C(180, 104, 14, "a") + "</g>" + Pa("M180 97 v14 M173 104 h14", "sk-on")
    };
    return bg + (n === 18 || n === 20 ? "" : "") + (M[n] || "");
  };

  A.FF = function (n) {
    var lab = function (y, w) { return B(30, y, w || 40, "k"); };
    if (n === 1) return lab(30) + field(30, 38, 150, 18) + B(36, 45, 50, "m") + lab(66, 30) + field(30, 74, 150, 18);
    if (n === 2) return lab(26) + field(30, 34, 150, 18) + B(36, 41, 50, "m") + B(30, 58, 110, "km", 3) + lab(72, 30) + field(30, 80, 150, 18) + B(30, 104, 90, "km", 3);
    if (n === 3) return lab(24) + R(30, 32, 150, 70, "f", 3) + lines(36, 40, [120, 130, 90], "m", 9) + B(140, 106, 40, "km", 3);
    if (n === 4) return lab(30) + field(30, 38, 150, 18) + B(36, 45, 60, "k") + Pa("M164 44 l4 4 l4 -4", "sk") + R(30, 60, 150, 44, "f", 3) + R(33, 63, 144, 12, "as", 2) + lines(38, 67, [50], "a") + lines(38, 81, [44, 56], "m", 12);
    if (n === 5) { var s = lab(22, 60); for (var i = 0; i < 3; i++) s += C(38, 42 + i * 22, 6, "f") + (i === 0 ? C(38, 42, 3, "a") : "") + B(52, 40 + i * 22, [60, 76, 52][i]); return s; }
    var t = lab(22, 60); for (var k = 0; k < 3; k++) t += R(32, 36 + k * 22, 12, 12, k < 2 ? "a" : "f", 3) + (k < 2 ? check(34.5, 37 + k * 22) : "") + B(52, 40 + k * 22, [66, 54, 74][k]); return t;
  };

  A.FV = function (n) {
    if (n === 1) return R(24, 14, 164, 40, "ds", 4) + R(24, 14, 3, 40, "d", 1) + B(34, 22, 90, "d", 5) + C(38, 35, 1.8, "d") + B(44, 33, 80, "d") + C(38, 44, 1.8, "d") + B(44, 42, 64, "d") +
      B(24, 66, 40, "k") + R(24, 74, 164, 16, "fe", 3) + B(24, 98, 30, "k") + field(24, 106, 164, 14);
    return B(30, 30, 50, "k") + R(30, 38, 150, 18, "fe", 3) + B(36, 45, 40, "m") + C(36, 66, 4, "d") + Tx(36, 68.5, "!", 6, "ton", "middle", 700) + B(44, 64, 100, "d") + B(30, 84, 30, "k") + field(30, 92, 150, 18);
  };

  A.IC = function (n) {
    var nav = ["house", "magnifying-glass", "bell", "user"];
    if (n === 1) return nav.map(function (k, i) { return ph(k, 30 + i * 42, 46, 26, "ik"); }).join("") + B(30, 90, 152, "bd", 1);
    if (n === 2) return faint(B(16, 16, 80, "k", 7) + lines(16, 30, [170, 150])) + R(0, 92, W, 34, "sb", 0) + R(0, 92, W, 1, "bd", 0) +
      nav.map(function (k, i) { return ph(k, 26 + i * 46, 98, 20, i === 0 ? "ia" : "im", i === 0 ? "fill" : "regular"); }).join("") + B(24, 120, 24, "a", 2.5);
    if (n === 3) return [["pencil-simple", "Bearbeiten"], ["share-network", "Teilen"], ["trash", "Löschen"]].map(function (r, i) {
      return ph(r[0], 40, 28 + i * 26, 16, i === 2 ? "id" : "ik") + Tx(64, 40 + i * 26, r[1], 10, i === 2 ? "td" : "tk", null, 500);
    }).join("");
    return R(46, 58, 120, 30, "f", 6) + ["pencil-simple", "share-network", "trash", "gear"].map(function (k, i) { return ph(k, 56 + i * 28, 65, 16, "ik"); }).join("") +
      R(70, 30, 44, 18, "k", 4) + Pa("M88 48 l4 4 l4 -4 z", "k") + Tx(92, 42, "Teilen", 8, "tbg", "middle", 600);
  };

  A.IS = function (n) {
    var set = ICONS.sets[n - 1]; if (!set) return "";
    var s = Tx(106, 22, set.code + " · " + set.name, 10, "tk", "middle", 650);
    for (var i = 0; i < 6; i++) s += setIcon(set, i, 32 + (i % 3) * 56, 34 + Math.floor(i / 3) * 42, 30, "ik");
    return s;
  };
  A.IV = function (n) {
    var a = ICONS.alts[n - 1]; if (!a) return "";
    var s = Tx(106, 22, a.code + " · " + a.label, 10, "tk", "middle", 650);
    a.icons.forEach(function (p, i) {
      var x = 30 + i * 56;
      s += R(x - 4, 36, 44, 44, i === 0 ? "as" : "sb", 8) + '<svg x="' + (x + 4) + '" y="44" width="28" height="28" viewBox="0 0 256 256" class="ph ' + (i === 0 ? "ia" : "ik") + '">' + p + "</svg>" + Tx(x + 18, 98, "abc"[i], 10, "tm", "middle", 600);
    });
    return s;
  };

  A.TB = function (n) {
    var text = function (y) { return lines(16, y, [180, 170, 176, 120], "m", 10); };
    if (n === 1) {
      var s = R(10, 10, 192, 24, "sb", 4), x = 18;
      [["B", "I", "U"], ["≡", "•"], ["⌘", "↗"]].forEach(function (g, gi) {
        g.forEach(function (t) { s += Tx(x + 6, 26, t, 10, gi === 0 && t === "B" ? "ta" : "tk", "middle", 700); x += 18; });
        if (gi < 2) { s += R(x, 15, 1, 14, "bd", 0); x += 8; }
      });
      return s + R(18, 13, 14, 18, "as", 3).replace("/>", ' opacity=".6"/>') + text(48);
    }
    if (n === 2) return Tx(14, 26, "Projekte", 14, "tk", null, 700) + B(14, 34, 70, "km", 3) + btn(118, 14, 38, 18, "f", 3, "Export", "tk", 7.5) + btn(160, 14, 40, 18, "a", 3, "+ Neu", "ton", 7.5) +
      R(0, 48, W, 1, "bd", 0) + (function () { var s = ""; for (var i = 0; i < 4; i++) s += B(14, 60 + i * 16, 60) + B(100, 60 + i * 16, 50) + B(176, 60 + i * 16, 22, "km"); return s; })();
    return text(30) + R(56, 38, 92, 6, "as", 1) + R(50, 8, 92, 22, "k", 6) + Pa("M92 30 l4 4 l4 -4 z", "k") + Tx(62, 23, "B", 9, "tbg", "middle", 700) + Tx(80, 23, "I", 9, "tbg", "middle", 700) + R(92, 13, 1, 12, "tbgf", 0) + ph("share-network", 100, 13, 12, "ibg") + ph("trash", 120, 13, 12, "ibg");
  };

  A.FB = function (n) {
    var rows = function (y, chk) { var s = ""; for (var i = 0; i < 4; i++) { var on = chk && i < 3; s += (chk ? R(14, y + i * 18, 10, 10, on ? "a" : "f", 2) + (on ? check(15.5, y + i * 18 + 0.5) : "") : "") + B(chk ? 32 : 14, y + 3 + i * 18, 70) + B(130, y + 3 + i * 18, 40) + R(10, y + 14 + i * 18, 192, 1, "bd", 0); } return s; };
    if (n === 1) return R(10, 10, 92, 18, "f", 4) + ph("magnifying-glass", 15, 13, 12, "im") + B(31, 17, 40) + btn(108, 10, 40, 18, "sb", 9, "Status ▾", "tk", 7) + btn(152, 10, 50, 18, "sb", 9, "Datum ▾", "tk", 7) + rows(40);
    if (n === 2) return R(10, 10, 192, 22, "a", 5) + Tx(20, 24.5, "3 ausgewählt", 8.5, "ton", null, 600) + btn(120, 14, 36, 14, "on o2", 3, "Export", "ton", 7) + btn(160, 14, 36, 14, "on o2", 3, "Löschen", "ton", 7) + rows(44, true);
    var s = R(0, 0, 62, H, "sb", 0) + B(10, 12, 30, "k");
    for (var i = 0; i < 4; i++) s += R(10, 24 + i * 14, 9, 9, i < 2 ? "a" : "f", 2) + (i < 2 ? check(11, 24.5 + i * 14) : "") + B(24, 26.5 + i * 14, 28);
    s += B(10, 88, 26, "k") + R(10, 98, 42, 12, "f", 3);
    for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) s += R(72 + c * 68, 12 + r * 56, 62, 50, "f", 4) + R(72 + c * 68, 12 + r * 56, 62, 22, "pn", 4) + B(78 + c * 68, 40 + r * 56, 40, "k");
    return s;
  };

  A.ST = function (n) {
    var tg = function (x, y, on) { return R(x, y, 20, 11, on ? "a" : "m", 5.5) + C(on ? x + 14.5 : x + 5.5, y + 5.5, 4, "bg"); };
    if (n === 1) return R(0, 0, 62, H, "sb", 0) + R(6, 14, 50, 11, "as", 3) + B(11, 17.5, 30, "a") + lines(11, 34, [34, 28, 36, 26], "m", 13) +
      B(76, 14, 60, "k", 7) + B(76, 30, 40, "k") + field(76, 38, 120, 14) + B(76, 62, 40, "k") + field(76, 70, 120, 14) + B(76, 98, 70) + tg(176, 95, true);
    if (n === 2) return ["An", "Aus", "An", "Aus"].map(function (st, i) { var y = 12 + i * 27; return B(16, y + 6, 70, "k") + B(16, y + 14, 100, "km", 3) + btn(148, y + 4, 26, 13, st === "An" ? "oks" : "sb", 6.5, st, st === "An" ? "tok" : "tm", 7) + Pa("M188 " + (y + 7) + " l4 4 l-4 4", "sk") + (i < 3 ? R(10, y + 25, 192, 1, "bd", 0) : ""); }).join("");
    if (n === 3) return B(14, 14, 30, "a") + R(12, 22, 34, 2, "a", 1) + B(58, 14, 30) + B(102, 14, 30) + R(0, 24, W, 1, "bd", 0) + B(14, 38, 60, "k", 6) + field(14, 50, 184, 14) + R(14, 76, 184, 1, "bd", 0) + B(14, 86, 50, "k", 6) + field(14, 98, 184, 14);
    return faint(lines(16, 16, [120, 140, 100], "m", 10)) + R(16, 52, 92, 56, "f", 6) + R(16, 52, 92, 22, "pn", 6) + B(24, 82, 50, "k") + C(98, 62, 7, "bg") + ph("gear", 92, 56, 12, "ia") +
      R(116, 46, 84, 62, "f", 6) + Pa("M116 60 l-5 4 l5 4", "f") + B(124, 56, 40, "k") + B(124, 72, 34) + tg(172, 69, true) + B(124, 90, 30) + tg(172, 87, false);
  };

  A.SC = function (n) {
    var row = function (y, right) { return B(16, y + 4, 70, "k") + B(16, y + 12, 96, "km", 3) + right; };
    if (n === 1) return row(22, R(166, 24, 28, 15, "a", 7.5) + C(186.5, 31.5, 5.5, "bg")) + R(10, 52, 192, 1, "bd", 0) + row(62, R(166, 64, 28, 15, "m", 7.5) + C(173.5, 71.5, 5.5, "bg")) + R(10, 92, 192, 1, "bd", 0) + faint(row(100, ""));
    if (n === 2) return row(40, field(130, 40, 66, 18) + B(136, 47, 34, "k") + Pa("M182 47 l4 4 l4 -4", "sk"));
    if (n === 3) return row(40, R(118, 40, 80, 18, "sb", 4) + R(120, 42, 26, 14, "f", 3) + Tx(133, 52, "Hell", 7, "tk", "middle", 600) + Tx(159, 52, "Dunkel", 7, "tm", "middle") + Tx(185, 52, "Auto", 7, "tm", "middle"));
    return R(18, 22, 176, 82, "bg", 6) + R(18, 22, 176, 82, "do", 6) + Tx(30, 40, "Gefahrenzone", 10, "td", null, 700) + lines(30, 50, [140, 110], "m", 8) + btn(30, 76, 70, 18, "do", 3, "Konto löschen", "td", 7.5);
  };

  A.DL = function (n) {
    var bg = faint(B(16, 16, 80, "k", 7) + lines(16, 30, [170, 150, 160]) + R(16, 60, 180, 50, "pn", 4)) + R(0, 0, W, H, "sc", 6);
    if (n === 1) return bg + R(36, 26, 140, 76, "bgs", 8) + Tx(48, 44, "Änderungen verwerfen?", 9.5, "tk", null, 700) + lines(48, 52, [110, 90], "m", 8) + btn(84, 78, 40, 15, "f", 3, "Nein", "tk", 7.5) + btn(128, 78, 38, 15, "a", 3, "Ja", "ton", 7.5);
    if (n === 2) return bg + R(32, 16, 148, 96, "bgs", 8) + Tx(44, 34, "Projekt löschen?", 9.5, "tk", null, 700) + B(44, 42, 116) + B(44, 52, 70, "km", 3) + field(44, 58, 124, 14) + B(48, 63, 40, "m") +
      btn(76, 88, 40, 15, "f", 3, "Abbrechen", "tk", 7) + btn(120, 88, 48, 15, "d", 3, "Löschen", "ton", 7);
    return bg + R(118, 0, 94, H, "bgs", 0) + B(128, 14, 50, "k", 7) + Pa("M196 12 l8 8 M204 12 l-8 8", "sk") + R(118, 30, 94, 1, "bd", 0) + B(128, 40, 30, "k") + field(128, 48, 74, 13) + B(128, 70, 30, "k") + field(128, 78, 74, 13) + btn(150, 104, 52, 14, "a", 3, "Speichern", "ton", 7);
  };

  A.NT = function (n) {
    var body = faint(B(16, 16, 80, "k", 7) + lines(16, 30, [170, 150, 160]) + R(16, 60, 84, 40, "pn", 4) + R(112, 60, 84, 40, "pn", 4));
    if (n === 1) return body + '<g class="sh">' + R(56, 96, 100, 22, "k", 6) + "</g>" + C(70, 107, 5, "ok") + check(66.5, 103.5, "sk-on") + Tx(80, 110.5, "Gespeichert", 8.5, "tbg", null, 600);
    if (n === 2) return R(0, 0, W, 24, "ws", 0) + C(16, 12, 5, "w") + Tx(16, 14.5, "!", 7, "ton", "middle", 700) + B(28, 10, 120, "k") + Pa("M190 8 l7 7 M197 8 l-7 7", "sk") + faint(B(16, 38, 80, "k", 7) + lines(16, 52, [170, 150, 160]) + R(16, 80, 180, 36, "pn", 4));
    if (n === 3) return B(16, 16, 80, "k", 7) + lines(16, 30, [170, 150]) + R(16, 50, 180, 34, "as", 5) + R(16, 50, 3, 34, "a", 1) + C(32, 62, 6, "ao") + Tx(32, 65, "i", 8, "ta", "middle", 700) + B(44, 58, 120, "k") + B(44, 68, 100) + faint(lines(16, 96, [170, 150]));
    return C(106, 40, 18, "pn") + ph("bell", 96, 30, 20, "im") + Tx(106, 76, "Noch keine Einträge", 10, "tk", "middle", 700) + B(66, 84, 80) + btn(78, 96, 56, 16, "a", 3, "+ Anlegen", "ton", 7.5);
  };

  /* --------------------------------------- Header (mit Beschriftung) --- */
  var navTx = function (x, y, items, c, gap, activeIdx) {
    var s = "", cx = x;
    items.forEach(function (t, i) {
      s += Tx(cx, y, t, 7, i === activeIdx ? "ta" : (c || "tk"), null, i === activeIdx ? 650 : 500);
      if (i === activeIdx) s += R(cx, y + 4, t.length * 3.8, 1.6, "a", 0.8);
      cx += t.length * 4.15 + (gap || 10);
    });
    return s;
  };
  var logoTx = function (x, y, t, c) { return R(x, y - 7, 8, 8, c === "tbg" ? "bg" : "k", 2) + Tx(x + 12, y, t, 8.5, c || "tk", null, 700); };
  var heroFaint = faint(B(16, 58, 96, "k", 8) + B(16, 71, 72, "k", 8) + lines(16, 88, [110, 96]) + R(134, 52, 64, 60, "pn", 4));
  A.HD = function (n) {
    var base = function (y) { return R(0, y, W, 1, "bd", 0) + heroFaint; };
    if (n === 1) return logoTx(12, 22, "Praxis") + navTx(64, 22, ["Start", "Angebot", "Kontakt"], "tk", 9, 0) + btn(168, 12, 34, 15, "a", 3, "Termin", "ton", 7) + base(36);
    if (n === 2) return logoTx(12, 22, "Produkt") + navTx(70, 22, ["Lösungen", "Preise"], "tk", 9, 0) + ph("magnifying-glass", 140, 14, 11, "im") + btn(155, 12, 22, 15, "f", 3, "Login", "tk", 6.5) + btn(180, 12, 24, 15, "a", 3, "Start", "ton", 6.5) + base(36);
    if (n === 3) return R(0, 0, W, 11, "sb", 0) + Tx(204, 8, "Presse · Jobs · Leichte Sprache · DE | EN", 5.5, "tm", "end") +
      logoTx(12, 25, "Organisation") + R(130, 16, 74, 13, "f", 6.5) + ph("magnifying-glass", 134, 18.5, 8, "im") + Tx(145, 25, "Suchen …", 6, "tm") + R(0, 33, W, 1, "bd", 0) +
      navTx(12, 44, ["Themen ▾", "Angebote ▾", "Aktuelles", "Mitmachen"], "tk", 10, 0) + R(0, 50, W, 1, "bd", 0) +
      faint(B(16, 66, 96, "k", 8) + lines(16, 82, [110, 96]) + R(134, 60, 64, 56, "pn", 4));
    if (n === 4) return navTx(12, 22, ["Rubriken", "Archiv"], "tk", 9) + R(92, 13, 28, 12, "k", 2) + Tx(106, 21.5, "LOGO", 7, "tbg", "middle", 800) + btn(156, 12, 46, 15, "ao", 3, "Newsletter", "ta", 6.5) + base(36);
    if (n === 5) return logoTx(12, 22, "Amt") + R(48, 11, 84, 17, "f", 8.5) + ph("magnifying-glass", 53, 14.5, 10, "im") + Tx(67, 22.5, "Thema, Formular …", 6.5, "tm") + navTx(140, 22, ["Themen", "Service"], "tk", 6, 0) + base(36);
    return R(0, 0, W, H, "k", 6) + Pa("M0 126 l56 -44 l28 22 l44 -38 l84 60 z", "bg o2") + C(170, 70, 11, "bg o2") +
      logoTx(12, 20, "Marke", "tbg") + navTx(84, 20, ["Programm", "Anfahrt"], "tbg", 9) + btn(168, 10, 34, 15, "bg", 3, "Tickets", "tk", 7) + R(0, 32, W, 1, "bg o2", 0) +
      Tx(16, 70, "Festival 2026", 15, "tbg", null, 800) + B(16, 80, 90, "bg o5") + Tx(196, 120, "beim Scrollen flächig ↓", 6, "tbg", "end");
  };

  var HR0 = A.HR;
  A.HR = function (n) {
    var top = R(0, 0, W, 16, "bg", 0) + logo(9, 4.5) + navBars(132, 6, 3, 22) + R(0, 16, W, 1, "bd", 0);
    if (n === 5) return top + Tx(16, 40, "Seit 1998 für Sie da", 11, "tk", null, 750) + B(16, 48, 110) + btn(16, 58, 66, 15, "a", 3, "Termin vereinbaren", "ton", 6.5) + R(16, 84, 180, 1, "bd", 0) +
      [["4,9 ★", "Bewertung"], ["12.000", "Patienten"], ["TÜV", "geprüft"]].map(function (k, i) { return Tx(16 + i * 62, 102, k[0], 10, "tk", null, 750) + Tx(16 + i * 62, 113, k[1], 6.5, "tm"); }).join("");
    if (n === 6) return top + R(0, 17, W, 44, "sb", 0) + Tx(16, 30, "Start  ›  Angebote", 6.5, "tm") + Tx(16, 45, "Beratung & Therapie", 11, "tk", null, 750) + B(16, 51, 110, "km", 3) + R(0, 61, W, 1, "bd", 0) +
      lines(16, 74, [176, 160, 170, 120], "m", 9) + R(16, 106, 84, 12, "pn", 3) + R(108, 106, 84, 12, "pn", 3);
    if (n === 7) return top + Tx(16, 46, "In 2 Minuten", 11, "tk", null, 750) + Tx(16, 60, "startklar", 11, "tk", null, 750) + lines(16, 70, [80, 64]) +
      R(112, 30, 88, 76, "f", 6) + B(120, 40, 40, "k") + field(120, 48, 72, 13) + Tx(124, 57, "E-Mail-Adresse", 6, "tm") + btn(120, 66, 72, 15, "a", 3, "Kostenlos testen", "ton", 6.5) + Tx(156, 94, "Keine Kreditkarte nötig", 5.5, "tm", "middle");
    return HR0(n);
  };

  var FT0 = A.FT;
  A.FT = function (n) {
    if (n === 4) {
      var cols = [["ADRESSE", "Musterstr. 1", "10115 Berlin", "Anfahrt ›"], ["SPRECHZEITEN", "Mo–Fr 8–18", "Sa 9–12", ""], ["KONTAKT", "030 123 456", "praxis@…", ""]];
      return faint(B(16, 14, 80, "k", 7) + lines(16, 28, [170, 150])) + R(0, 46, W, 80, "sb", 0) + R(0, 46, W, 1, "bd", 0) +
        cols.map(function (c, i) { var x = 14 + i * 66; return Tx(x, 62, c[0], 5.5, "tm", null, 700) + Tx(x, 75, c[1], 7, "tk") + Tx(x, 86, c[2], 7, "tk") + (c[3] ? Tx(x, 97, c[3], 7, "ta", null, 600) : ""); }).join("") +
        R(14, 106, 184, 1, "bd", 0) + Tx(14, 117, "© 2026", 6, "tm") + Tx(198, 117, "Impressum · Datenschutz", 6, "tm", "end");
    }
    if (n === 5) return faint(B(16, 14, 80, "k", 7) + lines(16, 28, [170, 150, 160])) + R(0, 52, W, 74, "k", 0) +
      Tx(16, 76, "Bereit loszulegen?", 13, "tbg", null, 800) + btn(16, 86, 58, 16, "bg", 8, "Jetzt starten", "tk", 7) + Tx(198, 98, "Funktionen · Preise · Blog", 6.5, "tbg", "end") + R(16, 108, 182, 1, "bg o2", 0) + Tx(16, 118, "© 2026 Marke", 6, "tbg");
    return FT0(n);
  };

  var MN0 = A.MN;
  A.MN = function (n) {
    var head = function (inner) { return R(0, 0, W, 22, "bg", 0) + logoTx(10, 15, "Logo") + inner + R(0, 22, W, 1, "bd", 0); };
    if (n === 5) return head(navTx(68, 15, ["Start", "Leistungen", "Team", "Kontakt"], "tk", 8, 0)) + faint(B(16, 40, 90, "k", 8) + lines(16, 56, [140, 120, 130]) + R(16, 80, 84, 34, "pn", 4) + R(112, 80, 84, 34, "pn", 4)) + Tx(196, 120, "alles sichtbar, keine Untermenüs", 6, "tm", "end");
    if (n === 6) {
      var s = head(navTx(98, 15, ["Produkte ▾", "Preise", "Hilfe"], "tk", 8, 0)) + faint(B(16, 40, 90, "k", 8) + lines(16, 56, [140, 120])) + R(10, 26, 192, 84, "f", 6);
      ["Planer", "Team", "Berichte"].forEach(function (t, i) { var x = 18 + i * 62; s += R(x, 34, 54, 40, "pn", 4) + Pa("M" + (x + 6) + " 70 l14 -16 l10 9 l8 -6 l14 13 z", "m o5") + Tx(x, 86, t, 7.5, "tk", null, 650) + B(x, 92, 44, "m", 3); });
      return s;
    }
    if (n === 7) {
      var r = "";
      ["Bericht März", "Bericht Februar", "Bericht Januar", "Jahresbericht"].forEach(function (t, i) { var y = 10 + i * 26; r += Tx(14, y + 12, t, 8, "tk", null, 600) + B(14, y + 16, 60, "m", 3) + R(176, y + 3, 20, 16, i === 0 ? "as" : "bg", 4) + Tx(186, y + 14, "⋯", 9, i === 0 ? "ta" : "tm", "middle", 700) + R(10, y + 24, 192, 1, "bd", 0); });
      return r + R(124, 32, 76, 60, "bgs", 5) + Tx(132, 46, "Bearbeiten", 7, "tk") + Tx(132, 59, "Duplizieren", 7, "tk") + R(124, 66, 76, 1, "bd", 0) + Tx(132, 80, "Löschen", 7, "td", null, 600);
    }
    return MN0(n);
  };

  /* ------------------------------------------------------------------ */
  function variant(code) {
    var m = /^([A-Z]{2})-(\d+)/.exec(code || ""); if (!m) return "";
    var fn = A[m[1]]; if (!fn) return "";
    return svg(fn(+m[2]));
  }
  var COMP = {
    C1_Buttons: function () {
      return svg(R(26, 22, 160, 82, "f", 6) + B(38, 34, 70, "k", 6) + lines(38, 48, [130]) + btn(118, 76, 56, 18, "a", 3, "Speichern") + btn(58, 76, 56, 18, "ao", 3, "Vorlage", "ta") + Tx(42, 88, "", 8));
    },
    C2_ButtonStile: function () {
      var s = "", L = ["a|4", "a|12", "ao|4", "as|4", "a|0", "f|4"];
      L.forEach(function (d, i) { var p = d.split("|"), x = 18 + (i % 3) * 60, y = 30 + Math.floor(i / 3) * 40; s += btn(x, y, 54, 22, p[0], +p[1], "Buchen", p[0] === "a" ? "ton" : p[0] === "f" ? "tk" : "ta", 8); });
      return svg(s);
    },
    E2_Iconset: function () {
      var s = "";
      [0, 2, 6].forEach(function (si, r) { var set = ICONS.sets[si]; if (!set) return; s += Tx(16, 30 + r * 34, set.code, 8, "tm", null, 600); for (var i = 0; i < 5; i++) s += setIcon(set, i, 52 + i * 30, 16 + r * 34, 20, "ik"); });
      return svg(s);
    },
    D1_Textfelder: function () { return svg(A.FF(2)); },
    H2_Meldungen: function () { return svg(A.NT(1)); }
  };
  function component(id, firstCode) { return COMP[id] ? COMP[id]() : variant(firstCode); }

  /* Stilrichtungen S1–S3: größere Mockups mit echter Schrift. */
  function style(id) {
    var w = 360, h = 224, s = '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="10" class="bg"/>';
    var ic4 = function (x, y, gap) { return ["magnifying-glass", "bell", "user", "gear"].map(function (k, i) { return ph(k, x + i * gap, y, 16, "ik"); }).join(""); };
    if (id === "S1") {
      s += R(0, 0, w, 36, "bg", 0) + R(14, 13, 10, 10, "k", 2) + Tx(30, 22, "Praxis Muster", 10, "tk", null, 700) + Tx(170, 22, "Start · Angebot · Kontakt", 8.5, "tm") + btn(296, 9, 52, 18, "a", 4, "Termin", "ton", 8) + R(0, 36, w, 1, "bd", 0) +
        Tx(20, 72, "Beratung für alle", 17, "tk", null, 700) + Tx(20, 90, "Ruhig, klar, vertrauenswürdig.", 9.5, "tm") + btn(20, 102, 76, 22, "a", 4, "Termin buchen", "ton", 8) + btn(102, 102, 74, 22, "ao", 4, "Mehr erfahren", "ta", 8) +
        R(206, 52, 138, 80, "pn", 4) + Pa("M216 124 l30 -34 l18 18 l14 -12 l38 28 z", "m o5") +
        [0, 1, 2].map(function (i) { var x = 20 + i * 110; return R(x, 146, 100, 62, "f", 4) + R(x, 146, 100, 26, "pn", 4) + B(x + 8, 180, 60, "k") + B(x + 8, 190, 80); }).join("");
    } else if (id === "S2") {
      s += R(0, 0, w, 36, "bg", 0) + R(14, 12, 12, 12, "a", 6) + Tx(32, 22, "Produkt", 10, "tk", null, 700) + Tx(170, 22, "Funktionen · Preise", 8.5, "tm") + btn(282, 8, 66, 20, "a", 10, "Starten →", "ton", 8) +
        R(10, 42, 340, 96, "as", 14) + Tx(180, 80, "Groß denken.", 22, "tk", "middle", 800) + Tx(180, 98, "Markant, mit Fläche und Kontrast.", 9.5, "tm", "middle") + btn(110, 108, 74, 22, "a", 11, "Jetzt starten", "ton", 8) + btn(190, 108, 60, 22, "bg", 11, "Demo", "ta", 8) +
        R(10, 146, 168, 66, "k", 14) + Tx(24, 172, "Bento", 12, "tbg", null, 700) + B(24, 182, 90, "bg").replace('class="bg"', 'class="bg" opacity=".5"') + R(184, 146, 80, 66, "pn", 14) + R(270, 146, 80, 66, "a", 14);
    } else {
      s += R(0, 0, 40, h, "sb", 0) + R(12, 12, 16, 16, "k", 3) + R(10, 44, 20, 20, "as", 3) + ph("house", 13, 47, 14, "ia") + ph("bell", 13, 74, 14, "im") + ph("user", 13, 100, 14, "im") + ph("gear", 13, 126, 14, "im") +
        Tx(54, 28, "Termine", 13, "tk", null, 700) + btn(236, 14, 50, 20, "f", 2, "Filter", "tk", 8) + btn(292, 14, 54, 20, "a", 2, "+ Neu", "ton", 8) + R(40, 44, 320, 1, "bd", 0) +
        R(54, 54, 120, 18, "f", 2) + ph("magnifying-glass", 58, 57, 12, "im") + Tx(74, 66, "Suchen …", 8, "tm") + btn(180, 54, 50, 18, "sb", 2, "Status ▾", "tk", 7.5);
      ["Mo 09:00 · Beratung", "Mo 10:30 · Kontrolle", "Di 08:15 · Erstgespräch", "Di 14:00 · Nachsorge", "Mi 11:00 · Beratung", "Mi 16:30 · Kontrolle"].forEach(function (t, i) {
        var y = 82 + i * 22; s += R(54, y + 16, 292, 1, "bd", 0) + R(56, y + 2, 9, 9, i === 1 ? "a" : "f", 1.5) + (i === 1 ? check(57.2, y + 2.6) : "") + Tx(74, y + 10, t, 8.5, "tk") + btn(296, y, 44, 13, i % 3 === 0 ? "oks" : "sb", 2, i % 3 === 0 ? "bestätigt" : "offen", i % 3 === 0 ? "tok" : "tm", 6.5);
      });
    }
    s += '<rect x=".5" y=".5" width="' + (w - 1) + '" height="' + (h - 1) + '" rx="10" class="ln"/>';
    return '<svg class="art style-art" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Beispiel ' + id + '">' + s + "</svg>";
  }

  window.WPArt = { variant: variant, component: component, style: style };
})();
