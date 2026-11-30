# E1_Icons

Wie Icons eingesetzt werden: ein Stil, feste Größen und fast immer mit Text.

**Code:** `IC` · Varianten IC-1 bis IC-4

## Varianten
- **IC-1 · Linien-Icons** – Standard für Oberflächen; eine Strichstärke für alle.
- **IC-2 · Gefüllt für „aktiv“** – dasselbe Icon gefüllt zeigt den gewählten Zustand.
- **IC-3 · Icon + Text** – Navigation und Buttons.
- **IC-4 · Nur Icon + Tooltip** – Toolbars mit wenig Platz.

## Größen
16 px im Text und in Toolbars · 20 px in Navigation · 24 px in mobilen Tab-Leisten · 40 px+ in leeren Zuständen. Klickfläche immer größer als das Icon (mind. 24 px Desktop, 44 px Touch).

## Freie Icon-Sets
Das fertige Iconset dieser Bibliothek (**E2**) basiert auf **Phosphor**.

| Set | Stil | Lizenz | Gut für |
|---|---|---|---|
| Lucide | Linie | ISC | Allrounder, aktiv gepflegt |
| Heroicons | Linie + gefüllt | MIT | Tailwind-Projekte, kleines, kuratiertes Set |
| Phosphor | 6 Strichstärken | MIT | Design-Systeme mit Hell/Dunkel und Zuständen |
| Tabler | Linie | MIT | Dashboards, sehr viele Icons |
| Material Symbols | variabel (Füllung, Stärke) | Apache 2.0 | Material-Design-Projekte |

Lizenzen nach Vergleichsartikeln von 2026 – vor Nutzung auf der jeweiligen Projektseite bestätigen.

## Do
- Ein Set pro Projekt, nicht mischen.
- Icons erben die Textfarbe (`currentColor`).
- Nur-Icon-Buttons mit `aria-label`; dekorative Icons mit `aria-hidden="true"`.

## Don't
- Eigene Bedeutungen für bekannte Icons (Lupe ≠ Zoom, wenn sie überall „Suche“ heißt).
- Icons als einzige Information für Status (z. B. nur rotes Symbol).
- Verschiedene Strichstärken nebeneinander.

## Referenzen
- [Vergleich Lucide / Tabler / Phosphor](https://dev.to/svgicons/lucide-vs-tabler-vs-phosphor-which-free-icon-set-fits-your-ui-4ocl)
- [Icon-Lizenzen im Überblick](https://dev.to/usapopopooon/what-i-didnt-know-about-icon-library-licenses-and-you-might-not-either-30of)
- [Nielsen Norman Group – Hamburger-Icon und Erkennbarkeit](https://www.nngroup.com/articles/hamburger-menu-icon-recognizability/)
