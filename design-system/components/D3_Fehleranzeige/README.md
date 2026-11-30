# D3_Fehleranzeige

Fehler verständlich anzeigen: eine Zusammenfassung oben und dieselbe Meldung direkt am betroffenen Feld.

**Code:** `FV` · Varianten FV-1 bis FV-2

## Varianten
- **FV-1 · Fehlerzusammenfassung** – Kasten oben mit „Es gibt ein Problem“ und einem Link pro Fehler.
- **FV-2 · Fehlermeldung am Feld** – zwischen Label und Feld, mit Icon, Feld rot umrandet.

## So funktioniert es (nach GOV.UK)
- Nach dem Absenden die Zusammenfassung oben zeigen und den Tastaturfokus dorthin setzen.
- Jeder Eintrag in der Zusammenfassung verlinkt auf das Feld.
- Am Feld steht **derselbe** Text wie in der Zusammenfassung.

## Do
- Sagen, was zu tun ist: „Geben Sie Ihre E-Mail-Adresse ein“ statt „Ungültige Eingabe“.
- Bei Formatfehlern das richtige Format nennen – aber den Hilfetext nicht einfach wiederholen.
- Fehler nie nur über Farbe zeigen: Icon, Text und dickerer Rahmen.
- Fehler mit `aria-describedby` und `aria-invalid` mit dem Feld verbinden.

## Don't
- „Bitte“ und „Entschuldigung“ in Fehlermeldungen – GOV.UK-nahe Leitfäden raten davon ab.
- Unterschiedliche Texte in Zusammenfassung und am Feld.
- Technische Fehlermeldungen (Datenbankfehler) anzeigen.

## Referenzen
- [GOV.UK – Recover from validation errors](https://design-system.service.gov.uk/patterns/validation)
- [GOV.UK – Error summary](https://design-system.service.gov.uk/components/error-summary)
- [GOV.UK – Error message](https://design-system.service.gov.uk/components/error-message)
- [UK Home Office – Error messages (Barrierefreiheit)](https://design.homeoffice.gov.uk/accessibility/interactivity/error-messages)
