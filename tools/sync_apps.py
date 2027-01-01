#!/usr/bin/env python3
"""Luppoaika v0.5 – synkronoi Tietotuokio ja Jumppatuokio Luppoajan sisälle.

Alkuperäiset projektit (../tietotuokio/src, ../jumppatuokio/src) ovat ainoa
totuuden lähde. Tämä skripti kopioi niiden pelitiedostot kansioihin
src/apps/tietotuokio/ ja src/apps/jumppatuokio/ ja lisää upotussillan
(tools/embed/upotus.js + upotus.css). Pelilogiikkaa ei muuteta.

Käyttö (luppoaika/src-kansiosta tai mistä vain):
    python3 tools/sync_apps.py            # kopioi ja päivittää apps/
    python3 tools/sync_apps.py --check    # kertoo, onko apps/ ajan tasalla (ei muuta mitään)
"""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent
PROJECTS = SRC.parent.parent
EMBED = SRC / "tools" / "embed"

APPS = {
    "tietotuokio": {
        "root": PROJECTS / "tietotuokio" / "src",
        "files": ["index.html", "editori.html", "manifest.webmanifest"],
        "dirs": ["css", "js", "data", "icons"],
        "html": ["index.html", "editori.html"],
        "version_re": r'TIETOTUOKIO_VERSIO\s*=\s*"([^"]+)"',
        "version_file": "js/config.js",
    },
    "jumppatuokio": {
        "root": PROJECTS / "jumppatuokio" / "src",
        "files": ["index.html"],
        "dirs": ["css", "js"],
        "html": ["index.html"],
        "version_re": r'JUMPPA_VERSIO\s*=\s*"([^"]+)"',
        "version_file": "js/config.js",
    },
}
SKIP_NAMES = {"sw.js", ".DS_Store"}

SW_BLOCK = re.compile(
    r'\s*<script>\s*\(function \(\) \{\s*if \(!\("serviceWorker" in navigator\)\) return;.*?</script>' ,
    re.S,
)


def patch_html(text, name):
    text, n = SW_BLOCK.subn("", text)
    # manifest-linkki pois upotetusta kopiosta (oma PWA-asennus ei kuulu Luppoajan sisälle)
    text = re.sub(r'\s*<link rel="manifest"[^>]*>', "", text)
    inject = (
        '\n  <link rel="stylesheet" href="luppoaika-upotus.css">'
        '\n  <script src="luppoaika-upotus.js"></script>\n</body>'
    )
    if "</body>" not in text:
        raise SystemExit(f"{name}: </body> puuttuu")
    text = text.replace("</body>", inject, 1)
    return text, n


def collect(app, cfg):
    root = cfg["root"]
    out = {}
    for f in cfg["files"]:
        p = root / f
        if p.exists():
            out[f] = p.read_bytes()
    for d in cfg["dirs"]:
        base = root / d
        if not base.exists():
            continue
        for p in sorted(base.rglob("*")):
            if p.is_file() and p.name not in SKIP_NAMES:
                out[str(p.relative_to(root))] = p.read_bytes()
    # PNG-kuvakkeet upotetaan data-URI:na sivuihin ja jätetään pois, jotta julkaisu
    # onnistuu pelkillä tekstitiedostoilla (Pages-connector välittää vain tekstiä).
    import base64
    pngs = {k: v for k, v in out.items() if k.endswith(".png")}
    for k in pngs:
        del out[k]
    for h in cfg["html"]:
        if h in out:
            s = out[h].decode("utf-8")
            for k, v in pngs.items():
                s = s.replace('"' + k + '"', '"data:image/png;base64,' + base64.b64encode(v).decode() + '"')
            out[h] = s.encode("utf-8")
    for h in cfg["html"]:
        if h in out:
            patched, _ = patch_html(out[h].decode("utf-8"), f"{app}/{h}")
            out[h] = patched.encode("utf-8")
    out["luppoaika-upotus.js"] = (EMBED / "upotus.js").read_bytes()
    out["luppoaika-upotus.css"] = (EMBED / "upotus.css").read_bytes()
    return out


def version_of(cfg):
    try:
        t = (cfg["root"] / cfg["version_file"]).read_text("utf-8")
        m = re.search(cfg["version_re"], t)
        return m.group(1) if m else "?"
    except OSError:
        return "?"


def digest(files):
    h = hashlib.sha256()
    for k in sorted(files):
        h.update(k.encode())
        h.update(files[k])
    return h.hexdigest()[:16]


