# Website-Patterns → GitHub: Anweisung für Claude Code

1. `website-patterns.zip` herunterladen (z. B. in den Ordner „Downloads“).
2. Claude Code im Terminal starten (z. B. im Home-Ordner: `claude`).
3. Den folgenden Text vollständig einfügen und abschicken:

---

Ich habe die Datei `website-patterns.zip` in meinen Downloads-Ordner (`~/Downloads`) geladen. Sie enthält meine Pattern-Bibliothek „Website-Patterns“. Bitte richte daraus ein GitHub-Repository ein:

1. Entpacke `~/Downloads/website-patterns.zip` nach `~/Projekte/`, sodass der Ordner `~/Projekte/website-patterns` entsteht. Falls es diesen Ordner schon gibt, überschreibe nichts, sondern frag mich zuerst.
2. Lies im entpackten Ordner `README.md` und `CLAUDE.md`, damit du Aufbau und Regeln kennst.
3. Prüfe mit `gh auth status`, ob die GitHub-CLI installiert und angemeldet ist. Wenn nicht, erkläre mir die nötigen Schritte (`gh auth login`) und warte, bis ich fertig bin.
4. Initialisiere im Ordner ein Git-Repository mit dem Branch `main`, füge alle Dateien hinzu und erstelle den ersten Commit „Website-Patterns: erste Version“.
5. Lege mit `gh repo create` in meinem Account ein neues **privates** Repository `website-patterns` an (Beschreibung: „Pattern-Bibliothek für Websites und Web-Apps mit Variantencodes“), verbinde es als `origin` und pushe `main`. Falls der Name schon vergeben ist, frag mich nach einem anderen.
6. Ersetze in `docs/index.html` den Platzhalter `__REPO__` durch `<mein-github-name>/website-patterns`, committe das („Links auf Repository gesetzt“) und pushe.
7. Aktiviere GitHub Pages für den Branch `main` und den Ordner `/docs` (über `gh api`). Falls Pages für private Repositories mit meinem GitHub-Plan nicht verfügbar ist, frag mich, ob das Repository öffentlich werden soll – ändere die Sichtbarkeit nicht ohne mein Ja.
8. Zeig mir zum Schluss: die Repository-URL, die Pages-URL (falls aktiviert) und eine kurze Liste der Ordner im Repository.

Lösche keine Dateien und ändere keine Inhalte außer dem Platzhalter in Schritt 6.

---

Danach kannst du in Claude Code im Ordner `~/Projekte/website-patterns` weiterarbeiten, z. B.: „Füge in C2 einen neuen Button-Stil BS-21 hinzu“ – die Regeln dafür stehen in `CLAUDE.md`.
