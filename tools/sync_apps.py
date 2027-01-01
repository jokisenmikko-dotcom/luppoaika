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


BEGIN = "  // APPS-BEGIN (tools/sync_apps.py päivittää)"
END = "  // APPS-END"


def update_sw():
    sw = SRC / "sw.js"
    t = sw.read_text("utf-8")
    entries = []
    base = SRC / "apps"
    for p in sorted(base.rglob("*")):
        if p.is_file() and p.name != "SYNC.json":
            entries.append("./apps/" + str(p.relative_to(base)).replace(os.sep, "/"))
    block = BEGIN + "\n" + "".join(f"  '{e}',\n" for e in entries) + END
    if BEGIN in t:
        t = re.sub(re.escape(BEGIN) + r".*?" + re.escape(END), lambda m: block, t, flags=re.S)
    else:
        t = t.replace("\n];", "\n" + block + "\n];", 1)
    sw.write_text(t, "utf-8")
    print(f"sw.js: {len(entries)} upotettua tiedostoa välimuistilistassa")


if __name__ == "__main__":
    main()
