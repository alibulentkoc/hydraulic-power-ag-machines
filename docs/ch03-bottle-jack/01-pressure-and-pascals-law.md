# Lesson 3.1 Pressure and Pascal's Law

<p class="lesson-path">Chapter 3. The Bottle Jack: Pressure, Force and Check Valves | Lesson 3.1 of 3</p>

A mechanic raises the front axle of a tractor with a bottle jack. The force on the handle is a small fraction of the weight that the jack lifts, and the handle is not connected to the ram by any lever that could explain the difference. The explanation is the pressure of the oil inside the jack.

The question for this lesson: how does a small force on the handle become a large force under the axle, when only oil connects the two?

After this lesson, you will be able to:

- Define pressure as the normal force on a unit of area, and calculate a pressure from a force and an area.
- Calculate the force that a given pressure produces on the piston of a cylinder.
- Convert between the common units of pressure: psi, MPa and bar.
- State Pascal's law and apply it to the reading of a pressure gauge on a machine.
- Distinguish between gauge pressure and absolute pressure.
- Calculate the change in volume of oil under pressure from its compressibility, and state where this change matters.

The lesson uses two points from Chapter 1: the load determines the pressure in a hydraulic system, and oil that supports a load stays under pressure after the prime mover stops (Lesson 1.2). It also uses the area of a circle. A piston of diameter \( d \) has the cross-sectional area

\[
A = \frac{\pi d^2}{4}
\]

!!! note "Units"
    This book gives each example in US customary units and in SI units. Select a tab to choose. The animations follow the selection. The two versions use different round numbers; one is not a conversion of the other.

## Start with the machine: the bottle jack

Operate the jack before you read further. Pump the handle, observe the oil, and read the pressure. The drawing at the right is the circuit of the same jack with ISO symbols. Lesson 3.2 explains it.

<iframe class="interactive" src="interactive/bottle-jack.html" title="Bottle jack: a section view with a handle that drives a small plunger, two check valves, a large ram that lifts a load, a release valve and an overload relief valve, the circuit of the same jack with ISO symbols, and a table that states the forces and the oil pressure"></iframe>

[Open the bottle jack in a new tab](interactive/bottle-jack.html){target="_blank" rel="noopener"}

1. Select Pump once several times. Observe which part moves a long distance and which part moves a short distance.
2. Read the pressure under the ram during a stroke.
3. Compare the hand force and the force on the plunger with the load on the ram.

Two facts about the jack are the subject of this lesson. During a pumping stroke, the oil under the small plunger is connected to the oil under the large ram, and the two are at the same pressure. The forces on the plunger and on the ram are nevertheless very different. The rest of the lesson explains both facts, and Lesson 3.2 returns to the jack with the calculations.

## Pressure: the normal force on a unit of area

A tractor that weighs 12,000 lb (5,400 kg) does not sink into firm soil, because its tires distribute the weight over a large contact area. The same weight on four narrow steel wheels sinks in. The force is identical in the two cases, and only the area differs.

**Pressure** is the force that acts perpendicular to a surface, divided by the area of that surface:

\[
p = \frac{F}{A}
\]

where \( p \) is the pressure, \( F \) is the normal force (the force at a right angle to the surface) and \( A \) is the area on which the force acts.

Dual tires and tracks reduce soil compaction for this reason. The machine is not lighter, but its weight acts on a larger contact area, so the pressure on the soil is lower.

The same relation governs a hydraulic cylinder, in the opposite direction. The oil pressure acts on the piston, and the force on the piston is the oil pressure times the cross-sectional area of the piston:

\[
F = p \times A
\]

<figure markdown>
![Two cylinders full of oil with the same force on each piston. The large piston gives a low pressure. The small piston gives a high pressure.](assets/force-and-area.svg)
<figcaption>Figure 3.1-1. The same force produces a low pressure on a large piston and a high pressure on a small piston. Simplified drawing.</figcaption>
</figure>

