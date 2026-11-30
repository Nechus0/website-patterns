# D2_Auswahlfelder

Auswahl aus festen Optionen: Radio-Gruppe für genau eine, Checkboxen für mehrere.

**Code:** `FF` · Varianten FF-5 bis FF-6

## Varianten
- **FF-5 · Radio-Gruppe** – genau eine aus wenigen (2–5) sichtbaren Optionen.
- **FF-6 · Checkbox-Gruppe** – mehrere Optionen möglich; eine einzelne Checkbox für Zustimmungen.

## Wann was?
| Situation | Element |
|---|---|
| Genau eine Option, 2–5 Möglichkeiten | Radio-Gruppe (FF-5) |
| Genau eine Option, viele Möglichkeiten | Auswahlliste (FF-4, siehe D1) |
| Mehrere Optionen | Checkboxen (FF-6) |
| Sofort wirksame Ein/Aus-Einstellung | Schalter (SC-1, siehe G2) |

## Do
- Optionen untereinander, nicht nebeneinander – schneller zu überfliegen.
- Gruppen mit `fieldset` + `legend`; die Frage steht in der Legende.
- Ganze Beschriftung klickbar machen (`label` um Feld und Text).

## Don't
- Radio-Gruppe ohne vorausgewählte Option, wenn eine sinnvolle Vorgabe existiert – aber auch keine Vorauswahl bei heiklen Fragen.
- Checkbox für „entweder/oder“ – dafür Radios.

## Referenzen
- [GOV.UK – Radios](https://design-system.service.gov.uk/components/radios/)
- [GOV.UK – Checkboxes](https://design-system.service.gov.uk/components/checkboxes/)
