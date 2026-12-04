# Lesson 2.1 Pressure and Pascal's Law

<p class="lesson-path">Chapter 2. Fluid Power Principles and Pascal's Law | Lesson 2.1 of 3</p>

**A practical question.** A hose that is thinner than your thumb connects a tractor to a cylinder on an implement. Through that hose, the tractor lifts a load of several tons. How can a small hose carry enough force to do that?

## What you will be able to do

After this lesson, you will be able to:

- Explain pressure as a force that is spread over an area.
- Calculate a pressure from a force and an area, and a force from a pressure and an area.
- Use the common units of pressure: psi, MPa and bar.
- State Pascal's law and explain what it means for a pressure gauge on a machine.

## Before you start

This lesson uses these ideas from Chapter 1:

- The pump makes flow. The load sets the pressure (Lesson 1.2).
- Oil under pressure is dangerous. Stored pressure can stay in a system after the engine stops (Lesson 1.3).

You need the area of a circle. A piston with diameter \( d \) has the area

\[
A = \frac{\pi d^2}{4}
\]

!!! note "Units"
    This book gives examples in US customary units and in SI units. Select a tab to choose. The animations follow your choice. The two versions use different round numbers; one is not a conversion of the other.

## Pressure: force spread over an area

A tractor that weighs 12,000 lb does not sink into firm soil. Its tires spread the weight over a large patch of ground. Put the same weight on four narrow steel wheels and the tractor sinks. The force is the same. The area is different.

**Pressure** is the force on each unit of area:

\[
p = \frac{F}{A}
\]

where \( p \) is the pressure, \( F \) is the force and \( A \) is the area that the force pushes on. The force must push straight at the surface, at a right angle to it.

This is why farmers fit dual tires or tracks to reduce soil compaction. The machine does not get lighter. The weight is spread over more area, so the pressure on the soil is lower.

The same idea works inside a cylinder. Oil pushes on the piston. The pressure of the oil, multiplied by the piston area, gives the force:

\[
F = p \times A
\]

<figure markdown>
![Two cylinders full of oil with the same force on each piston. The large piston gives a low pressure. The small piston gives a high pressure.](assets/force-and-area.svg)
<figcaption>Figure 2.1-1. The same force gives a low pressure on a large area and a high pressure on a small area. Simplified drawing.</figcaption>
</figure>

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

<p class="table-caption">Table 2.1-1. Some pressures for comparison. The values are approximate.</p>

| Where | psi | MPa | bar |
| --- | --- | --- | --- |
| Air around us (atmospheric pressure) | 14.7 | 0.1 | 1 |
| Car tire | 35 | 0.24 | 2.4 |
| Working pressure on many agricultural machines | 2,000 to 3,000 | 14 to 21 | 140 to 210 |

The working pressure depends on the machine. Use the value in the operator's manual.

## Pascal's law

Oil in a hydraulic system is **confined**: it is closed in by the walls of the cylinders, hoses and valves, and it cannot escape. Blaise Pascal described how a confined fluid behaves. In plain words:

> Pressure put on a confined fluid at rest passes to every part of the fluid without loss. It pushes on every surface at a right angle to that surface.

Three results follow for a machine:

1. **The pressure is the same everywhere in connected oil that is at rest.** A gauge at the tractor coupler and a gauge at the cylinder, 15 ft (5 m) away, read the same pressure when nothing moves.
2. **The shape and the length of the path do not matter.** The pressure goes around bends, through fittings and along a thin hose.
3. **The oil pushes on every surface, not only on the piston.** It pushes on the walls of the hose, the seals and the fittings with the same pressure. This is why every part must be rated for the system pressure.

This answers the practical question. The thin hose does not carry the force as a rod does. It carries **pressure**. At the cylinder, that pressure acts on the large area of the piston and gives a large force.

Pascal's law is for oil at rest. When oil flows, friction in the hoses and valves uses some pressure, so a gauge near the pump reads a little higher than a gauge far from it. Chapter 4 covers this pressure loss.

