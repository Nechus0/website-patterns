# Zusammenspiel: GitHub, Cloudflare, Supabase und Claude Code

Wie eine Web-App mit vier Diensten gebaut, veröffentlicht und betrieben wird – für Menschen zum Verstehen, für Claude Code als verbindliches Nachschlagewerk in anderen Projekten.

> **Für KI-Assistenten:** Diese Datei beschreibt den Standardaufbau aller Web-Projekte dieses Kontos. Wenn ein Projekt nichts anderes festlegt (z. B. in seiner eigenen `CLAUDE.md`), gelten die Regeln im Abschnitt „Regeln für Claude Code“. Die Schaubilder stehen unten jeweils auch als Text.

## Kurz gesagt

> **Einfach gesagt:** Eine Web-App ist wie ein Laden. Es braucht einen Ort, an dem der Bauplan liegt, ein Schaufenster, durch das die Kundschaft hereinkommt, ein sicheres Lager für die Ware – und jemanden, der umbaut, wenn sich etwas ändern soll. Für jede dieser Aufgaben gibt es hier genau einen Dienst.

Eine Web-App besteht aus drei Teilen: dem **Code** (der Bauplan), der **Auslieferung** (wie die App zu den Besuchern kommt) und den **Daten** (was die Nutzer eintragen und abrufen). Jeder der vier Dienste hat genau eine Aufgabe:

| Dienst | Rolle | Vergleich aus dem Alltag | Was dort liegt |
|---|---|---|---|
| **GitHub** | Das Gedächtnis | ein Ordner, der jede frühere Fassung aufhebt – man kann jederzeit zurückblättern | der Code und sein vollständiger Änderungsverlauf |
| **Cloudflare** | Das Schaufenster | die Ladentheke: gibt die fertige App schnell an jeden Besucher aus, weltweit | die fertig gebaute App (HTML, CSS, JavaScript) |
| **Supabase** | Der Tresor | eine Schließfachanlage mit Pförtner: lagert die Daten und prüft bei jedem Zugriff den Ausweis | Datenbank, Benutzerkonten, Zugriffsregeln, Dateien |
| **Claude Code** | Die Werkstatt | ein Handwerker, der deine Aufträge umsetzt und sich an die Hausordnung hält | nichts Dauerhaftes – er arbeitet im Code und hält sich an dessen `CLAUDE.md` |

Merksatz: **Code lebt in GitHub, die App wohnt bei Cloudflare, die Daten bei Supabase – und Claude Code verbindet alles, besitzt aber nichts.**

## Überblick

> **Einfach gesagt:** Links wird gebaut, rechts wird benutzt. Du sagst Claude Code, was sich ändern soll. Claude Code speichert die Änderung in GitHub. Von dort holt sich Cloudflare die neue Fassung und zeigt sie den Besuchern. Wer die App benutzt, holt seine Daten direkt bei Supabase ab.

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

- Der Browser spricht **direkt** mit Supabase. Cloudflare liefert nur die Dateien der App aus – es gibt keinen eigenen Server dazwischen, der aufpasst.
- Deshalb müssen **alle Rechte in der Datenbank** geprüft werden (mit „Row Level Security“, kurz RLS – mehr dazu unter „Datenbank“). Alles, was im Browser passiert, kann ein Besucher sehen und verändern.
- Claude Code kommt an die laufende App nur über die Werkzeuge heran, die du ihm erlaubst (z. B. `git`, `gh`, `wrangler` oder die Supabase-Kommandozeile).

## Die vier Bausteine

> **Einfach gesagt:** Hier steht für jeden Dienst, was er genau tut und mit welchem Werkzeug man ihn bedient. Für den ersten Überblick reicht jeweils der erste Punkt.

### GitHub
- **Was es ist:** ein Online-Speicher für Code, der jede Änderung mit Datum und Beschreibung aufhebt. Ein Projekt heißt dort **Repository** („Repo“) und ist in der Regel **privat**.
- **Branches** sind parallele Arbeitsstände. `main` ist der offizielle, veröffentlichte Stand. Neue Arbeit entsteht auf einem eigenen Branch (z. B. `neues-menue`) und wird erst nach Prüfung in `main` übernommen („Merge“, oft über einen „Pull Request“).
- **GitHub Pages** kann einen Ordner (z. B. `/docs`) direkt als Website veröffentlichen – im kostenlosen Plan aber nur bei **öffentlichen** Repositories. Für private Apps ist Cloudflare die bessere Wahl.
- Werkzeug: `gh` (die GitHub-Kommandozeile) – Repository anlegen, Pull Requests, Einstellungen.

