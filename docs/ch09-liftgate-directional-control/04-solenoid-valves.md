# Lesson 9.4 Solenoid Valves: Control with a Switch

<p class="lesson-path">Chapter 9. The Liftgate: Directional Control Valves | Lesson 9.4 of 5</p>

One morning the liftgate of Lesson 9.1 raises its platform normally. When the driver holds the Lower button, nothing happens. The platform stays at the level of the bed with a pallet on it. No oil leaks, and the motor ran a moment ago, so the battery is not empty. The lowering valve is a solenoid valve: a wire leads to it, and no lever is near it.

The question for this lesson: how does an electric current move a valve, and how can a technician decide within one minute whether the fault is electrical or hydraulic?

After this lesson, you will be able to:

- Explain how a solenoid moves the spool or the poppet of a valve.
- Identify the symbols of solenoid valves.
- Calculate the current and the power of a coil with Ohm's law.
- Explain the function of the manual override, and use it to separate an electrical fault from a hydraulic fault.
- Explain why a cylinder with an on/off valve stops with an overshoot.
- State what a solenoid valve does when the electrical power fails.

The lesson builds on earlier lessons: the solenoid and the spring of the lowering valve, and the normal position (Lesson 9.1); the spool valve with four ports and three positions (Lesson 9.2); center positions (Lesson 9.3); and the speed of a cylinder is the flow rate divided by the area of the piston (Lesson 5.1).

The lesson also uses three electrical quantities. A **voltage**, in volts (V), drives a **current**, in amperes (A), through a conductor. The **resistance** of the conductor, in ohms, limits the current.

## Switch a solenoid valve

The animation shows a 4/3 valve with two solenoids as a section view, with its cylinder. Its ISO symbol is at the upper left.

<iframe class="interactive" src="interactive/solenoid-valve.html" title="Inside a solenoid valve: a switch for solenoid a, off or solenoid b, a slider for the voltage at the coil, buttons for the manual override, a section view of the valve with its two coils, armatures, push pins, springs, spool and ports, a cylinder, the ISO symbol, and tiles that state the coil current, the coil power, the spool position and the path of the oil"></iframe>