### Why oil and not air

Oil is a liquid. Liquids compress very little. When the pump pushes oil into a cylinder, the piston moves at once and holds its position firmly.

Air is a gas. Gases compress easily, like a spring. A cylinder that is filled with air moves in a soft, springy way, and it cannot hold a heavy load in an exact position. Air mixed into hydraulic oil causes the same problem: the cylinder feels spongy and moves in jerks.

## See it work

A force pushes a piston down on oil in a closed container. Three gauges are connected at three different places. Predict first, then try each step.

<iframe class="interactive" src="interactive/pascal.html" title="Pressure in a closed container: sliders for the force on a piston and for the piston diameter, a drawing with three pressure gauges and arrows on the walls, and a table that states the piston area and the pressure"></iframe>

[Open the animation in a new tab](interactive/pascal.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Read the three gauges. Find the one that is farthest from the piston.
3. Increase the force in steps. Watch the gauges and the arrows on the walls.
4. Set the force to zero. Read the gauges.
5. Keep one force and move the piston diameter slider from left to right. Find the diameter that gives the highest pressure.
6. Find two different pairs of force and diameter that give the same pressure.

The table beside the drawing states the same results as text.

## Worked example: pressure in a lift cylinder

A cylinder holds an implement in the raised position.

=== "US customary"

    **Given:** the piston diameter (bore) is 3 in. The load on the cylinder is 10,000 lb. The relief valve is set at 2,500 psi.

    **Find:** (a) the pressure of the oil under the piston. (b) The largest load that the cylinder can hold before the relief valve opens.

    **Step 1. Piston area.**

    \[
    A = \frac{\pi d^2}{4} = \frac{\pi \times (3\ \text{in})^2}{4} = 7.07\ \text{in}^2
    \]

    **Step 2. Pressure.** The load is spread over the piston area.

    \[
    p = \frac{F}{A} = \frac{10{,}000\ \text{lb}}{7.07\ \text{in}^2} = 1{,}414\ \text{psi}
    \]

    **Step 3. Largest load.** The pressure cannot go above the relief valve setting.

    \[
    F = p \times A = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 7.07\ \text{in}^2 = 17{,}675\ \text{lb}
    \]

    **What the answer means:** a gauge anywhere in the oil that is connected to this side of the piston reads about 1,410 psi. The cylinder can hold about 17,700 lb at most.

=== "SI (metric)"

    **Given:** the piston diameter (bore) is 80 mm. The load on the cylinder is 50 kN, which is 50,000 N. The relief valve is set at 17.5 MPa (175 bar).

    **Find:** (a) the pressure of the oil under the piston. (b) The largest load that the cylinder can hold before the relief valve opens.

    **Step 1. Piston area.**

    \[
    A = \frac{\pi d^2}{4} = \frac{\pi \times (80\ \text{mm})^2}{4} = 5{,}027\ \text{mm}^2
    \]

    **Step 2. Pressure.** The load is spread over the piston area.

    \[
    p = \frac{F}{A} = \frac{50{,}000\ \text{N}}{5{,}027\ \text{mm}^2} = 9.95\ \frac{\text{N}}{\text{mm}^2} = 9.95\ \text{MPa}
    \]

    **Step 3. Largest load.** The pressure cannot go above the relief valve setting.

    \[
    F = p \times A = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 5{,}027\ \text{mm}^2 = 87{,}970\ \text{N} = 88.0\ \text{kN}
    \]

    **What the answer means:** a gauge anywhere in the oil that is connected to this side of the piston reads about 9.95 MPa (99.5 bar). The cylinder can hold about 88 kN at most.

**Assumptions:** the oil is at rest, the piston has no friction, and the other side of the piston is at zero pressure. A real cylinder holds a little less.

??? info "Deeper look (optional): gauge pressure and the weight of the oil"
    **Gauge pressure.** The air around us pushes on everything with about 14.7 psi (0.1 MPa). A hydraulic gauge reads zero in open air, so it shows the pressure **above** the air pressure. This is called gauge pressure. All pressures in this book are gauge pressures unless the text states otherwise. Absolute pressure matters at the pump inlet, which Chapter 5 explains.

    **The weight of the oil.** Oil has weight, so the pressure at the bottom of a tall column of oil is a little higher than at the top. For hydraulic oil the difference is about 0.4 psi for each foot of height (about 0.009 MPa for each meter). On a machine that works at 2,500 psi (17.5 MPa), this is too small to matter, and Pascal's law is used without it. It does matter at the pump inlet, where the pressures are very low.

## Check your understanding

??? question "Check your understanding 1: Three gauges"
    A cylinder holds a raised load and nothing moves. One gauge is at the cylinder port. A second gauge is at the other end of a 20 ft (6 m) hose that is connected to the same port. Which gauge reads the higher pressure?

    **Answer:** they read the same pressure.

    **Why:** the oil is confined and at rest, so Pascal's law applies. The length of the hose does not change the pressure.

    **A common wrong answer** is that the pressure "wears off" along the hose. That happens only when oil flows.

??? question "Check your understanding 2: Smaller piston"
    The same load sits on a cylinder with a smaller piston. Does the oil pressure rise, fall or stay the same?

    **Answer:** it rises.

    **Why:** \( p = F / A \). The force is the same and the area is smaller, so each unit of area carries more force.

??? question "Check your understanding 3: Where does the oil push?"
    Oil at 2,500 psi (17.5 MPa) fills a hose. A student says that the oil pushes only along the hose, toward the cylinder. Is this correct?

    **Answer:** no. The oil pushes on every surface it touches, at a right angle to the surface. It pushes outward on the hose wall with the same pressure.

    **Why it matters:** the hose wall and the fittings must be strong enough for the full system pressure. A damaged hose can burst sideways.

## On the farm

**A gauge tells you about a part you cannot see.** A technician connects a pressure gauge at the tractor's rear coupler to check a cylinder on a planter several meters away. When the cylinder holds its load and no oil moves, the gauge shows the pressure in the cylinder. That is Pascal's law at work.

**A raised implement keeps the oil under pressure.** The weight of a raised implement pushes on the oil in its cylinders. The engine can be off for hours, and that oil is still at the pressure the load needs. Lower implements to the ground or onto mechanical stops before you disconnect a hose or work under the implement.

!!! warning "Safety: pressure does not need a running engine"
    Trapped oil under a load is at full pressure with the engine off. Before you loosen any fitting, lower the load, stop the engine and move the control levers to release the pressure. Follow the procedure in the operator's manual.

## Common mistakes

- **Using the diameter where the area is needed.** Calculate the area first.
- **Mixing unit systems.** Use lb with in² and psi, or N with mm² and MPa.
- **Thinking that a small hose limits the force.** The hose carries pressure. The piston area makes the force.
- **Thinking that pressure pushes only in the direction of flow.** It pushes on every surface, at a right angle.
- **Forgetting trapped pressure.** Oil under a load stays under pressure with the engine off.

## Key points

- Pressure is force divided by area: \( p = F / A \). Force is pressure multiplied by area: \( F = p \times A \).
- The same force gives a higher pressure on a smaller area.
- Use lb, in² and psi together, or N, mm² and MPa together. One bar is 0.1 MPa, about 14.5 psi.
- Pascal's law: pressure in confined oil at rest is the same everywhere and pushes at a right angle on every surface.
- A hose carries pressure. The piston area changes that pressure into force.
- Oil is used because liquids compress very little.
- Trapped oil under a load stays under pressure with the engine off.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. The same force acts on half the area. What happens to the pressure?**

- It is one half
- It is the same
- It doubles

Pressure is force divided by area.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. A force in pounds is divided by an area in square inches. What is the unit of the result?**

- psi
- MPa
- gpm

One psi is one pound on one square inch.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What does Pascal's law say about confined oil at rest?**

- The pressure is highest near the pump
- The pressure is the same everywhere
- The pressure acts only downward

The pressure is the same at every point and pushes at a right angle on every surface.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. About how many psi is 1 bar?**

- 1.45
- 14.5
- 145

One bar is 0.1 MPa, about 14.5 psi.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A thin hose carries oil to a large cylinder. What gives the cylinder its large force?**

- The size of the hose
- The area of the piston
- The length of the hose

Force is pressure multiplied by the piston area.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Calculate a pressure"
    === "US customary"

        A load of 12,000 lb rests on a piston with an area of 4 in². What is the oil pressure?

        **Answer:** \( p = 12{,}000 / 4 = 3{,}000 \) psi.

    === "SI (metric)"

        A load of 40 kN rests on a piston with an area of 2,500 mm². What is the oil pressure?

        **Answer:** \( p = 40{,}000 / 2{,}500 = 16 \) MPa (160 bar).

??? question "Practice 2: Calculate a force"
    === "US customary"

        Oil at 1,500 psi pushes on a piston with a diameter of 2 in. What force does the piston give?

        **Answer:** \( A = \pi \times 2^2 / 4 = 3.14 \) in². \( F = 1{,}500 \times 3.14 = 4{,}710 \) lb.

    === "SI (metric)"

        Oil at 10 MPa pushes on a piston with a diameter of 50 mm. What force does the piston give?

        **Answer:** \( A = \pi \times 50^2 / 4 = 1{,}963 \) mm². \( F = 10 \times 1{,}963 = 19{,}630 \) N = 19.6 kN.

??? question "Practice 3: Twice the diameter"
    A cylinder is replaced by one with twice the piston diameter. The load is the same. How does the oil pressure change?

    **Answer:** it falls to one quarter.

    **Why:** the area depends on the diameter squared. Twice the diameter gives four times the area, so the same force gives one quarter of the pressure.

??? question "Practice 4: Read the units"
    A gauge on an imported machine reads 180 bar. (a) What is this in MPa? (b) About what is it in psi?

    **Answer:** (a) 18 MPa. (b) about \( 180 \times 14.5 = 2{,}610 \) psi.

??? question "Practice 5: Explain"
    Two neighbors compare tractors. One says, "My tractor has higher pressure, so it must have a bigger pump." Use the ideas of this lesson and of Lesson 1.2 to explain what is wrong with this statement.

    **Answer:** the pump makes flow. The load sets the pressure, and the relief valve limits it. A higher pressure reading means a heavier load, a smaller cylinder or a higher relief valve setting. It does not show the size of the pump.

??? question "Practice 6: Safety"
    A raised header rests on its lift cylinders with the engine off. Why is it dangerous to loosen a hose fitting on one of those cylinders?

    **Answer:** the weight of the header keeps the oil in the cylinders and hoses under pressure. Oil can escape at high pressure and injure you, and the header can fall. Lower the header onto its stops and release the pressure first.

## Challenge problem

A cylinder must lift 9,000 lb (40 kN). The pressure must not be above 2,500 psi (17.5 MPa). Find the smallest piston area and the smallest piston diameter. Then choose a standard bore from 2, 2.5 and 3 in (50, 63 and 80 mm). Explain in one sentence why the hose size is not part of this calculation.

??? question "What a good answer includes"
    - US customary: A = F / p = 9,000 / 2,500 = 3.6 in². The diameter is 2.14 in, so choose the bore of 2.5 in.
    - SI: A = 40,000 N / 17.5 N/mm² = 2,286 mm². The diameter is 54 mm, so choose the bore of 63 mm.
    - The hose only carries the pressure. The force comes from the pressure on the piston area. The hose size matters for the speed of the oil, not for the force.


*[psi]: pounds per square inch
*[MPa]: megapascals
