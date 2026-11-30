# A3_AppGeruest

Das feste Grundgerüst einer Web-App oder eines Dashboards: Kopfzeile, Navigation, Arbeitsfläche.

**Code:** `AS` · Varianten AS-1 bis AS-2

## Varianten
- **AS-1 · Kopfzeile + Seitenleiste** – oben Suche, Benachrichtigungen, Konto; links die Bereiche.
- **AS-2 · Schmale Icon-Leiste (Rail)** – nur Icons links, maximal Platz für den Inhalt.

## Wann einsetzen
- **AS-1**: Standard für Apps mit 5+ Bereichen und Unterbereichen.
- **AS-2**: wenige Hauptbereiche (ca. 3–7) und viel Arbeitsfläche nötig (Kalender, Editor, Karte).

## Do
- In der Kopfzeile gilt: **links produktbezogen, nach rechts zunehmend global** (Suche → Hinweise → Konto) – so beschreibt es IBMs Carbon-System.
- Auf kleinen Bildschirmen die Navigation hinter ein Menü-Icon in der Kopfzeile legen.
- „Einstellungen“ und „Hilfe“ unten in die Seitenleiste oder ins Konto-Menü.

## Don't
- Rail und untere Tab-Leiste gleichzeitig auf einem Bildschirm verwenden.
- Icons in der Rail ohne Beschriftung *und* ohne Tooltip.
- Mehr als eine primäre Aktion („Neu“) pro Ansicht.

## Referenzen
- [Carbon – UI-Shell Header](https://carbondesignsystem.com/components/UI-shell-header/usage/) und [Global header pattern](https://carbondesignsystem.com/patterns/global-header)
- [Carbon – UI-Shell Left Panel](https://carbondesignsystem.com/components/UI-shell-left-panel/usage/)
- [Material – Navigation Rail](https://m2.material.io/components/navigation-rail)
