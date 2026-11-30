# Zusammenspiel: GitHub, Cloudflare, Supabase und Claude Code

Wie eine Web-App mit vier Diensten gebaut, veröffentlicht und betrieben wird – für Menschen zum Verstehen, für Claude Code als verbindliches Nachschlagewerk in anderen Projekten.

> **Für KI-Assistenten:** Diese Datei beschreibt den Standardaufbau aller Web-Projekte dieses Kontos. Wenn ein Projekt nichts anderes festlegt (z. B. in seiner eigenen `CLAUDE.md`), gelten die Regeln im Abschnitt „Regeln für Claude Code“. Die Schaubilder stehen unten jeweils auch als Text.

## Kurz gesagt

Eine Web-App besteht aus **Code**, einer **Auslieferung** und **Daten**. Jeder der vier Dienste hat genau eine Aufgabe:

| Dienst | Rolle in einem Satz | Was dort liegt |
|---|---|---|
| **GitHub** | Das Gedächtnis: jede Änderung am Code, nachvollziehbar und umkehrbar. | Quellcode, Migrationen, Doku, Verlauf (Commits, Branches, Pull Requests) |
| **Cloudflare** | Das Schaufenster: liefert die fertige App weltweit schnell an den Browser aus. | Die gebaute App (HTML, JS, CSS) als statische Dateien, Sicherheits-Kopfzeilen |
| **Supabase** | Der Tresor: Anmeldung und Daten, mit Zugriffsregeln direkt in der Datenbank. | Postgres-Datenbank, Konten, Zugriffsregeln (RLS), Server-Funktionen, Dateien |
| **Claude Code** | Die Werkstatt: setzt Aufträge im Repository um und bedient die anderen drei per Kommandozeile. | nichts Dauerhaftes – arbeitet im Repository und hält sich an dessen `CLAUDE.md` |

Merksatz: **Code lebt in GitHub, die App wohnt bei Cloudflare, die Daten bei Supabase – und Claude Code verbindet alles, aber besitzt nichts.**

## Überblick

<!-- diagram: overview -->
```text
   Du (Auftrag in Worten)
          │
          ▼
   Claude Code ──── commit & push ────▶ GitHub (Repository)
          │                                  │
          │                                  │ Push auf main ⇒ automatisch veröffentlichen
          │                                  ▼
          │                             Cloudflare (liefert die App aus)
          │                                  ▲
          │                                  │ lädt App (HTML, JS, CSS)
          │                             Browser der Nutzer
          │                                  │
          │                                  │ Anmeldung + Daten (geprüft durch RLS)
          └──── Migrationen (SQL) ─────▶ Supabase (Datenbank, Auth, Funktionen)
```

- Der Browser spricht **direkt** mit Supabase. Cloudflare liefert nur die Dateien aus – es gibt keinen eigenen Server dazwischen.
- Deshalb müssen **alle Rechte in der Datenbank** geprüft werden (Row Level Security). Was im Browser steht, kann jeder sehen und verändern.
- Claude Code hat **keinen Zugang zum laufenden Betrieb** außer über die Werkzeuge, die du ihm erlaubst (git, `gh`, `wrangler`, Supabase-CLI oder -Connector).

## Die vier Bausteine

### GitHub
- **Repository** pro Projekt, in der Regel **privat**. Ein Branch `main` ist der veröffentlichte Stand.
- Neue Arbeit entsteht auf einem **eigenen Branch** (z. B. `pages-redesign`) und kommt per Merge oder Pull Request nach `main`.
- **GitHub Pages** kann einen Ordner (z. B. `/docs`) als Website veröffentlichen – im kostenlosen Plan nur für **öffentliche** Repositories. Für private Apps ist Cloudflare die bessere Wahl.
- Werkzeug: `gh` (GitHub-CLI) – Repository anlegen, Pull Requests, Einstellungen per `gh api`.

### Cloudflare
- **Workers mit statischen Assets**: Die gebaute App liegt als Dateien bei Cloudflare, ein Worker liefert sie aus. Konfiguration in `wrangler.jsonc` (oder `wrangler.toml`):
  - `assets.directory` – Ordner mit der gebauten App (z. B. `./web/dist` oder `./public`)
  - `not_found_handling: "single-page-application"` – unbekannte Pfade liefern `index.html` (für Apps mit eigenem Router)
- **Veröffentlichen**, zwei Wege:
  1. **Git-Anbindung** (empfohlen): Cloudflare beobachtet das Repository; jeder Push auf `main` baut und veröffentlicht automatisch. Andere Branches können eine Vorschau-Adresse bekommen.
  2. **Von Hand**: `npx wrangler deploy` im Projektordner.
