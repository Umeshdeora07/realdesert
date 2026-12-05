#!/usr/bin/env python3
"""Bundle the redesign into ONE self-contained HTML file for review.

Inlines the stylesheet, every script, and every image/video under assets/
as data URIs, so the file can be opened on its own (email, chat, phone)
without the assets folder. Only Google Fonts still load from the web.

Usage:  python3 redesign/tools/build_preview.py [output.html]
"""
import base64
import mimetypes
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "index.html"
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "preview" / "real-desert-man-homepage-preview.html"

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("video/mp4", ".mp4")


def data_uri(rel: str) -> str:
    path = ROOT / rel
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64,{base64.b64encode(path.read_bytes()).decode()}"


html = SRC.read_text(encoding="utf-8")

# Stylesheet
css = (ROOT / "assets/css/style.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="assets/css/style.css">', f"<style>\n{css}\n</style>")

# Scripts
def inline_script(m: re.Match) -> str:
    code = (ROOT / m.group(1)).read_text(encoding="utf-8")
    return "<script>\n" + code.replace("</script", "<\\/script") + "\n</script>"

html = re.sub(r'<script src="(assets/js/[^"]+)"></script>', inline_script, html)

# Drop the image preload hint (pointless once inlined)
html = re.sub(r'\s*<link rel="preload" as="image"[^>]*>', "", html)

# Images, posters, videos (src, data-src, poster, href for favicon)
cache = {}
def inline_asset(m: re.Match) -> str:
    attr, rel = m.group(1), m.group(2)
    if rel not in cache:
        cache[rel] = data_uri(rel)
    return f'{attr}="{cache[rel]}"'

html = re.sub(r'\b(src|data-src|data-src-portrait|poster|href)="(assets/(?:img|video)/[^"]+)"', inline_asset, html)

# Responsive image lists (srcset / data-srcset): inline every file named in the list
def inline_srcset(m: re.Match) -> str:
    def one(part: str) -> str:
        bits = part.strip().split()
        rel = bits[0]
        if rel.startswith("assets/"):
            if rel not in cache:
                cache[rel] = data_uri(rel)
            bits[0] = cache[rel]
        return " ".join(bits)
    return f'{m.group(1)}="' + ", ".join(one(x) for x in m.group(2).split(",")) + '"'

html = re.sub(r'\b(srcset|data-srcset)="([^"]*assets/[^"]*)"', inline_srcset, html)

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(html, encoding="utf-8")
left = re.findall(r'"assets/[^"]+"', html)
print(f"Wrote {OUT} ({OUT.stat().st_size / 1_048_576:.1f} MB), {len(cache)} assets inlined, {len(left)} asset links left")
