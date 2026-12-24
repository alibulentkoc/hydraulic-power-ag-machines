# Lesson 17.3 Folding the Boom: Cylinders in Sequence and in Synchronism

<p class="lesson-path">Chapter 17. The Sprayer Boom: Proportional Valves and Sensors | Lesson 17.3 of 3</p>

A boom of 100 ft (30 m) does not pass through a gate or along a road. For transport, each wing folds twice: the outer section folds back onto the inner section, and the inner section then swings forward beside the sprayer. The operator presses one switch. Four cylinders must then move in the correct order, and the two wings must move together. If an inner section moves first, the wing swings forward at its full length, and its tip strikes the ground or the cab. If one wing folds before the other, the whole weight of the boom is on one side of the sprayer.

The question for this lesson: how does one valve move four cylinders in a fixed order, with the left wing and the right wing together?

After this lesson, you will be able to:

- Explain why cylinders that are connected in parallel move in the order of their loads.
- Explain how a sequence valve determines the order of two cylinders, and select its setting.
- Explain the function of the check valve in parallel with a sequence valve.
- Explain how a flow divider and combiner holds two cylinders in synchronism.
- Calculate the areas of two cylinders in series for equal travel, and the pressure that they require.
- Calculate the time of a fold from the volumes of the cylinders and the flow rate of the pump.

The lesson builds on earlier lessons: a check valve passes oil in one direction (Lesson 3.3); the sequence valve, which is normally closed and opens at a set pressure at its inlet (Lessons 8.1 and 8.3); the areas, the force and the velocity of a cylinder (Lesson 10.2); the flow divider and combiner (Lesson 16.2); and actuators in parallel and in series (Lesson 16.3).

## Fold the boom

The animation shows the sprayer from above and the fold circuit of the left wing. The circuit of the right wing is the same. The two parts move together.

<iframe class="interactive" src="interactive/boom-fold.html" title="The fold of a sprayer boom: a selection between a flow divider and a tee between the wings, a selection between installed and removed sequence valves, sliders for the load of the outer sections and for a wind load on the right wing, and a Fold button. Left: the sprayer from above, with two wings that each have an inner section and an outer section. Right: the circuit with the pump, the directional control valve, the flow divider or tee, the outer fold cylinder, and the inner fold cylinder behind a sequence valve with a check valve in parallel. A table states the condition of each wing, the pressure at the pump, the flow rate to each wing and the time"></iframe>

