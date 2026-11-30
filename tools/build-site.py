#!/usr/bin/env python3
"""Baut die Daten für die GitHub-Pages-Seite (docs/) aus design-system/.

Aufruf (im Repository-Ordner):  python3 tools/build-site.py

Liest:  design-system/README.md, 00-entscheidungshilfe.md, 00b-grundregeln.md,
        quellen.md, tokens.json und components/*/README.md
Schreibt: docs/assets/data.js            (window.WP = {...})
          docs/assets/stilrichtungen.jpg (Bild aus der Entscheidungshilfe)
          docs/tokens.css                (Kopie von design-system/tokens.css)

Nur Python-Standardbibliothek. Die Live-Vorschauen in docs/components/ bleiben
unverändert; dieses Skript erzeugt nur Texte und Strukturdaten.
"""
from __future__ import annotations

import base64
import html
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DS = ROOT / "design-system"
DOCS = ROOT / "docs"
ASSETS = DOCS / "assets"

CODE_RE = re.compile(r"\b(S[1-3]|[A-Z]{2}-\d+[a-z]?)\b")


# --------------------------------------------------------------- Markdown ---
def inline(text: str) -> str:
    """Inline-Markdown -> HTML (Text wird zuerst escaped)."""
    codes: list[str] = []

    def keep_code(m: re.Match) -> str:
        codes.append(f"<code>{html.escape(m.group(1))}</code>")
        return f"\x00{len(codes) - 1}\x00"

    text = re.sub(r"`([^`]+)`", keep_code, text)
    text = html.escape(text, quote=False)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)  # Bilder im Fließtext weglassen
    text = re.sub(
        r"\[([^\]]+)\]\(([^)\s]+)\)",
        lambda m: f'<a href="{html.escape(m.group(2))}" target="_blank" rel="noopener">{m.group(1)}</a>',
        text,
    )
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", text)
    return re.sub(r"\x00(\d+)\x00", lambda m: codes[int(m.group(1))], text)


