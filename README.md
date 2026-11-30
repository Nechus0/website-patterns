# Website-Patterns

Ein neutrales Nachschlagewerk für die Gestaltung von Websites und Web-Apps: Bausteine mit festen **Variantencodes** (z. B. `HD-1` = Header, Variante 1), Regeln zum Einsatz, eine **Entscheidungshilfe** (was passt zusammen, was widerspricht sich) und **Live-Vorschauen**.

## Ansehen

- **Website:** `docs/` ist eine statische Seite. Die **Entscheidungshilfe** ist ein Assistent, der Schritt für Schritt (Stilrichtung → 12 Bereiche → Ergebnis) zur fertigen Code-Zeile führt und Widersprüche meldet. Die **Bibliothek** zeigt alle Komponenten nach Bereichen, jede mit Reitern für Varianten (mit Bild), Live-Vorschau, Einsatz & Regeln und Referenzen. Dazu Grundlagen, Zusammenspiel und Suche (⌘K / Strg+K). Lokal ansehen: `python3 -m http.server 8765 -d docs`, dann `http://localhost:8765` öffnen. Veröffentlichen über GitHub Pages (Branch `main`, Ordner `/docs`).
- **Seite aktualisieren:** nach Änderungen in `design-system/` einmal `python3 tools/build-site.py` ausführen – das erzeugt `docs/assets/data.js` neu.
- **Regeln und Codes:** `design-system/README.md` ist die Übersicht; jeder Bereich hat eine eigene Seite (`design-system/00-…` bis `13-…`).
- **Technik-Zusammenspiel:** [`stack/README.md`](stack/README.md) erklärt GitHub, Cloudflare, Supabase und Claude Code im Zusammenspiel – mit Schaubildern (als Text), Schlüssel-Regeln, Repository-Vorlage, Checkliste und **verbindlichen Regeln für Claude Code** in anderen Projekten.

## Aufbau

```
design-system/
  README.md                 Übersicht (Menü, Codes)
  00-entscheidungshilfe.md  Stilrichtungen S1–S3, passt / passt nicht
  00b-grundregeln.md        Farben, Schrift, Abstände, Barrierefreiheit
  01-…13-*.md               ein Bereich pro Datei (Header, Menüs, Buttons …)
  quellen.md                Quellen und Lizenzen
  tokens.json / tokens.css  Design-Tokens (Farben hell/dunkel, Schrift, Abstände, Radien)
  design-system.json        Index des Claude-Design-Systems
  components/
    bundle.css              gemeinsame Bausteine der Vorschauen
    A1_Spalten … H2_Meldungen/
      README.md             Varianten, Regeln, Referenzen
      preview.html          Live-Vorschau (Fragment, braucht tokens.css + bundle.css)
    E2_Iconset/icons-*.js   Icon-Daten (8 Stile) + LICENSES.txt
docs/                       statische Website (für GitHub Pages)
  index.html                Einstieg; Inhalte werden aus assets/data.js gerendert
  assets/                   app.js, art.js (Illustrationen), site.css, data.js (erzeugt)
  components/<Name>/        Live-Vorschau je Komponente
stack/
  README.md                 Zusammenspiel GitHub · Cloudflare · Supabase · Claude Code
tools/
  build-site.py             erzeugt docs/assets/data.js aus design-system/ und stack/
```

## Kategorien

| | Kategorie | Komponenten |
|---|---|---|
| A | Seitenaufbau | A1 Spalten · A2 Inhaltsraster · A3 App-Gerüst · A4 Header · A5 Hero · A6 Footer |
| B | Navigation | B1 Menüs · B2 Seitenleiste · B3 Mobile Navigation · B4 Orientierung |
| C | Buttons | C1 Buttons (Rollen) · C2 Button-Stile |
| D | Formulare | D1 Textfelder · D2 Auswahlfelder · D3 Fehleranzeige |
| E | Icons | E1 Icon-Einsatz · E2 Iconset (116 Icons, 8 Stile) |
| F | Toolbars | F1 Toolbar · F2 Filterleiste |
| G | Einstellungen | G1 Einstellungsseite · G2 Einstellungszeilen |
| H | Dialoge & Meldungen | H1 Dialoge · H2 Meldungen |

## Tokens im eigenen Projekt nutzen

`design-system/tokens.css` einbinden und die Variablen verwenden (`var(--accent)`, `var(--space-4)`, `var(--radius-sm)` …). Das dunkle Theme wird mit `data-theme="dark"` am `<html>`-Element aktiviert.

## Lizenzen

Die Icons in `components/E2_Iconset/` stammen aus freien Sets (Phosphor, Tabler, Heroicons, Iconoir, Bootstrap Icons: MIT · Lucide: ISC · Material Symbols: Apache 2.0); die Lizenztexte liegen in `LICENSES.txt`. Für die übrigen Inhalte ist noch keine Lizenz festgelegt.

Ursprung: Claude-Design-System „Website-Patterns“.
