# C1_Buttons

Buttons in klarer Rangfolge: eine Primäraktion, Nebenaktionen leiser, zerstörerische Aktionen deutlich markiert – Rollen und Gruppenregeln nach dem IBM-Design-System Carbon.

**Code:** `BT` · Varianten BT-1 bis BT-9

## Varianten
- **BT-1 · Primär** – gefüllt in `accent`; die eine Hauptaktion der Ansicht.
- **BT-2 · Sekundär** – neutral gefüllt (`ink-muted`); nur für Zurück- oder Abbrechen-Aktionen und nur zusammen mit einem Primär-Button.
- **BT-3 · Ghost** – nur Text; die leiseste Aktion, z. B. Abbrechen in mehrstufigen Abläufen, Aktionen in Karten und Tabellen.
- **BT-4 · Gefahr tertiär** – roter Umriss; zerstörerische Aktion als eine Option unter mehreren.
- **BT-5 · Mit Icon** – Icon links vom Text, nur wenn es die Aktion schneller erkennbar macht.
- **BT-6 · Nur Icon** – nur in Toolbars und bei bekannten Symbolen; immer mit Tooltip und `aria-label`.
- **BT-7 · Tertiär** – Umriss in `accent`; eigenständige Nebenaktion, z. B. im Seitenkopf oder im leeren Zustand neben einer vorhandenen Primäraktion.
- **BT-8 · Gefahr primär** – rot gefüllt; wenn Löschen der eigentliche Hauptschritt ist (z. B. im Lösch-Dialog).
- **BT-9 · Gefahr ghost** – roter Text; leise zerstörerische Aktion, z. B. in Listenzeilen.

## Zustände (für alle Varianten)
Normal · Hover · Tastaturfokus (sichtbarer Ring in `accent`) · Lädt (Spinner + „Speichert …“, Button währenddessen gesperrt) · Deaktiviert.

## Gruppen
- **2–3 Aktionen** als Gruppe; **mehr als 3** in einen Menü-Button („Weitere Aktionen ▾“); viele wiederkehrende Aktionen in eine Toolbar (TB).
- Alle Buttons einer Gruppe **gleich breit** (längstes Label bestimmt die Breite) – Ghost-Buttons ausgenommen.
- **Keine gemischten Größen** in einer Gruppe; Button-Höhe passend zu den Eingabefeldern daneben.
- **Bei vielen Aktionen** (Toolbars, Listen, Dashboards) Tertiär- oder Ghost-Buttons verwenden, damit nichts mit dem Primär-Button konkurriert.

## Anordnung
- **Seite und Formular im Inhalt:** linksbündig, **Primär links**, Nebenaktionen rechts daneben.
- **Dialog und Assistent:** unten rechts, **Primär ganz rechts** (z. B. Ghost „Abbrechen“ · Sekundär „Zurück“ · Primär „Weiter“).
- **Untereinander:** Primär oben.
- **Seitenpanels, schmale Dialoge, kleine Kacheln:** Buttons dürfen die volle Breite einnehmen.

## Bewährte Kombinationen
| Mit Primär | Ohne Primär |
|---|---|
| Primär + Sekundär · Primär + Tertiär · Primär + Ghost | 2 × Tertiär · Tertiär + Ghost · 2 × Ghost |
| Primär + Gefahr tertiär · Gefahr primär + Sekundär · Gefahr primär + Ghost | 3 × Tertiär · 2 × Tertiär + Gefahr tertiär |
| Primär + Sekundär + Tertiär · Primär + Sekundär + Ghost · Primär + Tertiär + Gefahr tertiär | |

**Vermeiden:** zwei Primär-Buttons nebeneinander · Sekundär ohne Primär · Tertiär + Gefahr tertiär · Tertiär + Gefahr ghost · Primär + Gefahr ghost.

## Beschriftung
- **Verb + Objekt:** „Termin buchen“, „Änderungen speichern“ – Ausnahmen sind gängige Kurzaktionen wie Fertig, Schließen, Abbrechen, Hinzufügen, Löschen.
- Kein Substantiv allein („Einstellungen“ ist ein Link, kein Button).
- Normale Groß-/Kleinschreibung, keine VERSALIEN.
- Zu langer Text **bricht um**, wird nie abgeschnitten.
- Text **linksbündig**, auch in breiten Buttons.

## Verhalten
- In Dialogen bekommt der Primär-Button den Fokus, wenn es kein anderes Bedienelement gibt.
- In Formularen löst **Enter** den Primär-Button aus, wenn der Fokus auf einem Element steht, das Enter nicht selbst nutzt.
- Enter oder Leertaste aktivieren einen fokussierten Button; die ganze Fläche ist klickbar.
- Mindestgröße für Touch ca. 44 px Höhe.

## Do
- Genau ein Primär-Button pro Ansicht – Kopfzeile, Dialoge und Seitenpanels zählen dabei extra.
- Icons nur, wenn sie direkt zur Aktion passen; in einer Gruppe entweder alle mit Icon oder keiner.

## Don't
- Buttons für Navigation – wer auf eine andere Seite führt, ist ein **Link**.
- Gefahr-Buttons nur als Icon.
- Deaktivierte Buttons ohne Hinweis, warum – besser aktiv lassen und beim Klick erklären, was fehlt.

## Abweichung von Carbon
Carbon setzt Icons **rechts** vom Text. Diese Bibliothek bleibt bei **links**, wie bei den meisten Websites üblich – wichtig ist nur, es im ganzen Projekt einheitlich zu halten.

## Referenzen
- [Carbon Design System – Button usage](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [Smashing Magazine – How To Manage Dangerous Actions](https://www.smashingmagazine.com/2024/09/how-manage-dangerous-actions-user-interfaces)
