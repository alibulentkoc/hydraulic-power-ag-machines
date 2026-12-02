# Hydraulic Power for Agricultural Machines: An Interactive Guide

A self-paced e-book that teaches hydraulic power through agricultural machines. Every chapter runs in a web browser, with animations, worked examples and self-check activities.

One source builds two editions:

| Edition | Config | Output | Contains |
| --- | --- | --- | --- |
| Self-paced (public) | `mkdocs.yml` | `site/` | Chapters, simulations, activities |
| Class | `mkdocs-class.yml` | `site-class/` | Self-paced edition + lab pages + class pages |

## Layout

```
docs/
  index.md                  Home page
  chNN-<topic>/index.md     Chapter, Parts 1 to 4 (both editions)
  chNN-<topic>/lab.md       Part 5, In the lab (class edition only)
  class/                    HTS-2, FluidSIM and course pages (class edition only)
  appendices/               Equation card, symbols
  javascripts/mathjax.js    Math rendering
tools/verify.py             Checks for both editions
AUTHORING.md                Writing rules for every lesson
mkdocs.yml                  Self-paced edition
mkdocs-class.yml            Class edition (inherits mkdocs.yml)
```

## Rules

- Class-only material goes in a `lab.md` file or in `docs/class/`. Nothing else is left out of the self-paced build.
- The self-paced edition never names the course. `tools/verify.py` fails if "AGM" appears in it.
- ASCII punctuation only, except inside math. `tools/verify.py` checks this.
- US customary and SI units, chosen by the reader. Formulas without unit constants.
- Simulations stay in their own repositories. Chapters link to them.

## Build

```
pip install mkdocs-material
python tools/verify.py                # typography + both builds + edition checks
mkdocs serve                          # preview the self-paced edition
mkdocs serve -f mkdocs-class.yml      # preview the class edition
```

Only the self-paced edition is published to GitHub Pages, by `.github/workflows/publish.yml`. In the repo, set Settings -> Pages -> Source to **GitHub Actions**. A GitHub Pages site is public, so the class edition goes to Canvas or another private place.
