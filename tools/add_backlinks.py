"""Give each stand-alone animation page a link back to the lessons that use it.

An animation opens inside its lesson, or in a tab of its own. In its own tab, the row
"Back to Lesson 3.2" is shown at the top. Inside a lesson, the row stays hidden.
Run this script after an animation is added or moved. It can be run many times.
"""
import pathlib
import re

DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"
CSS = "margin:0 0 10px;font-size:15px"
ROW = re.compile(r'<p id="backlink".*?</p>\n<script>/\* backlink \*/.*?</script>\n', re.S)


def main():
    used = {}
    for md in sorted(DOCS.glob("ch*/[0-9]*.md")):
        chapter, lesson = int(md.parent.name[2:4]), int(md.name[:2])
        for name in set(re.findall(r"interactive/([a-z0-9-]+\.html)", md.read_text(encoding="utf-8"))):
            used.setdefault(md.parent / "interactive" / name, []).append(("../" + md.stem + ".html", f"Lesson {chapter}.{lesson}"))
    count = 0
    for page in sorted(DOCS.glob("ch*/interactive/*.html")):
        text = page.read_text(encoding="utf-8")
        if "This page has moved" in text:
            continue
        links = used.get(page) or [("../index.html", f"Chapter {int(page.parent.parent.name[2:4])}")]
        row = " | ".join(f'<a href="{h}">{t}</a>' for h, t in links)
        html = (f'<p id="backlink" hidden style="{CSS}">&larr; Back to {row} | <a href="../../index.html">Home of the book</a></p>\n'
                '<script>/* backlink */ if (window.parent === window) document.getElementById("backlink").hidden = false;</script>\n')
        text = ROW.sub("", text)
        new = re.sub(r"(<body[^>]*>\n?)", lambda m: m.group(1) + html, text, count=1)
        page.write_text(new, encoding="utf-8")
        count += 1
    print(count, "animation pages have a link back to their lesson")


if __name__ == "__main__":
    main()