- **`_headers`-Datei**: Caching (`index.html` nie cachen, `/assets/*` dauerhaft) und Sicherheits-Kopfzeilen (CSP, HSTS, X-Frame-Options …).
- Optional **Cloudflare Access**: Seite zusätzlich nur für bestimmte Personen oder Netze freigeben.

### Supabase
- **Postgres-Datenbank** mit automatisch erzeugter API: Der Browser fragt Tabellen und Funktionen direkt ab.
- **Auth**: Anmeldung (E-Mail + Passwort, Einmalcode …). Nach dem Login hat der Browser eine **Sitzung (JWT)**, die bei jeder Abfrage mitgeht.
- **Row Level Security (RLS)**: Regeln pro Tabelle, die mit der Sitzung entscheiden, welche Zeilen jemand sehen oder ändern darf. **Ohne RLS ist jede Tabelle offen.**
- **RPC-Funktionen** (`create function …`): Geschäftslogik, die in der Datenbank läuft (z. B. „Buchung speichern und Summe berechnen“). Der Client schickt nur Absichten, die Datenbank rechnet.
- **Edge Functions** (Deno/TypeScript): kleine Server-Funktionen für alles, was ein Geheimnis braucht (Konten anlegen, Mails senden, fremde APIs).
- **Storage**: Dateien in Buckets, privat mit zeitlich begrenzten Links.
- **Migrationen**: Jede Schemaänderung ist eine nummerierte SQL-Datei im Repository (`supabase/migrations/…`). Sie werden nur **angehängt**, nie nachträglich geändert.

### Claude Code
- Arbeitet **im Repository** auf deinem Rechner (oder in der Cloud) und liest zuerst die **`CLAUDE.md`** des Projekts – dort stehen Regeln, Befehle und Begriffe.
- Bedient die anderen Dienste über ihre Kommandozeilen: `git`, `gh`, `npx wrangler`, `supabase` (oder einen Supabase-Connector).
- Fragt vor allem, was schwer umkehrbar ist (Push, Veröffentlichung, Löschen, Sichtbarkeit ändern) – und arbeitet auf **eigenen Branches**, damit `main` sauber bleibt.
- Sieht **keine Geheimnisse**, solange sie nicht im Repository liegen. Genau so soll es sein.

## Weg einer Anfrage

Was passiert, wenn jemand die App öffnet und Daten lädt:

<!-- diagram: request -->
```text
Browser                 Cloudflare            Supabase Auth           Supabase Datenbank
   │  1. Seite öffnen  ───▶ │                      │                        │
   │ ◀── 2. index.html, app.js (statische Dateien) │                        │
   │  3. Anmelden (E-Mail, Passwort) ────────────▶ │                        │
   │ ◀────────────────────────── 4. Sitzung (JWT)  │                        │
   │  5. Abfrage + JWT + öffentlicher Schlüssel ─────────────────────────▶  │
   │                                               │   6. RLS prüft Person   │
   │                                               │      und Rolle         │
   │ ◀──────────────────────────────────────── 7. nur erlaubte Zeilen ───── │
```

- Schritt 5 nutzt den **öffentlichen** Schlüssel (publishable/anon key). Er darf im Browser stehen, weil er allein nichts erlaubt – erst RLS mit der Sitzung entscheidet.
- Schritt 6 ist der eigentliche Schutz. Darum werden RLS-Regeln **getestet**, nicht nur geschrieben.

## Von der Idee bis live

<!-- diagram: workflow -->
```text
1 Auftrag ─▶ 2 Branch ─▶ 3 Ändern ─▶ 4 Prüfen ─▶ 5 Commit ─▶ 6 Push ─▶ 7 Merge in main ─▶ 8 Live
  (du)       (Claude)    (Claude)    Typen,      (Claude)    GitHub    (nach deinem OK)    Cloudflare
                                     Tests,                                                 baut &
                                     Build                                                  veröffentlicht
```

1. **Auftrag** in normalen Worten: was soll anders sein, für wen, warum.
2. **Branch** anlegen – nie direkt auf `main` arbeiten.
3. **Ändern** – Code, Doku und ggf. Migration im selben Schritt.
4. **Prüfen** – Typprüfung, Tests und Build müssen grün sein, sonst kein Push.
5. **Commit** mit einer Nachricht aus Nutzersicht (deutsch, kurz, was sich ändert).
6. **Push** zu GitHub; optional Vorschau-Adresse von Cloudflare ansehen.
7. **Merge in `main`** – das ist die bewusste Freigabe.
8. **Live** – Cloudflare baut und veröffentlicht automatisch (oder `npx wrangler deploy`).

