# Lesson 18.1 The Pick-and-Place Arm: From the Task to the Loads

<p class="lesson-path">Chapter 18. The Pick-and-Place Arm: A Design Project | Lesson 18.1 of 3</p>

A packing shed requests a machine: an arm that takes a full crate from the ground, raises it, moves it over a platform, turns it by a quarter of a revolution and places it. The arm must repeat this cycle all day. The earlier chapters began with a machine that exists and explained its components. A designer has no machine yet. The designer has a task, and must find the forces, the pressures and the flow rates before one component can be selected.

The question for this lesson: what must a designer know about the task before the first component is selected?

After this lesson, you will be able to:

- Describe a task as a cycle of steps, each with an actuator, a travel and a time.
- Calculate the force of a lift cylinder from the moments about the pivot of a boom.
- Explain why the largest force does not occur at the position with the largest moment.
- Calculate the pressure and the flow rate that each step requires.
- Identify the step with the largest pressure and the step with the largest flow rate.
- Compare the power that the actuators use with the power that the pump delivers.

The lesson builds on earlier lessons: the pressure-compensated pump (Lesson 5.3); the hydraulic power \( P = p \times Q \) (Lesson 5.4); the DCV with a closed center (Lesson 9.3); the force and the velocity of a cylinder, \( F = p \times A \) and \( v = Q / A \), and the arm of a loader as a lever (Lesson 10.2); and the speed and the pressure of a motor (Lesson 13.1).

## Operate the arm

The animation shows the arm from the side and its circuit. The two parts move together, and the arm repeats its cycle.

<iframe class="interactive" src="interactive/arm-cycle.html" title="The pick-and-place arm, one cycle: sliders for the weight of the crate and for the cycle time, and a Pause button. Left: an arm on a column with a lift cylinder, a boom with an extension cylinder, and a rotator motor with a gripper at its tip. The arm takes a crate from the ground and places it on a platform. Right: the circuit with a pressure-compensated pump, a relief valve and three directional control valves for the lift cylinder, the extension cylinder and the rotator motor. A table states the largest pressure, the largest flow rate, the cycle time and the largest power of the cycle"></iframe>

