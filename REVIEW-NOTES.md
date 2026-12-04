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

# Review notes: Chapter 2 (Lessons 2.1 to 2.3)

The three animations share one stylesheet and one script (`docs/stylesheets/interactive.css`, `docs/javascripts/interactive.js`). The layout adapts to the screen: drawing and results side by side on a laptop, one column on a narrow screen. Each was tested in a headless browser in both unit systems at four widths, and an automatic check found no label on top of a line, a symbol or another label.

## Interaction: pressure in a closed container (Lesson 2.1)

File: `docs/ch02-fluid-power-principles/interactive/pascal.html`.

1. **Learning purpose:** pressure is force divided by area; pressure in confined oil at rest is the same everywhere and acts on every surface.
2. **What appears:** a closed container of irregular shape, a piston with a force arrow, three gauges at different places, arrows on every wall, oil color from blue to red with pressure, a results table and a status line.
3. **Student controls:** force (0 to 3,000 lb or 0 to 13 kN), piston diameter (1 to 4 in or 25 to 100 mm), Units, Reset, a predict-first question.
4. **Expected behavior:** all three gauges show the same value. 1,000 lb on a 2 in piston gives 318 psi. A smaller piston gives a higher pressure.
5. **Explanation:** A = pi d^2 / 4; p = F / A.
6. **Assumptions:** oil at rest; weight of the oil and piston friction ignored; gauge pressure.

## Interaction: bottle jack (Lesson 2.2)

File: `docs/ch02-fluid-power-principles/interactive/bottle-jack.html`.

1. **Learning purpose:** two pistons multiply force and divide distance; check valves let a pump refill and hold the load; trapped oil holds the load; the release valve lowers it.
2. **What appears:** a section view with handle, pump plunger, suction and delivery check valves (green when open), ram, reservoir, release valve, oil colored by state, hand force and pressure readouts, a results table and a status line.
3. **Student controls:** Pump once, Auto pump, release valve, load (0 to 8,000 lb or 0 to 40 kN), ram diameter (1 to 2.5 in or 25 to 65 mm), handle length (9 to 22.5 in or 240 to 600 mm, lever ratio 6 to 15, drawn to scale), Units, Reset, a predict-first question.
4. **Expected behavior:** defaults match the worked example: 2,264 psi, 44.4 lb hand force, 0.111 in for each stroke, 36 strokes (SI: 15.9 MPa, 180 N, 2.25 mm, 45 strokes). A load that needs more than the overload setting does not rise.
5. **Explanation:** p = F / A_ram; F_plunger = p x A_plunger; lever ratio = L / a; F_hand = F_plunger / lever ratio; hand travel = stroke x lever ratio; rise = stroke x A_plunger / A_ram.
6. **Assumptions:** no friction or leakage; ram weight ignored; fixed pivot for the handle; the overload valve is not drawn. Dimensions are teaching values, not a specific jack.

## Interaction: flow, pressure and power (Lesson 2.3)

File: `docs/ch02-fluid-power-principles/interactive/power.html`.

1. **Learning purpose:** hydraulic power is pressure multiplied by flow; the engine supplies more than that; lost power becomes heat; the same flow is faster in a smaller hose; an open relief valve wastes all the power.
2. **What appears:** engine, pump, gauge, hose with moving oil, relief valve, a box for the valve and actuator, four power bars, a results table and a status line.
3. **Student controls:** flow (2 to 30 gpm or 10 to 120 L/min), pressure (0 to 3,000 psi or 0 to 21 MPa), hose inside diameter (five sizes), a checkbox for an actuator that has stopped, Units, Reset, a predict-first question.
4. **Expected behavior:** defaults match the worked example: 14.6 hp hydraulic, 17.2 hp engine, 16.3 ft/s (SI: 11.7 kW, 13.7 kW, 5.4 m/s).
5. **Explanation:** P = p x Q; P_engine = P / 0.85; v = Q / A.
6. **Assumptions:** pump efficiency fixed at 85%; no line losses; average oil speed.

## Open issues for the reviewers

- **Oil speed guideline.** The power animation warns above 20 ft/s (6 m/s) in a pressure hose. This is a commonly quoted guideline. Confirm the value against the hose supplier data that Chapter 4 will use.
- **Pump efficiency of 85%** is an example value.
- **Bottle jack dimensions and the 10 to 1 handle** are teaching values. The existing bottle jack simulator and lab handout use other dimensions (40 mm ram, 350 mm handle). Decide if the class edition lab should use the same numbers as this lesson.
- **Table 2.1-1** repeats the working pressure range from Lesson 1.3 (2,000 to 3,000 psi).
- **Hydraulic brakes** are named in Lesson 2.2 as a second example of two pistons. No detail is given.
- The Chapter 2 class-edition lab page (`lab.md`) is still a placeholder.

# Review notes: Chapter 3 (Lessons 3.1 to 3.3)

The three animations use the shared stylesheet and script. Each was tested in a headless browser at four widths, and the automatic check found no label on top of a line, a symbol or another label.

## Interaction: read an oil sample (Lesson 3.1)

File: `docs/ch03-hydraulic-fluids/interactive/oil-samples.html`.

