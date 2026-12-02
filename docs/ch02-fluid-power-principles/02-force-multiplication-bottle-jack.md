# Lesson 2.2 Force Multiplication: The Bottle Jack

<p class="lesson-path">Chapter 2. Fluid Power Principles and Pascal's Law | Lesson 2.2 of 3</p>

**A practical question.** With one hand on the handle of a bottle jack, a person lifts the corner of a loaded wagon. The hand pushes with less force than it takes to lift a bag of feed. Where does the extra force come from, and what does the person give up to get it?

## What you will be able to do

After this lesson, you will be able to:

- Explain how two pistons of different size multiply a force.
- Calculate the output force and the travel of the large piston.
- Explain why the work that goes in equals the work that comes out, when losses are ignored.
- Name the parts of a bottle jack and trace the oil during a pump stroke, during holding and during lowering.

## Before you start

This lesson uses these ideas from Lesson 2.1:

- Pressure is force divided by area: \( p = F / A \).
- Pascal's law: pressure in confined oil at rest is the same everywhere.
- The area of a piston with diameter \( d \) is \( A = \pi d^2 / 4 \).

One new term is needed. A **check valve** lets oil pass in one direction only. A ball or a cone sits on a seat. Oil from one side lifts the ball and passes. Oil from the other side pushes the ball onto the seat and is stopped.

## Two pistons and one pressure

Join a small cylinder and a large cylinder with a passage, and fill them with oil. Push down on the small piston with a force \( F_1 \). The oil pressure is

\[
p = \frac{F_1}{A_1}
\]

Pascal's law says that the same pressure acts under the large piston. The large piston has more area, so it pushes up with more force:

\[
F_2 = p \times A_2 = F_1 \times \frac{A_2}{A_1}
\]

The force is multiplied by the ratio of the areas. If the large piston has ten times the area of the small one, it gives ten times the force.

<figure markdown>
![A small piston and a large piston in two cylinders that are joined by a passage full of oil. A small force moves the small piston a long distance. The large piston gives a large force and moves a short distance.](assets/two-pistons.svg)
<figcaption>Figure 2.2-1. Two pistons joined by oil. The pressure is the same under both pistons. Simplified drawing.</figcaption>
</figure>

## What you give up: distance

The extra force is not free. Oil compresses very little, so the volume of oil that leaves the small cylinder is the volume that enters the large cylinder:

\[
A_1 \times s_1 = A_2 \times s_2
\]

where \( s_1 \) is the travel of the small piston and \( s_2 \) is the travel of the large piston. So

\[
s_2 = s_1 \times \frac{A_1}{A_2}
\]

If the large piston has ten times the area, it moves one tenth as far. You gain force and you lose distance by the same ratio.

**Work** is force multiplied by distance. Multiply the two results and the area ratio cancels:

\[
F_2 \times s_2 = F_1 \times s_1
\]

The work that comes out equals the work that goes in. A hydraulic system does not create energy. It changes a small force over a long distance into a large force over a short distance, as a lever does. In a real system, friction makes the work that comes out a little less.

## The bottle jack

A single stroke of the small piston lifts the load only a short distance. A jack must repeat the stroke many times, and the load must not sink between strokes. Two check valves and a reservoir make this possible.

<p class="table-caption">Table 2.2-1. The parts of a bottle jack.</p>

| Part | What it does |
| --- | --- |
| Handle | A lever. It multiplies the hand force before the oil does |
| Pump plunger | The small piston. The handle moves it up and down |
| Reservoir | Holds the oil that is not under the ram |
| Suction check valve | Lets oil go from the reservoir to the pump chamber, and not back |
| Delivery check valve | Lets oil go from the pump chamber to the ram, and not back |
| Ram | The large piston. It lifts the load |
| Release valve | A screw that the operator opens to let the oil return to the reservoir, so that the load comes down |
| Overload valve | A small relief valve. It opens if the load is too heavy for the jack |

Compare this list with the seven basic parts in Lesson 1.2. A bottle jack has a reservoir, a pump, a relief valve, an actuator and passages in place of lines. The check valves and the release valve do the work of the directional control valve. A bottle jack is a complete hydraulic system that you can hold in one hand.

The jack multiplies force two times. First the handle multiplies the hand force, as any lever does. Then the two piston areas multiply it again.

The handle turns on a pivot. The hand pushes at a distance \( L \) from the pivot, and the plunger is joined to the handle at a much shorter distance \( a \) from the pivot. The **lever ratio** is

