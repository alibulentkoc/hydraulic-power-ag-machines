# Lesson 13.1 Solenoid Valves: Control with a Switch

<p class="lesson-path">Chapter 13. Electrohydraulic Control (optional) | Lesson 13.1 of 2</p>

**A practical question.** A sprayer folds its booms with a small switch box in the cab. No hydraulic lever is near the operator. One morning the left boom does not unfold. The right boom works, and there is no oil leak. Is the fault in the hydraulic system or in the wiring, and how can you find out in one minute?

## What you will be able to do

After this lesson, you will be able to:

- Explain how a solenoid shifts the spool of a directional control valve.
- Recognize the ISO symbols of solenoid valves.
- Calculate the current and the power of a coil.
- Explain what a manual override is for, and use it to separate an electrical fault from a hydraulic fault.
- Explain why an on/off valve stops a cylinder with an overshoot.
- State what a solenoid valve does when the electrical power fails.

## Before you start

This lesson uses these ideas:

- A spool valve and its positions (Lesson 8.1).
- Center types (Lesson 8.2).
- Cylinder speed from flow and area (Lesson 6.2).
- Reading a circuit diagram (Lesson 12.1).

You also need two facts about electricity. A **voltage** (in volts, V) pushes a **current** (in amperes, A) through a wire. The **resistance** of the wire (in ohms) limits the current.

## From a lever to a switch

A lever moves a spool by hand. A **solenoid** moves it with electricity. A solenoid is a coil of copper wire around an iron core. The moving part of the core is the **armature**.

1. A switch or a controller sends current through the coil.
2. The current makes a magnetic field.
3. The field pulls the armature into the coil.
4. The armature pushes a pin, and the pin shifts the spool.
5. When the current stops, a spring pushes the spool back.

The rest of the valve is the spool valve of Chapter 8. Only the way to shift it has changed.

**Why use it?** A wire is easier to route than a hose or a linkage. The valve can sit next to its cylinder, far from the operator. And a controller, not only a person, can give the command: by time, by position, by ground speed or by a map.

![Four symbols. A solenoid: a small box with a diagonal line at the end of a valve. A 4/2 valve with one solenoid and a spring return. A 4/3 valve with two solenoids and springs that center it. A proportional valve: the same symbol with an arrow through each solenoid and two extra lines along the boxes.](assets/solenoid-symbols.svg)
<figcaption>Figure 13.1-1. ISO symbols of solenoid valves. Simplified.</figcaption>

In the symbol, each solenoid is drawn next to the box that it selects. With current in a solenoid, the box next to it is at the lines.

## Current and power of a coil

The current in a coil follows Ohm's law:

\[
I = \frac{V}{R}
\]

Here \( I \) is the current in amperes, \( V \) is the voltage at the coil in volts, and \( R \) is the resistance of the coil in ohms. The electrical power of the coil, in watts, is:

\[
P = V \times I
\]

The force of the solenoid rises with the current. So a low voltage at the coil gives a weak solenoid. Below a certain voltage, the solenoid cannot move the spool against the spring.

<p class="table-caption">Table 13.1-1. Typical data of a solenoid coil on a mobile machine. Typical values. Use the data of the valve.</p>

| Item | Typical value |
| --- | --- |
| Supply voltage | 12 V (some machines: 24 V) |
| Coil resistance | 5 to 10 ohms for a 12 V coil |
| Current | 1.2 to 2.5 A |
| Power | 15 to 30 W |
| Lowest voltage that still shifts the valve | about 75 to 85% of the rated voltage |

A coil with current is warm. This is normal. It turns its electrical power into heat.

## The manual override

Most solenoid valves have a **manual override**: a pin or a button at the end of the solenoid. When you push it with a tool, you move the spool by hand.

!!! tip "One test separates the two systems"
    - The cylinder moves with the override, but not with the switch: the hydraulic side is good. The fault is electrical: a fuse, a switch, a connector, a broken wire, a bad ground or the coil.
    - The cylinder does not move with the override: the fault is hydraulic, or the spool is stuck.

!!! warning "The machine moves when you push the override"
    The override bypasses every switch and every safety function of the controller. Before you push it, make sure that nobody is near the boom, the wing or the implement that will move. Follow the manual of the machine.

## On or off, with nothing in between

A standard solenoid valve is an **on/off valve**. The spool is at one end or in the center. There is no position in between, so the flow is zero or full, and the cylinder moves at full speed or not at all.

This is good for jobs with two end positions: fold or unfold, open or close, raise fully or lower fully. It is poor for jobs that need a soft start, a slow approach or an exact position.

A valve and its controller need a short time to react. During this time the cylinder still moves at full speed. So it passes the point where it should stop:

\[
\text{overshoot} = v \times t_\text{delay}
\]

Here \( v \) is the speed of the cylinder and \( t_\text{delay} \) is the time from the stop signal to the closed valve. The sudden stop also makes a pressure peak in the lines (Lesson 6.1 on cushions). Lesson 13.2 shows the valve that solves this.

## When the power fails