def main():
    check = "--check" in sys.argv
    manifest_path = SRC / "apps" / "SYNC.json"
    old = {}
    if manifest_path.exists():
        old = json.loads(manifest_path.read_text("utf-8"))
    new = {}
    changed = False
    for app, cfg in APPS.items():
        if not cfg["root"].exists():
            raise SystemExit(f"Lähdekansiota ei löydy: {cfg['root']}")
        files = collect(app, cfg)
        dest = SRC / "apps" / app
        current = {}
        if dest.exists():
            for p in dest.rglob("*"):
                if p.is_file():
                    current[str(p.relative_to(dest))] = p.read_bytes()
        same = current == files
        new[app] = {"versio": version_of(cfg), "tiedostoja": len(files), "tiiviste": digest(files)}
        print(f"{app}: lähde v{new[app]['versio']}, {len(files)} tiedostoa, " + ("ajan tasalla" if same else "päivitetään"))
        if not same:
            changed = True
            if not check:
                if dest.exists():
                    shutil.rmtree(dest)
                for rel, data in files.items():
                    p = dest / rel
                    p.parent.mkdir(parents=True, exist_ok=True)
                    p.write_bytes(data)
    if not check:
        manifest_path.parent.mkdir(parents=True, exist_ok=True)
        manifest_path.write_text(json.dumps(new, ensure_ascii=False, indent=2) + "\n", "utf-8")
        # sw.js:n välimuistilista upotetuille sovelluksille
        update_sw()
    if check and changed:
        print("apps/ ei ole ajan tasalla – aja: python3 tools/sync_apps.py")
        sys.exit(1)
    if check:
        current_sw = (SRC / "sw.js").read_text("utf-8")
        validate_sw(current_sw)
        if render_sw(current_sw) != current_sw:
            print("sw.js ei ole ajan tasalla – aja: python3 tools/sync_apps.py")
            sys.exit(1)


BEGIN = "  // APPS-BEGIN (tools/sync_apps.py päivittää)"
END = "  // APPS-END"


SW_TOKEN = re.compile(
    r"(?P<skip>\s+|//[^\n]*|/\*.*?\*/)"
    r"""|(?P<str>'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")"""
    r"|(?P<comma>,)"
    r"|(?P<other>.)",
    re.S,
)


def normalize_assets(t):
    # Varmista pilkku jokaisen ASSETS-alkion jälkeen, myös ennen APPS-BEGIN-lohkoa.
    m = re.search(r"const\s+ASSETS\s*=\s*\[", t)
    if not m:
        raise SystemExit("sw.js: ASSETS-listaa ei löydy")
    out = []
    prev = None
    last_str = -1
    pos = m.end()
    closing = None
    while pos < len(t):
        tok = SW_TOKEN.match(t, pos)
        kind, value = tok.lastgroup, tok.group(0)
        pos = tok.end()
        if kind == "skip":
            out.append(value)
        elif kind == "comma":
            if prev is None:
                raise SystemExit("sw.js: ASSETS-lista alkaa pilkulla")
            if prev == "str":
                out.append(value)
            prev = "comma"
        elif kind == "str":
            if prev == "str":
                out[last_str] += ","
            out.append(value)
            last_str = len(out) - 1
            prev = "str"
        elif value == "]":
            closing = pos - 1
            break
        else:
            raise SystemExit(f"sw.js: odottamaton merkki ASSETS-listassa: {value!r}")
    if closing is None:
        raise SystemExit("sw.js: ASSETS-listan loppu puuttuu")
    content = "".join(out)
    before, sep, after = content.partition(BEGIN)
    if not sep or END not in after:
        raise SystemExit("sw.js: APPS-BEGIN- tai APPS-END-merkintä puuttuu")
    tokens = [x for x in SW_TOKEN.finditer(before) if x.lastgroup != "skip"]
    if tokens and tokens[-1].lastgroup == "str":
        before = before[:tokens[-1].end()] + "," + before[tokens[-1].end():]
    return t[:m.end()] + before + sep + after + t[closing:]


def quote_asset(e):
    encoded = e.replace("\\", "\\\\").replace("'", "\\'")
    encoded = encoded.replace("\n", "\\n").replace("\r", "\\r")
    return "'" + encoded + "'"


def render_sw(t, entries=None):
    if entries is None:
        entries = []
        base = SRC / "apps"
        for f in sorted(base.rglob("*")):
            if f.is_file() and f.name != "SYNC.json":
                entries.append("./apps/" + str(f.relative_to(base)).replace(os.sep, "/"))
    entries = list(dict.fromkeys(entries))
    block = BEGIN + "\n" + "".join(f"  {quote_asset(e)},\n" for e in entries) + END
    if BEGIN in t:
        if t.count(BEGIN) != 1 or t.count(END) != 1 or t.index(END) < t.index(BEGIN):
            raise SystemExit("sw.js: virheelliset APPS-BEGIN/APPS-END-merkinnät")
        t = re.sub(re.escape(BEGIN) + r".*?" + re.escape(END), lambda m: block, t, flags=re.S)
    else:
        m = re.search(r"const\s+ASSETS\s*=\s*\[", t)
        close = t.find("\n];", m.end()) if m else -1
        if close < 0:
            raise SystemExit("sw.js: ASSETS-listaa ei löydy")
        t = t[:close] + "\n" + block + t[close:]
    return normalize_assets(t)


def validate_sw(t):
    node = shutil.which("node")
    if not node:
        return
    result = subprocess.run([node, "--check"], input=t, text=True, encoding="utf-8", capture_output=True)
    if result.returncode != 0:
        raise SystemExit("sw.js ei ole kelvollista JavaScriptia:\n" + result.stderr)


def update_sw():
    sw = SRC / "sw.js"
    old = sw.read_text("utf-8")
    t = render_sw(old)
    validate_sw(t)
    if t != old:
        sw.write_text(t, "utf-8")
    count = len([x for x in SW_TOKEN.finditer(t.split(BEGIN, 1)[1].split(END, 1)[0]) if x.lastgroup == "str"])
    print(f"sw.js: {count} upotettua tiedostoa välimuistilistassa")


if __name__ == "__main__":
    main()