\[
\text{lever ratio} = \frac{L}{a}
\]

The force on the plunger is the hand force multiplied by the lever ratio. The hand also moves farther than the plunger by the same ratio. A longer handle gives a larger ratio: less hand force and more hand travel for each stroke.

### One pump cycle

- **Upstroke.** The plunger rises and makes room in the pump chamber. The pressure there falls below the pressure in the reservoir. Oil from the reservoir lifts the suction check valve and fills the chamber. The delivery check valve stays closed, so the oil under the ram cannot return.
- **Downstroke.** The plunger pushes on the oil. The suction check valve closes. When the pressure in the pump chamber reaches the pressure under the ram, the delivery check valve opens and the oil goes under the ram. The ram rises a short distance.
- **Hold.** Between strokes, and when you take your hand off the handle, the delivery check valve and the release valve are both closed. The oil under the ram is trapped, so the load stays up.
- **Lower.** The operator opens the release valve a little. The load pushes the oil back to the reservoir and the ram comes down.

## See it work

The drawing is a section view of a bottle jack. Predict first, then try each step.

<iframe class="interactive" src="interactive/bottle-jack.html" title="Bottle jack section view: buttons to pump once, pump automatically and open the release valve, sliders for the load, the ram diameter and the handle length, and a table that states the pressure, the hand force, the ram rise for each stroke and the number of strokes"></iframe>