1. **Learning purpose:** recognize water, air, heat or age, and particles from the look of an oil sample, and know the first action for each.
2. **What appears:** five jars (clear, milky, foamy, dark, with particles) and a text panel with what you see, the likely cause, the effect on the machine and what to do.
3. **Student controls:** five sample buttons. The jars can also be selected in the drawing.
4. **Expected behavior:** the selected jar is highlighted and the panel changes.
5. **Explanation:** text only, no calculation.
6. **Assumptions:** a visual check finds only large problems. The panel states this and points to laboratory oil analysis.

## Interaction: viscosity and temperature (Lesson 3.2)

File: `docs/ch03-hydraulic-fluids/interactive/viscosity.html`.

1. **Learning purpose:** viscosity falls quickly with temperature; a grade suits only a range of temperatures; too thick and too thin both cause problems.
2. **What appears:** a chart with a logarithmic viscosity scale, curves for ISO VG 32, 46 and 68, four colored bands, a marker for the selected grade and temperature, a results table and a status line.
3. **Student controls:** grade (three buttons), oil temperature (-4 to 212 deg F or -20 to 100 deg C), Units, Reset, a predict-first question.
4. **Expected behavior:** ISO VG 46 gives 46 cSt at 40 deg C (104 deg F), about 1,060 cSt at 20 deg F and about 14 cSt at 160 deg F. These match the worked example.
5. **Explanation:** ASTM D341 (Walther) form with slope 3.6844, fixed at the grade value at 40 deg C. This is the same relation as in the Fluid Power Systems Engineering course material.
6. **Assumptions:** mineral oil with a viscosity index near 100.

## Interaction: the pump inlet (Lesson 3.3)

File: `docs/ch03-hydraulic-fluids/interactive/pump-inlet.html`.

1. **Learning purpose:** air pressure fills the pump; restrictions and thick oil raise the inlet vacuum and cause cavitation; a low oil level or an opening on the inlet side causes aeration; the two look different.
2. **What appears:** reservoir with breather, strainer, inlet line with a fitting and a vacuum gauge, pump, system box and return line. Vapor bubbles have a blue edge and form at the pump inlet. Air bubbles have a dark edge and travel from where they enter. Foam appears on the oil surface with aeration.
3. **Student controls:** oil temperature (cold start or working), strainer blockage (0 to 80%), low oil level, loose inlet fitting, Units (inHg or kPa), Reset, a predict-first question.
4. **Expected behavior:** 2.0 inHg when normal; cavitation above 50% blockage at working temperature; 4.4 inHg at a cold start with a clean strainer and cavitation with a small blockage; aeration with either fault.
5. **Explanation:** a simple teaching model: vacuum = f + f / (open fraction)^2 in inHg, with f = 1 at working temperature and 2.2 at a cold start.
6. **Assumptions:** the numbers show direction and rough size only. They are not data for a pump.

## Open issues for the reviewers

- **Fluid types (Table 3.1-2).** Confirm the three fluid types and the example machines against the equipment your students see. The lesson does not name brands or specifications.
- **Compressibility.** The lesson uses about 0.5% for each 1,000 psi and a bulk modulus of 250,000 psi (1,700 MPa) as typical values.
- **Viscosity limits.** The chart bands use 13 to 80 cSt for running and 1,000 cSt as the cold-start limit. These are example values, taken partly from the earlier course material. Confirm them against a pump data sheet that you want the book to follow.
- **SAE grades.** Lesson 3.2 states that SAE and ISO VG numbers are on different scales and does not give a conversion table. Add one if you want it.
- **Inlet vacuum limit.** Lesson 3.3 uses 5 inHg (17 kPa) as an example limit. Confirm it against a pump data sheet.
- **Pump sounds.** The descriptions (steady whine for cavitation, uneven rattle for aeration) are common shop guidance. The lesson states that they are a guide, not a rule.
- **Lesson 3.3 has no static figure.** The animation and Table 3.3-1 carry the comparison.
- The Chapter 3 class-edition lab page is still a placeholder.

## Viscosity Measurement Laboratory in Chapter 3

- Lesson 3.2 now uses material from the Viscosity Measurement Laboratory site: the two kinds of viscosity (dynamic and kinematic, joined by density), the three instruments (falling ball, Saybolt, rotary), Saybolt Universal Seconds with the conversion to centistokes, and the rules that every value needs a temperature and that only values of the same kind can be compared.
- The lesson links to the live simulator and gives five suggested steps for a reader with no equipment. The simulator is not copied into the book, so there is one source to maintain. A copy can be bundled for offline use if you want it.
- The Chapter 3 class-edition lab page now points to the simulator, the student handout, the plain-language guide and the engineering reference.
- The simulator and the handouts name Clemson University and the program. They do not name the course.
- **Vocabulary.** Chapter 3 now says "functions of the oil", not "jobs". Machine motions in that chapter are called actuators or cylinders. The rule is in AUTHORING.md.

# Review notes: Chapter 4 (Lessons 4.1 and 4.2)

## Interaction: hose routing (Lesson 4.1)

File: `docs/ch04-conductors-and-connectors/interactive/hose-routing.html`.

1. **Learning purpose:** recognize a hose that is too short, twisted, bent too tightly or rubbing, and know the correction.
2. **What appears:** five hoses between a fixed fitting and a moving fitting, each with its printed line, and a text panel with what you see, why it matters and what to do.
3. **Student controls:** five hose buttons. The hoses can also be selected in the drawing.
4. **Expected behavior:** the selected hose is highlighted and the panel changes. Hose B is the correct one.
5. **Explanation:** text only.
6. **Assumptions:** simplified drawings.