[Open the animation in a new tab](interactive/arm-cycle.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Observe one complete cycle. Write the ten steps in a list, each with the actuator that moves.
3. Use **Pause** at the end of steps 2, 3 and 5. At each, record the reach, the force of the lift cylinder and its pressure.
4. Observe the pressure of the lift cylinder while the extension cylinder moves. State why it changes although the lift cylinder does not move.
5. Find the step with the largest flow rate. Compare its pressure with the largest pressure of the cycle.
6. Change the weight of the crate to its smallest value and to its largest value. Record the largest pressure and the largest flow rate for each.
7. Select **Reset**. Change the cycle time to its shortest value. State which of the two largest values has changed.

## The task as a cycle

The first document of a design is a description of the task in numbers. For a machine that repeats a motion, this is a list of the steps of one **cycle**. Each step has one actuator, a travel and a time.

<p class="table-caption">Table 18.1-1. The cycle of the pick-and-place arm. Example values.</p>

| Step | Motion | Actuator | Travel | Time |
| --- | --- | --- | --- | --- |
| 1 | The gripper closes on the crate | Gripper | | 1 s |
| 2 | Raise the crate | Lift cylinder | 11.4 in (0.284 m) of stroke | 4 s |
| 3 | Extend the boom | Extension cylinder | 47.3 in (1.18 m) of stroke | 4 s |
| 4 | Turn the crate | Rotator motor | A quarter of a revolution | 2 s |
| 5 | Lower the crate to the platform | Lift cylinder | 4.1 in (0.104 m) of stroke | 2 s |
| 6 | The gripper opens | Gripper | | 1 s |
| 7 | Raise the empty boom | Lift cylinder | 4.1 in (0.104 m) of stroke | 2 s |
| 8 | Retract the boom | Extension cylinder | 47.3 in (1.18 m) of stroke | 4 s |
| 9 | Turn back | Rotator motor | A quarter of a revolution | 2 s |
| 10 | Lower the boom to the next crate | Lift cylinder | 11.4 in (0.284 m) of stroke | 4 s |

The cycle time is 26 s. The gripper is not treated in this chapter. In this cycle, one actuator moves at a time. This is the simplest case, and it is a decision of the designer: motions at the same time shorten the cycle and require a larger flow rate.

The travels follow from the geometry of the arm, which the designer draws to scale: the height of the column, the length of the boom, the positions of the crate and of the platform, and the two points at which the lift cylinder is attached.

## The force of the lift cylinder

The boom turns about a pivot at the top of the column. Three weights act on it: the crate, the gripper with the rotator, and the boom itself. Each weight \( W \) has a moment about the pivot, which is the weight multiplied by its horizontal distance \( x \) from the pivot. The lift cylinder holds the sum of these moments with its force \( F \) at the distance \( r \), which is the perpendicular distance from the pivot to the axis of the cylinder:

\[
F \times r = \sum W \times x \qquad \text{so} \qquad F = \frac{\sum W \times x}{r}
\]

This is the lever of Lesson 10.2. The weights act at distances of several feet (one to three meters), and the cylinder acts at a distance of approximately one foot (0.3 m). The force of the cylinder is therefore many times the weight of the crate.

Both sides of the equation change during the cycle.

- The moment of the weights increases with the reach. It is largest when the boom is extended and nearly horizontal.
- The distance \( r \) changes with the angle of the boom. In this arm, it becomes shorter as the boom rises.

<p class="table-caption">Table 18.1-2. The lift cylinder at five positions, with a crate of 200 lb (900 N). Values of the animation.</p>

| Position | Reach of the tip | Moment of the weights | Distance \( r \) | Force of the cylinder | Pressure |
| --- | --- | --- | --- | --- | --- |
| Crate at the ground, boom retracted | 71 in (1.78 m) | 21,300 in lb (2,400 N m) | 19.7 in (0.49 m) | 1,080 lb (4,900 N) | 610 psi (3.9 MPa) |
| Raised, retracted | 62 in (1.56 m) | 18,700 in lb (2,100 N m) | 12.9 in (0.32 m) | 1,450 lb (6,500 N) | 820 psi (5.2 MPa) |
| Raised, extended | 103 in (2.58 m) | 31,000 in lb (3,490 N m) | 12.9 in (0.32 m) | 2,400 lb (10,800 N) | 1,360 psi (8.6 MPa) |
| At the platform, with the crate | 116 in (2.90 m) | 34,800 in lb (3,920 N m) | 16.0 in (0.40 m) | 2,180 lb (9,800 N) | 1,230 psi (7.8 MPa) |
| At the platform, empty | 116 in (2.90 m) | 11,600 in lb (1,310 N m) | 16.0 in (0.40 m) | 730 lb (3,300 N) | 410 psi (2.6 MPa) |

The table has two results for the designer.

- The largest force is 2.2 times the force at the start of the lift. A cylinder that is sized for the crate at the ground cannot hold the extended boom.
- The largest moment occurs at the platform, and the largest force occurs with the boom raised and extended. At the raised position, the cylinder has a shorter distance from the pivot. The designer must examine every position of the cycle, not only the position with the longest reach.

## The pressure and the flow rate of each step

With a force and a piston area, the pressure of a cylinder is \( p = F / A \). With a travel, a time and an area, the flow rate is

\[
Q = \frac{A \times \text{stroke}}{t}
\]

For the motor, the flow rate is the displacement multiplied by the speed, and the pressure follows from the torque (Lesson 13.1).

<p class="table-caption">Table 18.1-3. The largest pressure and the flow rate of each actuator, with cylinders of 1.5 in (40 mm) bore. Values of the animation.</p>

| Actuator | Largest pressure at the actuator | Flow rate |
| --- | --- | --- |
| Lift cylinder | 1,360 psi (8.6 MPa) | 1.3 gpm (5.4 L/min) |
| Extension cylinder | 100 psi (0.6 MPa) | 5.4 gpm (22.3 L/min) |
| Rotator motor | 190 psi (1.4 MPa) | 0.3 gpm (1.2 L/min) |

The lift cylinder determines the pressure of the system. The extension cylinder determines the flow rate of the pump. They are different actuators, and they do not move at the same time.

## The power of the cycle

The power that an actuator uses is the pressure at the actuator multiplied by its flow rate. The largest value in this cycle is approximately 0.6 hp (0.5 kW), while the lift cylinder raises the crate.

The product of the largest pressure and the largest flow rate is much larger: 1,360 psi at 5.4 gpm is 4.3 hp (8.6 MPa at 22.3 L/min is 3.2 kW). This product is the **corner power**. The machine never uses it, because the largest pressure and the largest flow rate belong to different steps.

The pump of the animation is a pressure-compensated pump with a setting of 2,000 psi (14 MPa). It delivers every flow rate at this pressure, and each DCV throttles the difference to the pressure of its actuator. While the extension cylinder moves, the pump delivers 6.3 hp (5.2 kW), and the cylinder uses 0.3 hp (0.2 kW). The remainder becomes heat.

These numbers state the design problem of this chapter. A circuit that is simple to build can convert most of its power into heat. Lesson 18.2 selects the pressure, the cylinders and the pump so that the loss is acceptable.

## What the calculation does not include

The forces of this lesson are static: they hold the weights at a constant velocity. A real arm adds three effects.

- Each start and each stop of a motion requires a force to accelerate the load, and a crate that hangs from the tip swings.
- The seals of the cylinders and the pivots have friction.
- A crate can be heavier than specified.

A designer therefore multiplies the calculated force by a factor before the cylinder is selected. Lesson 18.2 uses this factor.

## Worked example: the lift cylinder at its worst position

=== "US customary"

    Given: the boom is raised to 30 degrees and extended. The tip is at a horizontal distance of 103.3 in from the pivot. The crate weighs 200 lb, and the gripper with the rotator weighs 40 lb. Both act at the tip. The boom weighs 120 lb and acts at one half of this distance. The perpendicular distance from the pivot to the axis of the lift cylinder is 12.9 in. The cylinder has a bore of 1.5 in. The extension cylinder has the same bore and extends 47.3 in in 4 s.

    Find: (a) the force and the pressure of the lift cylinder, and (b) the flow rate of the extension cylinder.

    Step 1: Moment of the weights about the pivot.

    \[
    \sum W \times x = (200 + 40)\ \text{lb} \times 103.3\ \text{in} + 120\ \text{lb} \times 51.7\ \text{in} = 24{,}790 + 6{,}200 = 30{,}990\ \text{in} \cdot \text{lb}
    \]

    Step 2: Force of the lift cylinder.

    \[
    F = \frac{30{,}990\ \text{in} \cdot \text{lb}}{12.9\ \text{in}} = 2{,}400\ \text{lb}
    \]

    Step 3: Piston area and pressure.

    \[
    A = \frac{\pi \times (1.5\ \text{in})^2}{4} = 1.767\ \text{in}^2 \qquad p = \frac{2{,}400\ \text{lb}}{1.767\ \text{in}^2} = 1{,}360\ \text{psi}
    \]

    Step 4: Flow rate of the extension cylinder.

    \[
    Q = \frac{1.767\ \text{in}^2 \times 47.3\ \text{in}}{4\ \text{s}} = 20.9\ \frac{\text{in}^3}{\text{s}} \times \frac{60\ \text{s}}{1\ \text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 5.4\ \text{gpm}
    \]

    The lift cylinder holds 2,400 lb, which is twelve times the weight of the crate, at 1,360 psi. The extension cylinder requires 5.4 gpm.

=== "SI (metric)"

    Given: the boom is raised to 30 degrees and extended. The tip is at a horizontal distance of 2.58 m from the pivot. The crate weighs 900 N, and the gripper with the rotator weighs 180 N. Both act at the tip. The boom weighs 540 N and acts at one half of this distance. The perpendicular distance from the pivot to the axis of the lift cylinder is 0.323 m. The cylinder has a bore of 40 mm. The extension cylinder has the same bore and extends 1.18 m in 4 s.

    Find: (a) the force and the pressure of the lift cylinder, and (b) the flow rate of the extension cylinder.

    Step 1: Moment of the weights about the pivot.

    \[
    \sum W \times x = (900 + 180)\ \text{N} \times 2.58\ \text{m} + 540\ \text{N} \times 1.29\ \text{m} = 2{,}786 + 697 = 3{,}483\ \text{N} \cdot \text{m}
    \]

    Step 2: Force of the lift cylinder.

    \[
    F = \frac{3{,}483\ \text{N} \cdot \text{m}}{0.323\ \text{m}} = 10{,}780\ \text{N}
    \]

    Step 3: Piston area and pressure.

    \[
    A = \frac{\pi \times (0.040\ \text{m})^2}{4} = 0.001257\ \text{m}^2 \qquad p = \frac{10{,}780\ \text{N}}{0.001257\ \text{m}^2} = 8{,}580{,}000\ \frac{\text{N}}{\text{m}^2} = 8.6\ \text{MPa}
    \]

    Step 4: Flow rate of the extension cylinder.

    \[
    Q = \frac{0.001257\ \text{m}^2 \times 1.18\ \text{m}}{4\ \text{s}} = 0.000371\ \frac{\text{m}^3}{\text{s}} \times \frac{1{,}000\ \text{L}}{1\ \text{m}^3} \times \frac{60\ \text{s}}{1\ \text{min}} = 22.2\ \frac{\text{L}}{\text{min}}
    \]

    The lift cylinder holds 10,780 N, which is twelve times the weight of the crate, at 8.6 MPa. The extension cylinder requires 22.2 L/min.

These are static, ideal values. The animation shows 22.3 L/min, because it uses the stroke without rounding.

## Back to the arm

The question was what a designer must know about the task before the first component is selected.

The designer must know the cycle: each step with its actuator, its travel and its time. From the geometry and the weights, the designer calculates the force of each actuator at every position, and finds the largest. From the travels and the times, the designer calculates the flow rate of each step, and finds the largest. For this arm, the lift cylinder with the extended boom requires the largest pressure, and the extension cylinder requires the largest flow rate.

These two values, with the list of the steps, are the specification for all the components that follow.

## Check your understanding

Check your understanding 1: Twelve times
{ .q-title }

The crate weighs 200 lb (900 N), and the lift cylinder holds 2,400 lb (10,800 N). Explain the difference without a calculation.

??? question answer "Answer"
    The boom is a lever. The crate acts at a long distance from the pivot, and the cylinder acts at a short distance. For equal moments, the force at the short distance must be larger in the ratio of the two distances. The weights of the boom and of the gripper add to it.

Check your understanding 2: The longest reach
{ .q-title }

A student sizes the lift cylinder for the position with the longest reach, because the moment of the weights is largest there. State the error for this arm.

??? question answer "Answer"
    The force of the cylinder is the moment divided by the distance of the cylinder axis from the pivot. This distance is shorter with the boom raised. The largest force occurs at the raised, extended position, and it is approximately 10% above the force at the longest reach.

Check your understanding 3: A faster cycle
{ .q-title }

The customer requests one half of the cycle time, with the same crate. State the change of the largest pressure and of the largest flow rate, with static forces.

??? question answer "Answer"
    The largest pressure does not change, because the static forces are the same. Each flow rate doubles, because each travel occurs in one half of the time. In a real machine, the forces to accelerate the load also increase.

Check your understanding 4: Two motions together
{ .q-title }

The designer lets the lift cylinder and the extension cylinder move at the same time. State one advantage and one consequence for the pump.

??? question answer "Answer"
    The cycle is shorter. The pump must deliver the sum of the two flow rates, and it must deliver it while the lift cylinder is at a high pressure, so the largest power of the cycle increases.

## What to remember

- A design begins with the task: a cycle of steps, each with an actuator, a travel and a time.
- The force of a lift cylinder follows from the moments about the pivot: \( F = \sum W \times x / r \).
- The force changes with the position. The designer examines every position of the cycle.
- The pressure of a step is \( p = F / A \), and its flow rate is \( Q = A \times \text{stroke} / t \).
- The actuator with the largest pressure and the actuator with the largest flow rate can be different, and they need not move at the same time.
- The corner power is the largest pressure multiplied by the largest flow rate. A machine often uses much less.
- Static forces do not include acceleration, friction and overload. A factor covers them.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. With which information does the design of a hydraulic machine begin?**

- The displacement of the pump
- The task: the loads, the travels and the times
- The relief valve setting

Every component follows from the task.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. The moment of the weights about the pivot is 30,000 in lb (3,400 N m). The axis of the lift cylinder is 12 in (0.3 m) from the pivot. What is the force of the cylinder?**

- 2,500 lb (11,300 N)
- 360,000 lb (1,020 N)
- 30,000 lb (3,400 N)

The force is the moment divided by the distance.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Why does the pressure of the lift cylinder increase while the extension cylinder extends the boom?**

- The pump delivers more flow
- The lift cylinder moves
- The reach increases, so the moment of the weights increases

The lift cylinder holds a larger moment at the same distance from the pivot.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A cylinder with a piston area of 2 in² (12 cm²) must travel 30 in (75 cm) in 5 s. What flow rate does it require?**

- 60 in³/s (900 cm³/s)
- 12 in³/s (180 cm³/s)
- 300 in³/s (4,500 cm³/s)

The flow rate is the area multiplied by the stroke, divided by the time.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. In the cycle of this lesson, which actuator determines the flow rate of the pump?**

- The extension cylinder
- The lift cylinder
- The rotator motor

It has the longest stroke in the shortest time.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. What is the corner power?**

- The power at the start of the cycle
- The power that becomes heat
- The largest pressure multiplied by the largest flow rate

A machine uses it only if the largest pressure and the largest flow rate occur at the same time.
{: .why }
</div>

## Practice questions

Practice 1: A moment and a force
{ .q-title }

=== "US customary"

    A boom carries 300 lb at a horizontal distance of 90 in from its pivot. The boom weighs 100 lb and acts at 45 in. The axis of the lift cylinder is 15 in from the pivot. Calculate the force of the cylinder.

    ??? question answer "Answer"
        \( \sum W \times x = 300 \times 90 + 100 \times 45 = 31{,}500 \) in lb. \( F = 31{,}500 / 15 = 2{,}100 \) lb.

=== "SI (metric)"

    A boom carries 1,400 N at a horizontal distance of 2.2 m from its pivot. The boom weighs 450 N and acts at 1.1 m. The axis of the lift cylinder is 0.4 m from the pivot. Calculate the force of the cylinder.

    ??? question answer "Answer"
        \( \sum W \times x = 1{,}400 \times 2.2 + 450 \times 1.1 = 3{,}575 \) N m. \( F = 3{,}575 / 0.4 = 8{,}940 \) N.

Practice 2: The pressure
{ .q-title }

=== "US customary"

    The cylinder of Practice 1 has a bore of 2 in. Calculate the pressure.

    ??? question answer "Answer"
        \( A = 3.14 \) in². \( p = 2{,}100 / 3.14 = 669 \) psi.

=== "SI (metric)"

    The cylinder of Practice 1 has a bore of 50 mm. Calculate the pressure.

    ??? question answer "Answer"
        \( A = 0.001963 \) m². \( p = 8{,}940 / 0.001963 = 4{,}550{,}000 \) N/m², which is 4.6 MPa.

Practice 3: The flow rate of a step
{ .q-title }

=== "US customary"

    A cylinder with a bore of 2 in must extend 24 in in 3 s. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = 3.14 \times 24 / 3 = 25.1 \) in³/s, which is \( 25.1 \times 60 / 231 = 6.5 \) gpm.

=== "SI (metric)"

    A cylinder with a bore of 50 mm must extend 0.6 m in 3 s. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = 0.001963 \times 0.6 / 3 = 0.000393 \) m³/s, which is 23.6 L/min.