This explains the difference between the forces in the jack. The force on the plunger acts on the small area of the plunger and produces a high oil pressure. That pressure acts on the much larger area of the ram and produces a much larger force.

## Units of pressure

=== "US customary"

    Force is in pounds (lb) and area is in square inches (in²). Pressure is in pounds per square inch (psi):

    \[
    1\ \text{psi} = 1\ \frac{\text{lb}}{\text{in}^2}
    \]

    A pressure of 2,500 psi means that the oil pushes with 2,500 lb on each square inch of every surface it touches.

    Gauges and manuals from other countries often use bar or megapascals (MPa). To compare: 1 bar is about 14.5 psi, and 1 MPa is about 145 psi.

=== "SI (metric)"

    Force is in newtons (N). The SI unit of pressure is the pascal (Pa), which is one newton on one square meter. One pascal is a very small pressure, so hydraulics uses the megapascal (MPa), which is one million pascals.

    The megapascal is easy to use with millimeters:

    \[
    1\ \text{MPa} = 1\ \frac{\text{N}}{\text{mm}^2}
    \]

    A pressure of 17.5 MPa means that the oil pushes with 17.5 N on each square millimeter of every surface it touches.

    Many gauges use the bar. One bar is 0.1 MPa, so 17.5 MPa is 175 bar. To compare with US gauges: 1 MPa is about 145 psi, and 1 bar is about 14.5 psi.

<p class="table-caption">Table 3.1-1. Typical pressures for comparison. The values are approximate.</p>

| Location | psi | MPa | bar |
| --- | --- | --- | --- |
| Atmosphere at sea level (absolute) | 14.7 | 0.1 | 1 |
| Car tire (gauge) | 35 | 0.24 | 2.4 |
| Bottle jack at its rated load (gauge) | 5,000 to 10,000 | 35 to 70 | 350 to 700 |
| Operating pressure of many agricultural machines (gauge) | 2,000 to 3,000 | 14 to 21 | 140 to 210 |

The operating pressure depends on the machine. Use the value in the operator's manual.

### Gauge pressure and absolute pressure

The atmosphere acts on every surface with about 14.7 psi (0.1 MPa). A hydraulic gauge reads zero in open air, so it indicates the pressure above atmospheric pressure. This is the **gauge pressure**. The **absolute pressure** is the gauge pressure plus the atmospheric pressure. All pressures in this book are gauge pressures unless the text states otherwise. Absolute pressure becomes important at the pump inlet, where the pressure is below atmospheric (Chapter 5).

## Pascal's law

The oil in a hydraulic system is **confined**: the walls of the cylinders, the hoses and the valves enclose it completely. Blaise Pascal stated how a confined fluid transmits pressure:

> A pressure that is applied to a confined fluid at rest is transmitted undiminished to every part of the fluid, and it acts at a right angle on every surface that the fluid touches.

Three consequences follow for a machine.

1. The pressure is the same at every point of connected oil that is at rest. A gauge at the tractor coupler and a gauge at the cylinder, 15 ft (5 m) away, indicate the same pressure when nothing moves. This is the reason that the plunger and the ram of the jack are at the same pressure: the oil connects them.
2. The shape and the length of the path have no effect. The pressure is transmitted around bends, through fittings and along a hose of any diameter.
3. The oil acts on every surface, not only on the piston. It loads the wall of the hose, the seals and the fittings with the same pressure, which is why every component must be rated for the system pressure.

A hose therefore does not transmit force as a rod does. It transmits pressure, and at the cylinder that pressure acts on the piston area and produces the force. A hose of small diameter can supply a cylinder that lifts several tons.

Pascal's law applies to oil at rest. When oil flows, friction in the hoses and the valves causes a pressure loss, so a gauge near the pump indicates a higher pressure than a gauge farther downstream. Chapter 12 covers this pressure loss.

