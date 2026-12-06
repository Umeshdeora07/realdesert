#!/usr/bin/env python3
"""Make redesign/preview.html: a shareable copy of index.html for online review.

The same page, title and assets folder as index.html, plus a robots noindex
tag so search engines skip this copy and the real website keeps its ranking.
Nothing visible is added.

View it online through raw.githack (repo must be public), pinned to a commit:
  https://raw.githack.com/Umeshdeora07/realdesert/<commit>/redesign/preview.html

Usage:  python3 redesign/tools/build_share_page.py               (redesign/preview.html)
        python3 redesign/tools/build_share_page.py redesign-v3   (version 3, kept to compare)
"""
import pathlib
import sys

ROOT = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parent.parent
html = (ROOT / "index.html").read_text(encoding="utf-8")

html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex, nofollow">\n  <meta name="viewport"', 1)

assert "noindex" in html, "index.html changed: update this script"
out = ROOT / "preview.html"
out.write_text(html, encoding="utf-8")
print(f"Wrote {out}")