Practice 4: The rotator
{ .q-title }

=== "US customary"

    A rotator motor with 10 in³/rev must turn a quarter of a revolution in 2 s against a torque of 300 in lb. Calculate the flow rate and the pressure difference.

    ??? question answer "Answer"
        The motor requires \( 10 \times 0.25 = 2.5 \) in³ in 2 s, which is 1.25 in³/s or 0.32 gpm. \( \Delta p = 2\pi \times 300 / 10 = 188 \) psi.

=== "SI (metric)"

    A rotator motor with 160 cm³/rev must turn a quarter of a revolution in 2 s against a torque of 35 N m. Calculate the flow rate and the pressure difference.

    ??? question answer "Answer"
        The motor requires \( 160 \times 0.25 = 40 \) cm³ in 2 s, which is 20 cm³/s or 1.2 L/min. \( \Delta p = 2\pi \times 35 / 0.00016 = 1{,}370{,}000 \) N/m², which is 1.4 MPa.

Practice 5: The corner power
{ .q-title }

=== "US customary"

    A cycle has a largest pressure of 1,800 psi and a largest flow rate of 8 gpm, in different steps. The largest power of a step is 1.5 hp. Calculate the corner power, and compare.

    ??? question answer "Answer"
        \( 8 \) gpm is 30.8 in³/s. \( P = 1{,}800 \times 30.8 = 55{,}440 \) in lb/s, which is 8.4 hp. The corner power is more than five times the largest power that the machine uses.

