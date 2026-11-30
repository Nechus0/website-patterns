# Website-Patterns

Nachschlagewerk für Websites und Web-Apps: **Bausteine mit Codes**, **was zusammenpasst** und **warum**. Neutral gestaltet – Farben und Schrift lassen sich pro Projekt tauschen.

## Menü

| Menüpunkt | Wofür | Codes |
|---|---|---|
| **Entscheidungshilfe** | Stilrichtung wählen, passende Codes übernehmen, Widersprüche vermeiden | S1–S3 |
| **Grundregeln** | Farben, Schrift, Abstände, Barrierefreiheit | – |
| **A · Seitenaufteilung** | Spalten, Raster, App-Gerüst | LY · GR · AS |
| **A · Header** | Kopfzeilen | HD |
| **A · Hero** | Erster Bildschirm | HR |
| **A · Footer** | Fußbereich | FT |
| **B · Menüs** | Dropdown, Mega-Menü, Konto-Menü | MN |
| **B · Navigation** | Seitenleiste, mobil, Breadcrumbs/Tabs | SN · MB · NV |
| **C · Buttons** | Rollen, Gefahr, Zustände, Anordnung | BT |
| **C · Button-Stile** | 20 Formen und Flächen | BS |
| **D · Formulare** | Textfelder, Auswahl, Fehler | FF · FV |
| **E · Icons** | Einsatz und Größen | IC |
| **E · Iconset** | 116 Icons in 8 Stilen, Formvarianten | IS · IV |
| **F · Toolbars** | Werkzeug- und Filterleisten | TB · FB |
| **G · Einstellungen** | Einstellungsseiten und -zeilen | ST · SC |
| **H · Dialoge** | Bestätigen, Löschen, Seitenpanel | DL |
| **H · Meldungen** | Toast, Banner, Hinweise, leere Zustände | NT |
| **Komponenten** | Alle Bausteine als Live-Vorschau (A1 … H2) | – |
| **Quellen** | Herkunft der Regeln und Icons | – |

## So gehst du vor
1. **Entscheidungshilfe** öffnen und Stilrichtung wählen (S1, S2 oder S3).
2. Pro Bereich die empfohlenen Codes ansehen und eine Variante wählen.
3. Auswahl als Code-Zeile festhalten, z. B. `S1 · LY-2 · HD-3 · MN-2 · FT-2 · BS-1 · IS-1`.

## Codes
**Zwei Buchstaben = Baustein, Zahl = Version** (HD-1 = Header, Variante 1). Codes werden nie umnummeriert; neue Varianten bekommen die nächste freie Zahl.

| Code | Baustein | Code | Baustein | Code | Baustein |
|---|---|---|---|---|---|
| LY | Spalten | MN | Menüs | IC | Icon-Einsatz |
| GR | Inhaltsraster | SN | Seitenleiste | IS | Icon-Stil |
| AS | App-Gerüst | MB | Mobile Navigation | IV | Icon-Formvariante |
| HD | Header | NV | Orientierung | TB | Toolbar |
| HR | Hero | BT | Button-Rolle | FB | Filterleiste |
| FT | Footer | BS | Button-Stil | ST / SC | Einstellungen |
| S1–S3 | Stilrichtung | FF / FV | Formular / Fehler | DL / NT | Dialoge / Meldungen |

## In anderen Projekten nutzen

- **In Claude:** „Nutze mein Design-System *Website-Patterns*“ sagen oder den Link einfügen. Claude liest Tokens, Muster und Regeln und baut danach – Varianten lassen sich per Code wählen („HD-1 mit MN-2“).
- **Im Code:** `tokens.json` als CSS-Variablen übernehmen (`--surface`, `--accent`, `--space-4` …), `components/bundle.css` enthält die Grundbausteine der Vorschauen.
- **Für eine Marke:** Kopie anlegen, nur Farben und Schrift austauschen – Muster und Codes bleiben gleich.