Two secondary effects are small enough to neglect in most calculations. The weight of the oil raises the pressure at the bottom of a column by about 0.4 psi for each foot of height (about 0.009 MPa for each meter), which is negligible at an operating pressure of 2,500 psi (17.5 MPa). It is significant only at the pump inlet, where the pressures are very low.

## Compressibility of oil

A liquid is nearly incompressible, but not completely. When the pressure on a volume of oil increases, the volume decreases by a small amount. For hydraulic oil, the decrease is approximately 0.5% for each 1,000 psi (7 MPa) of pressure. The exact value depends on the oil and on its operating temperature, and air in the oil makes it considerably larger.

Figure 3.1-2 shows this with a column of oil in a rigid tube. The first column carries no load. A load on a piston pressurizes the second column, and the oil level falls. Twice the load produces twice the pressure, and the oil level falls by twice the distance.

=== "US customary"

    <figure markdown>
    ![Three equal columns of oil, each 100 in tall with a bottom area of 1 square inch. The first has no load. The second carries 1,000 lb, and its oil level is 0.5 in lower. The third carries 2,000 lb, and its oil level is 1.0 in lower.](assets/oil-column-us.svg)
    <figcaption>Figure 3.1-2. A column of oil 100 in tall with an area of 1 in², under no load, 1,000 lb and 2,000 lb. The fall of the oil level is drawn about 10 times larger than its true size.</figcaption>
    </figure>

    The column is 100 in tall and its cross-sectional area is 1 in². A load of 1,000 lb on the piston produces a pressure of

    \[
    p = \frac{F}{A} = \frac{1{,}000\ \text{lb}}{1\ \text{in}^2} = 1{,}000\ \text{psi}
    \]

    The volume decreases by approximately 0.5%. The area of the tube does not change, so the height decreases by the same fraction:

    \[
    \Delta h = 0.005 \times 100\ \text{in} = 0.5\ \text{in}
    \]

    A load of 2,000 lb produces 2,000 psi, and the oil level falls by 1.0 in, to 99.0 in.

=== "SI (metric)"

    <figure markdown>
    ![Three equal columns of oil, each 1,000 mm tall with a bottom area of 100 square millimeters. The first has no load. The second carries 700 N, and its oil level is 5 mm lower. The third carries 1,400 N, and its oil level is 10 mm lower.](assets/oil-column-si.svg)
    <figcaption>Figure 3.1-2. A column of oil 1,000 mm tall with an area of 100 mm², under no load, 700 N and 1,400 N. The fall of the oil level is drawn about 10 times larger than its true size.</figcaption>
    </figure>

    The column is 1,000 mm tall and its cross-sectional area is 100 mm². A load of 700 N on the piston produces a pressure of

    \[
    p = \frac{F}{A} = \frac{700\ \text{N}}{100\ \text{mm}^2} = 7\ \frac{\text{N}}{\text{mm}^2} = 7\ \text{MPa}
    \]

    The volume decreases by approximately 0.5%. The area of the tube does not change, so the height decreases by the same fraction:

    \[
    \Delta h = 0.005 \times 1{,}000\ \text{mm} = 5\ \text{mm}
    \]

    A load of 1,400 N produces 14 MPa, and the oil level falls by 10 mm, to 990 mm.

The property that describes this behavior is the **bulk modulus** \( \beta \) of the oil: the increase in pressure divided by the fractional decrease in volume that it causes.

\[
\beta = \frac{\Delta p}{\Delta V / V}
\qquad \text{so} \qquad
\frac{\Delta V}{V} = \frac{\Delta p}{\beta}
\]

A decrease of 0.5% for each 1,000 psi corresponds to a bulk modulus of approximately 200,000 psi (1,400 MPa). A higher bulk modulus means a stiffer fluid.

The compressibility of oil has three practical consequences.