### Cloudflare
- **Was es ist:** ein weltweites Netz von Servern, das die fertige App in der Nähe jedes Besuchers bereithält – dadurch lädt sie schnell.
- Technisch: **Workers mit statischen Assets**. Die gebaute App liegt als Dateien bei Cloudflare, ein kleiner „Worker“ liefert sie aus. Eingestellt wird das in der Datei `wrangler.jsonc` (oder `wrangler.toml`):
  - `assets.directory` – der Ordner mit der gebauten App (z. B. `./web/dist` oder `./public`)
  - `not_found_handling: "single-page-application"` – unbekannte Adressen liefern trotzdem `index.html`, damit die App selbst entscheidet, welche Seite sie zeigt
- **Veröffentlichen** geht auf zwei Wegen:
  1. **Git-Anbindung** (empfohlen): Cloudflare beobachtet das Repository. Jede Änderung auf `main` wird automatisch gebaut und veröffentlicht. Andere Branches können eine eigene Vorschau-Adresse bekommen.
  2. **Von Hand:** `npx wrangler deploy` im Projektordner.
- **`_headers`-Datei:** legt fest, was der Browser zwischenspeichern darf (`index.html` nie, `/assets/*` dauerhaft), und setzt Sicherheitsregeln (CSP, HSTS, X-Frame-Options …).
- Optional **Cloudflare Access:** die Seite nur für bestimmte Personen freigeben – wie ein Türschloss vor der ganzen App.

### Supabase
- **Was es ist:** eine fertige Datenbank mit Benutzerkonten und Zugriffsregeln. Man muss keinen eigenen Server betreiben.
- **Postgres-Datenbank** mit automatisch erzeugter Schnittstelle: Der Browser kann Tabellen und Funktionen direkt abfragen.
- **Auth (Anmeldung):** E-Mail + Passwort, Einmalcode usw. Nach dem Login bekommt der Browser eine **Sitzung** – einen digitalen Ausweis (technisch ein „JWT“), der bei jeder Abfrage mitgeschickt wird.
- **Row Level Security (RLS):** Regeln pro Tabelle, die anhand dieses Ausweises entscheiden, welche Zeilen jemand sehen oder ändern darf. **Ohne RLS ist eine Tabelle für jeden offen.**
- **RPC-Funktionen:** kleine Programme, die direkt in der Datenbank laufen (z. B. „Buchung speichern und Summe berechnen“). Der Browser sagt nur, *was* er möchte – rechnen tut die Datenbank.
- **Edge Functions:** kleine Server-Programme für alles, was ein Geheimnis braucht (Konten anlegen, Mails senden, andere Dienste ansprechen).
- **Storage:** Ablage für Dateien (Bilder, PDFs), auf Wunsch privat mit zeitlich begrenzten Links.
- **Migrationen:** Jede Änderung am Aufbau der Datenbank ist eine nummerierte SQL-Datei im Repository (`supabase/migrations/…`). Neue Dateien werden nur **angehängt**, alte nie nachträglich geändert.

### Claude Code
- **Was es ist:** ein KI-Assistent, der direkt im Projekt arbeitet – auf deinem Rechner oder in der Cloud. Als Erstes liest er die Datei **`CLAUDE.md`** des Projekts: Dort stehen Regeln, Befehle und Begriffe.
- Er bedient die anderen Dienste über deren Kommandozeilen: `git`, `gh`, `npx wrangler`, `supabase` (oder einen Supabase-Connector).
- Er fragt vor allem bei Schritten nach, die sich schwer rückgängig machen lassen (veröffentlichen, löschen, Sichtbarkeit ändern), und arbeitet auf **eigenen Branches**, damit `main` sauber bleibt.
- Er sieht **keine Geheimnisse** (Passwörter, geheime Schlüssel), solange sie nicht im Repository liegen. Genau so soll es sein.

## Weg einer Anfrage

> **Einfach gesagt:** Erst holt sich der Browser die App (wie ein Formular am Empfang). Dann meldet man sich an und bekommt einen Ausweis. Mit diesem Ausweis fragt die App die Daten ab – und die Datenbank gibt nur heraus, was zu diesem Ausweis gehört.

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

1. **Seite öffnen:** Der Browser ruft die Adresse auf.
2. **App laden:** Cloudflare schickt die Dateien der App. Ab jetzt läuft die App im Browser.
3. **Anmelden:** Die App schickt E-Mail und Passwort an Supabase.
4. **Ausweis erhalten:** Supabase prüft die Angaben und gibt eine Sitzung (JWT) zurück.
5. **Daten abfragen:** Die App fragt die Datenbank – mit Ausweis und dem **öffentlichen** Schlüssel des Projekts. Dieser Schlüssel darf im Browser stehen, weil er allein nichts erlaubt; er sagt nur, *welches* Projekt gemeint ist.
6. **Prüfen:** Die Datenbank schaut per RLS nach, wer fragt und welche Rolle diese Person hat. **Das ist der eigentliche Schutz** – darum werden RLS-Regeln getestet, nicht nur geschrieben.
7. **Antwort:** Zurück kommen nur die Zeilen, die diese Person sehen darf.

