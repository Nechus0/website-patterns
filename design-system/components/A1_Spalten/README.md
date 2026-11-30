# A1_Spalten

Grundlegende Spaltenaufteilungen einer Seite – die erste Entscheidung vor jedem anderen Element.

**Code:** `LY` · Varianten LY-1 bis LY-4

## Varianten
- **LY-1 · Einspaltig, zentriert** – Inhalt in einer schmalen Spalte (Textbreite ca. 60–75 Zeichen), links und rechts Weißraum.
- **LY-2 · Seitenleiste + Inhalt** – feste Navigation links (ca. 240–280 px), Inhalt rechts.
- **LY-3 · Drei Spalten** – Navigation, Inhalt, Inhaltsverzeichnis („Auf dieser Seite“).
- **LY-4 · Geteilt 50/50** – zwei gleichwertige Hälften, z. B. Formular + Bild.

## Wann einsetzen
| Situation | Variante |
|---|---|
| Lesen steht im Vordergrund (Artikel, Blog, Pressemitteilung) | LY-1 |
| Viele Unterseiten eines Themas (Doku, Wissensbasis, Leitfaden) | LY-2 |
| Lange Seiten mit vielen Abschnitten | LY-3 |
| Eine Aufgabe + Stimmung (Login, Anmeldung, Produktvorstellung) | LY-4 |

## Do
- Eine maximale Inhaltsbreite festlegen (z. B. 1200 px) und überall gleich verwenden.
- Spalten **von außen nach innen** einklappen: zuerst die Nebenspalte rechts, dann die Navigation.
- Abstände aus den Tokens nehmen (`space-4` als Spaltenlücke, `space-12` zwischen Abschnitten).

## Don't
- Fließtext über die volle Bildschirmbreite laufen lassen.
- Mehr als drei Spalten für Seiteninhalte.
- Seitenleiste auf dem Handy einfach mitschrumpfen lassen – stattdessen als Menü einklappen (siehe *B3_MobileNavigation*).

## Referenzen
- [Every Layout – Layout-Bausteine](https://every-layout.dev/layouts) (Stack, Sidebar, Switcher … ohne Breakpoints)
- [W3C Design System – Sidebar-Layout](https://design-system.w3.org/layouts/sidebar.html)
- Inspiration: [Land-book](https://land-book.com), [Siteinspire](https://www.siteinspire.com), [Lapa Ninja](https://www.lapa.ninja)
