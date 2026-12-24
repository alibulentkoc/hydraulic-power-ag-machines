# Lesson 11.1 The Scissor Lift Table: The Speed of the Lift and of the Descent

<p class="lesson-path">Chapter 11. The Scissor Lift Table: Flow Control Valves | Lesson 11.1 of 3</p>

A repair shop has a scissor lift table. The mechanic raises an engine on it, works at a convenient height, and lowers it again. The table rises in the same time with an engine on it and without one. The descent is different. The lowering line has a needle valve, and the mechanic has set it for a heavy engine. With this setting, the empty table requires more than twice the time for the descent. When the mechanic opens the needle valve for the empty table and forgets to close it, the next heavy load descends fast and lands hard.

The question for this lesson: what determines the speed of the table in each direction, and why does the load change the descent and not the lift?

After this lesson, you will be able to:

- Describe the circuit of a scissor lift table, and state the condition of each component while the table rises, holds and descends.
- Calculate the force of the lift cylinder from the load and the angle of the arms, and explain why the pressure is highest when the table is low.
- Calculate the time of the lift from the stroke, the area and the flow rate of the pump.
- Explain why the pump determines the speed of the lift and a valve determines the speed of the descent.
- State how the time of the descent changes with the load for a needle valve and for a pressure-compensated flow control valve.
- State the safety rules for work on and under a lift table.

The lesson builds on earlier lessons: the "power up, gravity down" circuit of the liftgate, with its check valve, its normally closed lowering valve and its orifice (Lesson 9.1); force is pressure multiplied by area, and speed is flow rate divided by area (Lesson 10.2); the force of a cylinder on a lever is not the load (Lesson 10.2); and the relief valve limits the pressure (Lesson 8.2).

## Operate the table

The animation shows the table at the left and the circuit of its power unit at the right. The two parts move together.

<iframe class="interactive" src="interactive/scissor-table.html" title="A scissor lift table: push buttons for Raise, Released and Lower, a slider for the load, a selection of a needle valve or a pressure-compensated flow control valve for the descent, a slider for the opening of the valve, a drawing of the table with its lift cylinder, the circuit of the power unit with a motor, a pump, a relief valve, a check valve, a lowering valve, a flow control valve and a single-acting cylinder, and a table that states the pressure, the force of the cylinder, the flow rate through the valve and the time for a descent"></iframe>

