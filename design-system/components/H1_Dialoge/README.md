# H1_Dialoge

Modale Dialoge und Seitenpanels – sparsam einsetzen, nur wenn eine Entscheidung wirklich die volle Aufmerksamkeit braucht.

**Code:** `DL` · Varianten DL-1 bis DL-3

## Varianten
- **DL-1 · Bestätigung** – kurze Frage, zwei konkret beschriftete Buttons.
- **DL-2 · Zerstörerisch mit Eingabe** – für Unumkehrbares; Name zur Bestätigung eintippen.
- **DL-3 · Seitenpanel** – Bearbeiten in einem Panel von rechts, die Liste bleibt sichtbar.

## Wann einsetzen
- **DL-1**: Nielsen Norman Group empfiehlt modale Dialoge vor allem für wichtige Warnungen, um kritische Fehler zu verhindern.
- **DL-2**: wirklich unumkehrbare Aktionen; NN/g nennt das Eintippen eines Wortes als Beispiel für eine stärkere Absicherung.
- **DL-3**: Bearbeiten eines Eintrags, ohne den Kontext zu verlassen.

## Buttons im Dialog
- **Unten rechts**, Primär ganz rechts; Abbrechen als Sekundär (BT-2) oder Ghost (BT-3) links daneben.
- Ist die Hauptaktion zerstörerisch, wird sie **Gefahr primär** (BT-8).
- In Seitenpanels und schmalen Dialogen dürfen die Buttons die **volle Breite** einnehmen.
- Gibt es kein anderes Bedienelement, bekommt der Primär-Button beim Öffnen den **Fokus**.

## Do
- Buttons nennen die Aktion („Verwerfen“, „Endgültig löschen“) – nie „Ja/Nein“.
- Konsequenzen konkret benennen (was, wie viel, rückgängig?).
- Fokus in den Dialog setzen, `Esc` schließt, Fokus kehrt danach zurück.
- Wenn möglich **Rückgängig** (Toast NT-1) statt Bestätigungsdialog.

## Don't
- Bestätigungsdialoge für Routineaktionen – laut NN/g gewöhnen sich Nutzer sonst daran, sie wegzuklicken.
- Dialoge, die der Nutzer nicht selbst ausgelöst hat (Carbon rät davon ab).
- Ganze Seiten oder Abläufe in einen Dialog packen; Dialog aus Dialog öffnen.

## Referenzen
- [Nielsen Norman Group – Modal & Nonmodal Dialogs](https://nngroup.com/articles/modal-nonmodal-dialog/)
- [Nielsen Norman Group – Confirmation Dialogs](https://www.nngroup.com/articles/confirmation-dialog/)
- [Carbon – Button usage (Anordnung in Dialogen)](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [Carbon – Dialog pattern](https://carbondesignsystem.com/patterns/dialog-pattern)
- [PatternFly – Modal design guidelines](https://patternfly.org/components/modal/design-guidelines)
