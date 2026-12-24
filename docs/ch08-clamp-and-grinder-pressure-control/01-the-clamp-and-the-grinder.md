# Lesson 8.1 The Clamp and the Grinder: Two Motions in a Fixed Order

<p class="lesson-path">Chapter 8. The Clamp and the Grinder: Pressure Control Valves | Lesson 8.1 of 3</p>

A repair shop sharpens mower blades on a grinding fixture. A clamp cylinder pushes a jaw against the blade, and a feed cylinder then lowers a grinding wheel onto it. The operator has one lever for both motions. The fixture worked well with thin blades. With a thick blade of hard steel, the blade moves when the wheel touches it. The edge is ruined, and a blade that leaves a fixture under a grinding wheel is a hazard.

The question for this lesson: how can one lever make two cylinders move in a fixed order, and what determines whether the clamp force is sufficient when the grinding wheel arrives?

After this lesson, you will be able to:

- Predict which of two cylinders on one line moves first.
- Explain how a sequence valve makes a second cylinder wait for a pressure.
- Calculate the setting of a sequence valve from a required clamp force.
- State the limits within which the setting must be.
- Explain why a pressure does not confirm a position.
- Name the pressure control valves and state what each one controls.

The lesson builds on earlier lessons: the force of a cylinder is the pressure multiplied by the cross-sectional area of the piston (Lesson 3.1); the pressure in a system is a result of the resistance to the flow, and the relief valve limits it (Lesson 4.1); a check valve permits flow in one direction (Lesson 3.3); and the three positions of a DCV (Lesson 4.1).

## Operate the fixture

The animation shows the fixture at the left and its circuit at the right. Both move together.

<iframe class="interactive" src="interactive/clamp-grinder.html" title="The clamp and the grinder: a lever with Clamp and grind, Hold, and Raise and release, sliders for the setting of the sequence valve and for the clamp force that the part requires, a side view of the grinding fixture with its clamp cylinder, jaw, part, feed cylinder and grinding wheel, the circuit with a pump, a relief valve, a directional control valve, the clamp cylinder, a sequence valve with a check valve and the feed cylinder, and a table that states the step, the pressure, the clamp force and the condition of the part"></iframe>

