#!/usr/bin/env python3
"""Rebuild photos.json: where Invader Spotter keeps its pictures of each mosaic.

Only links are stored. The pictures belong to Invader Spotter and the people who sent them in,
so the app loads one from invader-spotter.art when someone taps Photos, with a credit.
The list of links comes from https://github.com/jojosh1er/space-invaders-db

photos.json: {"PA_21": ["grosplan/PA/PA_0021-grosplan.png", "photos/PA/PA_0021-....jpg"], ...}
             close-up, then the photo of it in the street ("" if there isn't one)

Usage:  python3 scripts/build_photos.py
"""
import json
import re
import sys
import urllib.request
from pathlib import Path

SOURCE = "https://raw.githubusercontent.com/jojosh1er/space-invaders-db/main/data/invaders_master.json"
BASE = "https://www.invader-spotter.art/"
PATH = re.compile(r"(grosplan|photos|images)/[A-Za-z0-9]+/[^/<>\"'\\?#]+\.(jpe?g|png|gif|webp)", re.I)


def link(url):
    """The part after the site's address, or "" if it isn't a picture there."""
    url = url or ""
    path = url[len(BASE):] if url.startswith(BASE) else ""
    return path if PATH.fullmatch(path) else ""


def main():
    root = Path(__file__).resolve().parent.parent
    ours = {r[0] for r in json.loads((root / "invaders.json").read_text(encoding="utf-8"))["rows"]}
    with urllib.request.urlopen(SOURCE, timeout=60) as r:
        data = json.load(r)
    out = {}
    for x in data:
        pics = [link(x.get("image_invader")), link(x.get("image_lieu"))]
        if x.get("id") in ours and any(pics):
            out[x["id"]] = pics
    if len(out) < 3000:
        sys.exit(f"Refusing to update: only {len(out)} invaders have pictures")
    body = ",\n".join(f"{json.dumps(k)}:{json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in sorted(out.items()))
    (root / "photos.json").write_text("{\n" + body + "\n}\n", encoding="utf-8")
    print(f"{len(out)} of {len(ours)} invaders have pictures, {sum(not v[1] for v in out.values())} without a street photo")


if __name__ == "__main__":
    main()
