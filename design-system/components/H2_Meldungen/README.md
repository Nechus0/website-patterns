# H2_Meldungen

Rückmeldungen nach Wichtigkeit: kurz und flüchtig (Toast), seitenweit (Banner), im Inhalt (Hinweis) oder als freundlicher Leerzustand.

**Code:** `NT` · Varianten NT-1 bis NT-4

## Varianten
- **NT-1 · Toast** – kurze Bestätigung unten, verschwindet nach einigen Sekunden; optional „Rückgängig“.
- **NT-2 · Seiten-Banner** – unter dem Header, betrifft die ganze Seite (Wartung, Sitzung läuft ab), bleibt bis zum Schließen.
- **NT-3 · Inline-Hinweis** – im Inhalt, in vier Bedeutungen: Info (`accent`), Erfolg (`success`), Warnung (`warning`), Fehler (`danger`).
- **NT-4 · Leerer Zustand** – erklärt, warum nichts da ist, und bietet die erste Aktion an.

## Welche Meldung wofür?
| Situation | Code |
|---|---|
| „Gespeichert“, „Eintrag gelöscht – Rückgängig“ | NT-1 |
| Wartung, Sitzung läuft bald ab, Systemstörung | NT-2 |
| Fehlende Angaben, Hinweis zu Fristen, Ergebnis einer Aktion im Formular | NT-3 |
| Neue Liste ohne Einträge, keine Suchtreffer | NT-4 |
| Unumkehrbare Entscheidung | Dialog DL-1/DL-2 |

## Do
- Bedeutung immer doppelt: Icon **und** Wort („Fehler:“, „Achtung:“), nicht nur Farbe.
- Toasts mit `role="status"`, wichtige Fehler mit `role="alert"`.
- Fehler sagen, was jetzt zu tun ist („Erneut versuchen“).

- Im leeren Zustand (NT-4): Hat die Seite schon einen Primär-Button, wird die Aktion hier **Tertiär** (BT-7).

## Don't
- Wichtige Fehler nur als Toast – sie verschwinden, bevor man sie liest.
- Mehrere Banner übereinander.
- Leere Zustände ohne Erklärung („Keine Daten“).

## Referenzen
- [EBRAINS Design – Notifications (Toast, Alert, Modal)](https://design.ebrains.eu/patterns/notifications/)
- [PatternFly – Modal guidelines (Passive vs. Inline/Toast)](https://patternfly.org/components/modal/design-guidelines)
