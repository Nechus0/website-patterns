# G2_Einstellungszeilen

Die Bausteine einer einzelnen Einstellungszeile: Schalter, Auswahl, Segment-Umschalter und Gefahrenzone.

**Code:** `SC` · Varianten SC-1 bis SC-4

## Bausteine
- **SC-1 · Schalter (Toggle)** – für Ja/Nein-Einstellungen, wirkt sofort.
- **SC-2 · Auswahlfeld (Select)** – für eine Option aus vielen (Sprache, Zeitzone).
- **SC-3 · Segment-Umschalter** – für 2–4 sichtbare Optionen (Hell/Dunkel/System).
- **SC-4 · Gefahrenzone** – abgesetzter Bereich am Ende mit rotem Ghost-Button und Bestätigungsdialog.

## Zeilenmuster
Bezeichnung (fett) + kurzer Hilfetext links, Steuerelement rechtsbündig. So kann man die linke Spalte schnell überfliegen.

## Do
- Für binäre Einstellungen einen Schalter verwenden – Microsoft nennt ihn meist das beste Steuerelement dafür.
- Schalter wirken sofort; Formularfelder (Name, E-Mail) brauchen einen „Speichern“-Button.
- Schalter mit `role="switch"` und `aria-checked` auszeichnen.
- Vor dem Löschen bestätigen lassen und Folgen benennen.

## Don't
- Schalter und „Speichern“-Button mischen, ohne klarzumachen, was sofort wirkt.
- Verneinte Bezeichnungen („Keine E-Mails senden“) – lieber positiv formulieren.
- Rot für normale Aktionen.

## Referenzen
- [Microsoft – Guidelines for app settings](https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings)
- [Uxcel – Mobile Settings](https://uxcel.com/lessons/mobile-settings-745)