## Interaction: size a hydraulic line (Lesson 4.2)

File: `docs/ch04-conductors-and-connectors/interactive/line-sizing.html`.

1. **Learning purpose:** the line size sets the oil speed; a smaller line loses much more pressure; pressure, return and inlet lines need different sizes for the same flow.
2. **What appears:** a line with moving oil between two blocks, a circle for the inside diameter, a bar for the oil speed with the guideline, a bar for the pressure loss, a results table and a status line.
3. **Student controls:** type of line, flow (2 to 30 gpm or 10 to 120 L/min), inside diameter (eight sizes), length (2 to 50 ft or 1 to 15 m), Units, Reset, a predict-first question.
4. **Expected behavior:** 10 gpm in a 1/2 in hose 10 ft long gives 16.3 ft/s and about 12 psi; the 3/8 in hose gives 29 ft/s and about 70 psi (SI: 40 L/min in 12.5 mm over 3 m gives 5.43 m/s and 0.93 bar; 10 mm gives 8.5 m/s and 4.1 bar).
5. **Explanation:** v = Q / A; pressure loss from the Darcy-Weisbach equation, with friction factor 64 / Re below Re 2,300 and the Blasius relation above it.
6. **Assumptions:** straight smooth line, no fittings, oil at 32 cSt and 870 kg/m^3.

## Open issues for the reviewers

- **Speed guidelines.** 20 ft/s (6 m/s) pressure, 10 ft/s (3 m/s) return, 4 ft/s (1.2 m/s) inlet. These are commonly quoted limits. Confirm them against the hose supplier data that you use in class.
- **Hose length change.** Lesson 4.1 uses "up to about 4% shorter under pressure" as a common allowance.
- **Burst pressure.** Lesson 4.2 states that the burst pressure of most hydraulic hose is four times the working pressure.
- **Fitting types.** Lesson 4.1 describes three sealing methods (tapered thread, metal seat, O-ring) and does not name thread standards. Add a table of the fitting types on your machines if you want one.
- **Quick couplers.** Lesson 4.1 describes couplers in general and names no coupler standard.
- **Standard sizes.** The SI size list (6.3, 10, 12.5, 16, 19, 25, 31.5, 38 mm) and the DN names are common values. Confirm them.
- The Chapter 4 class-edition lab page is still a placeholder.

## Chapter 4 additions

- **Nomogram (Lesson 4.2).** File: `docs/ch04-conductors-and-connectors/interactive/nomogram.html`. A three-scale alignment chart for flow, inside diameter and oil speed, with a line that the student moves by dragging or with the controls. The main mode is the instructor's method: choose the type of line (suction, return or pressure), which fixes the oil speed; set the flow from the pump; read the inside diameter and the next larger standard hose size. A second mode finds the oil speed from a flow and a diameter. It was drawn for this book and solves v = Q / A only. Checked: 10 gpm in a 1/2 in line reads 16.3 ft/s; 60 L/min in a return line reads 20.6 mm and selects 25 mm.
- **Pressure line limit: decided.** The book uses 20 ft/s (6 m/s) for pressure lines, as the instructor does in class. Some published nomograms mark 25 ft/s (7.6 m/s).
- **Pipes (Lesson 4.1).** The lesson now covers hoses, tubes and pipes, with a table of how each is sized. It states that a 1/2 in pipe has an outside diameter of 0.840 in (21.3 mm) and explains schedule numbers in general terms. No pipe table is included.
- **Sample layline (Lesson 4.1).** The example reads "MAKER NAME  SAE 100R2AT  -8  1/2 in  DN 12  WP 3,500 PSI (24 MPa)  2Q26". Confirm the working pressure for this hose type and size against a current catalog, and replace the example with a layline from a hose that your students see if you prefer. The practice question uses SAE 100R1AT, -6, 2,600 psi.
- **Hose layers (Lesson 4.1).** The lesson and Figure 4.1-1 now show a two-wire hose with five layers, and Table 4.1-2 lists common constructions up to six wire spirals. The total layer counts (3, 5, 9, 13) count the inner tube, each reinforcement layer, the rubber layers between them and the cover. Confirm the counts and the typical uses against a hose catalog.
- **Layline and twist (Lesson 4.1).** A new section explains the straight layline as a twist indicator and why a twist shortens hose life. The text says "a twist of only a few degrees can shorten the life of a high-pressure hose very much" and gives no number. Hose makers often quote about 7 degrees and up to 90% loss of life. Add the number if you have a source that you want to cite.
- **Dash sizes (Lesson 4.1).** New section and Table 4.1-4 (-4 to -32) with the calculation, the reasons for the system and two cautions (tube uses outside diameter; some hose types use the tube dash size).

## Interaction: a one-piston pump (Lesson 5.1)

File: `docs/ch05-pumps/interactive/pump-basics.html`.

1. **Learning objective.** Explain how a positive displacement pump moves oil, and calculate flow from displacement and speed.
2. **What the student changes.** Shaft speed (500 to 2,500 rpm), piston diameter (0.5 to 1.5 in; 10 to 40 mm), stroke (0.5 to 2 in; 10 to 50 mm).
3. **What the student sees.** A crank moves a piston. The inlet check valve opens while the chamber grows and the outlet check valve opens while it shrinks. A chart shows the outlet flow as pulses with its average.
4. **Prediction.** The piston diameter doubles: what happens to the flow? (Four times larger.)
5. **Feedback.** The table gives the piston area, the displacement and the flow. Defaults: 1 in by 1 in at 1,500 rpm gives 0.785 in3/rev and 5.1 gpm; 25 mm by 25 mm gives 12.3 cm3/rev and 18.4 L/min.
6. **Text alternative.** The results table and the aria-label of the drawing.