- For force and speed, it can be neglected. A change of 1% in volume at 2,000 psi (14 MPa) is small in comparison with the other tolerances of a machine. The calculations in this book treat oil as incompressible unless the text states otherwise.
- A cylinder under load acts as a very stiff spring, not as a rigid support. A long column of oil, a long hose (which also expands under pressure) or a large cylinder gives a softer response, which matters where a load must hold an exact position.
- Compressed oil stores energy. When a valve opens suddenly on a large volume of oil at high pressure, the oil expands and causes a pressure shock.

A gas behaves very differently. It is highly compressible and acts as a soft spring, so a cylinder that is filled with air cannot hold a heavy load at an exact position. Air that is mixed into hydraulic oil lowers the bulk modulus of the mixture sharply and causes the same fault: the cylinder responds slowly and moves irregularly (Chapter 2). This is the reason that hydraulic systems use a liquid, and that the liquid must be kept free of air.

## Test the law: pressure in a closed container

A force acts on a piston that rests on oil in a closed container. Three gauges are connected at three different points. Make the prediction first, and then carry out each step.

<iframe class="interactive" src="interactive/pascal.html" title="Pressure in a closed container: sliders for the force on a piston and for the piston diameter, a drawing with three pressure gauges and arrows on the walls, and a table that states the piston area and the pressure"></iframe>