[Open the animation in a new tab](interactive/clamp-grinder.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the values after **Reset**, select **Clamp and grind**. Observe which cylinder moves first, and read the pressure of the pump during each step.
3. Find the moment at which the sequence valve opens. Read the pressure at this moment, and compare it with the setting.
4. Select **Raise and release**. Find the path by which the oil of the feed cylinder returns.
5. Select **Reset**, increase the clamp force that the part requires to its largest value, and select **Clamp and grind**. Read the message. Then find the smallest setting that holds this part.
6. Decrease the setting of the sequence valve to its smallest value, and operate the fixture. Observe the order of the two motions.

## Two cylinders on one line: which one moves first?

Suppose that the clamp cylinder and the feed cylinder are both connected directly to port A of the DCV. The pump delivers its flow rate into the line, and both cylinders are open to it. The oil moves the cylinder that requires the lower pressure. While this cylinder moves, the pressure in the line stays at this low value, and the other cylinder does not receive the pressure that it requires. It waits. Only when the first cylinder has reached its end does the pressure increase, and the second cylinder moves.

On the fixture, the jaw requires approximately 300 psi (2 MPa) to move, and the feed cylinder requires approximately 200 psi (1.5 MPa), because the weight of the grinding head helps. With a direct connection, the grinding wheel would lower first, onto a part that is not clamped. The order of two cylinders on one line is determined by their loads, not by the designer, unless a valve changes it. You saw the result of a valve that does not do its work in step 6.

## The sequence valve

A **sequence valve** is a pressure control valve in the line to the second cylinder. It is normally closed: without pressure, its spring holds it closed. A pilot line transmits the pressure at its inlet to one side of its valve element, and a spring acts on the other side. The valve opens when the pressure at its inlet reaches the setting of the spring.

In the circuit of the fixture, the clamp cylinder is connected directly to port A, and the feed cylinder is connected through the sequence valve. The cycle has two steps.

1. The operator selects Clamp and grind. The sequence valve is closed, so the full pump flow rate moves the jaw. The pressure is low. When the jaw touches the part, the clamp cylinder cannot move further, and the pressure increases.
2. When the pressure reaches the setting of the sequence valve, the valve opens. Oil passes to the feed cylinder, and the grinding wheel lowers. The valve opens only as far as is required to hold the pressure at its inlet at the setting, so the clamp cylinder keeps at least this pressure during the feed.

For the return, the operator selects Raise and release. The sequence valve is closed again, and the oil of the feed cylinder cannot pass it in the reverse direction. A **check valve** in parallel with the sequence valve permits this return flow, which you followed in step 4.

The symbol of the sequence valve resembles the symbol of the relief valve: a square with an arrow that is drawn beside the flow path, a spring, and a dashed pilot line from the inlet. The difference is at the outlet. The outlet of a relief valve leads to the reservoir. The outlet of a sequence valve leads to a second actuator, where the oil does work. Lesson 8.3 treats the construction of the valve.

## The setting of the sequence valve

The clamp force at the moment when the feed starts is the setting of the sequence valve multiplied by the cross-sectional area of the piston of the clamp cylinder:

\[
F_\text{clamp} = p_\text{setting} \times A_\text{piston}
\]

The setting has a lower limit and an upper limit.

- It must give at least the clamp force that the part requires, with a margin. A thick blade of hard steel requires a larger grinding force, and therefore a larger clamp force, than a thin one. This is the cause of the fault in the shop: the setting was correct for thin blades and too low for thick ones.
- It must be above the pressure that moves the jaw, or the valve opens before the jaw has reached the part.
- It must be clearly below the relief valve setting. If it is above, the relief valve opens first, the sequence valve stays closed, and the feed cylinder does not move.

After the grinding wheel has reached the part, both cylinders are at the end of their motion. The pressure increases to the relief valve setting, and the clamp force increases with it. The setting of the sequence valve therefore determines the smallest clamp force during the feed, not the largest clamp force. A part that the largest force would damage requires a pressure reducing valve in the line to the clamp cylinder, which Lesson 8.3 treats.

## A pressure does not confirm a position

A sequence valve responds to pressure only. It opens when the pressure at its inlet reaches the setting, whatever the cause of this pressure is. Three cases show the limit.

- The jaw is blocked by a chip before it reaches the part. The pressure increases, the valve opens, and the grinding wheel lowers onto a part that is not clamped.
- No part is in the fixture. The clamp cylinder reaches the end of its stroke, the pressure increases, and the feed starts.
- The oil is cold, and the pressure that moves the jaw is higher than normal. With a low setting, the valve opens early.

!!! warning "Safety: a sequence valve is not a safety device"
    The pressure in a line shows that something resists the flow. It does not show that a part is clamped or that a cylinder has reached a given position. Where an error of the sequence can injure a person or destroy a machine, the designer adds a device that confirms the position, such as a limit switch or a position sensor, and a guard. Chapters 17 and 21 treat sensors.

## The family of pressure control valves

The sequence valve is one of a family. Each valve of this family compares a pressure with the force of a spring and opens or closes a flow path. The valves differ in the pressure that they sense, in their normal condition and in the place to which their outlet leads.

<p class="table-caption">Table 8.1-1. The pressure control valves.</p>

| Valve | Pressure that it senses | Normal condition | What it does | Treated in |
| --- | --- | --- | --- | --- |
| Relief valve | Its inlet | Closed | Limits the pressure of the system. Its outlet leads to the reservoir | Lessons 4.1 and 8.2 |
| Sequence valve | Its inlet | Closed | Lets a second actuator move only after a pressure is reached | This lesson and Lesson 8.3 |
| Pressure reducing valve | Its outlet | Open | Limits the pressure in one branch to a value below the system pressure | Lesson 8.3 |
| Counterbalance valve | Its inlet, at the outlet of an actuator | Closed | Holds a load and prevents it from running ahead of the pump | Lesson 8.3 |
| Unloading valve | Another line, through a remote pilot line | Closed | Returns the flow rate of a pump to the reservoir at low pressure when it is not required | Lesson 8.3 |

## Worked example: the setting for a thick blade

=== "US customary"

    Given: the clamp cylinder has a bore of 1.5 in. A thick blade requires a clamp force of 1,200 lb. The designer uses a margin of 25%. The jaw moves at 300 psi, and the relief valve setting is 2,500 psi.

    Find: (a) the smallest pressure for the required clamp force, (b) the setting of the sequence valve, (c) a check of the limits, and (d) the largest clamp force.

    Step 1: Area of the piston.

    \[
    A = \frac{\pi \times (1.5\ \text{in})^2}{4} = 1.77\ \text{in}^2
    \]

    Step 2: Smallest pressure.

    \[
    p = \frac{F}{A} = \frac{1{,}200\ \text{lb}}{1.77\ \text{in}^2} = 680\ \text{psi}
    \]

    Step 3: Setting with the margin. \( 680 \times 1.25 = 850 \) psi. The designer selects 900 psi.

    Step 4: Limits. The setting of 900 psi is above the 300 psi that moves the jaw, and it is far below the relief valve setting of 2,500 psi.

    Step 5: Clamp force at the start of the feed, and the largest clamp force.

    \[
    900\ \frac{\text{lb}}{\text{in}^2} \times 1.77\ \text{in}^2 = 1{,}590\ \text{lb} \qquad 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 1.77\ \text{in}^2 = 4{,}420\ \text{lb}
    \]

=== "SI (metric)"

    Given: the clamp cylinder has a bore of 40 mm. A thick blade requires a clamp force of 5.5 kN. The designer uses a margin of 25%. The jaw moves at 2 MPa, and the relief valve setting is 17.5 MPa.

    Find: (a) the smallest pressure for the required clamp force, (b) the setting of the sequence valve, (c) a check of the limits, and (d) the largest clamp force.

    Step 1: Area of the piston.

    \[
    A = \frac{\pi \times (40\ \text{mm})^2}{4} = 1{,}257\ \text{mm}^2
    \]

    Step 2: Smallest pressure.

    \[
    p = \frac{F}{A} = \frac{5{,}500\ \text{N}}{1{,}257\ \text{mm}^2} = 4.4\ \text{MPa}
    \]

    Step 3: Setting with the margin. \( 4.4 \times 1.25 = 5.5 \) MPa. The designer selects 6 MPa.

    Step 4: Limits. The setting of 6 MPa is above the 2 MPa that moves the jaw, and it is far below the relief valve setting of 17.5 MPa.

    Step 5: Clamp force at the start of the feed, and the largest clamp force.

    \[
    6\ \frac{\text{N}}{\text{mm}^2} \times 1{,}257\ \text{mm}^2 = 7{,}540\ \text{N} = 7.5\ \text{kN} \qquad 17.5\ \frac{\text{N}}{\text{mm}^2} \times 1{,}257\ \text{mm}^2 = 22{,}000\ \text{N} = 22\ \text{kN}
    \]

The required clamp force depends on the grinding force and on the friction between the jaw and the part. The designer of the fixture determines it. The values here are examples.

## Back to the fixture in the shop

The question was how one lever can make two cylinders move in a fixed order, and what determines whether the clamp force is sufficient.

A sequence valve in the line to the feed cylinder holds this cylinder back until the pressure at the clamp cylinder has reached the setting of the valve. The clamp force at the start of the feed is this setting multiplied by the cross-sectional area of the clamp piston. In the shop, the setting gave a sufficient force for thin blades. A thick blade of hard steel requires more, so the wheel arrived at a blade that was not held firmly enough. The remedy is a higher setting, calculated from the largest clamp force that any blade requires, and checked against the pressure that moves the jaw and against the relief valve setting.

The sequence valve does not confirm that the blade is in its place. The shop adds a guard, and the operator checks the blade before each cycle.

## Check your understanding

Check your understanding 1: Without a valve
{ .q-title }

Two cylinders are connected directly to the same line. Cylinder 1 requires 500 psi (3.5 MPa) to move its load, and cylinder 2 requires 1,200 psi (8 MPa). Describe the motion, and state the pressure in the line during each part of it.

??? question answer "Answer"
    Cylinder 1 moves first, and the pressure in the line is 500 psi (3.5 MPa). Cylinder 2 does not move. When cylinder 1 reaches its end, the pressure increases to 1,200 psi (8 MPa), and cylinder 2 moves.

Check your understanding 2: A setting above the relief valve setting
{ .q-title }

A technician sets a sequence valve to 2,800 psi (19 MPa) in a system with a relief valve setting of 2,500 psi (17.5 MPa). What does the operator observe?

??? question answer "Answer"
    The first cylinder moves and stops at its end. The pressure increases to 2,500 psi (17.5 MPa), and the relief valve opens. The sequence valve stays closed, so the second cylinder does not move. The full pump flow rate passes the relief valve and heats the oil.

Check your understanding 3: No part in the fixture
{ .q-title }

The operator starts the cycle of the grinding fixture without a part. Does the grinding wheel lower?

??? question answer "Answer"
    Yes. The clamp cylinder reaches the end of its stroke, the pressure increases to the setting, and the sequence valve opens. The valve responds to the pressure and has no information about the part.

## What to remember

- Of two cylinders on one line, the cylinder that requires the lower pressure moves first.
- A sequence valve is normally closed. It senses the pressure at its inlet and opens at its setting, so a second actuator moves only after this pressure is reached.
- During the second motion, the valve holds the pressure at its inlet, and so at the first cylinder, at the setting or above it.
- A check valve in parallel permits the return flow.
- The setting is at least the required force divided by the cross-sectional area of the piston, with a margin. It is above the pressure that moves the first cylinder and clearly below the relief valve setting.
- A pressure does not confirm a position. A sequence valve is not a safety device.
- The pressure control valves are the relief valve, the sequence valve, the pressure reducing valve, the counterbalance valve and the unloading valve.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Two cylinders are connected directly to one line. Which one moves first?**

- The cylinder that requires the lower pressure
- The cylinder that is nearer to the pump
- The cylinder with the larger bore

The pressure in the line stays at the lower value while the first cylinder moves, so the other cylinder waits.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which pressure does a sequence valve sense?**

- The pressure at its outlet
- The pressure in the reservoir
- The pressure at its inlet

A pilot line transmits the pressure at the inlet to the valve element, and the valve opens at its setting.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Where does the outlet of a sequence valve lead?**

- To the reservoir
- To a second actuator
- To the pump inlet

This is the difference from a relief valve, whose outlet leads to the reservoir.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A clamp cylinder has a piston area of 2 in² (1,250 mm²). The sequence valve is set at 1,000 psi (7 MPa). What is the clamp force when the second motion starts?**

- 500 lb (5.6 kN)
- 2,000 lb (8.75 kN)
- 1,000 lb (7 kN)

The force is the setting multiplied by the cross-sectional area of the piston.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The sequence valve of a fixture opens. What does this confirm?**

- The part is clamped
- The jaw has reached the part
- The pressure at the inlet of the valve has reached the setting

The valve responds to pressure only. A blocked jaw or an empty fixture gives the same pressure.
{: .why }
</div>

## Practice questions

Practice 1: A setting from a clamp force
{ .q-title }

=== "US customary"

    A clamp cylinder has a bore of 2 in. The part requires a clamp force of 2,500 lb. Calculate the smallest pressure, and the setting with a margin of 20%.

    ??? question answer "Answer"
        \( A = 3.14 \) in². \( p = 2{,}500 / 3.14 = 796 \) psi. With the margin: \( 796 \times 1.2 = 955 \) psi, so a setting of approximately 1,000 psi.

=== "SI (metric)"

    A clamp cylinder has a bore of 50 mm. The part requires a clamp force of 11 kN. Calculate the smallest pressure, and the setting with a margin of 20%.

    ??? question answer "Answer"
        \( A = 1{,}963 \) mm². \( p = 11{,}000 / 1{,}963 = 5.6 \) MPa. With the margin: \( 5.6 \times 1.2 = 6.7 \) MPa, so a setting of approximately 7 MPa.

Practice 2: The clamp force at two moments
{ .q-title }

=== "US customary"

    A clamp cylinder has a bore of 2.5 in. The sequence valve is set at 800 psi, and the relief valve setting is 2,000 psi. Calculate the clamp force (a) when the second cylinder starts and (b) when both cylinders are at their ends.

    ??? question answer "Answer"
        \( A = 4.91 \) in². (a) \( 800 \times 4.91 = 3{,}930 \) lb. (b) \( 2{,}000 \times 4.91 = 9{,}820 \) lb.

=== "SI (metric)"

    A clamp cylinder has a bore of 63 mm. The sequence valve is set at 5.5 MPa, and the relief valve setting is 14 MPa. Calculate the clamp force (a) when the second cylinder starts and (b) when both cylinders are at their ends.

    ??? question answer "Answer"
        \( A = 3{,}117 \) mm². (a) \( 5.5 \times 3{,}117 = 17{,}100 \) N, which is 17.1 kN. (b) \( 14 \times 3{,}117 = 43{,}600 \) N, which is 43.6 kN.

Practice 3: The permitted range
{ .q-title }

The first cylinder of a machine requires 400 psi (3 MPa) to move, and 1,100 psi (7.5 MPa) for its required force. The relief valve setting is 2,250 psi (15.5 MPa). State the range within which the setting of the sequence valve must be, and explain each limit.

??? question answer "Answer"
    Above 1,100 psi (7.5 MPa), with a margin, so that the required force is reached before the second motion starts. This is also above the 400 psi (3 MPa) that moves the first cylinder. Clearly below 2,250 psi (15.5 MPa), so that the sequence valve opens before the relief valve.

Practice 4: The check valve
{ .q-title }

A sequence valve is installed without its check valve in parallel. Describe the fault that the operator observes.

??? question answer "Answer"
    The forward cycle is normal. In the return, the oil of the second cylinder cannot pass the closed sequence valve in the reverse direction, so the second cylinder does not return, or it returns only when the pressure in its line forces the valve open.

Practice 5: Three motions
{ .q-title }

A machine must (1) clamp a part, (2) lower a tool and (3) eject the part, in this order, from one line. How many sequence valves does it require, and how do their settings compare?

??? question answer "Answer"
    Two. The first is in the line to the second cylinder, and the second is in the line to the third cylinder. The setting of the second valve is higher than the setting of the first, and both are below the relief valve setting.

## Challenge problem

A manufacturer builds a fixture that clamps a thin aluminum housing and then drills it. The housing requires a clamp force of at least 900 lb (4 kN), and it is deformed by a clamp force above 1,500 lb (6.7 kN). The clamp cylinder has a bore of 1.5 in (40 mm). The relief valve setting is 2,000 psi (14 MPa), which the drill feed requires. (a) Calculate the pressure range at the clamp cylinder that holds the housing without deformation. (b) Select a setting for the sequence valve. (c) Explain why the sequence valve alone does not protect the housing, and name the valve of Table 8.1-1 that does. (d) State what the fixture requires in addition if a housing that is not clamped can injure the operator.

??? question "What a good answer includes"
    - (a) US customary: the area is 1.77 in², so the range is \( 900 / 1.77 = 510 \) psi to \( 1{,}500 / 1.77 = 850 \) psi. SI: the area is 1,257 mm², so the range is \( 4{,}000 / 1{,}257 = 3.2 \) MPa to \( 6{,}700 / 1{,}257 = 5.3 \) MPa.
    - (b) A setting within this range with a margin above the lower limit, for example 650 psi (4 MPa).
    - (c) After the drill has reached its end, or during a heavy cut, the pressure increases toward the relief valve setting, and the clamp force increases to \( 2{,}000 \times 1.77 = 3{,}540 \) lb (\( 14 \times 1{,}257 = 17.6 \) kN). A pressure reducing valve in the line to the clamp cylinder limits the pressure there, for example to 800 psi (5 MPa).
    - (d) A device that confirms the position of the clamp, such as a limit switch or a position sensor, and a guard. The sequence valve responds to pressure only.


*[DCV]: directional control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