## Interaction: gear, vane and piston pumps (Lesson 5.2)

File: `docs/ch05-pumps/interactive/pump-types.html`.

1. **Learning objective.** Describe how each pump type makes its chambers, and explain how a variable pump changes its flow.
2. **What the student changes.** Pump type, shaft speed (600 to 2,600 rpm), displacement setting (0 to 100%; locked for the gear pump).
3. **What the student sees.** A moving cross section: gears that carry oil around the outside, a rotor with sliding vanes in a ring, or pistons on a swashplate (0 to 18 degrees).
4. **Prediction.** Swashplate at zero angle with the shaft turning: what is the flow? (None.)
5. **Feedback.** The table gives the type, the setting, the displacement and the flow. All three pumps have a full displacement of 1.5 in3/rev (25 cm3/rev): 13.0 gpm (50 L/min) at 2,000 rpm.
6. **Text alternative.** The results table, the status text and the caption for each type.

## Interaction: pump flow, power and efficiency (Lesson 5.3)

File: `docs/ch05-pumps/interactive/pump-performance.html`.

1. **Learning objective.** Relate internal leakage to pressure, wear and oil temperature, and read the efficiencies of a pump.
2. **What the student changes.** Shaft speed, outlet pressure (0 to 3,000 psi; 0 to 21 MPa), pump condition (new, worn, badly worn), hot oil.
3. **What the student sees.** A flow against pressure chart with the theoretical and actual lines and the present point, and four power bars.
4. **Prediction.** A worn pump at constant speed: what happens to the flow when the pressure rises? (It falls.)
5. **Feedback.** The table gives theoretical and actual flow, volumetric efficiency, torque, shaft power, hydraulic power and overall efficiency. Default: 13.0 gpm theoretical, 12.1 gpm actual, 93.3%, 54.1 lb-ft, 20.6 hp in, 17.7 hp out, 85.8%.
6. **Text alternative.** The results table and the aria-label of the drawing.

## Open issues for the reviewers (Chapter 5)

- **Symbol for displacement.** The book uses V_d. Change it if your lectures use another symbol.
- **Teaching model in the Lesson 5.3 animation.** Leakage is proportional to pressure: 0.35, 1.0 and 2.2 gpm per 1,000 psi (0.2, 0.55 and 1.2 L/min per MPa) for new, worn and badly worn. Hot oil multiplies it by 1.8. Mechanical efficiency is a constant 92%. These values were chosen to show the trends. They are not pump data.
- **Table 5.2-1.** The pressure ranges and efficiencies for gear, vane and piston pumps are typical textbook values. Confirm them against the textbook that you use.
- **"About 90% or more".** Lesson 5.3 states this as the volumetric efficiency of a new pump at working pressure.
- **Piston pump drawing.** The side view shows the inlet and outlet lines above and below the shaft. The real ports are in front of and behind the shaft in this view. The caption says so.
- **Vane pump.** The animation shows a variable (unbalanced) vane pump. Balanced vane pumps with an oval ring are not covered.
- **Not covered.** Bent-axis and radial piston pumps get one sentence each. Pump cavitation is in Lesson 3.3. Load sensing is deferred to Chapter 12.
- **Dynamometer simulator.** The chapter placeholder listed it as a source. It is not used yet. The class-edition lab page for Chapter 5 is still a placeholder.

## Interaction: cylinder types (Lesson 6.1)

File: `docs/ch06-cylinders/interactive/cylinder-types.html`.

1. **Learning objective.** Explain how single-acting, double-acting, telescopic and double-rod cylinders extend and retract.
2. **What the student changes.** Cylinder type and the valve lever (Extend, Hold, Retract).
3. **What the student sees.** A moving section view. Oil is red at high pressure, blue at low pressure and gold when trapped. Ports show the direction of flow.
4. **Prediction.** What pushes the rod of a single-acting cylinder back in? (The weight of the load.)
5. **Feedback.** A table states the ports and what extends and retracts each type. The status text explains the present lever position.
6. **Text alternative.** The table, the status text and the aria-label of the drawing.

## Interaction: will the rod buckle? (Lesson 6.3)

File: `docs/ch06-cylinders/interactive/buckling.html`.

1. **Learning objective.** Relate the buckling load to rod diameter, length and mounting, and compare a load with the allowable load.
2. **What the student changes.** Rod diameter (1 to 3 in; 25 to 75 mm), extended length (20 to 120 in; 500 to 3,000 mm), push load, mounting (K = 1.0, 2.0, 0.7, 0.5).
3. **What the student sees.** The cylinder between its mounts, bent when the load is above the buckling load, and three bars: buckling load, allowable load, load on the rod.
4. **Prediction.** The length doubles: what happens to the buckling load? (One quarter.)
5. **Feedback.** Table of K, effective length, buckling load, allowable load and the share used. Default: 1.5 in rod, 60 in, pinned: 20,440 lb and 6,810 lb. SI: 40 mm, 1,500 mm: 110.2 kN and 36.7 kN.
6. **Text alternative.** The table, the status text and the aria-label of the drawing.

