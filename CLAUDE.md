# Hinweise für Claude Code

Dieses Repository ist eine Pattern-Bibliothek („Website-Patterns“). Inhalte sind auf Deutsch.

## Regeln
- **Codes nie umnummerieren.** Jede Variante hat einen festen Code (zwei Buchstaben + Zahl, z. B. `HD-1`, `BS-12`, `IS-3`, `IV-1a`). Neue Varianten bekommen die nächste freie Zahl.
- **Komponenten-Ordner** heißen `<Kategoriebuchstabe><Nr>_<Name>` (A–H, siehe README). Jede Komponente hat `README.md` (erster Satz = Zusammenfassung, Zeile `**Code:** …`, Abschnitt `## Varianten` mit `- **XX-n · Titel** – Beschreibung`) und `preview.html`.
- **preview.html** ist ein Fragment: Zeile 1 `<!-- @dsCard group="…" … -->`, dann Markup + optional ein `<script>`. Nur Token-Variablen verwenden (`var(--surface)`, `var(--ink)`, `var(--accent)` …), keine festen Farben.
- **Tokens** stehen in `design-system/tokens.json` (Listenform `{"tokens":[{"name","value","usage"}]}`); `tokens.css` daraus neu erzeugen, wenn sich Tokens ändern.
- **Bereichsseiten** `design-system/NN-*.md` fassen Komponenten zusammen (Code-Tabelle, Bild, Regeln). Bilder sind eingebettete JPEGs.
- **Neue Komponente:** im Kategorien-Abschnitt der Haupt-`README.md` eintragen. Die Vorschauseiten `docs/components/<Name>/index.html` erzeugt `tools/build-site.py` aus `preview.html` – nicht von Hand pflegen.
- **Pages-Seite** (`docs/index.html` + `docs/assets/`): Texte und Codes kommen aus den Markdown-Dateien. Nach jeder Änderung an `design-system/` (READMEs, Entscheidungshilfe, Grundregeln, Quellen, Tokens) `python3 tools/build-site.py` ausführen und `docs/assets/data.js` mit committen. `data.js` nie von Hand bearbeiten. Gestaltung in `docs/assets/site.css` nur mit Token-Variablen.
- **Illustrationen** (`docs/assets/art.js`): Jede Variante hat ein kleines SVG-Bild (Funktion je Präfix, z. B. `A.HD`). Neue Variante oder neues Präfix → dort mitzeichnen, nur mit den Klassen aus `site.css` (Token-Farben). Keine Bilddateien für Vorschaubilder.
- **Entscheidungshilfe** ist ein Assistent: Schritte, Empfehlungen, „Passt gut zusammen“ und „Widerspricht sich“ liest `build-site.py` aus `00-entscheidungshilfe.md` (Tabellen und Liste). Codes dort immer ausschreiben (`HD-3`, Bereiche als `FF-1–FF-6`), dann prüft der Assistent sie automatisch. Fertige Kombinationen stehen in der Tabelle „Pakete für den Assistenten“; gibt es für eine Stilrichtung nur eine Empfehlung, wählt der Assistent sie vor.
- Kontrast: Text mind. 4.5:1 in Hell **und** Dunkel prüfen.
- **`stack/README.md`** ist das Nachschlagewerk zum Zusammenspiel von GitHub, Cloudflare, Supabase und Claude Code. Schaubilder stehen dort als ```text-Block direkt nach einer Zeile `<!-- diagram: NAME -->`; die Pages-Seite zeichnet sie als SVG (`DIAGRAMS` in `docs/assets/app.js`). Wird ein Schaubild inhaltlich geändert, Textfassung **und** SVG anpassen.

## Für andere Projekte
Wer dieses Repository als Referenz liest: Gestaltung → `design-system/README.md` und `00-entscheidungshilfe.md`; Technik und Arbeitsregeln → `stack/README.md` (Abschnitt „Regeln für Claude Code“).
