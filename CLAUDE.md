# Hinweise für Claude Code

Dieses Repository ist eine Pattern-Bibliothek („Website-Patterns“). Inhalte sind auf Deutsch.

## Regeln
- **Codes nie umnummerieren.** Jede Variante hat einen festen Code (zwei Buchstaben + Zahl, z. B. `HD-1`, `BS-12`, `IS-3`, `IV-1a`). Neue Varianten bekommen die nächste freie Zahl.
- **Komponenten-Ordner** heißen `<Kategoriebuchstabe><Nr>_<Name>` (A–H, siehe README). Jede Komponente hat `README.md` (erster Satz = Zusammenfassung, Zeile `**Code:** …`, Abschnitt `## Varianten` mit `- **XX-n · Titel** – Beschreibung`) und `preview.html`.
- **preview.html** ist ein Fragment: Zeile 1 `<!-- @dsCard group="…" … -->`, dann Markup + optional ein `<script>`. Nur Token-Variablen verwenden (`var(--surface)`, `var(--ink)`, `var(--accent)` …), keine festen Farben.
- **Tokens** stehen in `design-system/tokens.json` (Listenform `{"tokens":[{"name","value","usage"}]}`); `tokens.css` daraus neu erzeugen, wenn sich Tokens ändern.
- **Bereichsseiten** `design-system/NN-*.md` fassen Komponenten zusammen (Code-Tabelle, Bild, Regeln). Bilder sind eingebettete JPEGs.
- **Neue Komponente:** auch in `docs/` eine Seite `docs/components/<Name>/index.html` anlegen (Vorlage: bestehende Seite) und im Menü von `docs/index.html` eintragen.
- Kontrast: Text mind. 4.5:1 in Hell **und** Dunkel prüfen.