## Open issues for the reviewers (Lessons 6.1 and 6.3)

- **Safety factor 3.** Lesson 6.3 and the animation use a safety factor of 3 and state that manufacturers use about 2.5 to 4. Confirm the value that you use in class.
- **Column length.** The lesson uses the pin-to-pin distance at full extension and treats the whole length as a solid rod. This is the simple, safe-side method. Your Cylinder Buckling Calculator may use another method. Its content was not available, so the lesson was not matched to it.
- **Johnson equation.** The animation changes to the Johnson equation when the Euler stress is above half the yield strength, with a yield strength of 60,000 psi (400 MPa). The lesson mentions this only in the optional Deeper look.
- **Cylinder naming.** Lesson 6.1 says farm cylinders are named by bore and stroke ("3 x 8"), and gives 80/40 x 200 as the SI form.
- **Not covered in 6.1.** Cushions, rephasing cylinders (one sentence only) and the test that separates a piston seal leak from a valve leak.
- **ISO symbols.** Figure 6.1-2 is simplified. Check the telescopic symbol against the standard that you teach.
- The Chapter 6 class-edition lab page is still a placeholder.

## Items taken from the earlier e-book (2026-12-02)

- Chapter 6 is the first chapter with the new lesson parts: Common mistakes, Quick quiz (clickable, five questions), Challenge problem. The buckling animation has result tiles. Chapters 1 to 5 and Chapter 7 received the same parts on the same day, so every lesson now has them.
- **Friction (Lesson 6.2).** The new section states that a cylinder in good condition gives "about 90 to 95% of its theoretical force". Confirm the value.
- **Cushions (Lesson 6.1).** A short section without numbers. The earlier e-book has a worked cushion example (stopping force = energy / cushion length) that can be added as a Deeper look if you want it.

## Chapter 7: Motors and Rotary Actuators

Two lessons: 7.1 How a Hydraulic Motor Works, 7.2 Motor Speed, Torque and Power. Both have the new parts (Common mistakes, Quick quiz, Challenge problem) and result tiles.

**Interaction: inside a gear motor (Lesson 7.1).** File: `docs/ch07-motors/interactive/motor-direction.html`. Objective: flow direction sets the direction of rotation, and flow sets the speed. Controls: lever (Forward, Stop, Reverse) and flow (2 to 20 gpm; 10 to 80 L/min). Shows a gear motor with the oil colored by pressure. Prediction: the two hoses are swapped. Default: 6 in3/rev at 10 gpm gives 385 rpm; 100 cm3/rev at 40 L/min gives 400 rpm.

**Interaction: motor speed, torque and power (Lesson 7.2).** File: `docs/ch07-motors/interactive/motor-performance.html`. Objective: flow and displacement set speed, load torque and displacement set pressure, and the motor stalls above the relief setting. Controls: flow, load torque (25 to 400 lb-ft; 50 to 600 N-m), three motor sizes (3, 6, 12 in3/rev; 50, 100, 200 cm3/rev), real motor checkbox (95% and 90%). Default: 385 rpm, 1,880 psi, 11.0 hp; SI 400 rpm, 12.6 MPa, 8.4 kW.

**Open issues for the reviewers (Chapter 7).**

- **Number of lessons.** The chapter has two lessons. Rotary actuators have one short section in Lesson 7.1. A third lesson on hydrostatic drives can be added if the course covers them here.
- **Table 7.1-2.** The speed ranges for the motor types are typical values. Confirm them.
- **Efficiencies.** The worked example uses 95% volumetric and 90% mechanical as example values.
- **Case drain advice.** Lesson 7.1 says to connect the case drain line first. Confirm that this matches the tractors that your students use.
- **Starting torque.** Lesson 7.2 states that a motor gives less torque from a standstill, with no number.
- The hydraulic-motors site and the dynamometer simulator named in the placeholder were not available, so the chapter was not matched to them. The class-edition lab page is still a placeholder.
- **Result tiles on the animations.** The animations of Chapters 2 to 7 that use the shared script now show their key numbers in tiles under the drawing (`data-tiles` on the results table). On a wide screen the table rows that the tiles repeat are hidden from view, but screen readers still read them. Three older pages have no tiles yet, because they do not use the shared script: the basic system (Lesson 1.2), the cylinder explorer and the loader (Lesson 6.2).
- **Quick quiz and challenge answers.** The quiz questions and the challenge problems for Chapters 1 to 5 were written from the key points of each lesson. Review them for wording and for the level that you want.

## Continuity equation in Lesson 2.3 (added 2026-12-02)

The section "Flow sets speed" now has a subsection "The continuity equation" with the area calculation, the reason why oil speeds up in a smaller section, a short example in both unit systems and a new animation. File: `docs/ch02-fluid-power-principles/interactive/continuity.html`. The student changes the left diameter, the right diameter (0.25 to 1.5 in; 6 to 40 mm) and the flow. Striped blocks of equal volume move through the two sections, and the area and speed of each section are calculated step by step under the drawing. Prediction: half the diameter gives four times the speed. Default: 10 gpm, 1 in and 1/2 in: 4.1 ft/s and 16.3 ft/s (SI: 40 L/min, 25 mm and 12.5 mm: 1.36 m/s and 5.43 m/s). A practice question (3b) was added.