[Open the animation in a new tab](interactive/scissor-table.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Raise**, and hold it until the table is at full height. Observe the pressure in the lift cylinder during the lift, and state where it is highest.
3. Select **Released** at half height. Name the two valves that trap the oil.
4. Read the force of the lift cylinder, and compare it with the load.
5. With the **Needle valve**, select **Lower**. Read the time for a complete descent. Raise the table again, double the load, and read the time again.
6. Set the load to zero, and read the time for a complete descent.
7. Select the **Compensated valve**, and repeat steps 5 and 6.
8. Increase the load until the table does not rise from its lowest position. Read the condition of the relief valve.

## The circuit of the table

The power unit of the table is the power unit of the liftgate of Lesson 9.1, with one change.

- Rise: the Raise button starts the electric motor. The pump delivers oil through the check valve to the single-acting lift cylinder. The lowering valve is closed.
- Hold: both buttons are released, and the motor stops. The check valve and the lowering valve are closed, so the oil in the cylinder is trapped. Both valves seal with a seat, so the table does not drift.
- Descent: the Lower button energizes the solenoid of the lowering valve. The motor stays off. The weight of the platform and its load pushes the oil out of the cylinder, through the lowering valve and the flow control valve, to the reservoir.

The change is the last component. The liftgate has a fixed orifice in its lowering line. The table has a **flow control valve**: a valve that limits a flow rate, and with it the speed of an actuator. Lesson 11.2 describes its types.

<p class="table-caption">Table 11.1-1. The components of the power unit in the three conditions.</p>

| Component | Rise | Hold | Descent |
| --- | --- | --- | --- |
| Electric motor and pump | Run | Stopped | Stopped |
| Check valve | Open, free flow to the cylinder | Closed by the pressure of the load | Closed |
| Lowering valve (2/2, solenoid, normally closed) | Closed | Closed | Open, solenoid energized |
| Flow control valve | No flow | No flow | Limits the flow rate from the cylinder |
| Relief valve | Closed, unless the table is overloaded or at full height | Closed | Closed |
| Lift cylinder | Extends | Holds with trapped oil | Retracts under the load |

## The scissor: a large force when the table is low

The arms of the table cross at a center pin. At one side, the ends of the arms have fixed pins. At the other side, they have rollers. In the animation, a horizontal lift cylinder in the base pushes the lower roller toward the fixed pin. The arms become steeper, and the platform rises.

The work at the cylinder equals the work at the platform, if friction is ignored. With arms at the angle \( \theta \) to the horizontal, this gives the force of the cylinder.

\[
F = \frac{W}{\tan \theta}
\]

\( W \) is the weight of the platform and its load.

<p class="table-caption">Table 11.1-2. The force of a horizontal lift cylinder as a multiple of the weight.</p>

| Angle of the arms | \( F / W \) |
| --- | --- |
| 10° | 5.7 |
| 20° | 2.7 |
| 30° | 1.7 |
| 45° | 1.0 |

At 10°, the cylinder pushes with 5.7 times the weight. The pressure is therefore highest when the table is at its lowest position, and it decreases as the table rises. A table that starts to rise continues to full height, and an overloaded table does not leave its lowest position.

The same relation applies to the speeds, in reverse. For one unit of rod travel, the platform rises by \( 1 / \tan \theta \) units. With a constant speed of the rod, the platform moves fast when the table is low and more slowly near full height.

This is the lesson of the loader arms in Lesson 10.2 again: the force of the cylinder is not the load. The manufacturer of a table states its capacity, and the cylinder force and the relief valve setting follow from the design of the scissor. Many tables have a cylinder at an angle between the arms or the base, which reduces the force at the lowest position.

## The lift: the pump determines the speed

While the table rises, all of the flow of the pump enters the cylinder. The speed of the rod is the flow rate divided by the area of the piston, and the time of the lift is the volume of the stroke divided by the flow rate.

\[
t_{lift} = \frac{A \times s}{Q}
\]

The load is not in this equation. A larger load increases the pressure, and the electric motor draws more current, but a fixed-displacement pump delivers almost the same flow rate. The table therefore rises in almost the same time with any load below its capacity.

## The descent: a valve determines the speed

During the descent, the pump is stopped. The load is the source of the pressure, and the oil leaves through the flow control valve. The flow rate through this valve determines the speed of the rod.

With a **needle valve**, the flow rate depends on the opening and on the pressure before the valve. It increases with the square root of this pressure, as for the orifice of the liftgate. A larger load produces a higher pressure, so the table descends faster. The descent also changes with the height, because the pressure is highest when the table is low. One setting of the needle valve suits one load.

With a **pressure-compensated flow control valve**, the flow rate stays at its set value while the pressure changes. The table descends in the same time with any load. Lesson 11.2 explains how the valve does this.

In both cases, the valve converts the energy of the raised load into heat. The oil that leaves the valve is warmer than the oil that enters it.

## Worked example: the pressure, the lift and the descent

=== "US customary"

    Given: a table with arms of 48 in that move between 10° and 45°. The platform weighs 400 lb, and the load is 1,500 lb. The lift cylinder has a bore of 3 in, and the pump delivers 2 gpm.

    Find: (a) the force of the cylinder and the pressure at the lowest position, (b) the pressure at full height, (c) the stroke and the time of the lift, and (d) the ratio of the times of the descent with a needle valve for a load of 3,000 lb and for a load of 1,500 lb.

    Step 1: Force and pressure at 10°. The weight is \( 400 + 1{,}500 = 1{,}900 \) lb, and the area of the piston is 7.07 in².

    \[
    F = \frac{1{,}900\ \text{lb}}{\tan 10°} = 10{,}780\ \text{lb} \qquad p = \frac{10{,}780\ \text{lb}}{7.07\ \text{in}^2} = 1{,}524\ \text{psi}
    \]

    Step 2: Pressure at 45°.

    \[
    F = \frac{1{,}900\ \text{lb}}{\tan 45°} = 1{,}900\ \text{lb} \qquad p = \frac{1{,}900\ \text{lb}}{7.07\ \text{in}^2} = 269\ \text{psi}
    \]

    Step 3: Stroke. The distance between the fixed pin and the roller is the length of the arm multiplied by \( \cos \theta \).

    \[
    s = 48\ \text{in} \times (\cos 10° - \cos 45°) = 48\ \text{in} \times (0.985 - 0.707) = 13.3\ \text{in}
    \]

    Step 4: Time of the lift. The flow rate is \( 2 \times 231 / 60 = 7.7 \) in³/s.

    \[
    t_{lift} = \frac{7.07\ \text{in}^2 \times 13.3\ \text{in}}{7.7\ \text{in}^3/\text{s}} = 12.2\ \text{s}
    \]

    Step 5: Descent with a needle valve. At each height, the pressure is in proportion to the weight, and the flow rate is in proportion to the square root of the pressure. The time is therefore in proportion to 1 divided by the square root of the weight.

    \[
    \frac{t_{3000}}{t_{1500}} = \sqrt{\frac{400 + 1{,}500}{400 + 3{,}000}} = \sqrt{\frac{1{,}900}{3{,}400}} = 0.75
    \]

    The pressure decreases from 1,524 psi to 269 psi during the lift. The table rises in 12.2 s with any load. With the needle valve, twice the load descends in 75% of the time, and the empty table requires \( \sqrt{1{,}900 / 400} = 2.2 \) times the time.

=== "SI (metric)"

    Given: a table with arms of 1,200 mm that move between 10° and 45°. The platform has a mass of 180 kg, and the load is 700 kg. The lift cylinder has a bore of 80 mm, and the pump delivers 8 L/min.

    Find: (a) the force of the cylinder and the pressure at the lowest position, (b) the pressure at full height, (c) the stroke and the time of the lift, and (d) the ratio of the times of the descent with a needle valve for a load of 1,400 kg and for a load of 700 kg.

    Step 1: Force and pressure at 10°. The weight is \( (180 + 700)\ \text{kg} \times 9.81\ \text{m/s}^2 = 8{,}633 \) N, and the area of the piston is 5,027 mm².

    \[
    F = \frac{8{,}633\ \text{N}}{\tan 10°} = 48{,}960\ \text{N} \qquad p = \frac{48{,}960\ \text{N}}{5{,}027\ \text{mm}^2} = 9.74\ \text{MPa}
    \]

    Step 2: Pressure at 45°.

    \[
    F = \frac{8{,}633\ \text{N}}{\tan 45°} = 8{,}633\ \text{N} \qquad p = \frac{8{,}633\ \text{N}}{5{,}027\ \text{mm}^2} = 1.72\ \text{MPa}
    \]

    Step 3: Stroke. The distance between the fixed pin and the roller is the length of the arm multiplied by \( \cos \theta \).

    \[
    s = 1{,}200\ \text{mm} \times (\cos 10° - \cos 45°) = 1{,}200\ \text{mm} \times (0.985 - 0.707) = 333\ \text{mm}
    \]

    Step 4: Time of the lift. The flow rate is \( 8 \times 1{,}000{,}000 / 60 = 133{,}300 \) mm³/s.

    \[
    t_{lift} = \frac{5{,}027\ \text{mm}^2 \times 333\ \text{mm}}{133{,}300\ \text{mm}^3/\text{s}} = 12.6\ \text{s}
    \]

    Step 5: Descent with a needle valve. At each height, the pressure is in proportion to the weight, and the flow rate is in proportion to the square root of the pressure. The time is therefore in proportion to 1 divided by the square root of the weight.

    \[
    \frac{t_{1400}}{t_{700}} = \sqrt{\frac{180 + 700}{180 + 1{,}400}} = \sqrt{\frac{880}{1{,}580}} = 0.75
    \]

    The pressure decreases from 9.74 MPa to 1.72 MPa during the lift. The table rises in 12.6 s with any load. With the needle valve, twice the load descends in 75% of the time, and the empty table requires \( \sqrt{880 / 180} = 2.2 \) times the time.

These are ideal values for the example table of the animation, without friction and without the weight of the arms.

## Back to the table in the shop

The question was what determines the speed of the table in each direction, and why the load changes the descent and not the lift.

During the lift, the pump determines the speed. It delivers its flow rate at any pressure below the relief valve setting, so the load changes the pressure and not the time. During the descent, the pump is stopped, and the flow control valve determines the speed. A needle valve passes more oil at a higher pressure, so the heavy engine descended fast and the empty table slowly. A pressure-compensated flow control valve keeps its flow rate, and the table descends in the same time with any load.

!!! warning "Safety: work on and under a lift table"
    Trapped oil holds a raised table. Before work under the platform, the maintenance prop of the manufacturer is installed, as for any raised load (Lesson 10.1). The load is placed over the center of the platform and does not exceed the capacity on the nameplate. No person stands on a table that is not designed for persons. Hands and feet stay away from the arms during the descent: the scissor closes with a large force. Many tables have a valve at the port of the cylinder that closes when the flow rate exceeds a limit, so that the table does not fall if a hose fails.

## Check your understanding

Check your understanding 1: The time of the lift
{ .q-title }

The load on the table is doubled, and it is still below the capacity. State what happens to the pressure, to the current of the motor and to the time of the lift.

??? question answer "Answer"
    The pressure increases almost in proportion to the weight of the platform and the load. The motor draws more current, because the hydraulic power is larger. The time of the lift is almost the same, because the pump delivers almost the same flow rate.

Check your understanding 2: Where the table stalls
{ .q-title }

An overloaded table does not rise from its lowest position. An operator lifts the platform slightly with a jack, and the table then rises to full height. Explain.

??? question answer "Answer"
    The force of the cylinder is the weight divided by the tangent of the angle of the arms. At the lowest position, the angle is smallest, and the pressure is highest. At a slightly larger angle, the pressure is below the relief valve setting. The table is still overloaded: its structure and its stability are designed for the capacity on the nameplate.

Check your understanding 3: The valve for the descent
{ .q-title }

A table carries loads between zero and its capacity, and the descent must take the same time for all of them. Name the valve, and state why a needle valve is not suitable.

??? question answer "Answer"
    A pressure-compensated flow control valve. The flow rate through a needle valve increases with the pressure before it, so each load descends in a different time.

## What to remember

- The table has the "power up, gravity down" circuit: a pump and a check valve for the lift, and a lowering valve and a flow control valve for the descent.
- The force of a horizontal lift cylinder is the weight divided by the tangent of the angle of the arms. The pressure is highest at the lowest position.
- During the lift, the flow rate of the pump determines the speed. The load changes the pressure, not the time.
- During the descent, the flow control valve determines the speed.
- The flow rate through a needle valve increases with the square root of the pressure before it, so a larger load descends faster.
- A pressure-compensated flow control valve keeps its flow rate when the load changes.
- The valve converts the energy of the raised load into heat.
- The maintenance prop is installed before work under the platform.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What determines the speed of the table during the lift?**

- The load
- The flow rate of the pump
- The setting of the flow control valve

All of the flow of the pump enters the cylinder, and the speed of the rod is the flow rate divided by the area.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. At which position is the pressure in a horizontal lift cylinder highest?**

- At the lowest position
- At half height
- At full height

The force is the weight divided by the tangent of the angle of the arms, and the angle is smallest at the lowest position.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. During the descent, which components are in operation?**

- The motor, the pump and the check valve
- The motor and the relief valve
- The lowering valve and the flow control valve

The motor is stopped. The load pushes the oil through the open lowering valve and the flow control valve.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. A needle valve controls the descent. The load is larger. What happens?**

- The table descends faster
- The table descends more slowly
- The time of the descent is the same

A larger load produces a higher pressure, and the flow rate through the needle valve increases with the pressure.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Which valve gives the same time of the descent for all loads?**

- A fixed orifice
- A pressure-compensated flow control valve
- A check valve

It keeps its flow rate while the pressure before it changes.
{: .why }
</div>

## Practice questions

Practice 1: The force of the cylinder
{ .q-title }

=== "US customary"

    The platform and the load of a table weigh 2,600 lb together. Calculate the force of a horizontal lift cylinder at 15° and at 40°.

    ??? question answer "Answer"
        At 15°: \( 2{,}600 / \tan 15° = 2{,}600 / 0.268 = 9{,}700 \) lb. At 40°: \( 2{,}600 / 0.839 = 3{,}100 \) lb.

=== "SI (metric)"

    The platform and the load of a table have a mass of 1,200 kg together. Calculate the force of a horizontal lift cylinder at 15° and at 40°.

    ??? question answer "Answer"
        The weight is 11,770 N. At 15°: \( 11{,}770 / 0.268 = 43{,}900 \) N, which is 43.9 kN. At 40°: \( 11{,}770 / 0.839 = 14{,}000 \) N, which is 14.0 kN.

Practice 2: The capacity at the lowest position
{ .q-title }

=== "US customary"

    The table of the worked example has a relief valve setting of 2,500 psi. Calculate the largest load that the table raises from its lowest position.

    ??? question answer "Answer"
        The largest force is \( 2{,}500 \times 7.07 = 17{,}670 \) lb. The largest weight is \( 17{,}670 \times \tan 10° = 3{,}116 \) lb. The platform weighs 400 lb, so the largest load is approximately 2,700 lb.

=== "SI (metric)"

    The table of the worked example has a relief valve setting of 16 MPa. Calculate the largest load that the table raises from its lowest position.

    ??? question answer "Answer"
        The largest force is \( 16 \times 5{,}027 = 80{,}400 \) N. The largest weight is \( 80{,}400 \times \tan 10° = 14{,}180 \) N, which is a mass of 1,445 kg. The platform has 180 kg, so the largest load is approximately 1,265 kg.

Practice 3: A faster lift
{ .q-title }

=== "US customary"

    The owner of the table of the worked example wants a lift in 8 s. Calculate the flow rate of the pump that this requires, and state what else changes.

    ??? question answer "Answer"
        \( Q = 7.07 \times 13.3 / 8 = 11.8 \) in³/s, which is 3.1 gpm. The hydraulic power increases in the same proportion, so the motor and the battery or the supply must deliver more power.

=== "SI (metric)"

    The owner of the table of the worked example wants a lift in 8 s. Calculate the flow rate of the pump that this requires, and state what else changes.

    ??? question answer "Answer"
        \( Q = 5{,}027 \times 333 / 8 = 209{,}200 \) mm³/s, which is 12.6 L/min. The hydraulic power increases in the same proportion, so the motor and its supply must deliver more power.

Practice 4: The time of the descent
{ .q-title }

=== "US customary"

    A needle valve is set so that the table of the worked example descends in 16 s with a load of 1,500 lb. Estimate the time with a load of 600 lb.

    ??? question answer "Answer"
        \( t = 16 \times \sqrt{1{,}900 / 1{,}000} = 16 \times 1.38 = 22 \) s.

=== "SI (metric)"

    A needle valve is set so that the table of the worked example descends in 16 s with a load of 700 kg. Estimate the time with a load of 270 kg.

    ??? question answer "Answer"
        \( t = 16 \times \sqrt{880 / 450} = 16 \times 1.40 = 22 \) s.

Practice 5: The heat of the descent
{ .q-title }

=== "US customary"

    A load of 1,500 lb on a platform of 400 lb descends 25 in. Calculate the energy that the flow control valve converts into heat, in ft lb, without friction.

    ??? question answer "Answer"
        \( E = 1{,}900\ \text{lb} \times 25\ \text{in} = 47{,}500\ \text{in} \cdot \text{lb} \), which is \( 3{,}960\ \text{ft} \cdot \text{lb} \).

=== "SI (metric)"

    A load of 700 kg on a platform of 180 kg descends 640 mm. Calculate the energy that the flow control valve converts into heat, without friction.

    ??? question answer "Answer"
        \( E = 8{,}633\ \text{N} \times 0.64\ \text{m} = 5{,}525 \) J, which is 5.5 kJ.

## Challenge problem

A manufacturer designs a table for loads up to 2,000 lb (900 kg) with the arms and the cylinder of the worked example. (a) Calculate the pressure at the lowest position with the full load, and select a relief valve setting with a margin of approximately 10%. (b) The descent must take 15 s with any load. Calculate the flow rate at which the flow control valve is set, and name the type of valve. (c) The same valve is replaced by a needle valve that is set for 15 s at full load. Estimate the time of the descent of the empty table. (d) Name two safety devices of the table, and state the hazard that each one prevents.

??? question "What a good answer includes"
    - (a) US customary: the weight is 2,400 lb, the force is \( 2{,}400 / \tan 10° = 13{,}610 \) lb, and the pressure is 1,925 psi. A setting of approximately 2,100 psi. SI: the weight is 10,590 N, the force is 60,100 N, and the pressure is 11.9 MPa. A setting of approximately 13 MPa.
    - (b) The volume of the stroke is \( 7.07 \times 13.3 = 94 \) in³, so the flow rate is 6.3 in³/s, which is 1.6 gpm. SI: \( 5{,}027 \times 333 = 1{,}674{,}000 \) mm³, so the flow rate is 111,600 mm³/s, which is 6.7 L/min. A pressure-compensated flow control valve.
    - (c) US customary: \( 15 \times \sqrt{2{,}400 / 400} = 37 \) s. SI: \( 15 \times \sqrt{1{,}080 / 180} = 37 \) s.
    - (d) The maintenance prop, against the descent of the platform during work under it. A valve at the port of the cylinder that closes at a flow rate above a limit, against a fall of the table if a hose fails. The relief valve, against an overload of the structure, is a third.


*[DCV]: directional control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