def split_row(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


def md_to_html(md: str) -> str:
    out: list[str] = []
    lines = md.splitlines()
    i = 0
    para: list[str] = []
    diagram = None  # Name aus <!-- diagram: NAME --> für den nächsten Codeblock

    def flush() -> None:
        if para:
            out.append(f"<p>{inline(' '.join(para))}</p>")
            para.clear()

    while i < len(lines):
        line = lines[i]
        s = line.strip()
        if not s:
            flush(); i += 1; continue
        dm = re.match(r"^<!--\s*diagram:\s*([a-z0-9-]+)\s*-->$", s)
        if dm:
            flush(); diagram = dm.group(1); i += 1; continue
        if s.startswith("```"):
            flush(); buf = []; i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                buf.append(lines[i]); i += 1
            pre = f"<pre><code>{html.escape(chr(10).join(buf))}</code></pre>"
            if diagram:
                # Die Seite ersetzt den Textblock durch ein Schaubild; der Text bleibt als Rückfall.
                pre = f'<figure class="diagram" data-diagram="{diagram}">{pre}</figure>'
                diagram = None
            out.append(pre)
            i += 1; continue
        m = re.match(r"^(#{1,4})\s+(.*)$", s)
        if m:
            flush(); lvl = len(m.group(1)) + 1  # # -> h2 (h1 ist der Seitentitel)
            out.append(f"<h{lvl}>{inline(m.group(2))}</h{lvl}>")
            i += 1; continue
        if s.startswith("|") and i + 1 < len(lines) and re.match(r"^\|?\s*:?-{2,}", lines[i + 1].strip()):
            flush(); head = split_row(s); i += 2; rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(split_row(lines[i])); i += 1
            th = "".join(f"<th>{inline(c)}</th>" for c in head)
            tb = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows)
            out.append(f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>')
            continue
        if re.match(r"^([-*]|\d+\.)\s+", s):
            flush(); ordered = bool(re.match(r"^\d+\.", s)); items = []
            while i < len(lines) and re.match(r"^\s*([-*]|\d+\.)\s+", lines[i]):
                items.append(re.sub(r"^\s*([-*]|\d+\.)\s+", "", lines[i])); i += 1
                while i < len(lines) and lines[i].startswith("  ") and lines[i].strip() and not re.match(r"^\s*([-*]|\d+\.)\s+", lines[i]):
                    items[-1] += " " + lines[i].strip(); i += 1
            tag = "ol" if ordered else "ul"
            out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>")
            continue
        if s.startswith(">"):
            flush(); buf = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                buf.append(lines[i].strip().lstrip(">").strip()); i += 1
            out.append(f"<blockquote>{inline(' '.join(buf))}</blockquote>")
            continue
        if s.startswith("![") or s.startswith("<!--"):
            flush(); i += 1; continue
        para.append(s); i += 1
    flush()
    return "\n".join(out)


def sections(md: str) -> tuple[str, str, list[dict]]:
    """Teilt eine README in Titel, Einleitung (bis zum ersten ##) und Abschnitte."""
    title = ""
    m = re.search(r"^# (.+)$", md, re.M)
    if m:
        title = m.group(1).strip()
        md = md[m.end():]
    parts = re.split(r"^## (.+)$", md, flags=re.M)
    intro = parts[0]
    secs = [{"title": parts[k].strip(), "md": parts[k + 1]} for k in range(1, len(parts), 2)]
    return title, intro, secs


def link_codes(h: str, known: set[str]) -> str:
    """Bekannte Codes im Text (nicht in Tags/Code/Links) als Verweise markieren."""
    out, depth_skip = [], 0
    for tok in re.split(r"(<[^>]+>)", h):
        if tok.startswith("<"):
            name = re.match(r"</?(\w+)", tok)
            if name and name.group(1) in ("a", "code", "pre"):
                depth_skip += -1 if tok.startswith("</") else 1
            out.append(tok)
        elif depth_skip > 0:
            out.append(tok)
        else:
            out.append(CODE_RE.sub(
                lambda m: f'<a class="cref" href="#/code/{m.group(1)}">{m.group(1)}</a>'
                if base_code(m.group(1)) in known else m.group(1), tok))
    return "".join(out)


def base_code(code: str) -> str:
    return re.sub(r"[a-z]$", "", code)


# ------------------------------------------------------------- Komponenten --
def read_categories() -> list[dict]:
    md = (ROOT / "README.md").read_text(encoding="utf-8")
    cats = []
    for line in md.splitlines():
        m = re.match(r"^\|\s*([A-H])\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|", line)
        if m:
            comps = []
            for item in m.group(3).split("·"):
                mm = re.match(r"\s*([A-H]\d)\s+(.+?)\s*(\(.*\))?\s*$", item)
                if mm:
                    comps.append({"key": mm.group(1), "name": mm.group(2).strip()})
            cats.append({"letter": m.group(1), "name": m.group(2), "items": comps})
    return cats


VARIANT_RE = re.compile(r"^- \*\*([A-Z]{2}-\d+[a-z]?)\s*·\s*(.+?)\*\*\s*[–-]?\s*(.*)$")
IV_ROW_RE = re.compile(r"^\|\s*\*\*(IV-\d+)\*\*\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|")
SECTION_KIND = {"Do": "do", "Don't": "dont", "Referenzen": "refs", "Wann einsetzen": "when", "Varianten": "variants"}


def read_components(cats: list[dict]) -> tuple[dict, dict]:
    names = {it["key"]: (c["letter"], c["name"], it["name"]) for c in cats for it in c["items"]}
    comps, codes = {}, {}
    for d in sorted((DS / "components").iterdir()):
        readme = d / "README.md"
        if not d.is_dir() or not readme.exists() or not (DOCS / "components" / d.name / "index.html").exists():
            continue
        key = d.name.split("_")[0]
        letter, cat_name, name = names.get(key, (key[0], "", d.name.split("_", 1)[1]))
        md = readme.read_text(encoding="utf-8")
        _, intro, secs = sections(md)
        intro_lines = [l for l in intro.strip().splitlines() if l.strip()]
        summary = next((l for l in intro_lines if not l.startswith("**Code")), "")
        code_line = next((l for l in intro_lines if l.startswith("**Code")), "")
        prefixes = sorted(set(re.findall(r"`([A-Z]{2})`", code_line)))
        variants = []
        for line in md.splitlines():
            vm = VARIANT_RE.match(line.strip())
            if vm:
                variants.append({"code": vm.group(1), "title": vm.group(2).strip(), "desc": vm.group(3).strip()})
            im = IV_ROW_RE.match(line.strip())
            if im:
                variants.append({"code": im.group(1), "title": "Formvariante " + im.group(2).strip(),
                                 "desc": re.sub(r"[*`]", "", im.group(3)).strip(), "kind": "iv"})
        for v in variants:
            codes[v["code"]] = {"comp": d.name, "title": v["title"], "desc": v["desc"]}
        comps[d.name] = {
            "id": d.name, "key": key, "letter": letter, "category": cat_name, "name": name,
            "summary_md": summary, "code_md": code_line.replace("**Code:**", "").strip(),
            "prefixes": prefixes, "variants": variants, "secs": secs,
        }
    return comps, codes


# ------------------------------------------------------------- Seiten -------
def read_page(path: Path, known: set[str]) -> dict:
    md = path.read_text(encoding="utf-8")
    title, intro, secs = sections(md)
    intro_html = link_codes(md_to_html(intro), known)
    return {
        "title": title,
        "intro": intro_html,
        "sections": [{"title": s["title"], "id": slug(s["title"]),
                      "html": link_codes(md_to_html(s["md"]), known)} for s in secs],
    }


def slug(s: str) -> str:
    s = s.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def extract_first_image(md_path: Path, target: Path) -> bool:
    md = md_path.read_text(encoding="utf-8")
    m = re.search(r"data:image/(jpeg|png);base64,([A-Za-z0-9+/=\s]+)", md)
    if not m:
        return False
    target.write_bytes(base64.b64decode(re.sub(r"\s", "", m.group(2))))
    return True


def read_decision(md_path: Path) -> dict:
    md = md_path.read_text(encoding="utf-8")
    styles, rows = [], []
    step1 = re.search(r"## Schritt 1[^\n]*\n\s*((?:\|.*\n)+)", md)
    if step1:
        for line in step1.group(1).splitlines()[2:]:
            q, s = split_row(line)[:2]
            sm = re.search(r"\*\*(S[1-3])\s+(.+?)\*\*", s)
            if sm:
                styles.append({"id": sm.group(1), "name": sm.group(2), "question": q})
    step2 = re.search(r"## Schritt 2[^\n]*\n\s*((?:\|.*\n)+)", md)
    if step2:
        for line in step2.group(1).splitlines()[2:]:
            cells = split_row(line)
            if len(cells) >= 4:
                rows.append({"area": re.sub(r"\*", "", cells[0]),
                             "S1": cells[1], "S2": cells[2], "S3": cells[3]})
    good = []
    gm = re.search(r"## Passt gut zusammen[^\n]*\n\s*((?:- .*\n)+)", md)
    if gm:
        for line in gm.group(1).splitlines():
            cs = codes_in(line)
            if len(cs) >= 2:
                text = line.split("–", 1)[1].strip() if "–" in line else ""
                good.append({"codes": cs, "text": text.rstrip(".")})
    conflicts = []
    cm = re.search(r"## Widerspricht sich[^\n]*\n\s*((?:\|.*\n)+)", md)
    if cm:
        for line in cm.group(1).splitlines()[2:]:
            cells = split_row(line)
            if len(cells) < 3 or " + " not in cells[0]:
                continue
            left, right = cells[0].split(" + ", 1)
            a, b = codes_in(left, prefixes=True), codes_in(right, prefixes=True)
            if a and b and set(a) != set(b):
                conflicts.append({"a": a, "b": b, "label": cells[0], "why": cells[1], "instead": cells[2]})
    packages = []
    pm = re.search(r"## Pakete[^\n]*\n(?:[^|\n].*\n|\n)*((?:\|.*\n)+)", md)
    if pm:
        for line in pm.group(1).splitlines()[2:]:
            cells = split_row(line)
            if len(cells) >= 5:
                packages.append({"area": cells[0], "style": cells[1], "name": cells[2],
                                 "codes": codes_in(cells[3]), "desc": cells[4]})
    return {"styles": styles, "rows": rows, "good": good, "conflicts": conflicts, "packages": packages}


def sync_previews(comps: dict) -> int:
    """docs/components/<id>/index.html aus preview.html erzeugen (Hülle + Fragment)."""
    n = 0
    for cid in comps:
        frag = (DS / "components" / cid / "preview.html").read_text(encoding="utf-8")
        head = ('<!doctype html><html lang="de" data-theme="light"><head><meta charset="utf-8">'
                '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' + cid + '</title>'
                '<link rel="stylesheet" href="../../tokens.css"><link rel="stylesheet" href="../../bundle.css">'
                '<style>body{margin:0;background:var(--surface);}</style><script>try{var t=new URLSearchParams'
                '(location.search).get("theme");if(t)document.documentElement.dataset.theme=t;}catch(e){}</script></head><body>\n')
        out = head + frag.rstrip("\n") + "\n\n</body></html>\n"
        target = DOCS / "components" / cid / "index.html"
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.exists() or target.read_text(encoding="utf-8") != out:
            target.write_text(out, encoding="utf-8")
            n += 1
    return n


PREFIXES: set[str] = set()


def codes_in(text: str, prefixes: bool = False) -> list[str]:
    """Codes aus einem Text lesen; Bereiche wie FF-1–FF-6 werden ausgeschrieben."""
    out: list[str] = []
    for m in re.finditer(r"\b([A-Z]{2})-(\d+)(?:\s*–\s*(?:\1-)?(\d+))?", text):
        start, end = int(m.group(2)), int(m.group(3) or m.group(2))
        for n in range(start, end + 1):
            c = f"{m.group(1)}-{n}"
            if c not in out:
                out.append(c)
    if prefixes:
        for m in re.finditer(r"\b([A-Z]{2})\b(?!-)", text):
            if m.group(1) in PREFIXES and m.group(1) not in out:
                out.append(m.group(1))
    return out


def read_icons() -> dict:
    """Kleine Icon-Auswahl je Stil für die Vorschaubilder der Seite."""
    d = DS / "components" / "E2_Iconset"

    def load(name: str) -> dict:
        s = (d / f"icons-{name}.js").read_text(encoding="utf-8")
        return json.loads(s[s.index("=", s.index("]") if name != "meta" else 0) + 1:].strip().rstrip(";"))

    meta = load("meta")
    pick = ["list", "gear", "bell", "heart", "trash", "user"]
    sets = []
    for st in meta["sets"]:
        data = load(st["key"])["svg"]
        icons = []
        for n in pick:
            p = data.get(n)
            if isinstance(p, dict):
                p = p.get("regular")
            icons.append(p or "")
        sets.append({"code": st["code"], "name": st["name"], "attrs": st["attrs"], "icons": icons})
    ph = load("phosphor")["svg"]
    alts = [{"code": a[0], "label": a[1], "icons": [(ph.get(n) or {}).get("regular", "") for n in a[2][:3]]}
            for a in meta["alts"]]
    nav = ["house", "magnifying-glass", "bell", "user", "pencil-simple", "share-network", "trash", "gear"]
    phosphor = {n: {w: (ph.get(n) or {}).get(w, "") for w in ("regular", "fill")} for n in nav}
    return {"sets": sets, "alts": alts, "ph": phosphor}


# ------------------------------------------------------------- Main ---------
def main() -> int:
    ASSETS.mkdir(parents=True, exist_ok=True)
    cats = read_categories()
    comps, codes = read_components(cats)
    known = set(codes) | {"S1", "S2", "S3"}

    for c in comps.values():
        c["summary"] = link_codes(inline(c.pop("summary_md")), known)
        c["code"] = inline(c.pop("code_md"))
        secs = c.pop("secs")
        c["sections"] = []
        for s in secs:
            kind = SECTION_KIND.get(s["title"], "other")
            if kind == "variants" and not s["md"].strip():
                continue
            c["sections"].append({"title": s["title"], "kind": kind, "id": slug(s["title"]),
                                  "html": link_codes(md_to_html(s["md"]), known)})

    for c in comps.values():
        PREFIXES.update(c["prefixes"])
    decision = read_decision(DS / "00-entscheidungshilfe.md")
    for r in decision["rows"]:
        r["codes"] = {}
        for k in ("S1", "S2", "S3"):
            r["codes"][k] = [c for c in codes_in(r[k]) if c in codes]
            r[k] = link_codes(inline(r[k]), known)

    tokens = json.loads((DS / "tokens.json").read_text(encoding="utf-8"))
    has_img = extract_first_image(DS / "00-entscheidungshilfe.md", ASSETS / "stilrichtungen.jpg")
    shutil.copyfile(DS / "tokens.css", DOCS / "tokens.css")

    for cat in cats:
        cat["items"] = [cid for it in cat["items"] for cid in comps if cid.startswith(it["key"] + "_")]

    data = {
        "repo": "Nechus0/website-patterns",
        "categories": cats,
        "components": comps,
        "codes": codes,
        "decision": decision,
        "pages": {
            "entscheidungshilfe": read_page(DS / "00-entscheidungshilfe.md", known),
            "grundregeln": read_page(DS / "00b-grundregeln.md", known),
            "quellen": read_page(DS / "quellen.md", known),
            "zusammenspiel": read_page(ROOT / "stack" / "README.md", known),
        },
        "tokens": tokens,
        "icons": read_icons(),
        "image": "assets/stilrichtungen.jpg" if has_img else None,
        "stats": {
            "components": len(comps),
            "variants": len([k for k in codes if not k.startswith("IV")]),
            "icons": 116, "iconStyles": 8, "styles": len(decision["styles"]),
        },
    }
    js = "/* Erzeugt von tools/build-site.py – nicht von Hand bearbeiten. */\nwindow.WP = " + \
         json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (ASSETS / "data.js").write_text(js, encoding="utf-8")
    print(f"docs/assets/data.js: {len(comps)} Komponenten, {len(codes)} Codes, {len(js)//1024} KB")
    print(f"docs/components: {sync_previews(comps)} Vorschauseiten aktualisiert")
    return 0


if __name__ == "__main__":
    sys.exit(main())