## Chapter 8: Directional Control Valves

Three lessons: 8.1 How a Directional Control Valve Works, 8.2 Center Types, 8.3 Holding a Load: Check Valves. Topics and the main ideas come from Module 06 of the earlier e-book (the DCV, center types, holding the load), rewritten for this book with both unit systems and farm machines.

**Interactions.**

- `interactive/spool-valve.html` (8.1). Objective: relate the spool position to the oil paths and to the ISO symbol. Controls: lever (Extend, Center, Retract). Shows a five-groove body with a three-land spool, a cylinder and the 4/3 symbol with the active box marked. Prediction: the lever is released; the cylinder stops and holds.
- `interactive/center-types.html` (8.2). Objective: state where the pump flow goes and what the cylinder does for each center type and pump type. Controls: center (closed, tandem, open, float), pump (fixed, pressure-compensated). Default values: 10 gpm, 2,500 psi relief, 50 psi center loss: 14.6 hp against 0.29 hp (SI: 40 L/min, 17.5 MPa, 0.35 MPa: 11.7 kW against 0.23 kW).
- `interactive/load-holding.html` (8.3). Objective: explain spool drift and the pilot-operated check valve. Controls: spool only or check valve, lever (Raise, Hold, Lower), spool leakage (0.2 to 3 in3/min; 5 to 50 cm3/min). The clock runs at one minute per second in Hold. Default: 3 in bore, 1 in3/min: 0.14 in/min, 7.1 min to sink 1 in (SI: 80 mm, 15 cm3/min: 3.0 mm/min).

**Open issues for the reviewers (Chapter 8).**

- **Spool leakage values.** The sink examples use 1 to 3 in3/min (15 to 50 cm3/min). These are example values, not valve data.
- **Center pressure loss.** 50 to 60 psi (0.35 to 0.4 MPa) through a tandem center is an example value.
- **Pressure-compensated standby.** The animation takes the standby flow as 3% of full flow.
- **Pilot ratio.** Lesson 8.3 uses 3 to 1 and 4 to 1 and ignores pressure on the rod side, as the assumptions state.
- **Float center name.** The lesson calls the center with A and B to T and P blocked a "float center". Some texts call it a motor or float center. The center with all ports joined is called "open center".
- **Counterbalance valve.** Named in 8.3 and deferred to Chapter 10.
- **Not covered.** Proportional valves and solenoids are deferred to Chapter 13. Series and parallel valve stacks are deferred to Chapter 12.
- The DCV cross-sections site and the valve circuit animations named in the placeholder were not available. The class-edition lab page is still a placeholder.

## Symbol corrections (2026-12-02)

- **Relief valves.** The circuit drawings in the animations of Lessons 2.3, 8.2, 9.1 and 9.2 now use the ISO 1219-1 relief valve symbol from one shared function. They no longer show a ball and a spring.
- **Check valves.** The ball now sits inside the V of the seat, with the point of the V at the free-flow inlet, in Figure 8.3-1, in the load-holding animation (Lesson 8.3) and in the one-piston pump animation (Lesson 5.1). The pilot line of the pilot-operated check valve ends at the seat side, with a note that its pressure pushes the ball off the seat.
- **Spool valve (Lesson 8.1).** The section view now has one T port. A passage inside the body joins the two reservoir grooves.
- **Still pictorial, not ISO:** the bottle jack check valves (Lesson 2.2) are drawn as real parts in a section view. The basic system animation (Lesson 1.2) already uses the shared ISO symbols.

## Chapter 9: Flow Control Valves

Two lessons: 9.1 How a Flow Control Valve Sets the Speed, 9.2 Meter-In, Meter-Out and Bleed-Off. The metering idea comes from Module 06 of the earlier e-book, rewritten for this book.

**Interactions.**

- `interactive/flow-control.html` (9.1). Objective: a flow control valve on a fixed pump splits the flow between the actuator and the relief valve, and a needle valve changes its flow with the load. Controls: valve opening (5 to 100%), load pressure, needle or pressure-compensated valve. Default: 10 gpm pump, 2,500 psi, 20% opening, 1,000 psi load: 7.7 gpm to the cylinder, 2.3 gpm over the relief valve, 10.1 hp of heat.
- `interactive/metering-circuits.html` (9.2). Objective: choose meter-in, meter-out or bleed-off for a load that pushes back or pulls along, and see pressure intensification. Default cylinder 2.5 in bore, 1.25 in rod, load 5,000 lb (SI: 63 mm, 32 mm, 22 kN). Meter-out with a pulling load shows 4,690 psi (33.1 MPa) at the rod end.

**Open issues for the reviewers (Chapter 9).**

- **Words for the two loads.** The lessons say a load "pushes back" (resistive) and "pulls along" (overrunning), and give the engineering terms once. Tell me if you prefer the engineering terms throughout.
- **Orifice equation.** The main text uses only the square-root ratio rule. The full equation with the discharge coefficient is in an optional Deeper look, in SI units only.
- **Model in the 9.1 animation.** At full opening the valve passes the pump flow with a pressure difference of 100 psi (0.7 MPa). This is an example value.
- **Bleed-off speed.** The lesson says its speed changes with the load because of leakage. The animation does not model that change.
- **Not covered.** Flow dividers and priority valves are named once in a challenge answer. Deceleration valves are not covered.
- The class-edition lab page is still a placeholder.