[Open the animation in a new tab](interactive/boom-fold.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the values after **Reset**, select **Fold**. Observe the order of the sections, the pressure in the line to the left wing and the sequence valve. Record the pressure while the outer sections move and while the inner sections move.
3. Select **Removed** for the sequence valves, and select **Fold**. State the order. Then increase the load of the outer sections above the load of the inner sections, and fold again.
4. Select **Installed**. Increase the load of the outer sections in steps, and fold after each step. Find the load above which the order is wrong although the sequence valves are installed.
5. Select **Reset**. Select **Tee**, add a wind load on the right wing, and select **Fold**. Record the flow rate to each wing during the fold.
6. Repeat step 5 with the **Flow divider**. Compare the motion of the wings, the pressure at the pump and the time of the fold.

## Cylinders in parallel move in the order of their loads

The simplest circuit connects the cap ends of all four fold cylinders to one line of the DCV. The cylinders are then in parallel, and the rule of Lesson 16.3 applies: the pressure is common, and the oil flows first to the cylinder that requires the lowest pressure. That cylinder completes its stroke. The pressure then increases to the value of the next cylinder.

The order of the motions is therefore the order of the loads. It is not determined by the designer. The load of a boom section changes with the slope of the ground, with the wind, with the friction of a dry pivot and with the liquid in the lines of the boom. A circuit in parallel folds the boom in one order on Monday and in another order on Tuesday.

Two separate tasks follow. The order of the sections of one wing is a task for sequence valves. The equal motion of the two wings is a task for a flow divider, or for cylinders in series.

## The order: a sequence valve

A **sequence valve** is a normally closed pressure control valve in the line to the cylinder that must move second (Lesson 8.1). It senses the pressure at its inlet, and it opens when this pressure reaches its setting.

In each wing, the outer fold cylinder is connected directly to the line from the DCV. The inner fold cylinder is connected through a sequence valve.

- While the outer section folds, the pressure in the line is the pressure that its load requires. This is below the setting, so the sequence valve is closed, and the inner cylinder cannot move.
- When the outer cylinder reaches the end of its stroke, the oil has no path. The pressure increases.
- At the setting, the sequence valve opens. The oil flows to the inner cylinder, and the inner section swings forward.

The setting must be above the largest pressure that the first motion can require, with a margin, and below the pressure setting of the pump. Step 4 of the animation shows the result of a setting that is too low for the load: the valve opens while the outer section still moves.

A sequence valve has a cost. While the inner cylinder moves, the valve holds the pressure at its inlet at its setting, also if the inner cylinder requires less. The difference becomes heat in the valve. For a fold, which lasts some seconds a few times each day, this is acceptable.

Two details complete the circuit.

- The **check valve** in parallel with the sequence valve is for the opposite direction. During the unfold, the oil leaves the cap end of the inner cylinder. The sequence valve does not pass oil in this direction, and the check valve gives it a free path.
- The unfold requires the opposite order: the inner section swings out first, and the outer section then unfolds. A second sequence valve, in the rod end line of the outer cylinder, produces this order. The animation shows the fold only.

A sequence valve senses a pressure and not a position. It opens when the pressure reaches its setting, whatever the cause. If an obstacle stops the outer section in the middle of its stroke, the pressure increases, the valve opens, and the inner section moves (Lesson 8.1). Many sprayers therefore confirm the position with a sensor or a switch at the end of each motion, and a controller starts the next motion with a separate solenoid valve.

## The synchronism: a flow divider and combiner

The left wing and the right wing have the same cylinders and nearly the same loads. On a tee, the small difference decides: the wing with the smaller load moves, and the other wing waits. Step 5 of the animation shows this.

A **flow divider and combiner** between the DCV and the two wings forces one half of the flow rate to each wing (Lesson 16.2). Equal cylinders then move at equal velocities, with unequal loads. In the opposite direction, the valve combines the two return flows at equal rates, so the wings also unfold together.

Three properties limit this solution.

- With a spool, the pump produces the pressure of the wing with the larger load, and the valve throttles the flow of the other wing. The difference becomes heat (Lesson 16.3).
- No flow divider is exact. An error of a few percent in each stroke is typical. The two wings therefore do not reach their ends at exactly the same moment. Most flow dividers pass a small flow at the end of the stroke, so that the second cylinder completes its travel. The cylinders are synchronized again at each end of the stroke.
- A gear flow divider can produce a pressure above the pressure at its inlet, so each of its outlets requires a relief valve (Lesson 16.2).

## Cylinders in series

A second method uses no valve. The rod end of cylinder 1 is connected to the cap end of cylinder 2. The oil that the piston of cylinder 1 displaces moves the piston of cylinder 2.

<figure markdown>
![Two double-acting cylinders. The line from the directional control valve enters the cap end of cylinder 1. A line connects the rod end of cylinder 1 to the cap end of cylinder 2. The rod end of cylinder 2 returns to the directional control valve. The oil between the two pistons is an enclosed volume. The piston area of cylinder 2 is equal to the rod-end area of cylinder 1.](assets/cylinders-in-series.svg)
<figcaption>Figure 17.3-1. Two cylinders in series. Simplified.</figcaption>
</figure>

When cylinder 1 extends by the travel \( x_1 \), it displaces the volume \( (A_1 - a_1) \times x_1 \) from its rod end, where \( A_1 \) is its piston area and \( a_1 \) is its rod area. This volume enters the cap end of cylinder 2 and moves it by \( x_2 \):

\[
(A_1 - a_1) \times x_1 = A_2 \times x_2
\]

The two cylinders have equal travel if the piston area of cylinder 2 is equal to the rod-end area of cylinder 1:

\[
A_2 = A_1 - a_1
\]

Cylinder 2 is therefore the smaller cylinder. Manufacturers supply such cylinders as matched pairs.

The pressure follows the rule for a connection in series (Lesson 16.3): the pressures add. Cylinder 2 carries its load \( F_2 \) with the pressure \( p_2 = F_2 / A_2 \) in the enclosed volume. This pressure also acts on the rod-end area of cylinder 1 and opposes its motion. The pressure at the cap end of cylinder 1 is

\[
p_1 = \frac{F_1 + p_2 \times (A_1 - a_1)}{A_1}
\]

Cylinder 1 carries both loads. It must be sized for them.

The enclosed volume is the weak point. Leakage past a piston seal changes it, and the two cylinders then no longer agree in position. Cylinders for this service are **rephasing cylinders**. At the end of the stroke, a small passage in each cylinder connects the two sides of its piston. The operator holds the lever for a moment at the end of the stroke, oil passes through, and both cylinders arrive at their ends. Cylinders in series are common on the wings of planters and tillage implements, where two or more cylinders must lift a frame evenly.

## The time of a fold

The fold is complete when every cylinder has received its volume. Without leakage, the time is the sum of the volumes divided by the flow rate of the pump:

\[
t = \frac{V_\text{total}}{Q} \qquad V = A \times \text{stroke}
\]

A flow divider does not change this time. Each wing receives one half of the flow rate, and both wings move during the whole time. With a tee, each wing moves at twice the velocity during one half of the time.

A boom section has a large mass at a long distance from its pivot. A fold that is too fast ends with a shock at each stop. Fold circuits therefore have fixed orifices or flow control valves in the cylinder lines, and many fold cylinders have cushions at the ends of their strokes.

!!! warning "A boom that folds can crush and can reach a power line"
    Keep every person away from the wings during a fold or an unfold. Fold and unfold only on level ground, at a standstill, and never under or near overhead power lines. A boom section that strikes a power line makes the whole sprayer live.

## Worked example: a sequence valve setting, a fold time and two cylinders in series

=== "US customary"

    Given: each fold cylinder has a piston area of 3.14 in² and a stroke of 12 in. The outer section requires at most 900 psi, with wind and on a slope. The pump delivers 8 gpm and has a pressure setting of 2,500 psi. For another machine, two cylinders in series must have equal travel. Cylinder 1 has a piston area of 4.91 in² and a rod area of 1.23 in².

    Find: (a) a setting for the sequence valves, (b) the time of the fold with four cylinders, and (c) the piston area of cylinder 2 for the connection in series, and the pressure at cylinder 1 if each cylinder carries 3,000 lb.

    Step 1: Setting of the sequence valves. The setting is above the largest pressure of the first motion, with a margin of approximately 30%, and below the pressure setting of the pump.

    \[
    1.3 \times 900\ \text{psi} = 1{,}170\ \text{psi}
    \]

    A setting of 1,200 psi to 1,500 psi satisfies both conditions.

    Step 2: Volume of the four cylinders.

    \[
    V_\text{total} = 4 \times 3.14\ \text{in}^2 \times 12\ \text{in} = 150.7\ \text{in}^3
    \]

    Step 3: Time of the fold.

    \[
    Q = 8\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 30.8\ \frac{\text{in}^3}{\text{s}} \qquad t = \frac{150.7\ \text{in}^3}{30.8\ \text{in}^3/\text{s}} = 4.9\ \text{s}
    \]

    Step 4: Piston area of cylinder 2 for equal travel.

    \[
    A_2 = A_1 - a_1 = 4.91\ \text{in}^2 - 1.23\ \text{in}^2 = 3.68\ \text{in}^2
    \]

    Step 5: Pressure in the enclosed volume, from the load of cylinder 2.

    \[
    p_2 = \frac{3{,}000\ \text{lb}}{3.68\ \text{in}^2} = 815\ \text{psi}
    \]

    Step 6: Pressure at the cap end of cylinder 1.

    \[
    p_1 = \frac{3{,}000\ \text{lb} + 815\ \text{psi} \times 3.68\ \text{in}^2}{4.91\ \text{in}^2} = \frac{6{,}000\ \text{lb}}{4.91\ \text{in}^2} = 1{,}220\ \text{psi}
    \]

    A setting of 1,200 psi to 1,500 psi is suitable for the sequence valves. The fold requires 4.9 s without flow restrictions. Cylinder 2 has a piston area of 3.68 in², and cylinder 1 requires 1,220 psi, because it carries the loads of both cylinders.

=== "SI (metric)"

    Given: each fold cylinder has a piston area of 20 cm² and a stroke of 30 cm. The outer section requires at most 6 MPa, with wind and on a slope. The pump delivers 30 L/min and has a pressure setting of 17 MPa. For another machine, two cylinders in series must have equal travel. Cylinder 1 has a piston area of 31.2 cm² and a rod area of 8.0 cm².

    Find: (a) a setting for the sequence valves, (b) the time of the fold with four cylinders, and (c) the piston area of cylinder 2 for the connection in series, and the pressure at cylinder 1 if each cylinder carries 14,000 N.

    Step 1: Setting of the sequence valves. The setting is above the largest pressure of the first motion, with a margin of approximately 30%, and below the pressure setting of the pump.

    \[
    1.3 \times 6\ \text{MPa} = 7.8\ \text{MPa}
    \]

    A setting of 8 MPa to 10 MPa satisfies both conditions.

    Step 2: Volume of the four cylinders.

    \[
    V_\text{total} = 4 \times 20\ \text{cm}^2 \times 30\ \text{cm} = 2{,}400\ \text{cm}^3
    \]

    Step 3: Time of the fold.

    \[
    Q = 30\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 500\ \frac{\text{cm}^3}{\text{s}} \qquad t = \frac{2{,}400\ \text{cm}^3}{500\ \text{cm}^3/\text{s}} = 4.8\ \text{s}
    \]

    Step 4: Piston area of cylinder 2 for equal travel.

    \[
    A_2 = A_1 - a_1 = 31.2\ \text{cm}^2 - 8.0\ \text{cm}^2 = 23.2\ \text{cm}^2
    \]

    Step 5: Pressure in the enclosed volume, from the load of cylinder 2.

    \[
    p_2 = \frac{14{,}000\ \text{N}}{0.00232\ \text{m}^2} = 6{,}030{,}000\ \frac{\text{N}}{\text{m}^2} = 6.0\ \text{MPa}
    \]

    Step 6: Pressure at the cap end of cylinder 1. The pressure \( p_2 \) on the rod-end area of 0.00232 m² is a force of 14,000 N.

    \[
    p_1 = \frac{14{,}000\ \text{N} + 14{,}000\ \text{N}}{0.00312\ \text{m}^2} = 8{,}970{,}000\ \frac{\text{N}}{\text{m}^2} = 9.0\ \text{MPa}
    \]

    A setting of 8 MPa to 10 MPa is suitable for the sequence valves. The fold requires 4.8 s without flow restrictions. Cylinder 2 has a piston area of 23.2 cm², and cylinder 1 requires 9.0 MPa, because it carries the loads of both cylinders.

These are ideal values without friction and without leakage. A real fold is slower, because orifices in the lines limit the velocity. The fold time of the animation is longer than this example for the same reason: it is selected so that the motion can be observed.

## Back to the sprayer boom

The question was how one valve moves four cylinders in a fixed order, with the left wing and the right wing together.

Cylinders in parallel move in the order of their loads, and this order changes with the conditions. A sequence valve in the line to the inner cylinder of each wing fixes the order: it remains closed until the outer cylinder has reached its end and the pressure has increased to its setting. A check valve passes the return flow around it. A flow divider and combiner between the DCV and the two wings gives each wing one half of the flow rate, so the wings move together with unequal loads.

Both components act on pressure or on flow rate, and neither measures a position. Where a wrong position can cause damage, a sensor confirms the position, and a controller starts the next motion.

## Check your understanding

Check your understanding 1: Monday and Tuesday
{ .q-title }

A fold circuit has no sequence valves. On level ground, the outer sections fold first. On a slope, the inner section of one wing moves first. Explain.

??? question answer "Answer"
    The cylinders are in parallel, so the cylinder with the smallest load moves first. On level ground, this is the outer cylinder. On the slope, gravity adds to the load of the outer section or helps the inner section, and the order of the loads changes.

Check your understanding 2: A setting
{ .q-title }

The first motion of a sequence circuit requires at most 1,000 psi (7 MPa). The pump has a pressure setting of 2,500 psi (17 MPa). A technician sets the sequence valve to 800 psi (5.5 MPa). Predict the result.

??? question answer "Answer"
    The valve opens when the pressure reaches 800 psi (5.5 MPa), which occurs while the first cylinder still moves under a high load. The second cylinder then moves before the first has completed its stroke. The setting must be above 1,000 psi (7 MPa) with a margin.

Check your understanding 3: The check valve
{ .q-title }

The check valve beside a sequence valve is installed in the wrong direction. State the effect on the fold and on the unfold.

??? question answer "Answer"
    During the fold, the oil passes through the check valve around the sequence valve, so the order is no longer fixed. During the unfold, the oil from the cap end of the inner cylinder has no free path, and the inner cylinder does not retract.

Check your understanding 4: Out of phase
{ .q-title }

Two lift cylinders in series on a tillage frame no longer agree: one wing is lower than the other. State the probable cause and the correction by the operator.

??? question answer "Answer"
    Leakage past a piston seal has changed the enclosed volume between the two cylinders. The operator extends the cylinders completely and holds the lever for some seconds. The rephasing passages at the ends of the strokes then pass oil until both cylinders are at their ends. If the fault returns quickly, a piston seal is worn.

## What to remember

- Cylinders in parallel move in the order of their loads. This order changes with the conditions.
- A sequence valve in the line to the second cylinder fixes the order. It opens at a set pressure at its inlet.
- The setting of a sequence valve is above the largest pressure of the first motion, with a margin, and below the pressure setting of the pump.
- A check valve in parallel with a sequence valve passes the return flow.
- A sequence valve senses a pressure, not a position.
- A flow divider and combiner gives two equal cylinders equal velocities with unequal loads.
- Two cylinders in series have equal travel if \( A_2 = A_1 - a_1 \). The first cylinder carries both loads. Rephasing passages correct the positions at the end of the stroke.
- The time of a fold is the total volume of the cylinders divided by the flow rate.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Four cylinders are connected in parallel to one line. Which cylinder moves first?**

- The cylinder that requires the lowest pressure
- The cylinder that is nearest to the valve
- The largest cylinder

The pressure is common, and it increases only to the lowest value that moves a cylinder.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. What opens a sequence valve?**

- The position of the first cylinder
- A solenoid
- The pressure at its inlet

The valve senses a pressure. It does not confirm a position.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The first motion requires at most 900 psi (6 MPa). The pump has a pressure setting of 2,500 psi (17 MPa). Which setting of the sequence valve is suitable?**

- 700 psi (5 MPa)
- 1,300 psi (9 MPa)
- 2,800 psi (19 MPa)

The setting is above the pressure of the first motion with a margin, and below the pressure setting of the pump.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. What is the function of the check valve in parallel with a sequence valve?**

- It passes the return flow in the opposite direction
- It limits the pressure
- It divides the flow rate

A sequence valve passes oil in one direction only.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Two cylinders in series must have equal travel. Which area must the piston of the second cylinder have?**

- The piston area of the first cylinder
- The rod-end area of the first cylinder
- The rod area of the first cylinder

The oil from the rod end of the first cylinder fills the cap end of the second.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. A flow divider replaces a tee between two wings. The pump and the cylinders are the same. What happens to the time of the fold?**

- It doubles
- It is one half
- It remains the same

The total volume and the flow rate of the pump are the same.
{: .why }
</div>

## Practice questions

Practice 1: A setting
{ .q-title }

=== "US customary"

    The first motion of a sequence circuit requires at most 1,100 psi. Calculate the lowest suitable setting with a margin of 30%.

    ??? question answer "Answer"
        \( 1.3 \times 1{,}100 = 1{,}430 \) psi.

=== "SI (metric)"

    The first motion of a sequence circuit requires at most 7.5 MPa. Calculate the lowest suitable setting with a margin of 30%.

    ??? question answer "Answer"
        \( 1.3 \times 7.5 = 9.8 \) MPa.

Practice 2: The time of a fold
{ .q-title }

=== "US customary"

    Six fold cylinders each have a piston area of 4.91 in² and a stroke of 16 in. The pump delivers 10 gpm. Calculate the time of the fold without flow restrictions.

    ??? question answer "Answer"
        \( V = 6 \times 4.91 \times 16 = 471 \) in³. \( Q = 10 \times 231 / 60 = 38.5 \) in³/s. \( t = 471 / 38.5 = 12.2 \) s.

=== "SI (metric)"

    Six fold cylinders each have a piston area of 31.2 cm² and a stroke of 40 cm. The pump delivers 40 L/min. Calculate the time of the fold without flow restrictions.

    ??? question answer "Answer"
        \( V = 6 \times 31.2 \times 40 = 7{,}490 \) cm³. \( Q = 40{,}000 / 60 = 667 \) cm³/s. \( t = 7{,}490 / 667 = 11.2 \) s.

Practice 3: The heat of a sequence valve
{ .q-title }

=== "US customary"

    A sequence valve is set to 1,500 psi. The inner cylinder requires 1,000 psi and receives 4 gpm. Calculate the power that becomes heat in the valve.

    ??? question answer "Answer"
        The valve throttles 500 psi. \( Q = 4 \times 231 / 60 = 15.4 \) in³/s. \( P = 500 \times 15.4 = 7{,}700 \) in lb/s, which is \( 7{,}700 / 6{,}600 = 1.2 \) hp.

=== "SI (metric)"

    A sequence valve is set to 10 MPa. The inner cylinder requires 7 MPa and receives 15 L/min. Calculate the power that becomes heat in the valve.

    ??? question answer "Answer"
        The valve throttles 3 MPa. \( Q = 0.00025 \) m³/s. \( P = 3{,}000{,}000 \times 0.00025 = 750 \) W.

Practice 4: Areas in series
{ .q-title }

=== "US customary"

    Cylinder 1 has a bore of 3 in and a rod of 1.5 in. Calculate the piston area of cylinder 2 for equal travel in series, and its bore.

    ??? question answer "Answer"
        \( A_1 = 7.07 \) in², and \( a_1 = 1.77 \) in². \( A_2 = 7.07 - 1.77 = 5.30 \) in². The bore is \( \sqrt{4 \times 5.30 / \pi} = 2.60 \) in.

=== "SI (metric)"

    Cylinder 1 has a bore of 80 mm and a rod of 40 mm. Calculate the piston area of cylinder 2 for equal travel in series, and its bore.

    ??? question answer "Answer"
        \( A_1 = 50.3 \) cm², and \( a_1 = 12.6 \) cm². \( A_2 = 50.3 - 12.6 = 37.7 \) cm². The bore is \( \sqrt{4 \times 37.7 / \pi} = 6.93 \) cm, which is 69.3 mm.

Practice 5: The pressure in series
{ .q-title }

=== "US customary"

    For the cylinders of Practice 4, each cylinder carries 4,000 lb. Calculate the pressure in the enclosed volume and the pressure at the cap end of cylinder 1.

    ??? question answer "Answer"
        \( p_2 = 4{,}000 / 5.30 = 755 \) psi. The force on the rod-end area of cylinder 1 is 4,000 lb. \( p_1 = (4{,}000 + 4{,}000) / 7.07 = 1{,}130 \) psi.

=== "SI (metric)"

    For the cylinders of Practice 4, each cylinder carries 18,000 N. Calculate the pressure in the enclosed volume and the pressure at the cap end of cylinder 1.

    ??? question answer "Answer"
        \( p_2 = 18{,}000 / 0.00377 = 4{,}770{,}000 \) N/m², which is 4.8 MPa. The force on the rod-end area of cylinder 1 is 18,000 N. \( p_1 = 36{,}000 / 0.00503 = 7{,}160{,}000 \) N/m², which is 7.2 MPa.

Practice 6: An obstacle
{ .q-title }

During a fold, the outer section of one wing meets a fence post in the middle of its stroke. The circuit has sequence valves and no position sensors. Predict the motion, and state the improvement.

??? question answer "Answer"
    The outer cylinder stops, and the pressure increases to the setting of the sequence valve. The valve opens, and the inner section swings forward with the outer section still extended. A sensor or a switch that confirms the folded position of the outer section, with a controller that starts the inner motion only after this signal, prevents it.

## Challenge problem

A manufacturer designs the fold of a boom with two wings. Each wing has an outer cylinder and an inner cylinder with a piston area of 3.14 in² (20 cm²) and a stroke of 14 in (35 cm). Measurements give these largest pressures: 700 psi (5 MPa) for an outer section and 1,100 psi (7.5 MPa) for an inner section, each with 300 psi (2 MPa) more on the wing that faces the wind. The pump delivers 6 gpm (24 L/min) and has a pressure setting of 2,500 psi (17 MPa). Select the setting of the sequence valves. Determine the pressure at the pump during each of the two motions with a flow divider with a spool, and the time of the fold. Calculate the power that becomes heat in the sequence valve of the wing that does not face the wind, while the inner sections move. State one limit of this circuit and the component that removes it.

??? question "What a good answer includes"
    - The largest pressure of the first motion: \( 700 + 300 = 1{,}000 \) psi (\( 5 + 2 = 7 \) MPa). With a margin of 30%: 1,300 psi (9.1 MPa). A setting of approximately 1,500 psi (10 MPa) is suitable and is below the pressure setting of the pump.
    - The pressure at the pump while the outer sections move: the wing with the larger load determines it, 1,000 psi (7 MPa).
    - The pressure at the pump while the inner sections move: each sequence valve holds its inlet at 1,500 psi (10 MPa) or above. The inner section in the wind requires 1,400 psi (9.5 MPa), which is below the setting, so the pressure is 1,500 psi (10 MPa).
    - The time of the fold: \( V = 4 \times 3.14 \times 14 = 175.8 \) in³ and \( Q = 23.1 \) in³/s, so 7.6 s (\( V = 4 \times 20 \times 35 = 2{,}800 \) cm³ and \( Q = 400 \) cm³/s, so 7.0 s).
    - The heat in one sequence valve: the valve throttles \( 1{,}500 - 1{,}100 = 400 \) psi at 3 gpm, which is 11.55 in³/s, so 4,620 in lb/s or 0.7 hp (\( 10 - 7.5 = 2.5 \) MPa at 12 L/min, which is 0.0002 m³/s, so 500 W).
    - A limit: the sequence valves sense a pressure and not a position, so an obstacle or a dry pivot can start the second motion early. A position sensor or a switch with a controller and a separate solenoid valve removes this limit. A second limit is the error of the flow divider, which is corrected at the ends of the strokes.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[DCV]: directional control valve