[Open the animation in a new tab](interactive/solenoid-valve.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Solenoid a**. Follow the sequence: coil, armature, push pin, spool. Read the current.
3. Find the box of the ISO symbol that is now at the port lines.
4. Select **Off**. State what returns the spool.
5. With a solenoid switched on, decrease the voltage in steps. Find the voltage at which the spool no longer moves, and read the current at this point.
6. Keep this low voltage, and select **Push a** at the manual override. State what this test shows.

## From a lever to a switch

A lever moves a spool by hand. A **solenoid** moves it with an electric current. A solenoid is a coil of copper wire around an iron core. The part of the core that moves is the **armature**.

1. A switch or a controller connects the coil to the voltage of the machine.
2. The current in the coil produces a magnetic field.
3. The field pulls the armature into the coil.
4. The armature pushes a pin, and the pin moves the spool. In a poppet valve such as the lowering valve of the liftgate, the armature lifts the poppet from its seat, directly or through a small pilot stage.
5. When the current stops, a spring returns the spool or the poppet.

The hydraulic part of the valve is unchanged. Only the device that moves it is different.

A solenoid valve has three advantages over a lever valve. A wire is easier to route than a hose or a linkage, so the valve can be mounted beside its cylinder, far from the operator. A push button can replace a lever. And a controller can give the command in place of a person: by time, by a position, by the ground speed or by a map of the field.

<figure markdown>
![Four symbols. A solenoid: a small rectangle with an oblique line, at the end of a valve. A valve with four ports and two positions, with one solenoid and a spring. A valve with four ports and three positions, with two solenoids and centering springs. A proportional valve: the same symbol with an arrow through each solenoid and two additional lines along the boxes.](assets/solenoid-symbols.svg)
<figcaption>Figure 9.4-1. Symbols of solenoid valves. Simplified.</figcaption>
</figure>

In the symbol, each solenoid is drawn beside the box that it selects. When a solenoid is energized, the box beside it is at the port lines. A valve with one solenoid and a spring has two positions. A valve with two solenoids and centering springs has three, and it is in its center position when neither solenoid is energized.

## The current and the power of a coil

The current in a coil follows Ohm's law:

\[
I = \frac{V}{R}
\]

In this equation, \( I \) is the current in amperes, \( V \) is the voltage at the coil in volts, and \( R \) is the resistance of the coil in ohms. The electrical power of the coil, in watts, is

\[
P = V \times I
\]

The force of a solenoid increases with the current. A low voltage at the coil therefore gives a weak solenoid, and below a certain voltage the solenoid cannot move the spool against its spring. You found this voltage in step 5.

<p class="table-caption">Table 9.4-1. Data of a solenoid coil on a mobile machine. Typical values. The data sheet of the valve states the values for a valve.</p>

| Property | Typical value |
| --- | --- |
| Supply voltage | 12 V, on some machines 24 V |
| Resistance of a 12 V coil | 5 to 10 ohms |
| Current | 1.2 to 2.5 A |
| Power | 15 to 30 W |
| Lowest voltage that still moves the valve | Approximately 75% to 85% of the rated voltage |

A coil converts its electrical power into heat, so an energized coil is warm. This is normal. A coil must match the voltage of the machine: a 24 V coil on a 12 V machine receives one half of its current and does not move the valve, and a 12 V coil on a 24 V machine overheats and fails.

## The manual override

Most solenoid valves have a **manual override**: a pin or a button at the end of the solenoid. A person who pushes it with a tool moves the spool or the poppet by hand, without any current.

The override gives one test that separates the two systems.

- The actuator moves with the override and not with the switch. The hydraulic side is in good condition. The fault is electrical: a fuse, a switch, a connector, a broken wire, a poor ground connection or the coil.
- The actuator does not move with the override either. The fault is hydraulic, or the spool or the poppet is stuck.

!!! warning "Safety: the machine moves when the override is pushed"
    The override bypasses every switch and every safety function of the controller. Before it is pushed, make certain that no person is near the part of the machine that will move. On the liftgate, the platform lowers with its load as soon as the override of the lowering valve is pushed. Follow the instructions of the manufacturer.

## On or off

A standard solenoid valve is an **on/off valve**. Its spool is at one end of its travel or in its normal position. It has no position between, so the flow rate is zero or the full value, and the cylinder moves at its full speed or does not move.

This is suitable for tasks with two end positions: fold or unfold, open or close, raise or lower. It is not suitable for a soft start, a slow approach or an exact position.

A valve and its controller require a short time to respond. During this time the cylinder continues at its full speed, so it passes the point at which it was to stop:

\[
\text{overshoot} = v \times t_\text{delay}
\]

In this equation, \( v \) is the speed of the cylinder, and \( t_\text{delay} \) is the time from the stop signal to the closed valve. The sudden stop also produces a pressure peak in the lines. A proportional valve, which Chapter 17 treats, opens by an amount that follows the current, and it avoids both effects.

## When the electrical power fails

A circuit must go to a safe condition when the electrical power is lost. With a valve that has a spring, the spring returns the spool or the poppet to the normal position, and the designer selects this position accordingly.

- The lowering valve of the liftgate is normally closed. Without power, the platform stays.
- A 4/3 valve with centering springs returns to its center position, and the actuator stops. The designer selects the center position and adds valves with a seat, so that the stopped machine is also a safe machine.

No circuit holds a load only because a coil is energized.

## Solenoid valves on machines

<p class="table-caption">Table 9.4-2. Solenoid valves on agricultural machines. Examples. Machines differ.</p>

| Machine | Function of the solenoid valves | Source of the command |
| --- | --- | --- |
| Sprayer | Fold and unfold the boom sections. Shut off boom sections | A switch box. Section control from the position of the machine |
| Tractor | Electrohydraulic tractor DCVs (SCVs) | Paddle switches or a joystick, with settings for time and flow rate |
| Planter and seeder | Fold the frame. Raise and lower the markers | A switch box or a controller |
| Round baler | Open and close the tailgate. Start the wrapping cycle | A controller, in a fixed sequence |
| Combine | Swing the unloading auger. Functions of the header | Buttons on the control lever |

## Worked example: a weak solenoid, and an overshoot

Part 1, the current and the power of a coil. A 12 V coil has a resistance of 8 ohms.

\[
I = \frac{12\ \text{V}}{8\ \text{ohms}} = 1.5\ \text{A} \qquad P = 12\ \text{V} \times 1.5\ \text{A} = 18\ \text{W}
\]

A corroded connector takes a part of the voltage, and only 7 V reach the coil.

\[
I = \frac{7\ \text{V}}{8\ \text{ohms}} = 0.88\ \text{A}
\]

The current is 58% of its normal value. The valve requires approximately 9 V, so it does not move.

Part 2, the overshoot of an on/off valve.

=== "US customary"

    Given: the platform of a liftgate lowers at 8 in/s. A sensor, the controller and the valve together require 0.25 s to stop the flow.

    \[
    \text{overshoot} = 8\ \frac{\text{in}}{\text{s}} \times 0.25\ \text{s} = 2\ \text{in}
    \]

=== "SI (metric)"

    Given: the platform of a liftgate lowers at 200 mm/s. A sensor, the controller and the valve together require 0.25 s to stop the flow.

    \[
    \text{overshoot} = 200\ \frac{\text{mm}}{\text{s}} \times 0.25\ \text{s} = 50\ \text{mm}
    \]

A weak solenoid has the appearance of a hydraulic fault, and a voltmeter at the coil finds it. An on/off valve cannot stop a fast actuator at an exact point: to stop within a small distance, the actuator must be slow near the target. The example assumes a constant coil resistance. A warm coil has a higher resistance and a lower current.

## Back to the platform that does not lower

The question was how an electric current moves a valve, and how a technician can decide within one minute whether the fault is electrical or hydraulic.

The current in the coil produces a magnetic field, the field pulls the armature, and the armature opens the valve against its spring. The force depends on the current, and the current depends on the voltage that reaches the coil.

The technician clears the area under and around the platform and pushes the manual override of the lowering valve. The platform lowers. The valve, the orifice and the cylinder are therefore in good condition, and the fault is electrical. A voltmeter at the coil, with the Lower button held, indicates 7 V in place of 12 V. The coil receives 58% of its current and cannot open the valve. Lesson 9.5 follows the wire back from the coil and finds the cause.

If the platform had not lowered with the override, the search would have continued in the hydraulic system: a stuck poppet or a blocked orifice.

## Check your understanding

Check your understanding 1: The sequence
{ .q-title }

Put these parts in order, from the switch to the cylinder: spool, armature, coil, push pin.

??? question answer "Answer"
    Coil, armature, push pin, spool. The current in the coil produces the field, the field pulls the armature, the armature moves the pin, and the pin moves the spool.

Check your understanding 2: The override test
{ .q-title }

A cylinder does not move when the switch is on. A technician pushes the manual override, and the cylinder moves. Where is the fault?

??? question answer "Answer"
    On the electrical side. The override moved the spool, and the oil moved the cylinder, so the pump, the valve and the cylinder are in good condition. The coil does not receive sufficient current, or the coil is defective.

Check your understanding 3: A cut wire
{ .q-title }

A 4/3 valve with two solenoids and centering springs controls the wing of an implement. The wire to the valve is cut while the wing moves. What does the valve do?

??? question answer "Answer"
    The springs return the spool to its center position, and the wing stops. What happens next depends on the center position: with blocked work ports and a valve with a seat, the wing stays where it is.

## What to remember

- A solenoid is a coil around an iron core. The current produces a magnetic field that pulls the armature, and the armature moves the spool or the poppet.
- In the symbol, a solenoid is a small rectangle with an oblique line, beside the box that it selects.
- Ohm's law gives the current of a coil, \( I = V / R \). Its power is \( P = V \times I \).
- A low voltage at the coil gives a weak solenoid. Below approximately 75% to 85% of the rated voltage, the valve does not move.
- The manual override moves the valve by hand. An actuator that moves with the override and not with the switch shows an electrical fault.
- The override bypasses every safety function.
- An on/off valve has no position between. A cylinder stops with an overshoot of \( v \times t_\text{delay} \).
- Without electrical power, a spring returns the valve to its normal position, which the designer selects as the safe position.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which part of a solenoid moves when the coil is energized?**

- The coil
- The armature
- The connector

The magnetic field of the coil pulls the armature, and the armature pushes the pin.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A 12 V coil has a resistance of 6 ohms. What is its current?**

- 0.5 A
- 72 A
- 2 A

Ohm's law gives 12 V / 6 ohms = 2 A.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. A cylinder moves with the manual override and not with the switch. Where is the fault?**

- In the electrical circuit
- In the pump
- In the cylinder

The override showed that the hydraulic side is in good condition.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A cylinder moves at 10 in/s (250 mm/s), and the valve requires 0.2 s to close. What is the overshoot?**

- 0.2 in (5 mm)
- 2 in (50 mm)
- 50 in (1,250 mm)

The overshoot is the speed multiplied by the delay.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The wire to a normally closed solenoid valve breaks. What is the position of the valve?**

- Open
- Half open
- Closed

Without current, the spring holds the valve in its normal position.
{: .why }
</div>

## Practice questions

Practice 1: Current and power
{ .q-title }

A 24 V coil has a resistance of 24 ohms. Calculate its current and its power.

??? question answer "Answer"
    \( I = 24 / 24 = 1.0 \) A. \( P = 24 \times 1.0 = 24 \) W.

Practice 2: A low voltage
{ .q-title }

A 12 V coil with a resistance of 6 ohms requires at least 80% of its rated voltage. A voltmeter at the coil indicates 9.0 V with the switch on. Calculate the current, and state whether the valve moves.

??? question answer "Answer"
    \( I = 9.0 / 6 = 1.5 \) A. The valve requires \( 0.80 \times 12 = 9.6 \) V, so it does not move reliably.

Practice 3: The wrong coil
{ .q-title }

A mechanic installs a 24 V coil with a resistance of 28 ohms on a 12 V machine. Calculate the current, compare it with the current at 24 V, and state the result.

??? question answer "Answer"
    At 12 V: \( 12 / 28 = 0.43 \) A. At 24 V: \( 24 / 28 = 0.86 \) A. The coil receives one half of its current, and the valve does not move.

Practice 4: Overshoot
{ .q-title }

=== "US customary"

    A cylinder moves at 6 in/s. It must stop within 0.5 in of its target. Calculate the largest delay that is permitted.

    ??? question answer "Answer"
        \( t = 0.5 / 6 = 0.083 \) s.

=== "SI (metric)"

    A cylinder moves at 150 mm/s. It must stop within 12 mm of its target. Calculate the largest delay that is permitted.

    ??? question answer "Answer"
        \( t = 12 / 150 = 0.08 \) s.

Practice 5: Read a symbol
{ .q-title }

A symbol shows two boxes, four port lines at the right box, a spring at the right end and a solenoid at the left end. State the name of the valve in numbers, its normal position, and its position when the solenoid is energized.

??? question answer "Answer"
    A 4/2 valve. Its normal position is the right box, beside the spring. When the solenoid is energized, the left box is at the port lines.

## Challenge problem

The boom of a sprayer is folded by 4/3 solenoid valves from a switch box in the cab. One morning the left boom does not unfold. The right boom works, and no oil leaks. (a) Describe the first test, with its safety precaution, and the two possible results. (b) The left boom unfolds in this test. List four possible causes, in the order in which you check them. (c) A voltmeter at the coil indicates 8.5 V with the switch on, and 12.6 V at the battery. The coil has a resistance of 7 ohms. Calculate the current at the coil and the current at the full voltage, and state the conclusion. (d) Explain why the center position of these valves and an additional valve with a seat decide whether a boom stays up when a wire breaks on the road.

??? question "What a good answer includes"
    - (a) With all persons clear of the boom, push the manual override of the valve of the left boom. If the boom moves, the fault is electrical. If it does not move, the fault is hydraulic or the spool is stuck.
    - (b) The fuse, the connector at the coil, the voltage at the coil with the switch on, and then the switch, the wire and the ground connection. The coil itself is checked with its resistance.
    - (c) \( 8.5 / 7 = 1.2 \) A, against \( 12.6 / 7 = 1.8 \) A. The coil receives 67% of its current, which is below the 75% to 85% that a valve typically requires. A voltage of 4.1 V is lost between the battery and the coil, in a connector, the switch, the wire or the ground connection.
    - (d) Without current, the springs center the spool. A center position that blocks the work ports traps the oil, but a spool leaks slightly, so a valve with a seat at the cylinder is required to hold the boom for a long time. A float center or an open center would let the boom descend.


*[DCV]: directional control valve
*[SCV]: selective control valve