[Open the animation in a new tab](interactive/bottle-jack.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Select **Pump once**. Watch the two check valves on the upstroke and on the downstroke. A green ball is an open valve.
3. Read the hand force and the ram rise for one stroke in the table.
4. Select **Auto pump** and count the strokes for a full lift. Compare with the table.
5. Stop pumping. Find what holds the load.
6. Select **Open release valve** and follow the oil.
7. Select **Reset**. Make the ram diameter larger and lift the same load. Compare the hand force and the number of strokes.
8. Return the ram diameter to its first value. Make the handle longer, then shorter. Compare the hand force and the hand travel for each stroke. Find what does not change.
9. Set the smallest ram diameter and the largest load. Read the message.

The table beside the drawing states the same results as text.

!!! example "Full simulation"
    The [hydraulic bottle jack simulator](https://alibulentkoc.github.io/hydraulic-bottle-jack/){target="_blank" rel="noopener"} is an interactive cross section of a complete jack. Pump the handle, open the release valve, and follow a full cycle: draw the oil in, pressurize it, lift, hold and return.

## Worked example: a bottle jack

=== "US customary"

    **Given:** the load is 4,000 lb. The ram diameter is 1.5 in. The pump plunger diameter is 0.5 in and its stroke is 1 in. The handle is 15 in long from the pivot to the hand, and the plunger is joined to it 1.5 in from the pivot.

    **Find:** (a) the oil pressure under the ram, (b) the hand force, (c) the ram rise for each stroke, and (d) the number of strokes to lift the load 4 in.

    **Step 1. Areas.**

    \[
    A_2 = \frac{\pi \times (1.5\ \text{in})^2}{4} = 1.767\ \text{in}^2 \qquad A_1 = \frac{\pi \times (0.5\ \text{in})^2}{4} = 0.1963\ \text{in}^2
    \]

    The ram has 9 times the area of the plunger.

    **Step 2. Pressure under the ram.** The load sets the pressure.

    \[
    p = \frac{F_2}{A_2} = \frac{4{,}000\ \text{lb}}{1.767\ \text{in}^2} = 2{,}264\ \text{psi}
    \]

    **Step 3. Force on the plunger.** On the downstroke, the same pressure acts on the plunger.

    \[
    F_1 = p \times A_1 = 2{,}264\ \frac{\text{lb}}{\text{in}^2} \times 0.1963\ \text{in}^2 = 444\ \text{lb}
    \]

    **Step 4. Lever ratio and hand force.**

    \[
    \text{lever ratio} = \frac{L}{a} = \frac{15\ \text{in}}{1.5\ \text{in}} = 10
    \]

    \[
    F_\text{hand} = \frac{444\ \text{lb}}{10} = 44.4\ \text{lb}
    \]

    The hand moves 10 times as far as the plunger: 10 in for each 1 in stroke.

    **Step 5. Ram rise for each stroke.**

    \[
    s_2 = s_1 \times \frac{A_1}{A_2} = 1\ \text{in} \times \frac{0.1963}{1.767} = 0.111\ \text{in}
    \]

    **Step 6. Number of strokes.**

    \[
    \frac{4\ \text{in}}{0.111\ \text{in for each stroke}} = 36\ \text{strokes}
    \]

    **What the answer means:** a hand force of about 44 lb lifts 4,000 lb. The force is multiplied by 90: 10 from the handle and 9 from the pistons. The cost is distance. The hand moves 10 in on each stroke, or 360 in in total, to lift the load 4 in. That is also a ratio of 90.

    **Check with work:** work in is \( 44.4\ \text{lb} \times 360\ \text{in} = 16{,}000\ \text{in} \cdot \text{lb} \). Work out is \( 4{,}000\ \text{lb} \times 4\ \text{in} = 16{,}000\ \text{in} \cdot \text{lb} \).

=== "SI (metric)"

    **Given:** the load is 20 kN, which is 20,000 N. The ram diameter is 40 mm. The pump plunger diameter is 12 mm and its stroke is 25 mm. The handle is 400 mm long from the pivot to the hand, and the plunger is joined to it 40 mm from the pivot.

    **Find:** (a) the oil pressure under the ram, (b) the hand force, (c) the ram rise for each stroke, and (d) the number of strokes to lift the load 100 mm.

    **Step 1. Areas.**

    \[
    A_2 = \frac{\pi \times (40\ \text{mm})^2}{4} = 1{,}257\ \text{mm}^2 \qquad A_1 = \frac{\pi \times (12\ \text{mm})^2}{4} = 113.1\ \text{mm}^2
    \]

    The ram has 11.1 times the area of the plunger.

    **Step 2. Pressure under the ram.** The load sets the pressure.

    \[
    p = \frac{F_2}{A_2} = \frac{20{,}000\ \text{N}}{1{,}257\ \text{mm}^2} = 15.9\ \frac{\text{N}}{\text{mm}^2} = 15.9\ \text{MPa}
    \]

    **Step 3. Force on the plunger.** On the downstroke, the same pressure acts on the plunger.

    \[
    F_1 = p \times A_1 = 15.9\ \frac{\text{N}}{\text{mm}^2} \times 113.1\ \text{mm}^2 = 1{,}800\ \text{N}
    \]

    **Step 4. Lever ratio and hand force.**

    \[
    \text{lever ratio} = \frac{L}{a} = \frac{400\ \text{mm}}{40\ \text{mm}} = 10
    \]

    \[
    F_\text{hand} = \frac{1{,}800\ \text{N}}{10} = 180\ \text{N}
    \]

    The hand moves 10 times as far as the plunger: 250 mm for each 25 mm stroke.

    **Step 5. Ram rise for each stroke.**

    \[
    s_2 = s_1 \times \frac{A_1}{A_2} = 25\ \text{mm} \times \frac{113.1}{1{,}257} = 2.25\ \text{mm}
    \]

    **Step 6. Number of strokes.**

    \[
    \frac{100\ \text{mm}}{2.25\ \text{mm for each stroke}} = 44.4, \text{ so 45 strokes}
    \]

    **What the answer means:** a hand force of 180 N lifts 20,000 N. That is about the force needed to hold an 18 kg mass. The force is multiplied by 111: 10 from the handle and 11.1 from the pistons. The cost is distance. The hand moves 250 mm on each stroke, or about 11.1 m in total, to lift the load 100 mm. That is also a ratio of 111.

    **Check with work:** work in is \( 180\ \text{N} \times 11.11\ \text{m} = 2{,}000\ \text{J} \). Work out is \( 20{,}000\ \text{N} \times 0.1\ \text{m} = 2{,}000\ \text{J} \). One joule (J) is one newton moved through one meter.

**Assumptions:** no friction and no leakage, and the weight of the ram is ignored. A real jack needs a little more hand force and a few more strokes.

## Check your understanding

??? question "Check your understanding 1: Where is the pressure highest?"
    During a downstroke, is the pressure higher under the small plunger or under the large ram?

    **Answer:** it is the same in both places. The delivery check valve is open, so the oil is connected, and Pascal's law applies.

    **A common wrong answer** is "under the ram, because the force is larger there." The force is larger because the area is larger. The pressure is the same.

??? question "Check your understanding 2: What holds the load?"
    You stop pumping and take your hand off the handle. The load stays up. What holds it?

    **Answer:** trapped oil. The delivery check valve and the release valve are closed, so the oil under the ram cannot leave.

    **Why it matters:** if a check valve or the release valve leaks, the load sinks slowly. This is one reason why a jack must not be the only support under a load.

??? question "Check your understanding 3: A larger ram"
    A jack with a larger ram needs less hand force for the same load. Name one disadvantage.

    **Answer:** each stroke lifts the load a shorter distance, so the lift takes more strokes and more time. The jack is also larger and heavier.

## On the farm

**Jacks and stands.** Bottle jacks lift wagons, implements and the corners of machines for tire and bearing work. A jack is a lifting tool. It is not a support.

!!! warning "Safety: do not work under a load that only a jack holds"
    A jack can sink if a valve leaks, and it can tip on soft or sloping ground. Lift on firm, level ground. Put the jack under a lifting point that the manual names. Then lower the machine onto stands or blocks that are rated for the load before you go under it. Do not lift more than the rated load of the jack.

**The same idea in other places.** Hydraulic brakes use a small master cylinder at the pedal and larger cylinders at the brakes. A hand pump on a shop press or on a cab tilt system works like a bottle jack. On an engine-driven system, the engine and the pump do the work of the hand and the plunger: a small flow at high pressure goes into a large cylinder and gives a large force.

## Common mistakes

- **Thinking that the force is gained for nothing.** The load moves a shorter distance by the same ratio.
- **Using the ratio of the diameters.** Use the ratio of the areas.
- **Leaving out the handle.** The lever multiplies the hand force before the pistons do.
- **Using a jack as a stand.** Trapped oil holds the load. Put stands under it.
- **Forgetting what the check valves do.** They let the plunger refill and keep the load from sinking.

## Key points

- Two pistons joined by oil have the same pressure. The larger piston gives the larger force: \( F_2 = F_1 \times A_2 / A_1 \).
- The larger piston moves a shorter distance: \( s_2 = s_1 \times A_1 / A_2 \).
- Work out equals work in, without losses. Force is gained and distance is lost by the same ratio.
- The handle is a lever. Its ratio is the handle length divided by the distance from the pivot to the plunger.
- A bottle jack adds a lever, two check valves, a reservoir and a release valve to the two pistons.
- The check valves let the plunger refill and keep the load from sinking between strokes.
- Trapped oil holds the load. Use stands or blocks under any load before you work under it.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. The large piston has 10 times the area of the small piston. How do the forces compare?**

- The large piston gives 10 times the force
- The forces are equal
- The large piston gives one tenth of the force

The pressure is the same on both pistons, and force is pressure multiplied by area.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. In the same jack, the small piston moves 1 in (25 mm). How far does the large piston move?**

- 10 times as far
- The same distance
- One tenth as far

The oil volume is the same, so the larger area moves a shorter distance.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What keeps the load from sinking between strokes of the handle?**

- The release valve
- A check valve
- The lever

The check valve to the ram closes when the plunger is lifted.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. The handle is made longer. What happens to the hand force for the same load?**

- It is smaller
- It is the same
- It is larger

A longer handle gives a larger lever ratio.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What must you do before you work under a load on a jack?**

- Pump the handle once more
- Put stands or blocks under the load
- Open the release valve

Only a mechanical support is safe.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Force from two pistons"
    === "US customary"

        A small piston has an area of 1 in². A large piston has an area of 10 in². A force of 50 lb pushes on the small piston. (a) What is the oil pressure? (b) What force does the large piston give?

        **Answer:** (a) \( p = 50 / 1 = 50 \) psi. (b) \( F_2 = 50 \times 10 = 500 \) lb.

    === "SI (metric)"

        A small piston has an area of 500 mm². A large piston has an area of 5,000 mm². A force of 200 N pushes on the small piston. (a) What is the oil pressure? (b) What force does the large piston give?

        **Answer:** (a) \( p = 200 / 500 = 0.4 \) MPa. (b) \( F_2 = 0.4 \times 5{,}000 = 2{,}000 \) N.

??? question "Practice 2: Distance"
    === "US customary"

        In Practice 1, the small piston moves down 5 in. How far does the large piston rise?

        **Answer:** \( s_2 = 5 \times 1 / 10 = 0.5 \) in.

    === "SI (metric)"

        In Practice 1, the small piston moves down 120 mm. How far does the large piston rise?

        **Answer:** \( s_2 = 120 \times 500 / 5{,}000 = 12 \) mm.

??? question "Practice 3: A larger jack"
    === "US customary"

        A jack has a 0.75 in plunger, a 3 in ram and a 12 to 1 handle. The load is 6,000 lb. Find (a) the area ratio, (b) the pressure, (c) the force on the plunger and (d) the hand force.

        **Answer:** (a) the diameter ratio is 4, so the area ratio is \( 4^2 = 16 \). (b) \( A_2 = 7.07 \) in², so \( p = 6{,}000 / 7.07 = 849 \) psi. (c) \( 6{,}000 / 16 = 375 \) lb. (d) \( 375 / 12 = 31.3 \) lb.

    === "SI (metric)"

        A jack has a 15 mm plunger, a 60 mm ram and a 12 to 1 handle. The load is 30 kN. Find (a) the area ratio, (b) the pressure, (c) the force on the plunger and (d) the hand force.

        **Answer:** (a) the diameter ratio is 4, so the area ratio is \( 4^2 = 16 \). (b) \( A_2 = 2{,}827 \) mm², so \( p = 30{,}000 / 2{,}827 = 10.6 \) MPa. (c) \( 30{,}000 / 16 = 1{,}875 \) N. (d) \( 1{,}875 / 12 = 156 \) N.

??? question "Practice 4: A longer handle"
    === "US customary"

        The jack in the worked example gets a handle that is 22.5 in long. The plunger is still 1.5 in from the pivot, and the load is still 4,000 lb. Find (a) the lever ratio, (b) the hand force and (c) the hand travel for each stroke. (d) Does the number of strokes change?

        **Answer:** (a) \( 22.5 / 1.5 = 15 \). (b) \( 444 / 15 = 29.6 \) lb. (c) \( 1 \times 15 = 15 \) in. (d) No. The plunger stroke and the piston areas are the same, so the ram rises 0.111 in for each stroke and the lift still takes 36 strokes.

    === "SI (metric)"

        The jack in the worked example gets a handle that is 600 mm long. The plunger is still 40 mm from the pivot, and the load is still 20 kN. Find (a) the lever ratio, (b) the hand force and (c) the hand travel for each stroke. (d) Does the number of strokes change?

        **Answer:** (a) \( 600 / 40 = 15 \). (b) \( 1{,}800 / 15 = 120 \) N. (c) \( 25 \times 15 = 375 \) mm. (d) No. The plunger stroke and the piston areas are the same, so the ram rises 2.25 mm for each stroke and the lift still takes 45 strokes.

??? question "Practice 5: Trace the oil"
    List the path of the oil during one upstroke and one downstroke of the handle.

    **Answer:** upstroke: reservoir, suction check valve, pump chamber. Downstroke: pump chamber, delivery check valve, chamber under the ram.

??? question "Practice 6: Find the fault"
    A jack lifts a load on each downstroke, but the load sinks again during each upstroke. The release valve is fully closed. Which part is the most likely cause?

    **Answer:** the delivery check valve. It does not seal, so oil returns from under the ram to the pump chamber when the plunger rises. Dirt on the seat is a common cause.

??? question "Practice 7: Explain"
    A classmate says that a jack "makes energy," because 44 lb in gives 4,000 lb out. Explain the mistake.

    **Answer:** force is not energy. Energy, or work, is force multiplied by distance. The hand moves 90 times as far as the load, so the work in equals the work out. With friction, the work out is a little less.

## Challenge problem

Design a bottle jack. It must lift 6,000 lb (27 kN) with a hand force of not more than 40 lb (180 N). The lever ratio of the handle is 10, and the plunger has a diameter of 0.5 in (12 mm). Find the pressure in the oil and the smallest ram diameter. Then state what the user gives up when the ram is made larger.

??? question "What a good answer includes"
    - The plunger force is the hand force multiplied by the lever ratio: 400 lb (1,800 N).
    - US customary: the plunger area is 0.196 in², so the pressure is about 2,040 psi. The ram area is 6,000 / 2,040 = 2.95 in², a diameter of about 1.94 in. Choose 2 in.
    - SI: the plunger area is 113 mm², so the pressure is about 15.9 MPa. The ram area is 27,000 / 15.9 = 1,700 mm², a diameter of about 46.5 mm. Choose 50 mm.
    - A larger ram rises less with each stroke, so the user needs more strokes for the same lift.


*[psi]: pounds per square inch
*[MPa]: megapascals
