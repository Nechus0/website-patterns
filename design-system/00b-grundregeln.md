# Grundregeln

Farben, Schrift, Abstände und Regeln, die für alle Bereiche gelten.

## Gestaltungsprinzipien

- **Struktur vor Stil.** Erst Aufteilung und Navigation klären, dann Farben und Bilder.
- **Eine Primäraktion pro Ansicht.** Nur sie bekommt `accent` als Fläche; Nebenaktionen sind Sekundär, Tertiär oder Ghost (siehe Buttons). Kopfzeile, Dialoge und Seitenpanels dürfen je einen eigenen Primär-Button haben.
- **Sichtbar statt versteckt.** Auf dem Desktop Navigation zeigen, Hamburger-Menüs nur auf kleinen Bildschirmen.
- **Zustände immer doppelt kodieren.** Aktiv = Fläche *und* Schriftgewicht/Linie, nie nur Farbe.
- **Wiederholbare Abstände.** Nur Werte aus der Spacing-Skala verwenden.

## Visuelle Grundlagen

**Farbe.** Neutrale Flächen (`surface`, `surface-subtle`, `surface-muted`), Text in `ink` und `ink-muted`, Trennlinien in `border`. Rahmen von Bedienelementen in `border-strong` (mind. 3:1). Eine Akzentfarbe `accent` für Primäraktionen, aktive Zustände, Links und Fokus; `accent-subtle` als Hintergrund für ausgewählte Elemente. `danger` nur für zerstörerische Aktionen und Fehler; `success` und `warning` (jeweils mit `-subtle`-Hintergrund) für Meldungen – immer zusammen mit Icon und Text. Alle Textpaare erreichen in Hell und Dunkel mind. 4.5:1.

**Schrift.** Systemschrift (`system-ui` …) – schnell, vertraut, ohne Ladezeit. Skala: `display` 40 px für den Hero, `h1` 28, `h2` 20, `body` 15, `small`/`label` 13. Für ein Projekt kann man eine eigene Schrift einsetzen, die Skala bleibt.

**Abstände.** 4er-Raster: `space-1` 4 px bis `space-12` 48 px. Faustregel: innerhalb einer Gruppe klein (`space-2`), zwischen Gruppen mittel (`space-6`), zwischen Abschnitten groß (`space-12`).

**Radien.** `radius-sm` 4 px für Buttons und Felder, `radius-md` 8 px für Karten und Menüs, `radius-lg` 12 px für schwebende Elemente, `radius-full` für Chips, Schalter und Avatare.

**Schatten.** Nur `shadow-overlay`, und nur für Elemente, die über dem Inhalt schweben (Dropdowns, Mega-Menüs, schwebende Toolbars). Flächen werden sonst durch Linien und Hintergrundtöne getrennt.

## Icons

Ausführlich in E · Icons. Die Vorschauen nutzen einfache Linien-Icons im 16er-Raster (Strichstärke 1.6, runde Enden, Farbe = Textfarbe). Für echte Projekte eignet sich ein freies Icon-Set mit demselben Linienstil, z. B. **Lucide**, **Phosphor**, **Heroicons** oder **Material Symbols** – Lizenz vor der Nutzung jeweils prüfen. Regeln:

- Ein Set pro Projekt, nicht mischen.
- Icons in Navigation und Toolbars immer mit Text oder Tooltip.
- Icon-Buttons mind. 24 px (Desktop) bzw. 44 px (Touch) Klickfläche.

## Barrierefreiheit (Kurzcheck)

- Text-Kontrast ≥ 4.5:1, Bedienelement-Rahmen und Icons ≥ 3:1.
- Alles per Tastatur erreichbar; sichtbarer Fokusring in `accent`.
- Menüs per Klick statt nur Hover; `Esc` schließt.
- Aktuelle Seite mit `aria-current="page"`, Schalter mit `role="switch"`.