=== "SI (metric)"

    A cycle has a largest pressure of 12 MPa and a largest flow rate of 30 L/min, in different steps. The largest power of a step is 1.1 kW. Calculate the corner power, and compare.

    ??? question answer "Answer"
        \( 30 \) L/min is 0.0005 m³/s. \( P = 12{,}000{,}000 \times 0.0005 = 6{,}000 \) W, which is 6.0 kW. The corner power is more than five times the largest power that the machine uses.

Practice 6: A lighter crate
{ .q-title }

The crate of the worked example is replaced by a crate of one half of the weight. Does the largest force of the lift cylinder decrease to one half? Explain.

??? question answer "Answer"
    No. The moment of the crate is one half, but the moments of the gripper, the rotator and the boom do not change. In US customary units, the moment decreases from 30,990 in lb to 20,660 in lb, and the force from 2,400 lb to 1,600 lb. In SI units, the moment decreases from 3,483 N m to 2,322 N m, and the force from 10,780 N to 7,190 N.

## Challenge problem

The customer changes the task: the platform is 20 in (0.5 m) farther from the column, and the crate weighs 250 lb (1,100 N). The designer extends the boom further and keeps the angle of 30 degrees for the raised position. At this position, the tip is then at 120.7 in (3.02 m) from the pivot, and the distance of the cylinder axis from the pivot is still 12.9 in (0.323 m). The extension cylinder must now travel 67.4 in (1.68 m) in the same 4 s. Calculate the new force and pressure of the lift cylinder with a bore of 1.5 in (40 mm), and the new flow rate of the extension cylinder. The pump has a pressure setting of 2,000 psi (14 MPa). State whether the lift cylinder can still hold the load, and name two changes of the design that the designer can consider.

