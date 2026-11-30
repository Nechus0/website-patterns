# B4_Orientierung

Orientierung innerhalb eines Bereichs: Breadcrumbs, Tabs, Segment-Umschalter und Seitennummerierung.

**Code:** `NV` · Varianten NV-1 bis NV-4

## Varianten
- **NV-1 · Breadcrumbs** – Pfad von der Startseite bis zur aktuellen Seite.
- **NV-2 · Tabs** – wechseln zwischen Ansichten desselben Objekts.
- **NV-3 · Segmentierter Umschalter** – 2–4 gleichwertige Darstellungen (Liste/Karten/Kalender).
- **NV-4 · Seitennummerierung** – lange Listen in Seiten teilen.

## Wann einsetzen
- **NV-1**: Websites mit ≥ 3 Hierarchieebenen.
- **NV-2**: ein Objekt, mehrere Aspekte (Übersicht, Details, Verlauf).
- **NV-3**: gleiche Daten, andere Darstellung.
- **NV-4**: Suchergebnisse, Archive; Alternative: „Mehr laden“.

## Do
- Letzter Breadcrumb ist die aktuelle Seite, nicht verlinkt (`aria-current="page"`).
- Tabs kurz beschriften (1–2 Wörter), aktiver Tab mit Linie in `accent`.
- In der Seitennummerierung erste/letzte Seite und Nachbarn zeigen.

## Don't
- Breadcrumbs als Ersatz für die Hauptnavigation.
- Tabs für Schritte eines Ablaufs (dafür einen Stepper).
- Mehr als ca. 6 Tabs in einer Reihe.

## Referenzen
- [GOV.UK – Breadcrumbs](https://design-system.service.gov.uk/components/breadcrumbs/)
- [GOV.UK – Navigate a service (Muster)](https://design-system.service.gov.uk/patterns/navigate-a-service)