[Open the animation in a new tab](interactive/pascal.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the three gauges, including the one that is farthest from the piston.
3. Increase the force in steps, and observe the gauges and the arrows on the walls.
4. Set the force to zero and read the gauges.
5. Keep the force constant and move the piston diameter slider through its range. Determine which diameter gives the highest pressure, and explain the result with \( p = F / A \).
6. Find two different combinations of force and diameter that give the same pressure.

## Worked example: the pressure in a lift cylinder

A cylinder holds an implement in the raised position.

=== "US customary"

    Given: the piston diameter (bore) is 3 in. The load on the cylinder is 10,000 lb. The relief valve is set at 2,500 psi.

    Find: (a) the pressure of the oil under the piston. (b) The largest load that the cylinder can hold before the relief valve opens.

    Step 1: Piston area.

    \[
    A = \frac{\pi d^2}{4} = \frac{\pi \times (3\ \text{in})^2}{4} = 7.07\ \text{in}^2
    \]

    Step 2: Pressure. The oil pressure under the piston is the load on the cylinder divided by the cross-sectional area of the piston.

    \[
    p = \frac{F}{A} = \frac{10{,}000\ \text{lb}}{7.07\ \text{in}^2} = 1{,}414\ \text{psi}
    \]

    Step 3: Largest load. The pressure under the piston cannot exceed the relief valve setting, so the largest load is the relief valve setting times the piston area.

    \[
    F = p \times A = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 7.07\ \text{in}^2 = 17{,}675\ \text{lb}
    \]

    Interpretation: a gauge anywhere in the oil that is connected to this side of the piston reads about 1,410 psi. The cylinder can hold about 17,700 lb at most.

=== "SI (metric)"

    Given: the piston diameter (bore) is 80 mm. The load on the cylinder is 50 kN, which is 50,000 N. The relief valve is set at 17.5 MPa (175 bar).

    Find: (a) the pressure of the oil under the piston. (b) The largest load that the cylinder can hold before the relief valve opens.

    Step 1: Piston area.

    \[
    A = \frac{\pi d^2}{4} = \frac{\pi \times (80\ \text{mm})^2}{4} = 5{,}027\ \text{mm}^2
    \]

    Step 2: Pressure. The oil pressure under the piston is the load on the cylinder divided by the cross-sectional area of the piston.

    \[
    p = \frac{F}{A} = \frac{50{,}000\ \text{N}}{5{,}027\ \text{mm}^2} = 9.95\ \frac{\text{N}}{\text{mm}^2} = 9.95\ \text{MPa}
    \]

    Step 3: Largest load. The pressure under the piston cannot exceed the relief valve setting, so the largest load is the relief valve setting times the piston area.

    \[
    F = p \times A = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 5{,}027\ \text{mm}^2 = 87{,}970\ \text{N} = 88.0\ \text{kN}
    \]

    Interpretation: a gauge anywhere in the oil that is connected to this side of the piston reads about 9.95 MPa (99.5 bar). The cylinder can hold about 88 kN at most.

The calculation assumes that the oil is at rest, that the piston seal has no friction, and that the rod side of the piston is at zero gauge pressure. A real cylinder holds slightly less.

## Check your understanding

Check your understanding 1: Two gauges
{ .q-title }

A cylinder holds a raised load and nothing moves. One gauge is at the cylinder port. A second gauge is at the other end of a 20 ft (6 m) hose that is connected to the same port. Which gauge indicates the higher pressure?

??? question answer "Answer"
    Both indicate the same pressure. The oil is confined and at rest, so Pascal's law applies, and the length of the hose has no effect.

    A common incorrect answer is that the pressure decreases along the hose. A pressure loss occurs only when oil flows.

Check your understanding 2: A smaller piston
{ .q-title }

The same load rests on a cylinder with a smaller piston. Does the oil pressure rise, fall or stay the same?

??? question answer "Answer"
    It rises. The oil pressure is the load divided by the piston area, \( p = F / A \). The force is unchanged and the area is smaller, so the pressure is higher.

Check your understanding 3: The direction of the pressure
{ .q-title }

Oil at 2,500 psi (17.5 MPa) fills a hose. A student states that the oil acts only along the hose, toward the cylinder. Is this correct?

??? question answer "Answer"
    No. The oil acts at a right angle on every surface that it touches, so it loads the wall of the hose with the same pressure.

    The consequence is practical: the hose wall and the fittings must withstand the full system pressure, and a damaged hose can burst through its side.

## Pascal's law on a machine

A gauge gives information about a component that is not accessible. A technician connects a pressure gauge at the rear coupler of the tractor to check a cylinder on a planter several meters away. When the cylinder holds its load and no oil moves, the gauge indicates the pressure in the cylinder.

A raised implement keeps its oil under pressure. The weight of the implement acts on the oil in its cylinders, and the oil stays at the pressure that the load requires for as long as the implement is raised, with the engine on or off. The same is true of a vehicle on a bottle jack.

!!! warning "Safety: pressure does not require a running engine"
    Oil that supports a load is at full pressure with the engine off. Before you loosen any fitting, lower the load, stop the engine and move the control levers to release the pressure. Follow the procedure in the operator's manual.

## Back to the jack

The question was how a small force on the handle becomes a large force under the axle. The force of the hand acts on the small pump plunger and produces a pressure in the oil, \( p = F / A \). By Pascal's law, this pressure is the same at every point of the confined oil, including the space under the ram. The ram has a much larger area than the plunger, so the same pressure produces a much larger force on it. The oil is nearly incompressible, so the ram also holds the axle at an exact height while the mechanic works. Lesson 3.2 calculates the two forces.

## What to remember

- Pressure is the normal force divided by the area on which it acts: \( p = F / A \). The force on a piston is the oil pressure times the cross-sectional area of the piston: \( F = p \times A \). Calculate the area from the diameter first.
- The same force produces a higher pressure on a smaller area.
- Use lb, in² and psi together, or N, mm² and MPa together. One bar is 0.1 MPa, or about 14.5 psi.
- A gauge indicates gauge pressure, which is the pressure above atmospheric pressure.
- Pascal's law: the pressure in confined oil at rest is the same at every point and acts at a right angle on every surface. It does not act only in the direction of flow.
- A hose transmits pressure. The piston area converts that pressure into force, so a small hose does not limit the force.
- Oil is nearly incompressible: its volume decreases by approximately 0.5% for each 1,000 psi (7 MPa), which corresponds to a bulk modulus of approximately 200,000 psi (1,400 MPa). The value depends on the oil, its temperature and the air in it.
- Oil that supports a load stays under pressure with the engine off.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. A cylinder is replaced by one with twice the piston diameter. The load is the same. What happens to the oil pressure?**

- It falls to one quarter
- It falls to one half
- It stays the same

The cross-sectional area depends on the square of the diameter. Twice the diameter gives four times the area, and the same force on four times the area gives one quarter of the pressure.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A gauge on a hydraulic line indicates 1,000 psi (7 MPa). What is the absolute pressure in the line?**

- The same value, because a gauge indicates absolute pressure
- Approximately 985 psi (6.9 MPa)
- Approximately 1,015 psi (7.1 MPa)

Absolute pressure is gauge pressure plus atmospheric pressure, which is approximately 14.7 psi (0.1 MPa).
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A closed container is full of oil at rest. The weight of the oil is neglected. A gauge at the top indicates 500 psi (3.5 MPa). What does a gauge on the side indicate?**

- Less, because the pressure acts downward
- The same value
- More, because the side has a larger area

By Pascal's law, the pressure in a confined fluid at rest is the same at every point. The area of a surface changes the force on it, not the pressure.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The pressure of trapped oil increases from 0 to 2,000 psi (14 MPa). By approximately how much does its volume decrease?**

- 0.1%
- 1%
- 10%

The volume of oil decreases by approximately 0.5% for each 1,000 psi (7 MPa).
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. Oil under pressure fills a round hose. In which direction does the pressure act on the wall of the hose?**

- Along the hose, in the direction of flow
- Downward, as weight does
- Perpendicular to the wall at every point

Pressure acts perpendicular to every surface that the oil touches. This is the reason that a hose under pressure tries to expand, and that a damaged hose bursts outward.
{: .why }
</div>

## Practice questions

Practice 1: Pressure from a load and a bore
{ .q-title }

=== "US customary"

    A load of 12,000 lb rests on a cylinder with a bore of 2.5 in. Calculate the oil pressure under the piston.

    ??? question answer "Answer"
        \( A = \pi \times 2.5^2 / 4 = 4.91 \) in². \( p = 12{,}000 / 4.91 = 2{,}445 \) psi.

=== "SI (metric)"

    A load of 40 kN rests on a cylinder with a bore of 63 mm. Calculate the oil pressure under the piston.

    ??? question answer "Answer"
        \( A = \pi \times 63^2 / 4 = 3{,}117 \) mm². \( p = 40{,}000 / 3{,}117 = 12.8 \) MPa.

Practice 2: Two cylinders on one line
{ .q-title }

=== "US customary"

    Two cylinders are connected to the same line, and the oil is at rest at 2,000 psi. The bores are 3 in and 2 in. Calculate the force of each piston, and state which law permits the use of the same pressure for both.

    ??? question answer "Answer"
        \( A = 7.07 \) in² and 3.14 in². \( F = 2{,}000 \times 7.07 = 14{,}140 \) lb and \( F = 2{,}000 \times 3.14 = 6{,}280 \) lb. Pascal's law: the oil is confined and at rest, so the pressure is the same in both cylinders.

=== "SI (metric)"

    Two cylinders are connected to the same line, and the oil is at rest at 14 MPa. The bores are 80 mm and 50 mm. Calculate the force of each piston, and state which law permits the use of the same pressure for both.

    ??? question answer "Answer"
        \( A = 5{,}027 \) mm² and 1,963 mm². \( F = 14 \times 5{,}027 = 70{,}400 \) N, which is 70.4 kN, and \( F = 14 \times 1{,}963 = 27{,}500 \) N, which is 27.5 kN. Pascal's law: the oil is confined and at rest, so the pressure is the same in both cylinders.

Practice 3: Units, gauge and absolute
{ .q-title }

A gauge on an imported machine indicates 180 bar. Express this pressure (a) in MPa and (b) in psi. (c) State the absolute pressure in bar.

??? question answer "Answer"
    (a) 18 MPa. (b) Approximately \( 180 \times 14.5 = 2{,}610 \) psi. (c) Approximately 181 bar, because atmospheric pressure is approximately 1 bar.

Practice 4: Compression of trapped oil
{ .q-title }

=== "US customary"

    A cylinder and its hose hold 200 in³ of trapped oil. A load increases the pressure of this oil by 2,500 psi. With a bulk modulus of 200,000 psi, calculate the decrease in the volume of the oil.

    ??? question answer "Answer"
        \( \Delta V = V \times \Delta p / \beta = 200 \times 2{,}500 / 200{,}000 = 2.5 \) in³.

=== "SI (metric)"

    A cylinder and its hose hold 3,000 cm³ of trapped oil. A load increases the pressure of this oil by 17.5 MPa. With a bulk modulus of 1,400 MPa, calculate the decrease in the volume of the oil.

    ??? question answer "Answer"
        \( \Delta V = V \times \Delta p / \beta = 3{,}000 \times 17.5 / 1{,}400 = 37.5 \) cm³.

Practice 5: What the gauge indicates
{ .q-title }

Two neighbors compare tractors while each one lifts a load. The gauge of the first tractor indicates a higher pressure, and its owner concludes: "My tractor has higher pressure, so it must have a bigger pump." Use \( p = F / A \) to explain why the gauge reading does not indicate the size of the pump.

??? question answer "Answer"
    The gauge indicates the pressure that the load produces in the lift cylinder, which is the load divided by the cross-sectional area of the piston. A heavier load or a smaller piston gives a higher reading with a pump of any size. The size of the pump determines the volume of oil that it delivers each minute, and therefore the speed of the cylinder, not the pressure.

Practice 6: Stored pressure
{ .q-title }

A raised header rests on its lift cylinders with the engine off. Explain why the oil in these cylinders is under pressure, and state what must be done before a fitting on one of them is loosened.

??? question answer "Answer"
    The weight of the header acts on the pistons, and the trapped oil supports it, so the oil pressure is the weight on each cylinder divided by the cross-sectional area of its piston. The pump is not required for this pressure. Lower the header onto its stops, so that the oil no longer carries the weight, and release the pressure before any fitting is loosened.

## Challenge problem

A cylinder must lift 9,000 lb (40 kN). The pressure must not exceed 2,500 psi (17.5 MPa). (a) Calculate the smallest piston area and the smallest piston diameter, and select a standard bore from 2, 2.5 and 3 in (50, 63 and 80 mm). (b) Calculate the pressure with the selected bore. (c) The cylinder holds the load on a column of trapped oil that is 20 in (500 mm) long. Calculate the distance that the piston moves down when the load is applied, with a bulk modulus of 200,000 psi (1,400 MPa). (d) Explain in one sentence why the size of the hose is not part of the force calculation.

??? question "What a good answer includes"
    - US customary: (a) \( A = F / p = 9{,}000 / 2{,}500 = 3.6 \) in², a diameter of 2.14 in, so the bore of 2.5 in is selected. (b) The area is 4.91 in², and the pressure is 9,000 / 4.91 = 1,833 psi. (c) The column shortens by the same fraction as the volume decreases: 20 × 1,833 / 200,000 = 0.18 in.
    - SI: (a) \( A = 40{,}000 / 17.5 = 2{,}286 \) mm², a diameter of 54 mm, so the bore of 63 mm is selected. (b) The area is 3,117 mm², and the pressure is 40,000 / 3,117 = 12.8 MPa. (c) 500 × 12.8 / 1,400 = 4.6 mm.
    - (d) The hose transmits the pressure. The force is the pressure multiplied by the cross-sectional area of the piston, so the size of the hose affects the speed of the oil, not the force.
    - The result of (c) shows that the oil is stiff but not rigid: a long column of trapped oil yields by a small, measurable distance.


*[psi]: pounds per square inch
*[MPa]: megapascals