## Datenbank ändern

<!-- diagram: migration -->
```text
1 Migration schreiben ─▶ 2 lokal / im Test einspielen ─▶ 3 RLS-Tests je Rolle ─▶ 4 Commit ─▶ 5 in Supabase einspielen
  supabase/migrations/      leere Postgres-Instanz          grün?                  GitHub      supabase db push
  0007_preise_mit_datum.sql                                                                    oder Connector
```

- **Eine Änderung = eine neue Datei.** Alte Migrationen bleiben unverändert, damit jede Datenbank (Test, Produktion, neues Konto) daraus identisch entsteht.
- **Erst Test, dann Produktion.** Schritt 5 ist schwer umkehrbar – nur nach ausdrücklichem OK.
- Die App muss mit dem **alten und neuen** Schema kurz zusammen funktionieren, wenn Datenbank und App nicht gleichzeitig umgestellt werden.

## Schlüssel und Geheimnisse

<!-- diagram: secrets -->
```text
ÖFFENTLICH (darf ins Repo / in den Browser)   GEHEIM (nur auf dem Server)              NIE
- Supabase-Projekt-URL                         - Supabase secret / service_role key     - Passwörter im Code oder Chat
- publishable / anon key                       - API-Schlüssel fremder Dienste          - Geheimnisse in Git, auch nicht kurz
- Cloudflare-Worker-Name                       → als Secret in Supabase (Edge Functions) - echte Personendaten in Tests
                                                 oder Cloudflare (wrangler secret put)
```

| Schlüssel | Wo er hingehört | Warum |
|---|---|---|
| Supabase-URL, publishable/anon key | `config.js` oder `.env.production` – darf ins Repository | steht ohnehin im Browser; schützt nichts, RLS schützt |
| Supabase **secret / service_role** key | nur als Secret der Edge Function | umgeht RLS vollständig – wer ihn hat, darf alles |
| Fremde API-Schlüssel (DeepL, Mail …) | Secret in Supabase oder Cloudflare | sonst kann jeder sie auslesen und auf deine Kosten nutzen |
| GitHub-, Cloudflare-, Supabase-Anmeldung | in den jeweiligen CLIs (`gh auth login`, `wrangler login`, `supabase login`) | nie in Dateien oder Commits |

## Rechte in der Datenbank (RLS)

<!-- diagram: rls -->
```text
Abfrage mit Sitzung ─▶ Regel der Tabelle ─────────────────────────────▶ Ergebnis
"select * from buchungen"   using ( created_by = auth.uid()                 nur eigene Zeilen
                                    or ist_admin() )                         (Admin: alle)
```

- Für **jede** Tabelle RLS einschalten (`alter table … enable row level security`) und Regeln für `select`, `insert`, `update`, `delete` festlegen.
- Rollen als Funktion (`ist_admin()`, `current_role_is(…)`) mit `security definer` und festem `search_path`.
- Wichtige Abläufe nur über **RPC-Funktionen** erlauben; direkte `update`/`delete`-Rechte sparsam vergeben.
- Für jede Rolle einen **Test**: „darf lesen“, „darf nicht fremde ändern“, „darf keine Preise manipulieren“.

## Repository-Vorlage

```text
projekt/
  CLAUDE.md               Regeln, Befehle, Begriffe – liest Claude Code zuerst
  README.md               Zweck, Schnellstart, Tabelle „Pfad → Inhalt“
  docs/                   oberflaeche.md · architektur.md · sicherheit-und-betrieb.md
  src/                    Kernlogik ohne Oberfläche und ohne Supabase (gut testbar)
  web/                    Oberfläche (z. B. Vite + TypeScript), public/_headers
    src/data/             EINZIGER Ort, der mit Supabase spricht (Schnittstelle + Demo-Daten)
  supabase/
    migrations/           nummerierte SQL-Dateien, nur anhängen
    functions/            Edge Functions (Geheimnisse nur hier)
  tests/                  Unit-Tests + Datenbank-/RLS-Tests
  wrangler.jsonc          Cloudflare: assets.directory, SPA-Fallback
  .github/workflows/      optional: Prüfungen bei jedem Push
```

## Checkliste: neues Projekt

