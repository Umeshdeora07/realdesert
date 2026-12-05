#!/usr/bin/env python3
"""Make redesign/preview.html: a shareable copy of index.html for online review.

Same page and same assets folder, plus:
- a "(preview)" title and a robots noindex tag, so search engines skip it
- a small badge: "Redesign preview, not the live site"

View it online through raw.githack (repo must be public), pinned to a commit:
  https://raw.githack.com/Umeshdeora07/realdesert/<commit>/redesign/preview.html

Usage:  python3 redesign/tools/build_share_page.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
html = (ROOT / "index.html").read_text(encoding="utf-8")

html = re.sub(r"<title>.*?</title>", "<title>Real Desert Man homepage redesign (preview)</title>", html, count=1)
html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex, nofollow">\n  <meta name="viewport"', 1)

BADGE = """<style>
  .preview-badge{position:fixed;left:16px;bottom:16px;z-index:460;background:rgba(19,17,29,.88);color:#FBF7F0;font:500 12px/1 "Jost",system-ui,sans-serif;letter-spacing:.04em;padding:9px 14px;border-radius:999px;pointer-events:none;backdrop-filter:blur(6px)}
  @media (max-width:640px){.preview-badge{bottom:70px;left:10px;font-size:11px}}
</style>
<div class="preview-badge" aria-hidden="true">Redesign preview, not the live site</div>
"""
html = html.replace('<div class="progress" aria-hidden="true">', BADGE + '<div class="progress" aria-hidden="true">', 1)

assert "noindex" in html and "preview-badge" in html, "index.html changed: update this script"
out = ROOT / "preview.html"
out.write_text(html, encoding="utf-8")
print(f"Wrote {out}")