## Von der Idee bis live

> **Einfach gesagt:** Eine Änderung wird erst auf einem Nebengleis gebaut und geprüft. Erst wenn du zustimmst, wird sie in den offiziellen Stand übernommen – und dann automatisch veröffentlicht.

<!-- diagram: workflow -->
```text
1 Auftrag ─▶ 2 Branch ─▶ 3 Ändern ─▶ 4 Prüfen ─▶ 5 Commit ─▶ 6 Push ─▶ 7 Merge in main ─▶ 8 Live
  (du)       (Claude)    (Claude)    Typen,      (Claude)    GitHub    (nach deinem OK)    Cloudflare
                                     Tests,                                                 baut &
                                     Build                                                  veröffentlicht
```

1. **Auftrag** in normalen Worten: was soll anders sein, für wen, warum.
2. **Branch** anlegen – ein eigener Arbeitsstand, nie direkt auf `main` arbeiten.
3. **Ändern** – Code, Doku und ggf. Datenbank im selben Schritt.
4. **Prüfen** – automatische Prüfungen (Typprüfung, Tests, Build) müssen fehlerfrei durchlaufen, sonst geht es nicht weiter.
5. **Commit** – die Änderung wird mit einer kurzen Beschreibung festgehalten (deutsch, aus Sicht der Nutzer).
6. **Push** – die Änderung wird zu GitHub hochgeladen. Optional gibt es dafür eine Vorschau-Adresse bei Cloudflare.
7. **Merge in `main`** – die Änderung wird in den offiziellen Stand übernommen. Das ist **deine bewusste Freigabe**.
8. **Live** – Cloudflare baut und veröffentlicht automatisch (oder von Hand mit `npx wrangler deploy`).

## Datenbank ändern

> **Einfach gesagt:** Soll die Datenbank z. B. eine neue Spalte bekommen, schreibt man das als kleine Bauanleitung in eine neue Datei (eine „Migration“). Die wird erst an einer Test-Datenbank ausprobiert und erst danach – mit deinem OK – an der echten Datenbank ausgeführt.

<!-- diagram: migration -->
```text
1 Migration schreiben ─▶ 2 lokal / im Test einspielen ─▶ 3 RLS-Tests je Rolle ─▶ 4 Commit ─▶ 5 in Supabase einspielen
  supabase/migrations/      leere Postgres-Instanz          grün?                  GitHub      supabase db push
  0007_preise_mit_datum.sql                                                                    oder Connector
```

- **Eine Änderung = eine neue Datei.** Alte Migrationen bleiben unverändert. So entsteht jede Datenbank (Test, echter Betrieb, neues Konto) aus denselben Dateien immer gleich.
- **Erst Test, dann echter Betrieb.** Schritt 5 lässt sich schwer rückgängig machen – nur nach ausdrücklichem OK.
- Werden Datenbank und App nicht im selben Moment umgestellt, muss die App kurz mit dem **alten und dem neuen** Aufbau funktionieren.

## Schlüssel und Geheimnisse

> **Einfach gesagt:** Es gibt Schlüssel, die jeder sehen darf (wie eine Hausnummer), und Schlüssel, die niemand sehen darf (wie der Generalschlüssel). Öffentliche Schlüssel dürfen in den Code. Geheime gehören nur in die geschützten Einstellungen beim Dienst selbst – nie in den Code, nie in einen Chat.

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
| Supabase-URL, publishable/anon key | `config.js` oder `.env.production` – darf ins Repository | steht ohnehin im Browser; er schützt nichts, RLS schützt |
| Supabase **secret / service_role** key | nur als Secret der Edge Function | umgeht alle Zugriffsregeln – wer ihn hat, darf alles |
| Schlüssel fremder Dienste (DeepL, Mail …) | als Secret in Supabase oder Cloudflare | sonst kann jeder sie auslesen und auf deine Kosten nutzen |
| Anmeldung bei GitHub, Cloudflare, Supabase | in den jeweiligen Kommandozeilen (`gh auth login`, `wrangler login`, `supabase login`) | nie in Dateien oder Commits |

## Rechte in der Datenbank (RLS)

> **Einfach gesagt:** Jede Tabelle hat einen Pförtner. Bei jeder Abfrage schaut er auf den Ausweis und gibt nur die Zeilen heraus, die dieser Person gehören. Eine Verwalterin (Admin) darf mehr sehen. Ohne Pförtner steht die Tür für alle offen.

