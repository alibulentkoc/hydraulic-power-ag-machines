"""Build docs/appendices/glossary.md from the "Key terms" tables of the chapter review pages.

Run from the repository root: python3 tools/build_glossary.py
The review pages are the source. Edit a term there, then run this script again.
"""
import glob, re, os

terms = {}
for path in sorted(glob.glob("docs/ch*/review.md")):
    ch = int(re.search(r"docs/ch(\d+)-", path).group(1))
    on = False
    for line in open(path, encoding="utf-8").read().splitlines():
        if line.startswith("## "):
            on = line.strip() == "## Key terms"
            continue
        if not on or not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 2 or cells[0] in ("Term", "") or set(cells[0]) <= set("-: "):
            continue
        key = cells[0].lower()
        if key in terms:
            terms[key]["ch"].append(ch)
        else:
            terms[key] = {"term": cells[0], "meaning": cells[1], "ch": [ch]}

out = ["# Appendix C. Glossary", "",
       "This glossary collects the key terms of the 21 chapters in alphabetical order. The numbers after each meaning are the chapters whose review pages list the term. The first number is the chapter that introduces it.", ""]
letter = ""
for key in sorted(terms, key=lambda k: re.sub(r"[^a-z0-9 ]", "", k)):
    t = terms[key]
    first = re.sub(r"[^A-Za-z0-9]", "", t["term"])[0].upper()
    if first.isdigit():
        first = "0 to 9"
    if first != letter:
        letter = first
        out += ["## " + letter, "", "| Term | Meaning | Chapter |", "| --- | --- | --- |"]
    chs = sorted(set(t["ch"]))
    out.append("| %s | %s | %s |" % (t["term"], t["meaning"], ", ".join(str(c) for c in chs)))
out += ["", "*[DCV]: directional control valve", "*[psi]: pounds per square inch", "*[kPa]: kilopascals", "*[MPa]: megapascals", ""]
text = "\n".join(out)
text = re.sub(r"(\| [^\n]*\|)\n(## )", r"\1\n\n\2", text)
open(os.path.join("docs", "appendices", "glossary.md"), "w", encoding="utf-8").write(text)
dups = [t["term"] for t in terms.values() if len(set(t["ch"])) > 1]
print(len(terms), "terms;", len(dups), "in more than one chapter:", "; ".join(sorted(dups)))
