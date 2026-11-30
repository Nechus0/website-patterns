# D1_Textfelder

Texteingaben mit sichtbarem Label, optionalem Hilfetext und klarer Kennzeichnung optionaler Felder.

**Code:** `FF` · Varianten FF-1 bis FF-4 (Auswahlfelder FF-5/FF-6 siehe D2)

## Varianten
- **FF-1 · Textfeld** – Label oben, Feld darunter.
- **FF-2 · Textfeld mit Hilfetext** – Format-Beispiel zwischen Label und Feld.
- **FF-3 · Textbereich** – mehrzeilige Eingabe.
- **FF-4 · Auswahlliste (Select)** – eine Option aus vielen (> 6).

## Do
- Label immer sichtbar über dem Feld – Platzhaltertext ersetzt kein Label.
- Optionale Felder mit „(optional)“ markieren statt Pflichtfelder mit Sternchen.
- Feldbreite passend zur erwarteten Eingabe (Postleitzahl schmal, Name breit).
- `autocomplete`-Attribute setzen (Name, E-Mail, Adresse).

- Button-Höhe an die Feldhöhe anpassen (z. B. 32-px-Felder mit kleinen, 40-px-Felder mit mittleren Buttons).
- **Enter** im Formular löst den Primär-Button aus; Absenden-Button linksbündig unter dem Formular (BT-1, Nebenaktion rechts daneben).

## Don't
- Mehrere Spalten in Formularen (Lesereihenfolge wird unklar).
- Auswahlliste (FF-4) für 2–5 Optionen – dann lieber Radios (D2).
- Hilfetext erst bei Fehlern zeigen, wenn er vorher schon geholfen hätte.

## Referenzen
- [Carbon – Button usage](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [GOV.UK – Text input](https://design-system.service.gov.uk/components/text-input)
- [UK Parliament Design System – Text input](https://designsystem.parliament.uk/forms/text-input/)
