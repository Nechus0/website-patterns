# C2_ButtonStile

Zwanzig Button-Stile – Form, Fläche und Aufbau eines Buttons; pro Projekt wählt man eine passende Familie.

**Code:** `BS` · Varianten BS-1 bis BS-20

## Varianten
- **BS-1 · Gefüllt, leicht gerundet** – Standard: ruhig, vertraut, überall einsetzbar.
- **BS-2 · Gefüllt, gerundet** – Etwas freundlicher, passt zu Karten mit 8 px Radius.
- **BS-3 · Gefüllt, Pille** – Modern, markant; Landingpages und Kampagnen.
- **BS-4 · Gefüllt, eckig** – Technisch-sachlich, dichte Oberflächen (Carbon-Stil).
- **BS-5 · Umriss** – Zweitwichtigste Aktion neben einem gefüllten Button.
- **BS-6 · Weich / tonal** – Hervorgehoben, aber nicht laut; gut in Karten.
- **BS-7 · Ghost / nur Text** – Leiseste Aktion: Abbrechen, Listen, Toolbars.
- **BS-8 · Link-Stil** – Sieht aus wie ein Link; nur für Aktionen im Fließtext.
- **BS-9 · Pfeil-Link** – Teaser und Karten: „weiter zu …“.
- **BS-10 · Erhöht (Schatten)** – Schwebende Wirkung; nur sparsam, z. B. Hero.
- **BS-11 · Mit Icon links** – Icon erklärt die Aktion (Hinzufügen, Herunterladen).
- **BS-12 · Mit Pfeil rechts** – Vorwärts-Aktionen in Abläufen und Kampagnen.
- **BS-13 · Nur Icon, rund** – Bekannte Symbole; immer mit Tooltip.
- **BS-14 · Nur Icon, eckig** – Toolbars und Tabellenzeilen.
- **BS-15 · Split-Button** – Hauptaktion + verwandte Varianten im Menü.
- **BS-16 · Umschalter (Toggle)** – Zustand an/aus direkt am Button.
- **BS-17 · Segment-Gruppe** – 2–4 gleichwertige Ansichten umschalten.
- **BS-18 · Volle Breite (Block)** – Mobil, schmale Formulare, Seitenpanels.
- **BS-19 · Kompakt / klein** – Dichte Tabellen und Listen.
- **BS-20 · Schwebend (FAB)** – Eine Hauptaktion in mobilen Apps, unten rechts.

## Rolle und Stil sind zwei Dinge
- **Rolle** (C1, Codes BT): *wie wichtig* ist die Aktion – Primär, Sekundär, Ghost, Gefahr.
- **Stil** (C2, Codes BS): *wie sieht* der Button aus – Rundung, Fläche, Icon, Größe.
- Ein Projekt legt **eine Rundung** fest (z. B. BS-1 mit 4 px) und leitet alle Rollen davon ab: Primär = gefüllt, Sekundär/Tertiär = Umriss oder tonal, Ghost = nur Text.

## Welche Stile gehören zusammen?
| Code | Stil | Stilrichtung |
|---|---|---|
| **BS-1** | Gefüllt, leicht gerundet | S1 · S3 |
| **BS-2** | Gefüllt, gerundet | S1 · S2 |
| **BS-3** | Gefüllt, Pille | S2 |
| **BS-4** | Gefüllt, eckig | S3 |
| **BS-5** | Umriss | S1 · S2 · S3 |
| **BS-6** | Weich / tonal | S2 · S3 |
| **BS-7** | Ghost / nur Text | S1 · S2 · S3 |
| **BS-8** | Link-Stil | S1 |
| **BS-9** | Pfeil-Link | S1 · S2 |
| **BS-10** | Erhöht (Schatten) | S2 |
| **BS-11** | Mit Icon links | S1 · S2 · S3 |
| **BS-12** | Mit Pfeil rechts | S2 |
| **BS-13** | Nur Icon, rund | S2 · S3 |
| **BS-14** | Nur Icon, eckig | S1 · S3 |
| **BS-15** | Split-Button | S3 |
| **BS-16** | Umschalter (Toggle) | S2 · S3 |
| **BS-17** | Segment-Gruppe | S1 · S3 |
| **BS-18** | Volle Breite (Block) | S1 · S2 · S3 |
| **BS-19** | Kompakt / klein | S3 |
| **BS-20** | Schwebend (FAB) | S3 |

**S1 Klassisch-ruhig:** BS-1 (oder BS-2) + BS-5 + BS-7 + BS-8/BS-9 – Rundung 4 px, keine Schatten.
**S2 Modern-markant:** BS-3 + BS-6 + BS-12 + BS-9 – Pillenform, tonale Nebenbuttons, Pfeile für Vorwärts.
**S3 App-kompakt:** BS-4 (oder BS-1) + BS-7 + BS-14 + BS-15 + BS-17 + BS-19 – eckig, dicht, viele Ghost- und Icon-Buttons.

## Passt nicht zusammen
- **Verschiedene Rundungen** in einem Projekt (z. B. BS-3 Pille neben BS-4 eckig).
- **Schatten (BS-10) neben flachen Buttons** derselben Ebene – nur ein schwebendes Element pro Ansicht.
- **Link-Stil (BS-8) für wichtige Aktionen** – Links führen woanders hin, Hauptaktionen brauchen einen echten Button.
- **FAB (BS-20) auf Desktop-Websites** – gehört in mobile Apps.
- **Split-Button (BS-15) mit Gefahr-Aktion im Menü** – Löschen nie im Untermenü einer Speichern-Aktion verstecken.

## Referenzen
- [Carbon – Button usage](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines) (Rollen, Gruppen)
- Inspiration: [Land-book](https://land-book.com), [Awwwards](https://www.awwwards.com/websites/)