??? question "What a good answer includes"
    - The moment: US customary, \( (250 + 40) \times 120.7 + 120 \times 60.35 = 35{,}000 + 7{,}240 = 42{,}240 \) in lb. SI, \( (1{,}100 + 180) \times 3.02 + 540 \times 1.51 = 3{,}866 + 815 = 4{,}681 \) N m.
    - The force: \( 42{,}240 / 12.9 = 3{,}270 \) lb (\( 4{,}681 / 0.323 = 14{,}490 \) N).
    - The pressure: \( 3{,}270 / 1.767 = 1{,}850 \) psi (\( 14{,}490 / 0.001257 = 11.5 \) MPa).
    - This is below the pressure setting of 2,000 psi (14 MPa), but the margin is only approximately 7% in US customary units and 18% in SI units. With acceleration, friction and a heavier crate, the cylinder cannot hold the load reliably.
    - The flow rate of the extension cylinder: \( 1.767 \times 67.4 / 4 = 29.8 \) in³/s, which is 7.7 gpm (\( 0.001257 \times 1.68 / 4 = 0.000528 \) m³/s, which is 31.7 L/min).
    - Two changes: a lift cylinder with a larger bore, which reduces the pressure and increases the flow rate of the lift; or a cylinder that is attached farther from the pivot, which increases the distance \( r \) and the stroke. A statement that a longer boom also weighs more, which the calculation has not included.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
