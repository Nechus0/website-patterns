# F1_Toolbar

Werkzeugleisten bündeln Aktionen an einem festen Ort – als Editor-Leiste, Seitenkopf mit Aktionen oder schwebend am Objekt.

**Code:** `TB` · Varianten TB-1 bis TB-3

## Varianten
- **TB-1 · Editor-Toolbar mit Gruppen** – Icon-Buttons in Gruppen, Trennlinien, Überlauf-Menü „⋯“.
- **TB-2 · Seitenkopf mit Aktionen** – Titel links, Aktionen rechts, eine davon primär.
- **TB-3 · Schwebende Toolbar** – erscheint bei Auswahl direkt am Objekt.

## Wann einsetzen
- **TB-1**: Bearbeitungsoberflächen (Text, Bild, Tabelle).
- **TB-2**: Detailseiten von Dokumenten, Projekten, Datensätzen.
- **TB-3**: wenige kontextbezogene Aktionen auf eine Auswahl.

## Do
- Zusammengehörige Aktionen gruppieren und durch Trennlinien absetzen.
- Häufigste Aktionen zuerst; seltene wandern bei Platzmangel ins Überlauf-Menü.
- Jeder Icon-Button hat ein Label (`aria-label`) und einen Tooltip.
- Aktiven Zustand (z. B. „Fett an“) sichtbar machen.
- Rot (`danger`) nur für Aktionen, die schwer rückgängig zu machen sind.

- Bei vielen Aktionen **Tertiär- oder Ghost-Buttons** (BT-7, BT-3) – höchstens ein Primär-Button, und nur, wenn die Toolbar die Hauptaktion der Seite trägt.
- Mehr als 3 gleichrangige Textaktionen → **Menü-Button** „Weitere Aktionen ▾“.
- Gefahr-Aktionen (Löschen) nie nur als Icon – mit Text oder im Menü.

## Don't
- Alle Aktionen ungruppiert nebeneinander.
- Eine Toolbar mit sehr vielen Aktionen – dann lieber Menüs.
- Mehrere Primär-Buttons.

## Referenzen
- [Carbon – Button usage](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [WordPress – Toolbar-Komponente](https://developer.wordpress.org/block-editor/reference-guides/components/toolbar/)
- [KDE Human Interface Guidelines – Toolbar](https://develop.kde.org/hig/components/navigation/toolbar)
- [SAP Fiori – Toolbar Overview](https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/toolbar-overview/usage)
- [Equinor Design System – Toolbar](https://eds.equinor.com/docs/components/surfaces/toolbar)
