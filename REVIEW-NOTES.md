# Review notes: sample Lesson 6.2 Cylinder Force and Speed

## Interaction: cylinder force and speed explorer

File: `docs/ch06-cylinders/interactive/cylinder-explorer.html`. Built and tested (numbers checked against the worked example; limits, reset and keyboard use checked in a headless browser at desktop and phone widths).

1. **Learning purpose:** force depends on pressure and area; speed depends on flow and area; the rod-end ring area makes retraction faster and weaker; a load that needs more than the relief setting stalls the cylinder.
2. **What appears:** a section view of one double-acting cylinder (end cap, barrel, piston with seals, chrome rod, head with rod seal, ports), with pressure oil in red and return oil in blue, hoses with moving oil, IN and OUT labels at each port, a load block that moves with the rod, an inlet pressure gauge, a rod-position readout or a STALLED message, a results table and a status line in text.
3. **Student controls:** bore 1.5 to 5 in, rod 0.75 to 3 in (kept at least 0.5 in under the bore), stroke 4 to 36 in, pump flow 2 to 30 gpm, load 0 to 20,000 lb, relief setting 500 to 3,000 psi, direction (extend or retract), Play or Pause, Reset. A predict-first question with feedback sits at the top.
4. **Expected behavior:** area, pressure needed, largest force, flow in in^3/s, speed and stroke time update at once. Retract shows a smaller area, higher speed and lower force. A load above the relief limit shows a stall message and no motion.
5. **Explanation:** F = p x A, p = F / A, v = Q / A, Q (in^3/s) = Q (gpm) x 231 / 60, t = stroke / v.
6. **Assumptions:** no friction, leakage or pressure loss; no back pressure; the load opposes the motion in both directions and stays the same over the stroke; all pump flow goes to the cylinder unless the relief valve opens (no relief override). These are shown under the results.

## Open issues for the reviewers

- **Prerequisites not written yet.** The lesson refers to Chapter 2 (pressure), Chapter 5 (pump flow) and Lesson 6.1 (cylinder parts).
- **Try again.** Checks use reveal boxes. A small quiz widget that lets students answer and retry is possible on this platform. Decide if every lesson should have it.
- **Glossary.** Abbreviations show their meaning on hover (psi, gpm, DCV, SCV). A book glossary page is not built yet.
- **Fonts.** Source Sans 3 loads from Google Fonts. For offline use it can be bundled like MathJax.
- **Loader example values** are teaching values, not a specific machine.
- **Chapter 14** is named as the place for linkage geometry; confirm.