A good circuit goes to a safe state when the electrical power is lost. With a spring-centered valve, the springs return the spool to the center, and the machine stops. The designer chooses the center type and adds load-holding valves so that "stopped" is also "safe" (Lessons 8.2 and 8.3).

Never design a circuit in which a load is held up only because a coil has current.

## See it work

A switch controls a valve with two solenoids. Predict first, then try each step.

<iframe class="interactive" src="interactive/solenoid-valve.html" title="Inside a solenoid valve: a switch for solenoid a, off or solenoid b, a slider for the voltage at the coil, buttons for the manual override, a cross section of the valve with its two coils, armatures, push pins, springs, spool and ports, a cylinder, the ISO symbol, and tiles that state the coil current, the coil power, the spool position and the oil path"></iframe>

[Open the animation in a new tab](interactive/solenoid-valve.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Select **Solenoid a**. Follow the chain: coil, armature, push pin, spool. Read the current.
3. Watch the ISO symbol. Find the box that is now at the lines.
4. Select **Off**. Find what moves the spool back.
5. Lower the voltage in steps with a solenoid on. Find the voltage at which the spool no longer shifts. Read the current at that point.
6. Keep the low voltage and select **Push a** at the manual override. Read what this test tells you.

The table and the tiles state the same results as text.

## Worked example: a weak solenoid and an overshoot

**Part A. Current and power.** A 12 V coil has a resistance of 8 ohms.

\[
I = \frac{12\ \text{V}}{8\ \text{ohms}} = 1.5\ \text{A} \qquad P = 12\ \text{V} \times 1.5\ \text{A} = 18\ \text{W}
\]

A corroded connector takes a part of the voltage, and only 7 V reach the coil.

\[
I = \frac{7\ \text{V}}{8\ \text{ohms}} = 0.88\ \text{A}
\]

The current is 58% of the normal value. The valve needs about 9 V, so it does not shift.

**Part B. Overshoot of an on/off valve.**

=== "US customary"

    **Given:** a boom lift cylinder moves at 8 in/s. The sensor, the controller and the valve together need 0.25 s to stop the flow.

    \[
    \text{overshoot} = 8\ \frac{\text{in}}{\text{s}} \times 0.25\ \text{s} = 2\ \text{in}
    \]

=== "SI (metric)"

    **Given:** a boom lift cylinder moves at 200 mm/s. The sensor, the controller and the valve together need 0.25 s to stop the flow.

    \[
    \text{overshoot} = 200\ \frac{\text{mm}}{\text{s}} \times 0.25\ \text{s} = 50\ \text{mm}
    \]

**What the answer means:** the weak solenoid looks like a hydraulic fault, but a voltmeter at the coil finds it. And an on/off valve cannot stop a fast cylinder at an exact point. To stop within a small distance, the cylinder must be slow near the target.

**Assumptions:** the resistance of the coil is constant. A warm coil has a higher resistance and a lower current. The speed is constant until the valve closes.

## Check your understanding

??? question "Check your understanding 1: The chain"
    Put these in order, from the switch to the cylinder: spool, armature, coil, push pin.

    **Answer:** coil, armature, push pin, spool.

    **Why:** the current in the coil makes the field. The field pulls the armature. The armature moves the pin, and the pin moves the spool.

??? question "Check your understanding 2: The override test"
    A cylinder does not move when the switch is on. You push the manual override, and the cylinder moves. Where is the fault?

    **Answer:** on the electrical side.

    **Why:** the override moved the spool, and the oil moved the cylinder. So the pump, the valve and the cylinder are good. The coil did not get enough current, or it is defective.

??? question "Check your understanding 3: Power failure"
    A 4/3 valve with two solenoids and centering springs controls a wing. The wire to the valve is cut while the wing moves. What does the valve do?

    **Answer:** the springs return the spool to the center, and the wing stops.

    **Why:** with no current, no solenoid pushes the spool. The center position decides what happens next. With blocked ports and a load-holding valve, the wing stays where it is.

## On the farm

**The answer to the practical question.** Find the valve of the left boom and push its manual override, with nobody near the boom. If the boom moves, the hydraulic side is good, and the fault is electrical. Then check the fuse, the connector at the coil and the voltage at the coil with the switch on. A corroded connector is the most common cause.

<p class="table-caption">Table 13.1-2. Solenoid valves on farm machines. Machines differ; these are common examples.</p>

| Machine | What the solenoid valves do | Who gives the command |
| --- | --- | --- |
| Sprayer | Fold and unfold the boom sections. Shut off boom sections | Switch box. Section control from the position of the machine |
| Tractor | Electrohydraulic remote valves | Paddle switches or a joystick, with settings for time and flow |
| Planter and seeder | Fold the frame. Raise and lower markers | Switch box or controller |
| Round baler | Open and close the tailgate. Start the wrap cycle | Controller, in a fixed sequence |
| Combine | Swing the unloading auger. Shift functions of the header | Buttons on the control lever |
| Implement with one pair of couplers | A selector valve sends the oil of one tractor valve to several cylinders | Switch box |

**Selector valves.** Many implements have more cylinders than the tractor has remote valves. A block of solenoid valves on the implement selects which cylinder gets the oil. The operator selects the function with a switch and moves it with one tractor lever.

**Voltage at the coil, not at the battery.** Long cables and many connectors lose voltage. Measure at the coil, with the coil switched on.

## Common mistakes

- **Changing a valve before the voltage at the coil is measured.** Most faults of solenoid valves are electrical: a fuse, a connector, a ground or a broken wire.
- **Measuring the voltage at the battery.** Cables and connectors lose voltage. Measure at the coil, with the coil switched on.
- **Pushing the manual override with people near the machine.** The override bypasses every switch and every safety function. The machine moves at once.
- **Expecting an exact stop from an on/off valve.** The cylinder moves at full speed until the valve closes. It passes the target by the speed times the delay.
- **Holding a load with a coil that must stay on.** When the current stops, the load must stay where it is. Use a load-holding valve.

## Key points

- A solenoid is a coil that pulls an armature. The armature pushes the spool. A spring returns it.
- In the ISO symbol, a solenoid is a small box with a diagonal line, next to the box that it selects.
- Coil current: \( I = V / R \). Coil power: \( P = V \times I \). A low voltage gives a weak solenoid that may not shift.
- The manual override shifts the spool by hand. It separates an electrical fault from a hydraulic fault. The machine moves when you push it.
- An on/off valve gives no flow or full flow. It overshoots by the speed times the delay.
- With no power, springs return the valve to its rest position. The circuit must be safe in that state.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What moves the spool of a solenoid valve when the current is on?**

- A spring
- The armature and its push pin
- The oil pressure of the pump
- The operator's lever

The magnetic field of the coil pulls the armature, and the armature pushes the spool.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. A 12 V coil has a resistance of 6 ohms. What is the current?**

- 0.5 A
- 2 A
- 6 A
- 72 A

I = V / R = 12 / 6 = 2 A.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. A cylinder moves with the manual override but not with the switch. Where is the fault?**

- In the pump
- In the cylinder
- On the electrical side
- In the oil

The override moved the spool, and the oil moved the cylinder. So the hydraulic side is good.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What does an on/off valve give?**

- Any flow between zero and full
- No flow or full flow
- Only a low flow
- A flow that follows the voltage

The spool is at one end or in the center. There is no position in between.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. The wire to a spring-centered 4/3 valve breaks. What does the valve do?**

- It stays shifted
- It goes to the center position
- It shifts to the other side
- It leaks

With no current, the springs return the spool to the center.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Current"
    A 24 V coil has a resistance of 20 ohms. Find the current and the power.

    **Answer:** 1.2 A and 28.8 W.

    **Why:** I = 24 / 20 = 1.2 A. P = 24 × 1.2 = 28.8 W.

??? question "Practice 2: Symbol"
    A valve symbol has two boxes, a solenoid at the left end and a spring at the right end. What does the valve do with no current?

    **Answer:** the spring holds the valve in the position of the box next to the spring.

    **Why:** the symbol is drawn at rest. The spring pushes its box to the lines. The solenoid selects the other box when it has current.

??? question "Practice 3: Overshoot"
    A cylinder moves at 5 in/s (125 mm/s). The valve needs 0.06 s to close after the stop signal. How far does the cylinder overshoot?

    **Answer:** 0.3 in (7.5 mm).

    **Why:** overshoot = speed × delay. 5 × 0.06 = 0.3 in. 125 × 0.06 = 7.5 mm.

??? question "Practice 4: Fault finding"
    A function does not work with the switch or with the manual override. Name two possible causes.

    **Answer:** a stuck spool, or a fault on the hydraulic side: no oil supply to the valve, a closed coupler, or a blocked line.

    **Why:** the override moves the spool by hand. If the function still does not move, the cause is not the electrical signal.

??? question "Practice 5: Safe state"
    A cylinder holds a heavy gate open. Which is the safer design: a valve that needs current to hold the gate open, or a load-holding valve that holds it with no current?

    **Answer:** the load-holding valve.

    **Why:** a cable can break and a battery can fail. The gate must not fall when the current stops.

## Challenge problem

The tailgate of a round baler opens with a solenoid valve. It worked yesterday. Today the gate does not open with the switch, and the pump and the other functions are normal. Write a short test plan with the manual override and a voltmeter. For each test, say what each result would mean. Include the safety steps.

??? question "What a good answer includes"
    - Keep all people away from the gate before any test. The gate can move at once.
    - Push the manual override. If the gate opens, the hydraulic side is good, and the fault is electrical.
    - If the gate does not open with the override: stuck spool or a hydraulic fault, such as a closed line.
    - Electrical side: check the fuse, then measure the voltage at the coil with the switch on.
    - Full voltage at the coil but no shift: a defective coil. Low or no voltage: connector, wire, switch or ground.
    - Measure the resistance of the coil and compare it with the data of the valve.


*[ISO]: International Organization for Standardization
*[DCV]: directional control valve