<!-- diagram: rls -->
```text
Abfrage mit Sitzung ─▶ Regel der Tabelle ─────────────────────────────▶ Ergebnis
"select * from buchungen"   using ( created_by = auth.uid()                 nur eigene Zeilen
                                    or ist_admin() )                         (Admin: alle)
```

- Für **jede** Tabelle RLS einschalten (`alter table … enable row level security`) und Regeln für Lesen, Anlegen, Ändern und Löschen festlegen (`select`, `insert`, `update`, `delete`).
- Rollen als Funktion prüfen (`ist_admin()`, `current_role_is(…)`) – technisch mit `security definer` und festem `search_path`.
- Wichtige Abläufe nur über **RPC-Funktionen** erlauben; direktes Ändern oder Löschen sparsam freigeben.
- Für jede Rolle einen **Test**: „darf lesen“, „darf nicht fremde Einträge ändern“, „darf keine Preise manipulieren“.

## Repository-Vorlage

> **Einfach gesagt:** So sind die Ordner in einem neuen Projekt aufgeteilt. Jeder Ordner hat eine klare Aufgabe – dann findet sich jeder (Mensch wie KI) sofort zurecht.

```text
projekt/
  CLAUDE.md               Regeln, Befehle, Begriffe – liest Claude Code zuerst
  README.md               Zweck, Schnellstart, Tabelle „Pfad → Inhalt“
  docs/                   oberflaeche.md · architektur.md · sicherheit-und-betrieb.md
  src/                    Kernlogik ohne Oberfläche und ohne Supabase (gut testbar)
  web/                    Oberfläche (z. B. Vite + TypeScript), public/_headers
    src/data/             EINZIGER Ort, der mit Supabase spricht
  supabase/
    migrations/           nummerierte SQL-Dateien, nur anhängen
    functions/            Edge Functions (Geheimnisse nur hier)
  tests/                  Unit-Tests + Datenbank-/RLS-Tests
  wrangler.jsonc          Cloudflare: Ordner der App, Fallback auf index.html
  .github/workflows/      optional: automatische Prüfungen bei jedem Push
```

## Checkliste: neues Projekt

> **Einfach gesagt:** Die Reihenfolge, in der ein neues Projekt eingerichtet wird. Jeder Schritt baut auf dem vorigen auf.

1. **GitHub:** privates Repository anlegen (`gh repo create <name> --private`), Branch `main`.
2. **`CLAUDE.md`** und `README.md` schreiben – Zweck, Regeln, Befehle, Begriffe.
3. **Supabase:** Projekt anlegen (Region Frankfurt), erste Migration mit Tabellen **und** RLS, Anmelde-Einstellungen festlegen.
4. **Schlüssel:** URL + publishable key in die App-Konfiguration; geheime Schlüssel nur als Secrets.
5. **Cloudflare:** `wrangler.jsonc` mit `assets.directory`, Repository verbinden (Git-Anbindung) oder `npx wrangler deploy`.
6. **`_headers`:** Zwischenspeichern und Sicherheitsregeln festlegen.
7. **Tests:** mindestens Kernlogik und RLS je Rolle.
8. **Gestaltung:** Stilrichtung und Codes aus Website-Patterns wählen und als Code-Zeile in `docs/oberflaeche.md` festhalten.

## Regeln für Claude Code

> **Einfach gesagt:** Die Hausordnung für Claude Code. Sie sorgt dafür, dass nichts ohne dein OK veröffentlicht oder gelöscht wird und keine Geheimnisse im Code landen.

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

> **Einfach gesagt:** Die Fehler, die in solchen Projekten am häufigsten passieren – und was man stattdessen tut.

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

> **Einfach gesagt:** Die Fachwörter dieser Seite in einem Satz erklärt.

| Begriff | Bedeutung |
|---|---|
| **Repository (Repo)** | Projektordner mit vollständigem Änderungsverlauf (bei GitHub) |
| **Kommandozeile (CLI)** | Programm, das man mit getippten Befehlen bedient statt mit der Maus (z. B. `gh`, `wrangler`, `supabase`) |
| **Server** | Rechner im Internet, der Anfragen beantwortet; was dort läuft, sehen Besucher nicht |
| **API / Schnittstelle** | Vereinbarte Art, wie Programme miteinander reden – z. B. der Browser mit der Datenbank |
| **Build** | Der Schritt, der aus dem Quellcode die fertigen Dateien der App erzeugt |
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
| **Publishable / anon key** | Öffentlicher Schlüssel eines Supabase-Projekts; sagt nur, welches Projekt gemeint ist, erlaubt allein nichts |
| **service_role / secret key** | Generalschlüssel für Supabase; umgeht alle Zugriffsregeln, gehört nie in den Browser |
| **`CLAUDE.md`** | Arbeitsanweisung für Claude Code im Projekt |
