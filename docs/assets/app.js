/* Website-Patterns – Pages-Seite.
   Kein Framework, kein Build: Hash-Routing, Rendering aus window.WP (data.js). */
(function () {
  "use strict";
  var WP = window.WP;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("wp:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("wp:" + k, JSON.stringify(v)); } catch (e) { /* privat */ } }
  };

  /* ------------------------------------------------------------ Icons --- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    desktop: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    tablet: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    doc: '<path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7Z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
    swatch: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="15.5" cy="10" r="1.2"/><path d="M12 21a2.5 2.5 0 0 1 0-5h1.5a2 2 0 0 0 0-4"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5M8 7h7"/>',
    hash: '<path d="M5 9h14M5 15h14M10 3 8 21M16 3l-2 18"/>',
    stack: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>'
  };
  var ic = function (n, cls) { return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || "") + "</svg>"; };
  var LOGO = '<svg viewBox="0 0 26 26" aria-hidden="true"><rect x="0" y="0" width="12" height="12" rx="2.5" fill="var(--ink)"/><rect x="14" y="0" width="12" height="5" rx="1.5" fill="var(--accent)"/><rect x="14" y="7" width="12" height="5" rx="1.5" fill="var(--accent-subtle)" stroke="var(--accent)"/><rect x="0" y="14" width="5" height="12" rx="1.5" fill="var(--border-strong)"/><rect x="7" y="14" width="19" height="12" rx="2.5" fill="var(--surface-muted)" stroke="var(--border-strong)"/></svg>';

  /* ------------------------------------------------------------ Daten --- */
  var ORDER = [];
  WP.categories.forEach(function (c) { c.items.forEach(function (id) { ORDER.push(id); }); });
  var comp = function (id) { return WP.components[id]; };
  var catOf = function (letter) { return WP.categories.filter(function (c) { return c.letter === letter; })[0]; };
  var ghUrl = function (path) { return "https://github.com/" + WP.repo + "/blob/main/" + path; };

  /* ------------------------------------------------------------ Theme --- */
  var theme = store.get("theme", null) || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function applyTheme(t, persist) {
    theme = t; document.documentElement.dataset.theme = t; if (persist) store.set("theme", t);
    var b = $("#themeBtn"); if (b) { b.innerHTML = ic(t === "dark" ? "sun" : "moon"); b.setAttribute("aria-label", t === "dark" ? "Helles Design" : "Dunkles Design"); }
    $$("iframe[data-preview]").forEach(function (f) { f.dataset.theme = t; });
    $$("[data-t]").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.t === t); });
    $$("iframe[data-preview], iframe[data-thumb]").forEach(syncFrameTheme);
  }
  function syncFrameTheme(f) {
    var t = f.dataset.theme || theme;
    try { f.contentDocument.documentElement.dataset.theme = t; } catch (e) { /* file:// */ }
  }

  /* ---------------------------------------------------------- Auswahl --- */
  var picked = store.get("picked", []);
  function codeSort(a, b) {
    var ia = ORDER.indexOf((WP.codes[a] || {}).comp), ib = ORDER.indexOf((WP.codes[b] || {}).comp);
    if (a[0] === "S" && a[1] !== "N" && a.length === 2) ia = -1;
    if (b[0] === "S" && b[1] !== "N" && b.length === 2) ib = -1;
    if (ia !== ib) return ia - ib;
    return a.localeCompare(b, "de", { numeric: true });
  }
  function togglePick(code) {
    var i = picked.indexOf(code);
    if (i >= 0) picked.splice(i, 1);
    else {
      if (/^S[1-3]$/.test(code)) picked = picked.filter(function (c) { return !/^S[1-3]$/.test(c); });
      picked.push(code);
    }
    picked.sort(codeSort); store.set("picked", picked); renderTray();
    $$('[data-pick="' + code + '"]').forEach(function (b) { b.setAttribute("aria-pressed", picked.indexOf(code) >= 0); });
    $$("[data-style-pick]").forEach(function (b) { b.setAttribute("aria-pressed", picked.indexOf(b.dataset.stylePick) >= 0); });
  }
  function renderTray() {
    var t = $("#tray");
    if (!picked.length) { t.classList.remove("show"); return; }
    t.classList.add("show");
    $(".codes", t).innerHTML = picked.map(function (c) { return '<button type="button" data-unpick="' + c + '" title="' + c + ' entfernen">' + c + "</button>"; }).join("");
    $(".lbl", t).textContent = "Meine Auswahl (" + picked.length + ")";
  }
  function copy(text, msg) {
    var done = function () { toast(msg || "Kopiert"); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() { var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) { toast("Kopieren nicht möglich"); } ta.remove(); }
  }
  var toastTimer;
  function toast(msg) {
    var old = $(".toast"); if (old) old.remove();
    var d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status");
    d.innerHTML = ic("check") + esc(msg); document.body.appendChild(d);
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { d.remove(); }, 2200);
  }

  /* ------------------------------------------------------------ Shell --- */
  var NAV = [
    { id: "start", href: "#/", label: "Start" },
    { id: "entscheidungshilfe", href: "#/entscheidungshilfe", label: "Entscheidungshilfe" },
    { id: "komponenten", href: "#/komponenten", label: "Komponenten" },
    { id: "grundlagen", href: "#/grundlagen", label: "Grundlagen" },
    { id: "zusammenspiel", href: "#/zusammenspiel", label: "Zusammenspiel" },
    { id: "quellen", href: "#/quellen", label: "Quellen" }
  ];
  function shell() {
    document.body.innerHTML =
      '<a class="skip" href="#main">Zum Inhalt springen</a>' +
      '<header class="topbar"><div class="wrap">' +
        '<button class="iconbtn menubtn" id="menuBtn" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="drawer">' + ic("menu") + "</button>" +
        '<a class="brand" href="#/">' + LOGO + "<span>Website-Patterns</span></a>" +
        '<nav class="mainnav" aria-label="Hauptnavigation">' + NAV.map(function (n) { return '<a href="' + n.href + '" data-nav="' + n.id + '">' + n.label + "</a>"; }).join("") + "</nav>" +
        '<div class="tb-spacer"></div>' +
        '<div class="tb-actions">' +
          '<button class="searchbtn" id="searchBtn" type="button" aria-label="Suchen">' + ic("search") + "<span>Codes, Bausteine …</span><kbd>" + (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Strg") + " K</kbd></button>" +
          '<button class="iconbtn" id="themeBtn" type="button"></button>' +
          '<a class="iconbtn" href="https://github.com/' + WP.repo + '" target="_blank" rel="noopener" aria-label="Repository auf GitHub">' + ic("github") + "</a>" +
        "</div></div></header>" +
      '<div class="drawer" id="drawer"><div class="scrim" data-close></div><nav aria-label="Navigation">' +
        '<a class="brand" href="#/">' + LOGO + "<span>Website-Patterns</span></a>" +
        NAV.map(function (n) { return '<a class="dl" href="' + n.href + '" data-nav="' + n.id + '">' + n.label + "</a>"; }).join("") +
        WP.categories.map(function (c) {
          return '<div class="grp">' + c.letter + " · " + esc(c.name) + "</div>" + c.items.map(function (id) { var k = comp(id); return '<a class="dc" href="#/k/' + id + '">' + k.key + " " + esc(k.name) + "</a>"; }).join("");
        }).join("") +
      "</nav></div>" +
      '<main id="main" tabindex="-1"></main>' +
      '<footer class="footer"><div class="wrap"><div class="cols">' +
        '<div><a class="brand" href="#/">' + LOGO + '<span>Website-Patterns</span></a><p>Neutrales Nachschlagewerk für Websites und Web-Apps: Bausteine mit festen Codes, Regeln und Live-Vorschauen.</p></div>' +
        '<div><h5>Einstieg</h5><a href="#/entscheidungshilfe">Entscheidungshilfe</a><a href="#/komponenten">Alle Komponenten</a><a href="#/grundlagen">Grundregeln &amp; Tokens</a></div>' +
        '<div><h5>Bereiche</h5>' + WP.categories.slice(0, 4).map(function (c) { return '<a href="#/komponenten/' + c.letter + '">' + c.letter + " · " + esc(c.name) + "</a>"; }).join("") + "</div>" +
        '<div><h5>&nbsp;</h5>' + WP.categories.slice(4).map(function (c) { return '<a href="#/komponenten/' + c.letter + '">' + c.letter + " · " + esc(c.name) + "</a>"; }).join("") + "</div>" +
      '</div><div class="bottom"><span>Icons: Phosphor, Tabler, Heroicons, Iconoir, Bootstrap (MIT) · Lucide (ISC) · Material Symbols (Apache 2.0)</span><a href="#/quellen" style="display:inline;padding:0">Quellen &amp; Lizenzen</a></div></div></footer>' +
      '<div class="tray" id="tray" role="region" aria-label="Meine Auswahl"><span class="lbl"></span><div class="codes"></div>' +
        '<button class="btn sm primary" type="button" data-copy-line>' + ic("copy") + "Code-Zeile kopieren</button>" +
        '<button class="btn sm ghost" type="button" data-clear aria-label="Auswahl leeren">' + ic("x") + "</button></div>" +
      '<div class="palette" id="palette" role="dialog" aria-modal="true" aria-label="Suche"><div class="scrim" data-close></div><div class="box">' +
        '<div class="q">' + ic("search") + '<input id="pq" type="search" placeholder="Code (z. B. HD-3), Baustein oder Seite suchen …" autocomplete="off" spellcheck="false" aria-controls="pres"></div>' +
        '<ul id="pres" role="listbox"></ul><div class="foot"><span><kbd>↑</kbd> <kbd>↓</kbd> auswählen</span><span><kbd>↵</kbd> öffnen</span><span><kbd>Esc</kbd> schließen</span></div></div></div>';
    applyTheme(theme); renderTray();
  }

  /* ------------------------------------------------------------ Views --- */
  function heroArt() {
    var r = function (cls, x, y, w, h, d, label, tcls) {
      return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" style="animation-delay:' + d + 'ms"/>' +
        (label ? '<text class="' + tcls + '" x="' + (x + 14) + '" y="' + (y + h - 14) + '" style="animation:tile .6s ' + (d + 150) + 'ms both">' + label + "</text>" : "");
    };
    return '<div class="hero-art" aria-hidden="true"><svg viewBox="0 0 470 386">' +
      r("ink", 0, 0, 210, 210, 0, "HD-1", "t-ink") + r("gray", 222, 0, 98, 98, 60) + r("acc", 332, 0, 138, 98, 120, "BT-1", "t-on") +
      r("accs", 222, 110, 98, 100, 180, "NT-3", "t-acc") + r("gray", 332, 110, 138, 100, 240, "FF-1", "t-mut") +
      r("gray", 0, 222, 98, 98, 300) + r("accs", 110, 222, 210, 98, 360, "GR-2 Bento", "t-acc") + r("ink", 332, 222, 138, 164, 420, "SN-2", "t-ink") +
      r("gray", 0, 332, 320, 54, 480, "FT-2", "t-mut") + "</svg></div>";
  }

  function viewHome() {
    var s = WP.stats;
    var line = ["S1", "LY-2", "HD-3", "MN-2", "FT-2", "BS-1", "IS-1"];
    return '<div class="view">' +
      '<section class="hero"><div class="wrap"><div>' +
        '<p class="eyebrow">Pattern-Bibliothek für Websites &amp; Web-Apps</p>' +
        "<h1>Bausteine mit Codes.<br><em>Entscheidungen</em> mit Begründung.</h1>" +
        '<p class="lead">Ein neutrales Nachschlagewerk: ' + s.components + " Komponenten mit " + s.variants + " Varianten, jede mit festem Code, klaren Regeln und Live-Vorschau – plus eine Entscheidungshilfe, was zusammenpasst und was nicht.</p>" +
        '<div class="ctas"><a class="btn primary" href="#/entscheidungshilfe">Stilrichtung wählen ' + ic("arrow") + '</a><a class="btn tertiary" href="#/komponenten">Komponenten ansehen</a></div>' +
        '<div class="codeline"><span class="lbl">Eine Seite als Code-Zeile:</span>' + line.map(function (c, i) { return '<a class="chip" style="animation-delay:' + (500 + i * 70) + 'ms" href="#/code/' + c + '">' + c + "</a>"; }).join("") + "</div>" +
      "</div>" + heroArt() + "</div>" +
      '<div class="wrap"><div class="stats">' +
        '<div class="stat"><b>' + s.components + "</b><span>Komponenten in 8 Bereichen</span></div>" +
        '<div class="stat"><b>' + s.variants + "</b><span>Varianten mit festem Code</span></div>" +
        '<div class="stat"><b>' + s.icons + "</b><span>Icons in " + s.iconStyles + " Stilen</span></div>" +
        '<div class="stat"><b>' + s.styles + "</b><span>Stilrichtungen S1–S3</span></div>" +
      "</div></div></section>" +

      '<section class="section"><div class="wrap"><div class="section-head"><div><p class="eyebrow">So gehst du vor</p><h2>In drei Schritten zur fertigen Code-Zeile</h2></div></div>' +
        '<div class="steps">' +
          '<div class="step"><h3>Stilrichtung wählen</h3><p>Informationsseite, Kampagne oder Werkzeug? Die Entscheidungshilfe ordnet dein Projekt S1, S2 oder S3 zu.</p></div>' +
          '<div class="step"><h3>Varianten auswählen</h3><p>Pro Bereich die empfohlenen Codes ansehen, live vergleichen und mit <b>+</b> in die Auswahl übernehmen.</p></div>' +
          '<div class="step"><h3>Code-Zeile festhalten</h3><p>Die Auswahl als Zeile kopieren – z. B. <code>S1 · LY-2 · HD-3</code>. Damit lässt sich die Seite später genau so bauen.</p></div>' +
        "</div></div></section>" +

      '<section class="section"><div class="wrap"><div class="section-head"><div><p class="eyebrow">Entscheidungshilfe</p><h2>Drei Stilrichtungen</h2><p>Nicht jede Variante passt zu jeder anderen. Jede Stilrichtung bündelt Bausteine, die zusammengehören.</p></div><a class="btn ghost" href="#/entscheidungshilfe">Alle Empfehlungen ' + ic("arrow") + "</a></div>" +
        '<div class="styles">' + WP.decision.styles.map(function (st) {
          return '<a class="style-card" href="#/entscheidungshilfe/' + st.id + '"><span class="chip solid">' + st.id + "</span><h3>" + esc(st.name) + "</h3><p>" + esc(st.question) + '</p><span class="more">Empfehlungen ansehen ' + ic("arrow") + "</span></a>";
        }).join("") + "</div>" +
        (WP.image ? '<figure class="figure"><img src="' + WP.image + '" alt="Drei Stilrichtungen im Vergleich: S1 Klassisch-ruhig, S2 Modern-markant, S3 App-kompakt" loading="lazy" width="760" height="350"></figure>' : "") +
      "</div></section>" +

      '<section class="section"><div class="wrap"><div class="section-head"><div><p class="eyebrow">Zusammenspiel</p><h2>Von der Idee bis live</h2><p>Wie GitHub, Cloudflare, Supabase und Claude Code zusammenarbeiten – mit Schaubildern, Regeln und einer Vorlage für neue Projekte.</p></div><a class="btn ghost" href="#/zusammenspiel">Ganz ansehen ' + ic("arrow") + "</a></div>" +
        '<figure class="diagram home-dg" data-diagram="overview"></figure></div></section>' +

      '<section class="section"><div class="wrap"><div class="section-head"><div><p class="eyebrow">Komponenten</p><h2>Alle Bausteine auf einen Blick</h2><p>Jede Komponente mit Live-Vorschau in Hell und Dunkel, Varianten, Einsatzregeln und Quellen.</p></div><a class="btn ghost" href="#/komponenten">Filtern &amp; suchen ' + ic("arrow") + "</a></div>" +
        WP.categories.map(catBlock).join("") +
      "</div></section></div>";
  }

  function card(id) {
    var c = comp(id);
    var vs = c.variants.filter(function (v) { return v.kind !== "iv"; });
    return '<a class="card" href="#/k/' + id + '"><div class="thumb"><iframe data-thumb src="components/' + id + "/index.html?theme=" + theme + '" loading="lazy" tabindex="-1" aria-hidden="true" title="" data-theme-sync></iframe></div>' +
      '<div class="card-body"><div class="top"><span class="key">' + c.key + "</span>" + c.prefixes.map(function (p) { return '<span class="chip">' + p + "</span>"; }).join("") + "</div>" +
      "<h4>" + esc(c.name) + "</h4><p>" + stripTags(c.summary) + '</p><div class="meta">' + vs.length + " Varianten</div></div></a>";
  }
  function catBlock(cat) {
    return '<div class="cat-block"><div class="cat-title"><span class="letter">' + cat.letter + "</span><h3>" + esc(cat.name) + '</h3><span class="n">' + cat.items.length + " Komponenten</span></div>" +
      '<div class="cards">' + cat.items.map(card).join("") + "</div></div>";
  }
  function stripTags(h) { var d = document.createElement("div"); d.innerHTML = h; return esc(d.textContent); }

  function viewComponents(letter) {
    return '<div class="view"><div class="wrap"><div class="content">' +
      '<div class="page-head"><p class="eyebrow">Komponenten</p><h1>Alle Bausteine</h1><p class="lead">' + WP.stats.components + " Komponenten in acht Bereichen. Nach Bereich filtern oder nach Name, Code und Beschreibung suchen.</p></div>" +
      '<div class="filterbar" style="margin-top:32px"><label class="field">' + ic("search") + '<span class="sr-only">Filtern</span><input id="cf" type="search" placeholder="Filtern, z. B. „Dialog“ oder „BS“"></label>' +
        '<div class="seg" role="group" aria-label="Bereich"><button type="button" data-cat="" aria-pressed="' + !letter + '">Alle</button>' +
        WP.categories.map(function (c) { return '<button type="button" data-cat="' + c.letter + '" aria-pressed="' + (letter === c.letter) + '">' + c.letter + " · " + esc(c.name) + "</button>"; }).join("") + "</div></div>" +
      '<div id="clist"></div></div></div></div>';
  }
  function filterComponents() {
    var q = ($("#cf").value || "").trim().toLowerCase();
    var letter = ($('.seg [aria-pressed="true"]') || {}).dataset ? $('.seg [aria-pressed="true"]').dataset.cat : "";
    var cats = WP.categories.filter(function (c) { return !letter || c.letter === letter; }).map(function (c) {
      return { letter: c.letter, name: c.name, items: c.items.filter(function (id) {
        if (!q) return true; var k = comp(id);
        var hay = [k.key, k.name, k.category, stripTags(k.summary), k.prefixes.join(" "), k.variants.map(function (v) { return v.code + " " + v.title; }).join(" ")].join(" ").toLowerCase();
        return hay.indexOf(q) >= 0;
      }) };
    }).filter(function (c) { return c.items.length; });
    $("#clist").innerHTML = cats.length ? cats.map(catBlock).join("") : '<div class="empty">Keine Komponente passt zu „' + esc(q) + "“.</div>";
  }

  function sidenav(current) {
    return '<aside class="sidenav" aria-label="Komponenten"><div class="grp">Einstieg</div>' +
      '<a href="#/entscheidungshilfe"' + (current === "entscheidungshilfe" ? ' aria-current="page"' : "") + ">" + ic("compass") + " Entscheidungshilfe</a>" +
      '<a href="#/grundlagen"' + (current === "grundlagen" ? ' aria-current="page"' : "") + ">" + ic("swatch") + " Grundlagen</a>" +
      '<a href="#/zusammenspiel"' + (current === "zusammenspiel" ? ' aria-current="page"' : "") + ">" + ic("stack") + " Zusammenspiel</a>" +
      '<a href="#/quellen"' + (current === "quellen" ? ' aria-current="page"' : "") + ">" + ic("book") + " Quellen</a>" +
      WP.categories.map(function (c) {
        return '<div class="grp">' + c.letter + " · " + esc(c.name) + "</div>" + c.items.map(function (id) {
          var k = comp(id); return '<a href="#/k/' + id + '"' + (current === id ? ' aria-current="page"' : "") + "><b>" + k.key + "</b>" + esc(k.name) + "</a>";
        }).join("");
      }).join("") + "</aside>";
  }

  function viewComponent(id, focusCode) {
    var c = comp(id); if (!c) return viewNotFound();
    var i = ORDER.indexOf(id), prev = ORDER[i - 1], next = ORDER[i + 1];
    var vs = c.variants;
    var secs = c.sections;
    var by = function (k) { return secs.filter(function (s) { return s.kind === k; })[0]; };
    var doS = by("do"), dontS = by("dont"), whenS = by("when"), refS = by("refs");
    var others = secs.filter(function (s) { return s.kind === "other"; });
    var toc = [["vorschau", "Live-Vorschau"], ["varianten", "Varianten"]];
    if (whenS) toc.push(["wann", "Wann einsetzen"]);
    if (doS || dontS) toc.push(["regeln", "Do & Don't"]);
    others.forEach(function (s) { toc.push([s.id, s.title]); });
    if (refS) toc.push(["referenzen", "Referenzen"]);
    var std = vs.filter(function (v) { return v.kind !== "iv"; }), iv = vs.filter(function (v) { return v.kind === "iv"; });

    var vcard = function (v) {
      var on = picked.indexOf(v.code) >= 0;
      return '<div class="variant" id="v-' + v.code + '"><div class="vtop"><a class="chip" href="#/code/' + v.code + '">' + v.code + "</a><h4>" + esc(v.title) + "</h4>" +
        '<button class="pick" type="button" data-pick="' + v.code + '" aria-pressed="' + on + '" title="' + v.code + ' zur Auswahl hinzufügen" aria-label="' + v.code + ' zur Auswahl">' + ic("plus") + "</button></div>" +
        (v.desc ? "<p>" + esc(v.desc) + "</p>" : "") + "</div>";
    };

    return '<div class="view"><div class="doc with-toc">' + sidenav(id) +
      '<article class="content">' +
        '<nav class="crumbs" aria-label="Brotkrumen"><a href="#/komponenten">Komponenten</a><span>/</span><a href="#/komponenten/' + c.letter + '">' + c.letter + " · " + esc(c.category) + "</a><span>/</span><span>" + esc(c.name) + "</span></nav>" +
        '<header class="page-head"><h1>' + esc(c.name) + '</h1><p class="lead">' + c.summary + "</p>" +
          '<div class="meta"><span class="chip neutral">' + c.key + "</span>" + c.prefixes.map(function (p) { return '<span class="chip">' + p + "</span>"; }).join("") + "<span>" + std.length + " Varianten" + (iv.length ? " · " + iv.length + " Formvarianten" : "") + "</span></div>" +
          '<div class="actions"><a class="btn sm tertiary" href="' + ghUrl("design-system/components/" + id + "/README.md") + '" target="_blank" rel="noopener">' + ic("doc") + "Richtlinie auf GitHub</a>" +
          '<a class="btn sm ghost" href="components/' + id + '/index.html" target="_blank" rel="noopener">' + ic("ext") + "Vorschau einzeln öffnen</a></div></header>" +

        '<section class="preview" id="vorschau" aria-label="Live-Vorschau"><div class="preview-bar"><span class="title"><span class="dot"></span>Live-Vorschau</span><span class="sp"></span>' +
          '<div class="segbox w" role="group" aria-label="Breite"><button type="button" data-w="100%" aria-pressed="true">' + ic("desktop") + 'Desktop</button><button type="button" data-w="768px" aria-pressed="false">' + ic("tablet") + 'Tablet</button><button type="button" data-w="390px" aria-pressed="false">' + ic("phone") + "Mobil</button></div>" +
          '<div class="segbox" role="group" aria-label="Darstellung"><button type="button" data-t="light" aria-pressed="' + (theme === "light") + '">' + ic("sun") + 'Hell</button><button type="button" data-t="dark" aria-pressed="' + (theme === "dark") + '">' + ic("moon") + "Dunkel</button></div>" +
        '</div><div class="stage"><div class="frame"><iframe data-preview src="components/' + id + "/index.html?theme=" + theme + '" title="Live-Vorschau ' + esc(c.name) + '"></iframe></div></div></section>' +

        '<h2 class="sec-title" id="varianten">Varianten <span class="count">' + std.length + "</span></h2>" +
        '<p style="margin:0;color:var(--ink-muted);font-size:14px">Mit <b>+</b> übernimmst du eine Variante in deine Auswahl; unten erscheint die fertige Code-Zeile.</p>' +
        '<div class="variants">' + std.map(vcard).join("") + "</div>" +
        (iv.length ? '<h3 style="font-size:17px;margin:32px 0 0">Formvarianten (IV)</h3><div class="variants">' + iv.map(vcard).join("") + "</div>" : "") +

        (whenS ? '<h2 class="sec-title" id="wann">Wann einsetzen</h2><div class="prose">' + whenS.html + "</div>" : "") +
        (doS || dontS ? '<h2 class="sec-title" id="regeln">Do &amp; Don\'t</h2><div class="dodont">' +
          (doS ? '<div class="dd do"><h3>' + ic("check") + "Do</h3>" + doS.html + "</div>" : "") +
          (dontS ? '<div class="dd dont"><h3>' + ic("x") + "Don't</h3>" + dontS.html + "</div>" : "") + "</div>" : "") +
        others.map(function (s) { return '<h2 class="sec-title" id="' + s.id + '">' + esc(s.title) + '</h2><div class="prose">' + s.html + "</div>"; }).join("") +
        (refS ? '<h2 class="sec-title" id="referenzen">Referenzen</h2><div class="prose refs">' + refS.html + "</div>" : "") +

        '<nav class="pager" aria-label="Blättern">' +
          (prev ? '<a href="#/k/' + prev + '"><span>← Zurück</span><b>' + comp(prev).key + " " + esc(comp(prev).name) + "</b></a>" : "") +
          (next ? '<a class="next" href="#/k/' + next + '"><span>Weiter →</span><b>' + comp(next).key + " " + esc(comp(next).name) + "</b></a>" : "") +
        "</nav></article>" + tocHtml(toc) + "</div></div>";
  }
  function tocHtml(items) {
    return '<nav class="toc" aria-label="Auf dieser Seite"><p>Auf dieser Seite</p>' + items.map(function (t) { return '<a href="#' + t[0] + '" data-toc="' + t[0] + '">' + esc(t[1]) + "</a>"; }).join("") + "</nav>";
  }

  function viewDecision(style) {
    var pg = WP.pages.entscheidungshilfe, d = WP.decision;
    var rest = pg.sections.filter(function (s) { return !/^Schritt [12]/.test(s.title); });
    var col = function (k) { return style === k ? ' class="on"' : ""; };
    var toc = [["stil", "Stilrichtung wählen"], ["codes", "Codes übernehmen"]].concat(rest.map(function (s) { return [s.id, s.title]; }));
    return '<div class="view"><div class="doc with-toc">' + sidenav("entscheidungshilfe") + '<article class="content">' +
      '<header class="page-head"><p class="eyebrow">Einstieg</p><h1>' + esc(pg.title) + '</h1><div class="lead">' + pg.intro.replace(/<\/?p>/g, "") + "</div></header>" +
      '<h2 class="sec-title" id="stil">Schritt 1 · Stilrichtung wählen</h2><p style="margin:0 0 16px;color:var(--ink-muted)">Wähle die Frage, die am besten zu deinem Projekt passt. Die Empfehlungen unten werden hervorgehoben und die Stilrichtung landet in deiner Auswahl.</p>' +
      '<div class="styles">' + d.styles.map(function (st) {
        return '<button class="style-card" type="button" data-style-pick="' + st.id + '" aria-pressed="' + (picked.indexOf(st.id) >= 0 || style === st.id) + '"><span class="chip solid">' + st.id + "</span><h3>" + esc(st.name) + "</h3><p>" + esc(st.question) + "</p></button>";
      }).join("") + "</div>" +
      (WP.image ? '<figure class="figure"><img src="' + WP.image + '" alt="Drei Stilrichtungen im Vergleich" loading="lazy" width="760" height="350"></figure>' : "") +
      '<h2 class="sec-title" id="codes">Schritt 2 · Codes übernehmen</h2>' +
      '<div class="callout">' + ic("info") + "<span>Klick auf einen Code öffnet die Variante in ihrer Komponente – dort kannst du sie live ansehen und mit <b>+</b> übernehmen.</span></div>" +
      '<div class="table-wrap decision-table"><table><thead><tr><th>Bereich</th><th' + col("S1") + ">S1 Klassisch-ruhig</th><th" + col("S2") + ">S2 Modern-markant</th><th" + col("S3") + ">S3 App-kompakt</th></tr></thead><tbody>" +
        d.rows.map(function (r) { return "<tr><td>" + esc(r.area) + "</td><td" + col("S1") + ">" + r.S1 + "</td><td" + col("S2") + ">" + r.S2 + "</td><td" + col("S3") + ">" + r.S3 + "</td></tr>"; }).join("") +
      "</tbody></table></div>" +
      '<div class="prose wide">' + rest.map(function (s) { return '<h2 id="' + s.id + '">' + esc(s.title) + "</h2>" + s.html; }).join("") + "</div>" +
      "</article>" + tocHtml(toc) + "</div></div>";
  }

  function hexToRgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join(""); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function lum(h) { return hexToRgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

  function viewFoundations() {
    var pg = WP.pages.grundregeln, t = WP.tokens;
    var surf = (t.color.tokens.filter(function (x) { return x.name === "surface"; })[0] || {}).value || { light: "#fff", dark: "#000" };
    var isHex = function (v) { return /^#[0-9a-f]{3,8}$/i.test(v); };
    var sw = t.color.tokens.map(function (tk) {
      var v = tk.value, l = v.light, dk = v.dark;
      var txt = function (bg) { return isHex(bg) && lum(bg) > 0.35 ? "#1c1b19" : "#f4f2ee"; };
      var forText = !/^surface|subtle$|^border$|^scrim|^on-accent/.test(tk.name);
      var r = isHex(l) && forText ? contrast(l, surf.light) : null;
      return '<div class="swatch"><div class="sw"><div style="background:' + l + ";color:" + txt(l) + '">' + esc(l) + '</div><div style="background:' + dk + ";color:" + txt(dk) + '">' + esc(dk) + "</div></div>" +
        '<div class="info"><b>--' + esc(tk.name) + (r ? '<span class="ratio" title="Kontrast zu surface (hell)">' + r.toFixed(1) + ":1</span>" : "") + "</b><p>" + esc(tk.usage) + "</p></div></div>";
    }).join("");
    var typeGroups = (t.type && t.type.groups) || [];
    var typeRows = [["display", "Website-Patterns"], ["h1", "Überschrift erster Ordnung"], ["h2", "Abschnitt mit Überschrift"], ["body", "Fließtext für Beschreibungen und Regeln – gut lesbar."], ["small", "Kleiner Text für Metadaten"], ["label", "Beschriftung"], ["code", "HD-1 · BS-12 · IS-3"]];
    var space = t.spacing.tokens.map(function (s) { return '<div class="scale-row"><code>--' + s.name + "</code><span>" + s.value + '</span><div><div class="bar" style="width:' + s.value + '"></div></div></div>'; }).join("");
    var radii = t.radius.tokens.map(function (r) { return '<div style="border-radius:' + r.value + '">' + r.name.replace("radius-", "") + " · " + r.value + "</div>"; }).join("");
    var toc = pg.sections.map(function (s) { return [s.id, s.title]; }).concat([["farben", "Farben"], ["schrift", "Schrift"], ["abstaende", "Abstände"], ["radien", "Radien"]]);
    return '<div class="view"><div class="doc with-toc">' + sidenav("grundlagen") + '<article class="content">' +
      '<header class="page-head"><p class="eyebrow">Grundlagen</p><h1>Grundregeln &amp; Tokens</h1><div class="lead">' + pg.intro.replace(/<\/?p>/g, "") + '</div>' +
      '<div class="actions"><a class="btn sm tertiary" href="tokens.css" download>' + ic("copy") + 'tokens.css herunterladen</a><a class="btn sm ghost" href="' + ghUrl("design-system/tokens.json") + '" target="_blank" rel="noopener">' + ic("ext") + "tokens.json auf GitHub</a></div></header>" +
      '<div class="prose">' + pg.sections.map(function (s) { return '<h2 id="' + s.id + '">' + esc(s.title) + "</h2>" + s.html; }).join("") + "</div>" +
      '<h2 class="sec-title" id="farben">Farben</h2><p style="margin:0;color:var(--ink-muted);font-size:14px">Links Hell, rechts Dunkel. Die Zahl zeigt den Kontrast zu <code>surface</code> im hellen Design.</p><div class="swatches">' + sw + "</div>" +
      '<h2 class="sec-title" id="schrift">Schrift</h2><div style="margin:16px 0 32px">' + typeRows.map(function (r) { return '<div class="typerow"><code>.' + r[0] + '</code><div class="' + r[0] + '">' + r[1] + "</div></div>"; }).join("") + "</div>" +
      '<h2 class="sec-title" id="abstaende">Abstände</h2><div class="scale">' + space + "</div>" +
      '<h2 class="sec-title" id="radien">Radien</h2><div class="radii">' + radii + "</div>" +
      "</article>" + tocHtml(toc) + "</div></div>";
  }

  function viewPage(key, eyebrow) {
    var pg = WP.pages[key];
    return '<div class="view"><div class="doc with-toc">' + sidenav(key) + '<article class="content">' +
      '<header class="page-head"><p class="eyebrow">' + eyebrow + "</p><h1>" + esc(pg.title) + '</h1><div class="lead">' + pg.intro.replace(/<\/?p>/g, " ") + "</div></header>" +
      '<div class="prose wide">' + pg.sections.map(function (s) { return '<h2 id="' + s.id + '">' + esc(s.title) + "</h2>" + s.html; }).join("") + "</div>" +
      "</article>" + tocHtml(pg.sections.map(function (s) { return [s.id, s.title]; })) + "</div></div>";
  }

  function viewNotFound() {
    return '<div class="view"><div class="wrap"><div class="content" style="padding:96px 0;text-align:center"><p class="eyebrow">404</p><h1 style="font-size:36px">Diese Seite gibt es nicht</h1><p class="lead" style="margin:16px auto 32px">Vielleicht hilft die Suche weiter.</p><a class="btn primary" href="#/">Zur Startseite</a></div></div></div>';
  }

  /* ---------------------------------------------------- Zusammenspiel --- */
  var SVC = {
    you: { name: "Du", c: "var(--ink-muted)" },
    cc: { name: "Claude Code", c: "var(--accent)" },
    gh: { name: "GitHub", c: "var(--ink)" },
    cf: { name: "Cloudflare", c: "var(--warning)" },
    sb: { name: "Supabase", c: "var(--success)" },
    web: { name: "Browser", c: "var(--border-strong)" }
  };
  function viewStack() {
    var pg = WP.pages.zusammenspiel;
    var roles = [
      ["gh", "Das Gedächtnis", "Code, Verlauf, Branches"],
      ["cf", "Das Schaufenster", "liefert die App aus"],
      ["sb", "Der Tresor", "Anmeldung, Daten, Rechte"],
      ["cc", "Die Werkstatt", "setzt Aufträge um"]
    ];
    return '<div class="view"><div class="doc with-toc">' + sidenav("zusammenspiel") + '<article class="content">' +
      '<header class="page-head"><p class="eyebrow">Technik im Überblick</p><h1>So spielen die Dienste zusammen</h1>' +
      '<p class="lead">GitHub, Cloudflare, Supabase und Claude Code – wer was macht, wie eine Anfrage läuft und wie eine Änderung live geht. Kompakt erklärt, mit Schaubildern.</p>' +
      '<div class="actions"><a class="btn sm tertiary" href="' + ghUrl("stack/README.md") + '" target="_blank" rel="noopener">' + ic("doc") + "Als Markdown (für KI)</a></div></header>" +
      '<div class="roles">' + roles.map(function (r) {
        return '<div class="role" style="--svc:' + SVC[r[0]].c + '"><span class="dot"></span><b>' + SVC[r[0]].name + "</b><span>" + r[1] + "</span><small>" + r[2] + "</small></div>";
      }).join("") + "</div>" +
      '<div class="prose wide stack">' + pg.intro.replace(/^<p>.*?<\/p>/, "") + pg.sections.map(function (s) { return '<h2 id="' + s.id + '">' + esc(s.title) + "</h2>" + s.html; }).join("") + "</div>" +
      "</article>" + tocHtml(pg.sections.map(function (s) { return [s.id, s.title]; })) + "</div></div>";
  }

  /* SVG-Bausteine: nur Token-Farben, damit Hell/Dunkel automatisch stimmt. */
  var T = function (x, y, txt, cls, anchor) { return '<text x="' + x + '" y="' + y + '" class="' + cls + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(txt) + "</text>"; };
  function dsvg(w, h, label, body) {
    return '<svg class="dg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(label) + '"><defs>' +
      '<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="dg-head"/></marker></defs>' + body + "</svg>";
  }
  function dbox(x, y, w, h, svc, title, sub) {
    var s = SVC[svc] || SVC.web, lines = [].concat(sub || []);
    var ty = y + h / 2 - (lines.length * 8) + 5;
    return '<g class="dg-node"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" class="dg-box"/>' +
      '<rect x="' + x + '" y="' + y + '" width="6" height="' + h + '" rx="3" style="fill:' + s.c + '"/>' +
      T(x + 20, ty, title, "dg-t") + lines.map(function (l, i) { return T(x + 20, ty + 18 + i * 16, l, "dg-s"); }).join("") + "</g>";
  }
  function darrow(pts, label, lx, ly, anchor) {
    var d = "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L");
    var lab = "";
    if (label) {
      var w = label.length * 6.6 + 14, ax = anchor === "start" ? lx : anchor === "end" ? lx - w : lx - w / 2;
      lab = '<rect x="' + ax + '" y="' + (ly - 13) + '" width="' + w + '" height="19" rx="4" class="dg-lbg"/>' + T(ax + w / 2, ly + 1, label, "dg-l", "middle");
    }
    return '<path d="' + d + '" class="dg-line" marker-end="url(#ah)"/>' + lab;
  }
  function dsteps(items, perRow, label) {
    var W = 760, gap = 28, bw = (W - gap * (perRow - 1)) / perRow, bh = 108, rowGap = 46;
    var rows = Math.ceil(items.length / perRow), H = rows * bh + (rows - 1) * rowGap + 8, body = "";
    items.forEach(function (it, i) {
      var r = Math.floor(i / perRow), c = i % perRow, x = c * (bw + gap), y = 4 + r * (bh + rowGap);
      var s = SVC[it[0]];
      body += '<g class="dg-node"><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="10" class="dg-box"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="5" rx="2" style="fill:' + s.c + '"/>' +
        '<circle cx="' + (x + 22) + '" cy="' + (y + 28) + '" r="11" style="fill:' + s.c + '"/>' + T(x + 22, y + 32, String(i + 1), "dg-n", "middle") +
        T(x + 40, y + 32, it[1], "dg-t") + [].concat(it[2] || []).map(function (l, k) { return T(x + 14, y + 56 + k * 16, l, "dg-s"); }).join("") +
        T(x + bw - 12, y + bh - 10, s.name, "dg-o", "end") + "</g>";
      if (i < items.length - 1) {
        if (c < perRow - 1) body += darrow([[x + bw + 2, y + bh / 2], [x + bw + gap - 3, y + bh / 2]]);
        else { var yb = y + bh, ym = yb + rowGap / 2; body += darrow([[x + bw / 2, yb + 2], [x + bw / 2, ym], [bw / 2, ym], [bw / 2, yb + rowGap - 3]]); }
      }
    });
    return dsvg(W, H, label, body);
  }
  var DIAGRAMS = {
    overview: function () {
      var b = "";
      b += '<rect x="10" y="8" width="480" height="404" rx="14" class="dg-zone"/>' + T(26, 30, "ENTWICKLUNG", "dg-z");
      b += '<rect x="510" y="8" width="240" height="404" rx="14" class="dg-zone"/>' + T(526, 30, "BETRIEB", "dg-z");
      b += dbox(30, 46, 200, 64, "you", "Du", "Auftrag in Worten");
      b += dbox(30, 178, 200, 76, "cc", "Claude Code", ["arbeitet im Repository", "nach CLAUDE.md"]);
      b += dbox(270, 178, 200, 76, "gh", "GitHub", ["Code, Migrationen,", "Verlauf"]);
      b += dbox(530, 46, 200, 76, "cf", "Cloudflare", ["liefert die App aus", "(statische Dateien)"]);
      b += dbox(530, 178, 200, 76, "web", "Browser", "der Nutzer");
      b += dbox(530, 316, 200, 80, "sb", "Supabase", ["Datenbank, Anmeldung,", "Rechte (RLS)"]);
      b += darrow([[130, 112], [130, 175]], "Auftrag", 130, 148);
      b += darrow([[232, 216], [267, 216]]);
      b += T(250, 270, "commit & push", "dg-l", "middle");
      b += darrow([[370, 176], [370, 84], [527, 84]], "main ⇒ live", 448, 84);
      b += darrow([[130, 256], [130, 356], [527, 356]], "Migrationen (SQL)", 300, 356);
      b += darrow([[630, 176], [630, 125]], "lädt App", 630, 154);
      b += darrow([[630, 256], [630, 313]], "Login & Daten", 630, 288);
      return dsvg(760, 420, "Überblick: Du gibst Claude Code einen Auftrag. Claude Code pusht nach GitHub, Cloudflare veröffentlicht main automatisch, Migrationen gehen an Supabase. Der Browser lädt die App von Cloudflare und spricht für Login und Daten direkt mit Supabase.", b);
    },
    request: function () {
      var lanes = [["web", "Browser", 84], ["cf", "Cloudflare", 276], ["sb", "Supabase Auth", 468], ["sb", "Supabase DB", 660]], b = "";
      lanes.forEach(function (l) {
        b += '<line x1="' + l[2] + '" y1="62" x2="' + l[2] + '" y2="400" class="dg-life"/>';
        b += '<rect x="' + (l[2] - 78) + '" y="8" width="156" height="46" rx="10" class="dg-box"/><rect x="' + (l[2] - 78) + '" y="8" width="156" height="5" rx="2" style="fill:' + SVC[l[0]].c + '"/>' + T(l[2], 37, l[1], "dg-t", "middle");
      });
      var msg = function (from, to, y, label) {
        var x1 = lanes[from][2], x2 = lanes[to][2], dir = x2 > x1 ? 1 : -1;
        return darrow([[x1 + dir * 4, y], [x2 - dir * 6, y]]) + T((x1 + x2) / 2, y - 8, label, "dg-l", "middle");
      };
      b += msg(0, 1, 98, "1 · Seite öffnen");
      b += msg(1, 0, 142, "2 · index.html, app.js");
      b += msg(0, 2, 192, "3 · Anmelden (E-Mail, Passwort)");
      b += msg(2, 0, 236, "4 · Sitzung (JWT)");
      b += msg(0, 3, 286, "5 · Abfrage + JWT + öffentlicher Schlüssel");
      b += '<rect x="572" y="304" width="176" height="44" rx="8" class="dg-hl"/>' + T(660, 323, "6 · RLS prüft", "dg-t", "middle") + T(660, 340, "Person und Rolle", "dg-s", "middle");
      b += msg(3, 0, 384, "7 · nur erlaubte Zeilen");
      return dsvg(760, 404, "Weg einer Anfrage in sieben Schritten: Seite von Cloudflare laden, bei Supabase anmelden, mit Sitzung Daten abfragen, Datenbank prüft per RLS und liefert nur erlaubte Zeilen.", b);
    },
    workflow: function () {
      return dsteps([
        ["you", "Auftrag", ["Was, für wen, warum –", "in normalen Worten"]],
        ["cc", "Branch", ["eigene Arbeitslinie,", "main bleibt sauber"]],
        ["cc", "Ändern", ["Code, Doku und", "ggf. Migration"]],
        ["cc", "Prüfen", ["Typen · Tests · Build", "müssen grün sein"]],
        ["cc", "Commit", ["Nachricht aus", "Nutzersicht"]],
        ["gh", "Push", ["zu GitHub; optional", "Vorschau-Adresse"]],
        ["gh", "Merge in main", ["die bewusste Freigabe –", "nach deinem OK"]],
        ["cf", "Live", ["Cloudflare baut und", "veröffentlicht"]]
      ], 4, "Von der Idee bis live in acht Schritten");
    },
    migration: function () {
      return dsteps([
        ["cc", "Migration", ["neue SQL-Datei", "in migrations/"]],
        ["cc", "Test-DB", ["in leere Postgres-", "Instanz einspielen"]],
        ["cc", "RLS-Tests", ["je Rolle prüfen –", "alles grün?"]],
        ["gh", "Commit", ["Schema-Verlauf", "im Repository"]],
        ["sb", "Einspielen", ["in Produktion –", "nur nach OK"]]
      ], 5, "Datenbank ändern in fünf Schritten");
    },
    rls: function () {
      return dsteps([
        ["web", "Abfrage", ["mit Sitzung (JWT):", "select * from buchungen"]],
        ["sb", "Regel prüft", ["created_by = auth.uid()", "oder ist_admin()"]],
        ["sb", "Ergebnis", ["nur eigene Zeilen –", "Admin sieht alle"]]
      ], 3, "Row Level Security: Jede Abfrage wird gegen die Regel der Tabelle geprüft");
    },
    secrets: function () {
      var cols = [
        ["success", "Öffentlich", "darf ins Repo und in den Browser", ["Supabase-Projekt-URL", "publishable / anon key", "Name des Workers"]],
        ["warning", "Geheim", "nur auf dem Server, als Secret", ["Supabase secret /", "service_role key", "API-Schlüssel fremder Dienste", "→ Edge Function oder", "  wrangler secret put"]],
        ["danger", "Nie", "an keiner Stelle im Projekt", ["Passwörter in Code oder Chat", "Geheimnisse in Git –", "auch nicht kurz", "echte Personendaten in Tests"]]
      ], b = "", w = 236, gap = 26;
      cols.forEach(function (c, i) {
        var x = i * (w + gap);
        b += '<rect x="' + x + '" y="4" width="' + w + '" height="200" rx="12" class="dg-box"/>' +
          '<rect x="' + x + '" y="4" width="' + w + '" height="62" rx="12" style="fill:var(--' + c[0] + '-subtle)"/><rect x="' + x + '" y="52" width="' + w + '" height="14" style="fill:var(--' + c[0] + '-subtle)"/>' +
          T(x + 18, 32, c[1], "dg-h", null).replace('class="dg-h"', 'class="dg-h" style="fill:var(--' + c[0] + ')"') + T(x + 18, 52, c[2], "dg-s") +
          c[3].map(function (l, k) { return T(x + 18, 94 + k * 24, (l.charAt(0) === " " || l.charAt(0) === "→" ? "" : "• ") + l.trim(), "dg-s dg-li"); }).join("");
      });
      return dsvg(760, 208, "Schlüssel und Geheimnisse: öffentlich sind URL und publishable key; geheim und nur auf dem Server sind service_role key und fremde API-Schlüssel; nie ins Projekt gehören Passwörter, Geheimnisse in Git und echte Personendaten.", b);
    }
  };
  function renderDiagrams() {
    $$("figure.diagram[data-diagram]").forEach(function (f) {
      var fn = DIAGRAMS[f.dataset.diagram]; if (!fn) return;
      var pre = f.querySelector("pre");
      f.innerHTML = '<div class="dg-wrap">' + fn() + "</div>" + (pre ? '<details><summary>Als Text anzeigen</summary>' + pre.outerHTML + "</details>" : "");
    });
  }

  /* ----------------------------------------------------------- Router --- */
  var current = "";
  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    if (/^[a-z0-9-]+$/i.test(h) && document.getElementById(h)) return; // Sprung innerhalb der Seite
    var parts = h.split("/"), main = $("#main"), nav = "start", html, after = null, title = "";
    var legacy = /^[A-H]\d_/.test(h) ? h : null; // alte Links (#A1_Spalten)
    if (legacy) { location.replace("#/k/" + legacy); return; }
    if (parts[0] === "code" && parts[1]) {
      var code = decodeURIComponent(parts[1]);
      if (/^S[1-3]$/.test(code)) { location.replace("#/entscheidungshilfe/" + code); return; }
      var base = code.replace(/[a-z]$/, ""), hit = WP.codes[code] || WP.codes[base];
      if (hit) { location.replace("#/k/" + hit.comp + "/" + base); return; }
      html = viewNotFound();
    } else if (!parts[0]) { html = viewHome(); title = ""; after = renderDiagrams; }
    else if (parts[0] === "komponenten") { nav = "komponenten"; html = viewComponents(parts[1] || ""); after = filterComponents; title = "Komponenten"; }
    else if (parts[0] === "k") { nav = "komponenten"; var c = comp(parts[1]); html = viewComponent(parts[1], parts[2]); title = c ? c.name : ""; after = function () { initPreview(parts[2] ? function () { flash(parts[2]); } : null); }; }
    else if (parts[0] === "entscheidungshilfe") { nav = "entscheidungshilfe"; html = viewDecision(parts[1]); title = "Entscheidungshilfe"; }
    else if (parts[0] === "grundlagen") { nav = "grundlagen"; html = viewFoundations(); title = "Grundlagen"; }
    else if (parts[0] === "quellen") { nav = "quellen"; html = viewPage("quellen", "Hintergrund"); title = "Quellen"; }
    else if (parts[0] === "zusammenspiel") { nav = "zusammenspiel"; html = viewStack(); title = "Zusammenspiel"; after = function () { renderDiagrams(); var t = parts[1] && document.getElementById(parts[1]); if (t) setTimeout(function () { t.scrollIntoView(); }, 30); }; }
    else html = viewNotFound();

    var key = parts.slice(0, 2).join("/");
    var sameView = key === current && parts[0] === "k";
    current = key;
    if (!sameView) {
      main.innerHTML = html;
      if (after) after();
      if (!parts[2]) window.scrollTo(0, 0);
      initToc();
    } else if (parts[2]) flash(parts[2]);
    document.title = (title ? title + " · " : "") + "Website-Patterns";
    $$("[data-nav]").forEach(function (a) { if (a.dataset.nav === nav) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    closeDrawer();
  }
  function flash(code) {
    var el = document.getElementById("v-" + code); if (!el) return;
    el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 2400);
  }

  /* ----------------------------------------------------- Vorschau/TOC --- */
  function fitFrame(f) {
    try {
      var d = f.contentDocument; if (!d || !d.body) return;
      var h = Math.max(160, d.body.scrollHeight) + "px";
      if (f.style.height !== h) f.style.height = h;
    } catch (e) { f.style.height = "720px"; }
  }
  function initPreview(onReady) {
    var f = $("iframe[data-preview]"); if (!f) return;
    f.dataset.theme = theme;
    var fallback = onReady ? setTimeout(function () { onReady(); onReady = null; }, 1500) : null;
    f.addEventListener("load", function () {
      syncFrameTheme(f); fitFrame(f);
      if (onReady) { clearTimeout(fallback); var cb = onReady; onReady = null; requestAnimationFrame(cb); }
      try {
        var raf = 0;
        new f.contentWindow.ResizeObserver(function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { fitFrame(f); }); }).observe(f.contentDocument.body);
      } catch (e) { /* ältere Browser oder file:// */ }
    });
    $$("[data-w]").forEach(function (b) { b.onclick = function () {
      $$("[data-w]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      $(".stage .frame").style.maxWidth = b.dataset.w; setTimeout(function () { fitFrame(f); }, 380);
    }; });
    $$("[data-t]").forEach(function (b) { b.onclick = function () {
      $$("[data-t]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      f.dataset.theme = b.dataset.t; syncFrameTheme(f);
    }; });
  }
  var tocObs;
  function initToc() {
    if (tocObs) tocObs.disconnect();
    var links = $$("[data-toc]"); if (!links.length || !window.IntersectionObserver) return;
    var targets = links.map(function (a) { return document.getElementById(a.dataset.toc); }).filter(Boolean);
    tocObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.dataset.toc === e.target.id); }); });
    }, { rootMargin: "-80px 0px -70% 0px" });
    targets.forEach(function (t) { tocObs.observe(t); });
  }

  /* ---------------------------------------------------------- Drawer ---- */
  function openDrawer() { $("#drawer").classList.add("open"); $("#menuBtn").setAttribute("aria-expanded", "true"); var a = $("#drawer a"); if (a) a.focus(); }
  function closeDrawer() { var d = $("#drawer"); if (d && d.classList.contains("open")) { d.classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); } }

  /* --------------------------------------------------------- Palette ---- */
  var INDEX = [];
  function buildIndex() {
    INDEX = [
      { t: "Entscheidungshilfe", s: "Stilrichtung wählen, Codes übernehmen", h: "#/entscheidungshilfe", g: "Seiten", i: "compass" },
      { t: "Alle Komponenten", s: "Übersicht mit Filter", h: "#/komponenten", g: "Seiten", i: "grid" },
      { t: "Grundregeln & Tokens", s: "Farben, Schrift, Abstände, Barrierefreiheit", h: "#/grundlagen", g: "Seiten", i: "swatch" },
      { t: "Zusammenspiel", s: "GitHub, Cloudflare, Supabase und Claude Code erklärt", h: "#/zusammenspiel", g: "Seiten", i: "stack" },
      { t: "Quellen", s: "Herkunft der Regeln und Icons", h: "#/quellen", g: "Seiten", i: "book" }
    ];
    WP.pages.zusammenspiel.sections.forEach(function (s) { INDEX.push({ t: s.title, s: "Zusammenspiel", h: "#/zusammenspiel/" + s.id, g: "Zusammenspiel", i: "stack" }); });
    WP.decision.styles.forEach(function (s) { INDEX.push({ t: s.id + " · " + s.name, s: s.question, h: "#/entscheidungshilfe/" + s.id, g: "Stilrichtungen", i: "compass", code: s.id }); });
    ORDER.forEach(function (id) { var c = comp(id); INDEX.push({ t: c.key + " " + c.name, s: stripTags(c.summary), h: "#/k/" + id, g: "Komponenten", i: "grid", extra: c.prefixes.join(" ") + " " + c.category }); });
    Object.keys(WP.codes).forEach(function (code) { var v = WP.codes[code]; INDEX.push({ t: code + " · " + v.title, s: comp(v.comp).name + (v.desc ? " – " + v.desc : ""), h: "#/code/" + code, g: "Varianten", i: "hash", code: code }); });
  }
  var sel = 0, results = [];
  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return INDEX.filter(function (x) { return x.g !== "Varianten"; }).slice(0, 12);
    var qq = q.replace(/\s+/g, "");
    var scored = INDEX.map(function (x) {
      var t = x.t.toLowerCase(), hay = (x.t + " " + x.s + " " + (x.extra || "")).toLowerCase(), sc = -1;
      if (x.code && x.code.toLowerCase() === qq) sc = 100;
      else if (x.code && x.code.toLowerCase().indexOf(qq) === 0) sc = 80;
      else if (t.indexOf(q) === 0) sc = 60;
      else if (t.indexOf(q) >= 0) sc = 40;
      else if (hay.indexOf(q) >= 0) sc = 20;
      return { x: x, sc: sc + (x.g === "Komponenten" ? 5 : 0) };
    }).filter(function (r) { return r.sc >= 0; });
    scored.sort(function (a, b) { return b.sc - a.sc; });
    return scored.slice(0, 30).map(function (r) { return r.x; });
  }
  function renderResults() {
    var ul = $("#pres"), q = $("#pq").value; results = search(q); sel = 0;
    if (!results.length) { ul.innerHTML = '<li class="none">Nichts gefunden für „' + esc(q) + "“</li>"; return; }
    var g = "", h = "";
    results.forEach(function (r, i) {
      if (r.g !== g) { g = r.g; h += '<li class="h" role="presentation">' + g + "</li>"; }
      h += '<li role="presentation"><a role="option" id="po' + i + '" href="' + r.h + '" aria-selected="' + (i === 0) + '">' + ic(r.i) + '<span class="t">' + esc(r.t) + "<small>" + esc(r.s) + "</small></span></a></li>";
    });
    ul.innerHTML = h;
  }
  function moveSel(d) {
    if (!results.length) return;
    sel = (sel + d + results.length) % results.length;
    $$("#pres a").forEach(function (a, i) { a.setAttribute("aria-selected", i === sel); });
    var el = $("#po" + sel); if (el) el.scrollIntoView({ block: "nearest" });
  }
  var lastFocus;
  function openPalette() { lastFocus = document.activeElement; $("#palette").classList.add("open"); var i = $("#pq"); i.value = ""; renderResults(); i.focus(); }
  function closePalette() { $("#palette").classList.remove("open"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }

  /* ---------------------------------------------------------- Events ---- */
  function bind() {
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target : e.target.parentNode;
      var b;
      if ((b = t.closest("#themeBtn"))) return applyTheme(theme === "dark" ? "light" : "dark", true);
      if ((b = t.closest("#menuBtn"))) return openDrawer();
      if ((b = t.closest("#searchBtn"))) return openPalette();
      if ((b = t.closest("[data-close]"))) { closeDrawer(); closePalette(); return; }
      if ((b = t.closest("[data-pick]"))) return togglePick(b.dataset.pick);
      if ((b = t.closest("[data-style-pick]"))) {
        var id = b.dataset.stylePick; if (picked.indexOf(id) < 0) togglePick(id);
        location.hash = "#/entscheidungshilfe/" + id; return;
      }
      if ((b = t.closest("[data-unpick]"))) return togglePick(b.dataset.unpick);
      if ((b = t.closest("[data-clear]"))) { picked = []; store.set("picked", picked); renderTray(); $$("[data-pick],[data-style-pick]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); return; }
      if ((b = t.closest("[data-copy-line]"))) return copy(picked.join(" · "), "Code-Zeile kopiert: " + picked.join(" · "));
      if ((b = t.closest("[data-cat]"))) {
        $$("[data-cat]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        history.replaceState(null, "", "#/komponenten" + (b.dataset.cat ? "/" + b.dataset.cat : "")); current = "komponenten/" + b.dataset.cat;
        return filterComponents();
      }
      if ((b = t.closest("#pres a"))) { closePalette(); }
    });
    document.addEventListener("input", function (e) {
      if (e.target.id === "cf") filterComponents();
      if (e.target.id === "pq") renderResults();
    });
    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); return $("#palette").classList.contains("open") ? closePalette() : openPalette(); }
      if ($("#palette").classList.contains("open")) {
        if (e.key === "Escape") { e.preventDefault(); closePalette(); }
        else if (e.key === "ArrowDown") { e.preventDefault(); moveSel(1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); moveSel(-1); }
        else if (e.key === "Enter") { e.preventDefault(); var r = results[sel]; if (r) { closePalette(); location.hash = r.h; } }
        return;
      }
      if (e.key === "Escape") closeDrawer();
      if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openPalette(); }
    });
    document.addEventListener("load", function (e) { if (e.target.matches && e.target.matches("iframe[data-thumb]")) syncFrameTheme(e.target); }, true);
    window.addEventListener("hashchange", route);
    if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) { if (!store.get("theme", null)) applyTheme(e.matches ? "dark" : "light"); });
  }

  shell(); buildIndex(); bind(); route();
})();
