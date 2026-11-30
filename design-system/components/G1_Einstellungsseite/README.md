# G1_Einstellungsseite

Aufbau von Einstellungsseiten: Kategorien links, Übersichtsliste, Tabs oder Einstellung direkt im Kontext.

**Code:** `ST` · Varianten ST-1 bis ST-4

## Varianten
- **ST-1 · Kategorien links, Formular rechts** – Desktop-Standard für viele Kategorien.
- **ST-2 · Übersichtsliste mit Status** – zeigt den aktuellen Wert jeder Einstellung; mobil üblich.
- **ST-3 · Tabs oben, Abschnitte untereinander** – wenige Kategorien; Erklärung links, Feld rechts.
- **ST-4 · Einstellung im Kontext** – Popover direkt an der Funktion, die sie betrifft.

## Wann einsetzen
- **ST-1**: mehr als 4 Kategorien (Profil, Konto, Benachrichtigungen, Datenschutz …).
- **ST-2**: mobile Apps; Android empfiehlt eine Übersichtsseite als Liste mit den wichtigsten Einstellungen und ihren Werten.
- **ST-3**: Team- oder Arbeitsbereich-Einstellungen mit 2–4 Kategorien.
- **ST-4**: Optionen, die nur eine Ansicht betreffen – Apple empfiehlt, aufgabenbezogene Einstellungen innerhalb der Aufgabe anzubieten.

## Do
- Zusammengehörige Einstellungen gruppieren, wichtigste und häufigste oben.
- Aktuellen Wert zeigen statt die Einstellung lang zu beschreiben.
- Einfache Sprache; Hilfetext nur bei erklärungsbedürftigen Optionen.
- Zerstörerische Aktionen (Konto löschen, Abmelden) ans Ende.
- Zurück-Weg ohne Browser-Button ermöglichen (Breadcrumb oder Zurück-Button).

- Speichern-Button linksbündig unter dem Formular (Primär links), nicht rechts außen.

## Don't
- Arbeitsschritte in die Einstellungen auslagern – laut Microsoft gehören Befehle des normalen Arbeitsablaufs nicht auf die Einstellungsseite.
- Löschen-Optionen verstecken.
- Eine einzige endlose Seite ohne Gruppen.

## Referenzen
- [Android – Settings pattern](https://developer.android.com/design/ui/mobile/guides/patterns/settings)
- [Apple HIG – Settings](https://developer.apple.com/design/human-interface-guidelines/settings)
- [Microsoft – Guidelines for app settings](https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings)
- [Shopify – Settings pattern](https://shopify.dev/docs/api/app-home/patterns/settings)
- [Toptal – How to Improve App Settings UX](https://www.toptal.com/designers/ux/settings-ux)