## Chapter 10: Pressure Control Valves

- Lessons chosen by me: 10.1 The Relief Valve; 10.2 Reducing, Sequence and Counterbalance Valves. Please confirm.
- Animations use cross sections (hatched body, spool or poppet, spring, adjusting screw, pilot passage, drain). Figures 10.1-1 and 10.2-1 give the ISO symbols.
- Open: the pilot-operated relief valve has no cross section of its pilot stage (only its pressure curve differs). The earlier hydraulic-pressure-valves site has one; a link or a new drawing can be added.
- Open: the unloading valve is left for Chapter 12 (circuits).
- Example values to confirm: direct-acting valve starts to open at 80% of the setting, pilot-operated at 95%; counterbalance setting 1.3 times the load pressure.

## Applications reused from the earlier sites (December 2026)

- Lesson 10.1 Table 10.1-2 and Lesson 10.2 Table 10.2-2: the farm applications of the hydraulic-pressure-valves site (relief, pilot-operated relief, reducing, sequence, counterbalance), with units changed to psi (MPa).
- Lesson 8.3 Table 8.3-1: the check valve applications of the same site.
- Lesson 7.2 Table 7.2-2: the motor drives of the hydraulic-motors site (applications page). The third column is my summary; please check.
- Still to use: the unloading valve applications (log splitter hi-lo pump, accumulator charging, PTO power packs) go in Chapter 12.

## Chapter 11: Contamination and Temperature Control

- Lessons chosen by me: 11.1 Contamination and Filters; 11.2 Heat, the Reservoir and Coolers. Please confirm.
- Example values to confirm: clearances in Table 11.1-1; cleanliness targets in Table 11.1-3 (18/16/13 for piston pumps and proportional valves, from the earlier e-book); bypass setting 25 psi (175 kPa); temperature limits 140 and 180 F (60 and 82 C); oil life halves per 18 F (10 C); k = 0.001 hp/(ft2 F) = 15 W/(m2 C); reservoir rule 3 times the pump flow.
- Animations: filter.html (cross section of a return filter with bypass valve and clogging indicator), heat-balance.html (reservoir cross section, cooler, thermometer).

- Lesson 11.2: the drain line ends above the oil level (no back pressure). I added a note that some pump manufacturers ask for a case drain below the oil level. Please confirm the wording.

## Chapter 12: Circuits and System Design

- Lessons chosen by me: 12.1 Reading a Circuit: States and Paths; 12.2 Sizing a System from the Load. Source: Module 07 of the earlier e-book (reading a circuit, operating states, pressure and flow budget), rewritten with both unit systems.
- Machine example like the loader: the log splitter with a two-stage pump and an unloading valve (Lesson 12.2). The unloading valve applications of the pressure valves site are in Table 12.2-3.
- Linked: hydraulic-circuit-designer (both lessons), hydraulic-pressure-valves (unloading valve).
- Not used yet: the fail-safe circuit of Module 07 Lesson 5, and the hydraulic-trainer-platform sizing tool (class edition).
- Example values to confirm: losses 90 psi (0.6 MPa); counterbalance 2,100 psi (15 MPa) with pilot ratio 3:1; two-stage pump 13 + 3 gpm (50 + 10 L/min), unloading at 650 psi (4.5 MPa), engine 6.5 hp (5 kW); margin 10 to 20%.
- Simplification to confirm: in Lower, the pressure of the pump on the rod end is not added to the load pressure at the counterbalance valve.

## Review pass, Chapter 1 (December 2026)

- Lesson 1.2 animation: page was more than two screens tall, with the lever under both drawings. Rebuilt with the loader layout: controls on top, the two drawings side by side, results at the right. Text now scales with the drawing.
- Lesson 1.1 had no animation. It now shows the front loader of Lesson 6.2 as the first complete machine, with steps that need no equation.
- Lesson 1.3 had no figure. Added Figure 1.3-1 (how to look for a leak; tire pressure against hose pressure).
- Not changed: lesson text, tables, quizzes. Open: a figure for stored energy and mechanical locks in Lesson 1.3.

## Chapter 13: Electrohydraulic Control (optional)

- Lessons chosen by me: 13.1 Solenoid Valves: Control with a Switch; 13.2 Proportional Valves, Sensors and Closed-Loop Control. Source: Module 08 of the earlier e-book (command chain, on/off against proportional, position and pressure sensing, the loop), rewritten for farm machines.
- Animations: solenoid-valve.html (cross section with coils, armatures, push pins, manual override, ISO symbol); boom-height.html (complete machine: sprayer boom height control, on/off against proportional, gain, error chart).
- Example values to confirm: coil 8 ohms at 12 V, shift at 9 V and above; deadband 10 to 20%; sensor delay 0.25 s; boom speed 8 in/s (20 cm/s); gain 40%/in (16%/cm).
- Tables 13.1-2 and 13.2-3 list common uses on farm machines from general knowledge, not from a project site. Please check them.
- Not included: PVG valve wiring, CAN bus and ISOBUS, PID control beyond the proportional part.

