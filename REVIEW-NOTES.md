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

# Review notes: Chapter 1 (Lessons 1.1 to 1.3)

## Interaction: a basic hydraulic system (Lesson 1.2)

File: `docs/ch01-introduction-and-safety/interactive/basic-system.html`. Built and tested in a headless browser (Hold, Raise, top of stroke, Lower, bottom of stroke, stall, limits, keyboard, phone width).

1. **Learning purpose:** the pump makes flow and the load sets the pressure; the DCV chooses raise, hold or lower; the relief valve opens when the load is too heavy or the cylinder reaches the end of its stroke.
2. **What appears:** reservoir, pump, pressure gauge, relief valve (ball and spring), DCV with lever, filter, lines with moving oil, a vertical cylinder and its load. High-pressure oil is red, low-pressure oil is blue, trapped oil is gold. A table states the same results as text.
3. **Student controls:** lever (Raise, Hold, Lower), load 0 to 15,000 lb, relief setting 1,000 to 3,000 psi, Reset, and a predict-first question.
4. **Expected behavior:** Hold: gauge near zero, flow returns through the valve, load held by trapped oil. Raise: gauge shows load divided by area (1,222 psi for 6,000 lb), load rises at 3.9 in/s. End of stroke or a load above the limit: gauge at the relief setting, relief valve OPEN.
5. **Explanation:** p = F / A with a 2.5 in bore; v = Q / A with 5 gpm.
6. **Assumptions:** fixed pump flow, open-center valve, no friction, leakage or line loss, relief valve opens fully at its setting, near-zero pump pressure while lowering.

## Open issues for the reviewers

- Lesson 1.3 has no figure. A drawing of the cardboard leak check is possible.
- Lesson 1.3 gives "often between about 2,000 and 3,000 psi" as a typical range for working pressure. Confirm that this range suits the machines the students see.
- Lesson 1.2 uses p = F / A before Lesson 2.1 explains pressure in full. It is introduced there in one sentence.
- **ISO symbols.** Lesson 1.2 now has a symbol chart (Figure 1.2-1) and an animated circuit diagram beside the pictorial drawing. The symbols were drawn from the common ISO 1219-1 conventions. They were not checked line by line against the current edition of the standard. Do that standards review before the book is released.

## Interaction: front-end loader (Lesson 6.2, On the farm)

File: `docs/ch06-cylinders/interactive/loader.html`. Built and tested in a headless browser (Raise, Hold, Lower, end of stroke, stall part of the way up, both unit systems).

1. **Learning purpose:** engine speed changes pump flow and lift speed, not the force limit; the relief valve sets the force limit; the arm position changes the force the cylinders need.
2. **What appears:** side view of a tractor and loader, one of the two lift cylinders with its oil colored by state, the load, and readouts of cylinder pressure, relief valve state and rod position. A table states the same results as text.
3. **Student controls:** lever (Raise, Hold, Lower), engine speed 900 to 2,400 rpm, bucket load (0 to 8,000 lb or 0 to 36 kN), Units, Reset, and a predict-first question.
4. **Expected behavior:** higher engine speed gives a shorter lift time (7.4 s at 1,500 rpm, 4.6 s at 2,400 rpm) and the same pressure. Pressure rises during the lift. A 7,000 lb load lifts from the ground and stalls at about 85% of the stroke.
5. **Explanation:** moment balance about the arm pivot gives the cylinder force; p = F / (2 x A_cap); v = Q / (2 x A_cap).
6. **Assumptions:** pump flow in proportion to engine speed; arm and bucket weight, friction and losses ignored; equal sharing between the two cylinders; relief valve opens fully at its setting. The geometry is a teaching model, not a specific loader. Confirm that the numbers look reasonable for the loaders your students know.
- **Loader circuit diagram.** The loader animation now includes an animated circuit diagram with ISO symbols: two lift cylinders in parallel, DCV, relief valve, pump, engine, gauge and filter. It uses the same symbol file as Lesson 1.2 (`docs/javascripts/iso-symbols.js`), so a symbol correction applies to both. The real loader valve on a tractor has more sections and functions (tilt, float); this diagram shows the lift function only.
