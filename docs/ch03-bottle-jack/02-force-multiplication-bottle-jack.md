# Lesson 3.2 Force Multiplication: The Bottle Jack

<p class="lesson-path">Chapter 3. The Bottle Jack: Pressure, Force and Check Valves | Lesson 3.2 of 3</p>

A person lifts the corner of a loaded wagon with one hand on the handle of a bottle jack. Lesson 3.1 explained why the forces on the plunger and on the ram differ. This lesson calculates how large the difference is, and what the operator gives in exchange for it.

The question for this lesson: if the jack multiplies the force of the hand approximately 90 times, what does the operator give in exchange?

After this lesson, you will be able to:

- Derive the force ratio and the travel ratio of two pistons of different area that are connected by oil.
- Show that the work at the output equals the work at the input when losses are neglected.
- Calculate the hand force, the rise of the ram in each stroke and the number of strokes of a bottle jack.
- Name the components of a bottle jack, identify each one in the circuit diagram, and trace the oil during the upstroke, the downstroke, holding and lowering.

The lesson builds on Lesson 3.1: the oil pressure is the force divided by the area, \( p = F / A \); the pressure in confined oil at rest is the same at every point (Pascal's law); and a piston of diameter \( d \) has the cross-sectional area \( A = \pi d^2 / 4 \).

## The jack and its circuit

Operate the jack first, with one question in mind: what must each component do so that the load rises a little with each stroke and does not descend between strokes? The animation shows the jack two times: as a section view at the left, and as a circuit with ISO 1219-1 symbols at the right. The two drawings move together.

<iframe class="interactive" src="interactive/bottle-jack.html" title="Bottle jack: buttons to pump once, pump automatically and open the release valve, sliders for the load, the ram diameter, the handle length, the pump plunger diameter, the pump plunger stroke and the distance from the handle pivot to the plunger pin, a section view of the jack, the circuit of the same jack with ISO symbols that moves with it, and a table that states the pressure, the hand force, the ram rise for each stroke and the number of strokes"></iframe>

[Open the animation in a new tab](interactive/bottle-jack.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Pump once**. Observe the two check valves during the upstroke and during the downstroke, in the section view and in the circuit. A green ball indicates an open valve.
3. Stop and determine what holds the load. Find the same oil in the circuit.
4. Select **Open release valve** and follow the oil in both drawings.

Figure 3.2-1 repeats the circuit as a still drawing, with a name on each symbol. Each component of the section view has one symbol.

<figure markdown>
![Circuit of a bottle jack with ISO symbols. From left to right: the reservoir, the suction check valve, the pump plunger with its handle, the delivery check valve, the ram with the load, the release valve and the overload relief valve. The release valve and the overload relief valve each connect the line under the ram to the reservoir.](assets/jack-circuit.svg)
<figcaption>Figure 3.2-1. The circuit of a bottle jack with ISO 1219-1 symbols (simplified). <a href="assets/jack-circuit.svg" target="_blank" rel="noopener">Open the drawing larger</a>.</figcaption>
</figure>

<p class="table-caption">Table 3.2-1. The components of a bottle jack, their symbols and their functions.</p>

| Component | Symbol in Figure 3.2-1 | Function |
| --- | --- | --- |
| Handle | A lever on a fixed pivot | Multiplies the hand force before the oil does |
| Pump plunger | A small cylinder with one port | The small piston. The handle moves it up and down, and it displaces a small volume of oil in each stroke |
| Reservoir | An open rectangle | Holds the oil that is not under the ram |
| Suction check valve | A ball on a seat, in the line from the reservoir | Admits oil from the reservoir to the pump chamber and blocks the return |
| Delivery check valve | A ball on a seat, in the line to the ram | Admits oil from the pump chamber to the ram and blocks the return |
| Ram | A large cylinder with one port | The large piston. It lifts the load |
| Release valve | Two arcs beside the line (an orifice), with a diagonal arrow (adjustable) | A valve that the operator opens to return the oil to the reservoir, so that the load descends |
| Overload relief valve | A square with an offset arrow and a spring | A small spring-loaded valve in the base of the jack, between the passage under the ram and the reservoir. The manufacturer sets it. It opens if the load exceeds the capacity of the jack |

A **check valve** permits flow in one direction only. A ball or a cone rests on a seat. Oil from the inlet side lifts the ball and passes, and oil from the other side presses the ball onto the seat and is blocked. In the symbol, the point of the V is at the inlet. Lesson 3.3 examines check valves in detail.

A common jack of this kind is a welded bottle jack with a rated capacity of 2 tons (4,000 lb, about 18 kN). Its published data give a lifting range from 6-7/8 in to 13-1/4 in (about 175 mm to 337 mm), which includes an extension screw at the top of the ram that the operator turns by hand to take up the distance to the load before pumping. The jack has a built-in bypass and overload valve. The overload function limits the pressure, as the overload relief valve in Figure 3.2-1 does. The bypass function returns the oil to the reservoir when the ram reaches the end of its travel, so that more pumping cannot force the ram out of the jack. The load of 4,000 lb in the animation is the rated capacity of such a jack.

The jack therefore contains every function of the path of power in Lesson 1.1. The hand is the prime mover, the plunger with its two check valves is the pump, the passages are the lines, the release valve directs the oil back to the reservoir, and the ram is the actuator. A bottle jack is a complete hydraulic system that one person can carry.

## Two pistons at one pressure

Consider the plunger and the ram during a downstroke, when the delivery check valve is open and oil connects them. A force \( F_1 \) acts on the plunger, which has the cross-sectional area \( A_1 \). The oil pressure is

\[
p = \frac{F_1}{A_1}
\]

By Pascal's law, the same pressure acts under the ram, which has the larger area \( A_2 \). The force of the ram is

\[
F_2 = p \times A_2 = F_1 \times \frac{A_2}{A_1}
\]

The force is multiplied by the ratio of the two piston areas. A ram with ten times the area of the plunger produces ten times the force. Because the area depends on the square of the diameter, this requires a ram diameter of only about 3.2 times the plunger diameter.

<figure markdown>
![A small piston and a large piston in two cylinders that are joined by a passage full of oil. A small force moves the small piston a long distance. The large piston gives a large force and moves a short distance.](assets/two-pistons.svg)
<figcaption>Figure 3.2-2. Two pistons connected by oil. The pressure is the same under both pistons. Simplified drawing.</figcaption>
</figure>

## The exchange: force for distance

The larger force is obtained at the expense of distance. Oil is nearly incompressible, so the volume that the plunger displaces is the volume that enters under the ram:

\[
A_1 \times s_1 = A_2 \times s_2
\]

where \( s_1 \) is the travel of the plunger and \( s_2 \) is the travel of the ram. The travel of the ram is therefore

\[
s_2 = s_1 \times \frac{A_1}{A_2}
\]

A ram with ten times the area moves one tenth of the distance. The force increases and the travel decreases by the same ratio.

**Work** is the product of a force and the distance through which it acts. When the two results are multiplied, the area ratio cancels:

\[
F_2 \times s_2 = F_1 \times s_1
\]

The work at the ram equals the work at the plunger. A hydraulic system does not create energy. It converts a small force that acts through a long distance into a large force that acts through a short distance, as a lever does. In a real jack, seal friction and leakage make the work at the ram slightly less than the work at the handle.

## The handle: a second multiplication

The jack multiplies the force two times: first with the handle, which is a lever, and then with the two piston areas.

The handle turns on a pivot. The hand acts at a distance \( L \) from the pivot, and the plunger is connected to the handle at a much shorter distance \( a \) from the pivot. The **lever ratio** is

\[
\text{lever ratio} = \frac{L}{a}
\]

The force on the plunger is the hand force times the lever ratio, and the hand travels farther than the plunger by the same ratio. A longer handle gives a larger lever ratio: a smaller hand force and a longer hand travel in each stroke.

## One pump cycle

A single stroke of the plunger raises the load only a short distance, so the jack must repeat the stroke many times, and the load must not descend between strokes. The two check valves and the reservoir make this possible. Follow each phase in the animation and in Figure 3.2-1.

1. Upstroke. The plunger rises and the volume of the pump chamber increases, so the pressure in the chamber falls below the pressure in the reservoir. Oil from the reservoir opens the suction check valve and fills the chamber. The delivery check valve remains closed, because the pressure under the ram is higher than the pressure in the chamber, and the oil under the ram cannot return.
2. Downstroke. The plunger pressurizes the oil in the chamber, and the suction check valve closes. When the chamber pressure reaches the pressure under the ram, the delivery check valve opens and the oil flows under the ram. The ram rises a short distance.
3. Hold. Between strokes, and when the handle is released, the delivery check valve and the release valve are both closed. The oil under the ram is trapped, and it supports the load.
4. Lower. The operator opens the release valve slightly. The load forces the oil back to the reservoir, and the ram descends at a rate that the opening of the valve controls.

Return to the animation and complete the investigation.

1. Read the hand force and the rise of the ram for one stroke in the table.
2. Select **Auto pump** and count the strokes for a full lift. Compare the count with the table.
3. Select **Reset**. Increase the ram diameter and lift the same load. Compare the hand force and the number of strokes with the earlier values, and explain the change with the area ratio.
4. Return the ram diameter to its first value. Lengthen the handle and then shorten it. Compare the hand force and the hand travel for each stroke, and determine which quantity does not change.
5. Set the smallest ram diameter and the largest load. Read the message, and identify the component in Figure 3.2-1 that protects the jack in this case.

!!! example "Full simulation"
    The [hydraulic bottle jack simulator](https://alibulentkoc.github.io/hydraulic-bottle-jack/simulator/hydraulic-bottle-jack.html){target="_blank" rel="noopener"} is an interactive cross section of a complete jack. Pump the handle, open the release valve, and follow a full cycle: draw the oil in, pressurize it, lift, hold and return.

    The [3D model of the jack](https://alibulentkoc.github.io/hydraulic-bottle-jack/simulator/bottle-jack-3d.html){target="_blank" rel="noopener"} shows the 43 parts of a jack. Take it apart in 17 steps, and put it together again.

## Worked example: a bottle jack

=== "US customary"

    Given: the load is 4,000 lb. The ram diameter is 1.5 in. The pump plunger diameter is 0.5 in and its stroke is 1 in. The handle is 15 in long from the pivot to the hand, and the plunger is joined to it 1.5 in from the pivot.

    Find: (a) the oil pressure under the ram, (b) the hand force, (c) the ram rise for each stroke, and (d) the number of strokes to lift the load 4 in.

    Step 1: Areas.

    \[
    A_2 = \frac{\pi \times (1.5\ \text{in})^2}{4} = 1.767\ \text{in}^2 \qquad A_1 = \frac{\pi \times (0.5\ \text{in})^2}{4} = 0.1963\ \text{in}^2
    \]

    The ram has 9 times the area of the plunger.

    Step 2: Pressure under the ram. The oil pressure under the ram is the load divided by the cross-sectional area of the ram.

    \[
    p = \frac{F_2}{A_2} = \frac{4{,}000\ \text{lb}}{1.767\ \text{in}^2} = 2{,}264\ \text{psi}
    \]

    Step 3: Force on the plunger. During the downstroke the delivery check valve is open, so the same pressure acts on the plunger. The force on the plunger is this pressure times the cross-sectional area of the plunger.

    \[
    F_1 = p \times A_1 = 2{,}264\ \frac{\text{lb}}{\text{in}^2} \times 0.1963\ \text{in}^2 = 444\ \text{lb}
    \]

    Step 4: Lever ratio and hand force.

    \[
    \text{lever ratio} = \frac{L}{a} = \frac{15\ \text{in}}{1.5\ \text{in}} = 10
    \]

    \[
    F_\text{hand} = \frac{444\ \text{lb}}{10} = 44.4\ \text{lb}
    \]

    The hand moves 10 times as far as the plunger: 10 in for each 1 in stroke.

    Step 5: Ram rise for each stroke.

    \[
    s_2 = s_1 \times \frac{A_1}{A_2} = 1\ \text{in} \times \frac{0.1963}{1.767} = 0.111\ \text{in}
    \]

    Step 6: Number of strokes.

    \[
    \frac{4\ \text{in}}{0.111\ \text{in for each stroke}} = 36\ \text{strokes}
    \]

    Interpretation: a hand force of about 44 lb lifts 4,000 lb. The force is multiplied by 90: 10 from the handle and 9 from the pistons. The price is distance. The hand moves 10 in on each stroke, or 360 in in total, to lift the load 4 in. That is also a ratio of 90.

    Check with the work: the work at the handle is \( 44.4\ \text{lb} \times 360\ \text{in} = 16{,}000\ \text{in} \cdot \text{lb} \). The work at the ram is \( 4{,}000\ \text{lb} \times 4\ \text{in} = 16{,}000\ \text{in} \cdot \text{lb} \).

=== "SI (metric)"

    Given: the load is 20 kN, which is 20,000 N. The ram diameter is 40 mm. The pump plunger diameter is 12 mm and its stroke is 25 mm. The handle is 400 mm long from the pivot to the hand, and the plunger is joined to it 40 mm from the pivot.

    Find: (a) the oil pressure under the ram, (b) the hand force, (c) the ram rise for each stroke, and (d) the number of strokes to lift the load 100 mm.

    Step 1: Areas.

    \[
    A_2 = \frac{\pi \times (40\ \text{mm})^2}{4} = 1{,}257\ \text{mm}^2 \qquad A_1 = \frac{\pi \times (12\ \text{mm})^2}{4} = 113.1\ \text{mm}^2
    \]

    The ram has 11.1 times the area of the plunger.

    Step 2: Pressure under the ram. The oil pressure under the ram is the load divided by the cross-sectional area of the ram.

    \[
    p = \frac{F_2}{A_2} = \frac{20{,}000\ \text{N}}{1{,}257\ \text{mm}^2} = 15.9\ \frac{\text{N}}{\text{mm}^2} = 15.9\ \text{MPa}
    \]

    Step 3: Force on the plunger. During the downstroke the delivery check valve is open, so the same pressure acts on the plunger. The force on the plunger is this pressure times the cross-sectional area of the plunger.

    \[
    F_1 = p \times A_1 = 15.9\ \frac{\text{N}}{\text{mm}^2} \times 113.1\ \text{mm}^2 = 1{,}800\ \text{N}
    \]

    Step 4: Lever ratio and hand force.

    \[
    \text{lever ratio} = \frac{L}{a} = \frac{400\ \text{mm}}{40\ \text{mm}} = 10
    \]

    \[
    F_\text{hand} = \frac{1{,}800\ \text{N}}{10} = 180\ \text{N}
    \]

    The hand moves 10 times as far as the plunger: 250 mm for each 25 mm stroke.

    Step 5: Ram rise for each stroke.

    \[
    s_2 = s_1 \times \frac{A_1}{A_2} = 25\ \text{mm} \times \frac{113.1}{1{,}257} = 2.25\ \text{mm}
    \]

    Step 6: Number of strokes.

    \[
    \frac{100\ \text{mm}}{2.25\ \text{mm for each stroke}} = 44.4, \text{ so 45 strokes}
    \]

    Interpretation: a hand force of 180 N lifts 20,000 N. That is about the force needed to hold an 18 kg mass. The force is multiplied by 111: 10 from the handle and 11.1 from the pistons. The price is distance. The hand moves 250 mm on each stroke, or about 11.1 m in total, to lift the load 100 mm. That is also a ratio of 111.

    Check with the work: the work at the handle is \( 180\ \text{N} \times 11.11\ \text{m} = 2{,}000\ \text{J} \). The work at the ram is \( 20{,}000\ \text{N} \times 0.1\ \text{m} = 2{,}000\ \text{J} \). One joule (J) is one newton moved through one meter.

The calculation assumes no friction and no leakage, and it neglects the weight of the ram. A real jack requires a slightly larger hand force and a few more strokes.

## Check your understanding

Check your understanding 1: Where is the pressure highest?
{ .q-title }

During a downstroke, is the pressure higher under the small plunger or under the large ram?

??? question answer "Answer"
    It is the same at both. The delivery check valve is open, so the oil is connected, and Pascal's law applies.

    A common incorrect answer is "under the ram, because the force is larger there." The force is larger because the area is larger. The pressure is the same.

Check your understanding 2: What holds the load?
{ .q-title }

The operator stops pumping and releases the handle, and the load stays raised. What supports it?

??? question answer "Answer"
    Trapped oil. The delivery check valve and the release valve are closed, so the oil under the ram cannot leave.

    If a check valve or the release valve leaks, the load drifts down slowly. This is one reason that a jack must never be the only support under a load.

Check your understanding 3: A larger ram
{ .q-title }

A jack with a larger ram requires a smaller hand force for the same load. State one disadvantage.

??? question answer "Answer"
    Each stroke raises the load through a shorter distance, so the lift requires more strokes and more time. The jack is also larger and heavier.

## The same principle in other machines

A bottle jack is a lifting tool. It is not a support.

!!! warning "Safety: do not work under a load that only a jack supports"
    The load on a jack can drift down if a valve leaks, and it can tip on soft or sloping ground. Lift on firm, level ground, and place the jack under a lifting point that the manual specifies. Then lower the machine onto stands or blocks that are rated for the load before anyone goes under it. Do not exceed the rated load of the jack.

The two-piston principle appears in many other systems. Hydraulic brakes have a small master cylinder at the pedal and larger cylinders at the wheels. A shop press and the cab tilt system of a truck have a hand pump that works as the plunger of a jack does. In a system with an engine or an electric motor, the prime mover and the pump replace the hand and the plunger: a small flow of oil at high pressure enters a large cylinder and produces a large force. Chapter 4 makes this step with the shop press.

## The question, answered

The operator gives distance. In the worked example, a hand force of 44.4 lb lifts 4,000 lb, which is a ratio of 90. For this, the hand moves 10 in during each stroke, and the load rises 0.111 in. The lift of 4 in requires 36 strokes, so the hand travels 360 in, which is 30 ft, to raise the load 4 in. The work is the same on both sides, apart from losses: a small force over a long distance at the handle, and a large force over a short distance at the ram. No hydraulic machine multiplies work.

## What to remember

- Two pistons that are connected by oil are at the same pressure. The force of the larger piston is the force on the smaller piston times the ratio of the areas: \( F_2 = F_1 \times A_2 / A_1 \). Use the ratio of the areas, not the ratio of the diameters.
- The larger piston travels a shorter distance, by the same ratio: \( s_2 = s_1 \times A_1 / A_2 \).
- Without losses, the work at the output equals the work at the input. Force is gained and distance is given up in the same ratio.
- The handle is a lever. Its ratio is the distance from the pivot to the hand divided by the distance from the pivot to the plunger, and it multiplies the force before the pistons do.
- The suction check valve lets the pump chamber refill. The delivery check valve prevents the load from descending between strokes.
- Trapped oil supports the load. Place stands or blocks under any load before anyone works under it.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. The diameter of the ram is 4 times the diameter of the pump plunger. What is the ratio of the force on the ram to the force on the plunger?**

- 4
- 8
- 16

The force ratio is the ratio of the areas, and the area depends on the square of the diameter: 4 squared is 16.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. In the same jack, the plunger moves down 1 in (25 mm). How far does the ram rise?**

- 1/16 in (1.6 mm)
- 1/4 in (6.3 mm)
- 1 in (25 mm)

The plunger displaces a volume of oil equal to its area multiplied by its stroke. The same volume under an area that is 16 times as large raises the ram one sixteenth as far.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Losses are neglected. How does the work that the ram does on the load compare with the work that the hand does on the handle?**

- It is larger, by the force ratio
- It is equal
- It is smaller, by the force ratio

Force is gained and distance is given up in the same ratio, so the product of force and distance does not change.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The handle is replaced by one that is twice as long. The pivot, the plunger and the ram are the same. What happens to the number of strokes for a lift?**

- It is one half
- It is the same
- It doubles

The number of strokes depends on the plunger stroke and on the two piston areas. A longer handle reduces the hand force and increases the hand travel for each stroke.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. During the upstroke of the handle, what is the state of the two check valves?**

- The suction check valve is open and the delivery check valve is closed
- The suction check valve is closed and the delivery check valve is open
- Both check valves are open

The pump chamber fills from the reservoir through the suction check valve. The pressure under the ram keeps the delivery check valve closed, so the load is held.
{: .why }
</div>

## Practice questions

Practice 1: Force from two pistons
{ .q-title }

=== "US customary"

    A small piston has a diameter of 0.5 in, and a large piston has a diameter of 2 in. Oil connects them. A force of 60 lb acts on the small piston. Calculate (a) the oil pressure and (b) the force on the large piston.

    ??? question answer "Answer"
        (a) \( A_1 = \pi \times 0.5^2 / 4 = 0.196 \) in², and \( p = 60 / 0.196 = 306 \) psi. (b) \( A_2 = 3.14 \) in², and \( F_2 = 306 \times 3.14 = 960 \) lb. The ratio of the areas is 16.

=== "SI (metric)"

    A small piston has a diameter of 15 mm, and a large piston has a diameter of 60 mm. Oil connects them. A force of 300 N acts on the small piston. Calculate (a) the oil pressure and (b) the force on the large piston.

    ??? question answer "Answer"
        (a) \( A_1 = \pi \times 15^2 / 4 = 177 \) mm², and \( p = 300 / 177 = 1.70 \) MPa. (b) \( A_2 = 2{,}827 \) mm², and \( F_2 = 1.70 \times 2{,}827 = 4{,}800 \) N. The ratio of the areas is 16.

Practice 2: Travel and work
{ .q-title }

=== "US customary"

    In Practice 1, the small piston moves down 4 in. Calculate (a) the rise of the large piston, (b) the work at the input and (c) the work at the output.

    ??? question answer "Answer"
        (a) \( s_2 = 4 / 16 = 0.25 \) in. (b) \( 60 \times 4 = 240\ \text{in} \cdot \text{lb} \). (c) \( 960 \times 0.25 = 240\ \text{in} \cdot \text{lb} \). The two values are equal, because losses are neglected.

=== "SI (metric)"

    In Practice 1, the small piston moves down 100 mm. Calculate (a) the rise of the large piston, (b) the work at the input and (c) the work at the output.

    ??? question answer "Answer"
        (a) \( s_2 = 100 / 16 = 6.25 \) mm. (b) \( 300\ \text{N} \times 0.1\ \text{m} = 30 \) J. (c) \( 4{,}800\ \text{N} \times 0.00625\ \text{m} = 30 \) J. The two values are equal, because losses are neglected.

Practice 3: A larger jack
{ .q-title }

=== "US customary"

    A jack has a 0.75 in plunger, a 3 in ram and a 12 to 1 handle. The load is 6,000 lb. Find (a) the area ratio, (b) the pressure, (c) the force on the plunger and (d) the hand force.

    ??? question answer "Answer"
        (a) the diameter ratio is 4, so the area ratio is \( 4^2 = 16 \). (b) \( A_2 = 7.07 \) in², so \( p = 6{,}000 / 7.07 = 849 \) psi. (c) \( 6{,}000 / 16 = 375 \) lb. (d) \( 375 / 12 = 31.3 \) lb.

=== "SI (metric)"

    A jack has a 15 mm plunger, a 60 mm ram and a 12 to 1 handle. The load is 30 kN. Find (a) the area ratio, (b) the pressure, (c) the force on the plunger and (d) the hand force.

    ??? question answer "Answer"
        (a) the diameter ratio is 4, so the area ratio is \( 4^2 = 16 \). (b) \( A_2 = 2{,}827 \) mm², so \( p = 30{,}000 / 2{,}827 = 10.6 \) MPa. (c) \( 30{,}000 / 16 = 1{,}875 \) N. (d) \( 1{,}875 / 12 = 156 \) N.

Practice 4: A longer handle
{ .q-title }

=== "US customary"

    The jack in the worked example gets a handle that is 22.5 in long. The plunger is still 1.5 in from the pivot, and the load is still 4,000 lb. Find (a) the lever ratio, (b) the hand force and (c) the hand travel for each stroke. (d) Does the number of strokes change?

    ??? question answer "Answer"
        (a) \( 22.5 / 1.5 = 15 \). (b) \( 444 / 15 = 29.6 \) lb. (c) \( 1 \times 15 = 15 \) in. (d) No. The plunger stroke and the piston areas are the same, so the ram rises 0.111 in for each stroke and the lift still takes 36 strokes.

=== "SI (metric)"

    The jack in the worked example gets a handle that is 600 mm long. The plunger is still 40 mm from the pivot, and the load is still 20 kN. Find (a) the lever ratio, (b) the hand force and (c) the hand travel for each stroke. (d) Does the number of strokes change?

    ??? question answer "Answer"
        (a) \( 600 / 40 = 15 \). (b) \( 1{,}800 / 15 = 120 \) N. (c) \( 25 \times 15 = 375 \) mm. (d) No. The plunger stroke and the piston areas are the same, so the ram rises 2.25 mm for each stroke and the lift still takes 45 strokes.

Practice 5: Trace the oil
{ .q-title }

List the path of the oil during one upstroke and one downstroke of the handle.

??? question answer "Answer"
    Upstroke: reservoir, suction check valve, pump chamber. Downstroke: pump chamber, delivery check valve, chamber under the ram.

Practice 6: Find the fault
{ .q-title }

A jack lifts a load on each downstroke, but the load descends again during each upstroke. The release valve is fully closed. Which part is the most likely cause?

??? question answer "Answer"
    The delivery check valve. It does not seal, so oil returns from under the ram to the pump chamber when the plunger rises. Dirt on the seat is a common cause.

Practice 7: Explain
{ .q-title }

A classmate says that a jack "makes energy," because 44 lb in gives 4,000 lb out. Explain the mistake.

??? question answer "Answer"
    Force is not energy. Energy, or work, is force multiplied by distance. The hand moves 90 times as far as the load, so the work in equals the work out. With friction, the work out is a little less.

## Challenge problem

Design a bottle jack. It must lift 6,000 lb (27 kN) with a hand force of not more than 40 lb (180 N). The lever ratio of the handle is 10, and the plunger has a diameter of 0.5 in (12 mm). Find the pressure in the oil and the smallest ram diameter. Then state what the user gives up when the ram is made larger.

??? question "What a good answer includes"
    - The plunger force is the hand force multiplied by the lever ratio: 400 lb (1,800 N).
    - US customary: the plunger area is 0.196 in², so the pressure is about 2,040 psi. The ram area is 6,000 / 2,040 = 2.95 in², a diameter of about 1.94 in. Choose 2 in.
    - SI: the plunger area is 113 mm², so the pressure is about 15.9 MPa. The ram area is 27,000 / 15.9 = 1,700 mm², a diameter of about 46.5 mm. Choose 50 mm.
    - A larger ram rises less with each stroke, so the user needs more strokes for the same lift.


*[psi]: pounds per square inch
*[MPa]: megapascals
