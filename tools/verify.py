"""Checks for both editions. Run from the repo root:  python tools/verify.py

1. Typography: authored files use ASCII punctuation (math regions exempt).
2. Builds both editions with --strict.
3. Self-paced edition: no class-only pages, and no course name ("AGM").
Exit code 0 = all checks pass.
"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
errors = []

# Typographic codepoints that must not appear in authored text.
FORBIDDEN = {chr(c): n for c, n in [
    (0x2014, "em dash"),
    (0x2013, "en dash"),
    (0x2018, "curly quote"),
    (0x2019, "curly quote"),
    (0x201C, "curly quote"),
    (0x201D, "curly quote"),
    (0x2026, "ellipsis"),
    (0x2022, "bullet"),
    (0x00A7, "section sign"),
    (0x2192, "arrow"),
    (0x2190, "arrow"),
    (0x2194, "arrow"),
    (0x21D2, "arrow"),
    (0x2193, "arrow"),
    (0x2191, "arrow"),
    (0x2212, "minus sign"),
    (0x00B7, "middle dot"),
    (0x25CF, "circle"),
    (0x25CB, "circle"),
    (0x2605, "star"),
    (0x2713, "check"),
    (0x2717, "cross"),
    (0x25C6, "diamond"),
    (0x00A0, "no-break space"),
]}
FORBIDDEN.update({chr(c): "box drawing" for c in range(0x2500, 0x2580)})
MATH = re.compile(r"\\\(.*?\\\)|\\\[.*?\\\]|\$\$.*?\$\$|\$[^$\n]+\$", re.S)

def authored_files():
    for top in ("docs", "tools"):
        for d, _, files in os.walk(top):
            if os.path.join("docs", "vendor") in d:
                continue  # third-party files are not authored text
            for f in files:
                if f.endswith((".md", ".js", ".py", ".yml", ".css", ".html")):
                    yield os.path.join(d, f)
    for f in os.listdir("."):
        if f.endswith((".md", ".yml")):
            yield f

for path in authored_files():
    text = open(path, encoding="utf-8").read()
    masked = MATH.sub(lambda m: " " * len(m.group(0)), text)
    for n, line in enumerate(masked.splitlines(), 1):
        for ch in line:
            if ch in FORBIDDEN:
                errors.append(f"{path}:{n}: {FORBIDDEN[ch]} (U+{ord(ch):04X})")

# Build both editions.
for cfg in ("mkdocs.yml", "mkdocs-class.yml"):
    r = subprocess.run([sys.executable, "-m", "mkdocs", "build", "--strict", "-q", "-f", cfg],
                       capture_output=True, text=True)
    if r.returncode != 0:
        errors.append(f"build failed for {cfg}:\n{r.stdout}{r.stderr}")

# Self-paced edition checks.
COURSE = re.compile(r"\bAGM\b", re.I)
if os.path.isdir("site"):
    for d, _, files in os.walk("site"):
        for f in files:
            p = os.path.join(d, f)
            rel = os.path.relpath(p, "site")
            if (f.startswith("lab-") and f.endswith(".html")) or rel.startswith("class" + os.sep):
                errors.append(f"self-paced site contains a class-only page: {rel}")
            if f.endswith((".html", ".xml", ".json", ".txt")):
                if COURSE.search(open(p, encoding="utf-8", errors="ignore").read()):
                    errors.append(f"self-paced site names the course (AGM): {rel}")
# Sources of public pages too, including comments that the site does not show.
for d, _, files in os.walk("docs"):
    for f in files:
        p = os.path.join(d, f)
        if (f.startswith("lab-") and f.endswith(".md")) or p.startswith(os.path.join("docs", "class")):
            continue
        if f.endswith((".md", ".html", ".js")) and COURSE.search(open(p, encoding="utf-8").read()):
            errors.append(f"public page names the course (AGM): {p}")

# An animation that a lesson shows must be the real page, not a redirect page left at an old address.
import glob, posixpath
for p in glob.glob("docs/ch*/*.md"):
    for m in re.finditer(r'<iframe[^>]*src="([^"]+\.html)"', open(p, encoding="utf-8").read()):
        t = posixpath.normpath(posixpath.join(posixpath.dirname(p), m.group(1)))
        if not os.path.exists(t):
            errors.append(f"animation is missing: {p} -> {m.group(1)}")
        elif "This page has moved" in open(t, encoding="utf-8").read(400):
            errors.append(f"animation is a redirect page, not the animation: {p} -> {m.group(1)}")

# GitHub also runs a branch-based Pages build on the sources. Its template engine
# stops at two opening braces or at a brace with a percent sign in a Markdown file.
for p in glob.glob("docs/**/*.md", recursive=True):
    for n, line in enumerate(open(p, encoding="utf-8").read().splitlines(), 1):
        if "{" + "{" in line or "{" + "%" in line:
            errors.append(f"{p}:{n}: two opening braces or a brace with a percent sign; write a space between them")

if errors:
    print("FAILED")
    print("\n".join(errors))
    sys.exit(1)
print("All checks passed: typography, both builds, self-paced edition clean.")