1. **GitHub:** privates Repository anlegen (`gh repo create <name> --private`), Branch `main`.
2. **`CLAUDE.md`** und `README.md` schreiben – Zweck, Regeln, Befehle, Begriffe.
3. **Supabase:** Projekt anlegen (Region Frankfurt), erste Migration mit Tabellen **und** RLS, Auth-Einstellungen festlegen.
4. **Schlüssel:** URL + publishable key in die App-Konfiguration; geheime Schlüssel nur als Secrets.
5. **Cloudflare:** `wrangler.jsonc` mit `assets.directory`, Repository verbinden (Git-Anbindung) oder `npx wrangler deploy`.
6. **`_headers`:** Caching und Sicherheits-Kopfzeilen.
7. **Tests:** mindestens Kernlogik und RLS je Rolle.
8. **Gestaltung:** Stilrichtung und Codes aus Website-Patterns wählen und als Code-Zeile in `docs/oberflaeche.md` festhalten.

## Regeln für Claude Code

Diese Regeln gelten in jedem Projekt dieses Kontos, solange dessen `CLAUDE.md` nichts anderes sagt:

1. **Zuerst lesen:** `CLAUDE.md`, `README.md` und `docs/` des Projekts, bevor etwas geändert wird.
2. **Branch statt `main`:** Jede Arbeit auf einem eigenen Branch. Merge nach `main` und Veröffentlichung nur nach ausdrücklichem OK.
3. **Vor jedem Push grün:** Typprüfung, Tests und Build. Schlägt etwas fehl, nicht pushen, sondern berichten.
4. **Rechte in die Datenbank:** Jede neue Tabelle mit RLS; Geschäftsregeln und Beträge rechnet der Server (RPC), nicht der Browser.
5. **Migrationen nur anhängen**, nie alte ändern. Einspielen in die Produktionsdatenbank nur nach Bestätigung.
6. **Keine Geheimnisse ins Repository.** Erlaubt sind nur URL und publishable/anon key. Fehlt ein Geheimnis, die Person bitten, es selbst als Secret zu setzen.
7. **Nichts Schwerumkehrbares ohne Nachfrage:** Sichtbarkeit von Repositories, Löschen, Force-Push, Produktions-Deploy, destruktive SQL-Befehle.
8. **Nur fiktive Daten** in Code, Tests und Screenshots.
9. **Gestaltung nach Website-Patterns:** Tokens statt fester Farben, eine Hauptaktion pro Ansicht, Varianten per Code benennen.
10. **Doku im selben Commit** aktualisieren, wenn sich Verhalten, Befehle oder Aufbau ändern.

## Häufige Fehler

| Fehler | Folge | Richtig |
|---|---|---|
| Tabelle ohne RLS | jeder mit dem öffentlichen Schlüssel liest alles | RLS einschalten, Regeln schreiben, testen |
| Preis oder Summe vom Browser übernehmen | Beträge lassen sich manipulieren | Server rechnet aus der Preisliste |
| service_role key im Frontend | vollständiger Datenzugriff für jeden | nur in Edge Functions |
| Direkt auf `main` arbeiten | jede Änderung ist sofort live | Branch, prüfen, dann mergen |
| Alte Migration nachträglich ändern | Datenbanken laufen auseinander | neue Migration anhängen |
| GitHub Pages bei privatem Repo erwarten | im kostenlosen Plan nicht verfügbar | Cloudflare oder Repository öffentlich |
| Bibliotheken vom CDN ohne Prüfsumme | fremder Code kann sich ändern | mitbauen (Bundler) oder SRI |

## Begriffe

| Begriff | Bedeutung |
|---|---|
| **Repository** | Projektordner mit vollständigem Änderungsverlauf (bei GitHub) |
| **Branch** | Parallele Arbeitslinie; `main` ist der veröffentlichte Stand |
| **Commit / Push** | Änderung festhalten / zu GitHub hochladen |
| **Pull Request / Merge** | Änderung zur Übernahme vorschlagen / übernehmen |
| **Deploy** | Neue Version veröffentlichen |
| **Statische App (SPA)** | Fertige Dateien, die im Browser laufen; kein eigener Server |
| **JWT / Sitzung** | Digitaler Ausweis nach dem Login, geht mit jeder Abfrage mit |
| **RLS** | Row Level Security – Zugriffsregeln pro Tabellenzeile in Postgres |
| **RPC** | Datenbankfunktion, die der Browser aufruft |
| **Edge Function** | Kleine Server-Funktion bei Supabase, darf Geheimnisse nutzen |
| **Migration** | Nummerierte SQL-Datei, die das Datenbankschema ändert |
| **Secret** | Geheimer Wert, der nur auf dem Server gespeichert ist |
| **`CLAUDE.md`** | Arbeitsanweisung für Claude Code im Projekt |