- Added on request: Lesson 13.3 (wiring diagrams, voltage loss, fault finding with a voltmeter; animation wiring-faults.html with a hidden-fault mode) and Lesson 13.4 (CAN bus, ISOBUS functionalities, PID control; animation pid-position.html).
- ISOBUS functionality names follow the AEF (UT, AUX-N, TECU, TC-BAS, TC-GEO, TC-SC, TIM, ISB). CAN values (250,000 bits each second, 120 ohm terminators, 60 ohm check, about 130 bits for a message) are typical values; please check them against ISO 11783 for the final edition.
- Example values to confirm: wire resistances in Table 13.3-3; corroded connector 6 ohms; bad ground 5 ohms; PID model with a 10% deadband and a 0.1 s delay.

## Lesson 7.2 sample: the granular spreader truck (machine drawing only)

- No real photos (decision of December 2, 2026). Each machine example is a drawing that moves, with its ISO circuit.
- The band width in the animation is the spinner speed divided by a constant (13 rpm per ft, 43 rpm per m). This is a teaching model, not a measured pattern.
- The conveyor and spinner pressures (900 psi and 600 psi, 6 MPa and 4 MPa) and the motor sizes are example values to confirm.
- The spreader example shows the machine only for now. The instructor removed the circuit on December 2, 2026 because its quality was not good enough, not because he did not want one. Rule: machine and ISO circuit next to each other. To do in the Chapter 7 pass: draw the circuit again at the quality of the cover circuit and the loader (one pump, clear symbols, working positions that agree with the oil flow), and check it by eye before publishing. Model values: pump 16 gpm (60 L/min), conveyor line relief 2,000 psi (14 MPa).

## Reorganization of December 4, 2026

The 34 lessons were moved into 15 chapters that follow the instructor's approach (one cylinder, one motor, one cylinder and one motor, two cylinders and one motor, many actuators). No "Part" labels. The lessons were moved and renumbered only. They are not rewritten yet.

To do in the chapter-by-chapter pass:

- Each lesson still has its old text. Its "before you start" list and its references can now point to a lesson that comes later in the book. Check each reference.
- References to a whole chapter ("Chapter 9 covers it") were changed with a table of old to new chapters. Old chapters that were split (3, 5, 8, 10, 13) can point to the wrong new chapter. The file `/home/claude/mig/chapter-refs.txt` (not in the repository) lists the 111 lines.
- Lesson 9.1 (reducing, sequence and counterbalance valves, with the bale squeeze) must be split: the counterbalance valve goes to Chapter 6, and the bale squeeze goes to Chapter 11.
- New lessons to write: liftgate (5), counterbalance valve (6), braking and overrun (8), hydrostatic drive (8), parallel and series (9), priority valve and spreader circuit (10), sequencing and flow dividers (11), the project (12), load sensing (13), one complex machine (13).
- The equation card (Appendix A) is still grouped by the old chapters.
- Class edition: the lab pages keep their old topics and are listed under the new chapter of their first lesson.
- Each old address has a small page that sends the reader to the new address.

## Chapter 2 pass (in progress)

- Lesson 2.1 is rewritten: bottle jack first, higher reading level, gauge and absolute pressure, compressibility of oil (approximately 0.5% for each 1,000 psi or 7 MPa; confirmed by the instructor on December 4, 2026, with the note that it depends on the oil and the operating temperature).
- Table 2.1-1 gives 5,000 to 10,000 psi (35 to 70 MPa) for a bottle jack at its rated load: typical values to confirm.
- The bottle jack animation has no circuit with ISO symbols beside it yet. To add in the Lesson 2.2 pass (hand pump, two check valves, single-acting cylinder, release valve, reservoir).
- Lesson 2.2 is rewritten, with a static circuit of the jack in ISO symbols (Figure 2.2-1, `assets/jack-circuit.svg`) and a table that maps each component to its symbol.
- Still to do in Chapter 2: Lesson 2.3 (it still lists Lessons 4.1, 4.2, 4.4 and 6.1 as earlier knowledge), the quiz and practice questions of 2.1 and 2.2 at the higher level, and the review page.
- Done December 4, 2026: the jack animation shows the section view and the ISO circuit side by side, and they move together. The handle of the circuit is at the left of the plunger. The section view now has the overload relief valve (cone poppet with spring) in the base, between the passage under the ram and the reservoir. Its place in a real jack varies by manufacturer: to confirm with the instructor.
- Lesson 2.1 has a section on the compressibility of oil with Figure 2.1-2 (three columns of oil). The instructor asked for a fall of 5 in at 1,000 lb and 10 in at 2,000 lb on a column 100 in tall with an area of 1 in². With 0.5% for each 1,000 psi, the true fall is 0.5 in and 1.0 in, so the figure states 0.5 in and 1.0 in and draws them about 10 times larger. Bulk modulus given as approximately 200,000 psi (1,400 MPa). To confirm with the instructor.
- Reference jack named by the instructor (December 4, 2026): Torin Big Red 2 ton (4,000 lb) welded bottle jack, model T90203B. Published data found: capacity 4,000 lb, lifting range 6-7/8 in to 13-1/4 in with an adjustable screw top, built-in oil bypass and overload valve, weight about 5 lb. Not published: ram diameter, pump plunger diameter and stroke, handle length, distance from the pivot to the plunger, overload valve setting, hydraulic stroke without the screw. The animation uses its own example values for these (ram 1.5 in, plunger 0.5 in with a 1 in stroke, handle 15 in, pivot to plunger 1.5 in, overload 6,000 psi, rise 4 in). To do: get the measured values from the instructor's jack and set the animation and the worked example to them. The lesson text describes the jack without the brand name; ask the instructor if the brand and model can be named.
