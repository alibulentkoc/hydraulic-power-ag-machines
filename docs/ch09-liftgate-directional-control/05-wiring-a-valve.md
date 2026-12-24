# Lesson 9.5 Wiring a Valve and Finding Electrical Faults

<p class="lesson-path">Chapter 9. The Liftgate: Directional Control Valves | Lesson 9.5 of 5</p>

The technician of Lesson 9.4 has shown that the fault of the liftgate is electrical: the platform lowers with the manual override, and only 7 V reach the coil of the lowering valve. The battery has 12.6 V, and the fuse is in good condition. A helper disconnects the plug at the coil and holds a test lamp to it. The lamp lights, and the helper concludes that the wiring is in order.

The question for this lesson: why does the lamp light while the valve does not open, and how does a technician find the place of the fault in the wiring?

After this lesson, you will be able to:

- Read a simple wiring diagram of a solenoid valve.
- State the functions of the fuse, the switch, the relay, the diode and the ground connection.
- Calculate the voltage that a wire or a poor connection loses.
- Find a fault with a voltmeter by measurements along the circuit.
- Explain why a circuit is tested under load.

The lesson builds on earlier lessons: a solenoid requires a sufficient voltage at its coil (Lesson 9.4); Ohm's law, \( I = V / R \), and the power \( P = V \times I \) (Lesson 9.4); and the push button of the liftgate switches a relay for the motor, which draws more than 100 A (Lesson 9.1).

## Find a fault with a voltmeter

The animation shows the circuit of a solenoid valve: a battery, a fuse, a switch, a connector, the coil and the ground connection. A voltmeter indicates the voltage at five test points.

<iframe class="interactive" src="interactive/wiring-faults.html" title="Find the electrical fault: buttons for the switch and for four faults, a button that hides a fault, a wiring diagram with a battery, a fuse, a switch, a connector, the coil of the valve and the ground connection, voltmeter readings at five test points, and tiles that state the current, the voltage across the coil and the condition of the valve"></iframe>

[Open the animation in a new tab](interactive/wiring-faults.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Without a fault, read the five test points. State where the voltage is used.
3. Select each fault in turn. For each one, find the two test points between which the reading changes.
4. Select **Corroded connector**, and switch the circuit off and on. Compare the readings at C and D in both conditions.
5. Select **Hide a fault**. Find the fault from the readings, and then select your answer.
6. Repeat step 5 until you can name each fault from the readings alone.

## A circuit is a closed path

A current exists only in a closed path: from the positive terminal of the battery, through the components, and back to the negative terminal. On a machine, the steel frame is often the return path. This return path is the **ground**.

An electrical circuit and a hydraulic circuit have much in common, and the comparison helps a person who knows one of them.

<p class="table-caption">Table 9.5-1. Hydraulic and electrical circuits compared.</p>

| Hydraulic | Electrical |
| --- | --- |
| Pressure (psi, MPa) | Voltage (V) |
| Flow rate (gpm, L/min) | Current (A) |
| A restriction that causes a pressure drop | A resistance that causes a voltage drop (ohms) |
| Pump | Battery or alternator |
| Relief valve | Fuse |
| Directional control valve | Switch or relay |
| Return line to the reservoir | Ground wire or frame |

The comparison has limits. A relief valve closes again when the pressure falls, and a fuse that has opened is replaced. A hydraulic line that is open at its end spills oil, and an electrical wire that is open at its end carries no current.

## Three ways to wire a valve

<figure markdown>
![Three wiring diagrams. First: a battery, a fuse, a switch and the coil of the valve in series, with the return through the ground. A diode across the coil is marked. Second: a small switch supplies the coil of a relay, and the contact of the relay switches the current of the valve coil. Third: a controller receives a signal from a joystick and a sensor, and its output sends a controlled current to the coil of a proportional valve.](assets/wiring-diagrams.svg)
<figcaption>Figure 9.5-1. Three ways to wire a solenoid valve. Simplified.</figcaption>
</figure>

In the first circuit, a switch is in series with the coil. The current passes from the battery through a fuse and the switch to the coil, and returns through the ground. The switch carries the full current of the coil. The lowering valve of the liftgate is wired in this way: the Lower button carries the 1.5 A of the coil.

In the second circuit, a **relay** is added. A relay is a switch that its own small coil operates. A small switch, or a controller, supplies the relay coil with a small current. The contact of the relay then switches the large current of the load through a short, thick wire. The Raise button of the liftgate works in this way. It carries less than 1 A to a heavy relay, the motor start solenoid, and the contact of this relay carries the current of the motor, which is more than 100 A.

In the third circuit, a controller replaces the switch. It reads a joystick and sensors, and it supplies the coil of a proportional valve with a pulsed current, whose average value it varies. Many controllers also measure the current of the coil, so they report an open coil or a short circuit. Chapters 17 and 21 treat these systems.

<p class="table-caption">Table 9.5-2. The components of a valve circuit.</p>

| Component | Function |
| --- | --- |
| Fuse | Opens the circuit when the current is too large. It protects the wire from overheating, and it is installed near the battery |
| Switch | Opens and closes the circuit by hand |
| Relay | Opens and closes a large current with a small current |
| Connector | Permits the harness to be separated. It is the most common place of corrosion |
| Coil | Produces the magnetic force that moves the valve. A plain coil has no positive and negative side |
| Diode across the coil | When the current is switched off, the coil produces a short, high voltage peak. The diode conducts this peak and protects the switch or the controller. A coil with a diode has a marked positive side |
| Ground | The return path to the battery: a ground wire, or the frame |

## The voltage that a wire loses

Every wire has a small resistance. The current through it uses a part of the voltage:

\[
V_\text{lost} = I \times R_\text{wire}
\]

The resistance of a wire increases with its length and decreases with its cross-sectional area. The calculation includes the complete path: the wire to the component and the wire back.

<p class="table-caption">Table 9.5-3. The resistance of copper wire. Typical values at room temperature.</p>

| Wire size | Resistance |
| --- | --- |
| 18 AWG (approximately 0.8 mm²) | 6.4 ohms for each 1,000 ft (21 ohms for each 1,000 m) |
| 16 AWG (approximately 1.3 mm²) | 4.0 ohms for each 1,000 ft (13 ohms for each 1,000 m) |
| 14 AWG (approximately 2.1 mm²) | 2.5 ohms for each 1,000 ft (8.3 ohms for each 1,000 m) |
| 2 AWG (approximately 34 mm²), a battery cable | 0.16 ohms for each 1,000 ft (0.51 ohms for each 1,000 m) |
| 1.0 mm² | 18 ohms for each 1,000 m |
| 1.5 mm² | 12 ohms for each 1,000 m |
| 35 mm², a battery cable | 0.5 ohms for each 1,000 m |

A wire of the correct size loses little. A corroded connector or a rusted ground bolt can have several ohms, and it then loses several volts.

The same equation explains the thick cables of the liftgate motor. At more than 100 A, a resistance of only 0.01 ohms loses more than 1 V. A thin wire would lose most of the voltage and would overheat.

## Measure under load

A voltmeter draws almost no current, and a test lamp draws very little. With almost no current, a poor connection loses almost no voltage, by the equation above. The reading or the lamp then shows nearly the full voltage, although the connection is defective.

The coil draws 1 to 2 A. With this current, the same connection loses several volts. Three rules follow.

- Measure with the coil connected and the switch on.
- Measure at the coil, not at the battery.
- Measure at both sides of the coil. The ground side must be near 0 V.

This is the error of the helper. The plug was disconnected from the coil, so the only current was the small current of the lamp. Through the corroded connector, this current loses almost nothing, and the lamp lights. With the coil connected, the current is many times larger, and the connector takes almost one half of the voltage.

A technician follows the voltage along the circuit. The black probe of the voltmeter is on the negative terminal of the battery. The red probe moves from the battery toward the coil, from test point to test point, with the switch on and the coil connected. The fault is between the last correct reading and the first low reading. The ground side of the coil is then measured, and it must be near zero.

!!! warning "Safety: before work on the wiring"
    A wire that touches the frame can become red hot within seconds. Do not replace a fuse with a fuse of a higher rating. A valve can move when a wire is connected, so keep all persons away from the part of the machine that can move. Do not push a probe through the insulation of a wire: water enters, and the wire corrodes from the inside. Measure at the connectors. A battery cable of a liftgate motor carries a current that can weld a tool to the frame: disconnect the negative terminal of the battery before work on these cables.

## Worked example: the wiring of the liftgate

=== "US customary"

    Part 1, the wire of the lowering valve. The 12 V coil has a resistance of 8 ohms and is 30 ft from the battery. The wire is 18 AWG, and the current returns through a second wire of the same size. The battery has 12.6 V.

    Step 1: Resistance of the wire. The complete path is 60 ft.

    \[
    R_\text{wire} = 60\ \text{ft} \times \frac{6.4\ \text{ohms}}{1{,}000\ \text{ft}} = 0.38\ \text{ohms}
    \]

    Step 2: Current.

    \[
    I = \frac{12.6\ \text{V}}{8\ \text{ohms} + 0.38\ \text{ohms}} = 1.50\ \text{A}
    \]

    Step 3: Voltage that the wire loses, and voltage at the coil.

    \[
    V_\text{lost} = 1.50\ \text{A} \times 0.38\ \text{ohms} = 0.6\ \text{V} \qquad V_\text{coil} = 12.6\ \text{V} - 0.6\ \text{V} = 12.0\ \text{V}
    \]

    Part 2, the same circuit with a corroded connector of 6 ohms.

    \[
    I = \frac{12.6\ \text{V}}{8 + 0.38 + 6\ \text{ohms}} = 0.88\ \text{A} \qquad V_\text{coil} = 0.88\ \text{A} \times 8\ \text{ohms} = 7.0\ \text{V}
    \]

    Part 3, the cable of the motor. The motor draws 115 A through 25 ft of 2 AWG cable to the motor and 25 ft back.

    \[
    R_\text{cable} = 50\ \text{ft} \times \frac{0.16\ \text{ohms}}{1{,}000\ \text{ft}} = 0.008\ \text{ohms} \qquad V_\text{lost} = 115\ \text{A} \times 0.008\ \text{ohms} = 0.9\ \text{V}
    \]

=== "SI (metric)"

    Part 1, the wire of the lowering valve. The 12 V coil has a resistance of 8 ohms and is 10 m from the battery. The wire is 1.0 mm², and the current returns through a second wire of the same size. The battery has 12.6 V.

    Step 1: Resistance of the wire. The complete path is 20 m.

    \[
    R_\text{wire} = 20\ \text{m} \times \frac{18\ \text{ohms}}{1{,}000\ \text{m}} = 0.36\ \text{ohms}
    \]

    Step 2: Current.

    \[
    I = \frac{12.6\ \text{V}}{8\ \text{ohms} + 0.36\ \text{ohms}} = 1.51\ \text{A}
    \]

    Step 3: Voltage that the wire loses, and voltage at the coil.

    \[
    V_\text{lost} = 1.51\ \text{A} \times 0.36\ \text{ohms} = 0.5\ \text{V} \qquad V_\text{coil} = 12.6\ \text{V} - 0.5\ \text{V} = 12.1\ \text{V}
    \]

    Part 2, the same circuit with a corroded connector of 6 ohms.

    \[
    I = \frac{12.6\ \text{V}}{8 + 0.36 + 6\ \text{ohms}} = 0.88\ \text{A} \qquad V_\text{coil} = 0.88\ \text{A} \times 8\ \text{ohms} = 7.0\ \text{V}
    \]

    Part 3, the cable of the motor. The motor draws 126 A through 8 m of 35 mm² cable to the motor and 8 m back.

    \[
    R_\text{cable} = 16\ \text{m} \times \frac{0.5\ \text{ohms}}{1{,}000\ \text{m}} = 0.008\ \text{ohms} \qquad V_\text{lost} = 126\ \text{A} \times 0.008\ \text{ohms} = 1.0\ \text{V}
    \]

The wire in good condition loses approximately one half of a volt, and the valve opens. The corroded connector takes almost one half of the voltage, and the valve stays closed. A thicker wire would not correct this fault. The thick battery cable loses approximately 1 V at the current of the motor, which is acceptable. The values are for room temperature. Warm copper has a higher resistance.

## Back to the liftgate

The question was why the lamp lights while the valve does not open, and how a technician finds the place of the fault.

The lamp lights because it draws very little current. A corroded connector with a resistance of several ohms loses almost no voltage at this current. The coil draws 1.5 A, and at this current the same connector takes almost one half of the voltage. A test without the load does not show the fault.

The technician connects the plug to the coil again, has the Lower button held, and follows the voltage: 12.6 V at the battery, 12.6 V after the fuse, 12.5 V after the push button, 12.4 V before the connector under the bed, and 7 V after it. The fault is in this connector. Its contacts are green with corrosion from road salt. The technician replaces the connector, seals it, and measures again: 12.0 V at the coil, and near 0 V at its ground side. The platform lowers with the button.

Three lessons led to this repair: the manual override separated the electrical side from the hydraulic side (Lesson 9.4), a measurement under load showed a low voltage at the coil, and measurements along the circuit found the place.

## Check your understanding

Check your understanding 1: A fuse
{ .q-title }

A fuse opens again and again. A worker proposes a fuse with twice the rating. Why is this proposal wrong?

??? question answer "Answer"
    The fuse protects the wire. A fuse that opens shows a current that is too large, often from a wire that touches the frame. A fuse of a higher rating lets the wire overheat. The cause must be found.

Check your understanding 2: The place of a fault
{ .q-title }

With the switch on, a voltmeter indicates 12.5 V before a connector and 7 V after it. Where is the fault?

??? question answer "Answer"
    In the connector. A connector in good condition loses almost nothing. A loss of 5.5 V shows a high resistance, usually from corrosion.

Check your understanding 3: The ground side
{ .q-title }

With the switch on, the positive side of a coil is at 12.3 V and its ground side is at 5 V. Does the valve move?

??? question answer "Answer"
    Probably not. The voltage across the coil is the difference of the two readings, 7.3 V. The 5 V at the ground side shows a poor ground connection.

## What to remember

- A current exists only in a closed path. The frame of the machine is often the return path, the ground.
- A fuse protects the wire. A relay switches a large current with a small current. A diode across a coil protects the switch or the controller.
- A wire or a connection loses the voltage \( V_\text{lost} = I \times R \). The complete path counts, to the component and back.
- A wire of the correct size loses little. A corroded connector or a poor ground connection can lose several volts.
- A test lamp or a voltmeter on an open plug shows almost the full voltage through a poor connection. Measure with the coil connected and the switch on.
- The voltage across a coil is the difference between the readings at its two sides. The ground side must be near 0 V.
- To find a fault, follow the voltage from the battery toward the coil. The fault is between the last correct reading and the first low reading.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What does a fuse protect?**

- The wire, from a current that is too large
- The coil, from a voltage that is too low
- The battery, from discharge

A fuse opens the circuit before the wire overheats.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Why does the Raise button of a liftgate switch a relay and not the motor directly?**

- The relay increases the voltage
- The relay protects the motor from overload
- The button cannot carry the large current of the motor

The button carries a small current to the relay coil, and the contact of the relay carries the current of the motor.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A current of 2 A passes a connector with a resistance of 3 ohms. How much voltage does the connector lose?**

- 1.5 V
- 6 V
- 0.67 V

The voltage that is lost is the current multiplied by the resistance.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A test lamp on a disconnected plug lights. What does this show about a corroded connector in the circuit?**

- The connector is in good condition
- Nothing certain: at the small current of the lamp, a poor connection loses almost no voltage
- The coil is defective

The circuit must be measured under load, with the coil connected and the switch on.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. With the switch on, the ground side of a coil is at 4 V. What does this show?**

- The coil is open
- The fuse is open
- The ground connection has a high resistance

The ground side of a coil must be near 0 V. A voltage there is lost in the return path.
{: .why }
</div>

## Practice questions

Practice 1: The voltage that a wire loses
{ .q-title }

=== "US customary"

    A coil draws 2.0 A through 40 ft of 16 AWG wire to the coil and 40 ft back. Calculate the resistance of the wire and the voltage that it loses.

    ??? question answer "Answer"
        \( R = 80 \times 4.0 / 1{,}000 = 0.32 \) ohms. \( V = 2.0 \times 0.32 = 0.64 \) V.

=== "SI (metric)"

    A coil draws 2.0 A through 12 m of 1.5 mm² wire to the coil and 12 m back. Calculate the resistance of the wire and the voltage that it loses.

    ??? question answer "Answer"
        \( R = 24 \times 12 / 1{,}000 = 0.29 \) ohms. \( V = 2.0 \times 0.29 = 0.58 \) V.

Practice 2: A corroded connector
{ .q-title }

A 12 V coil of 6 ohms is supplied from a battery of 12.6 V through a connector with a resistance of 4 ohms. The resistance of the wire is neglected. Calculate the current and the voltage at the coil, and state whether a valve that requires 9.6 V moves.

??? question answer "Answer"
    \( I = 12.6 / (6 + 4) = 1.26 \) A. \( V_\text{coil} = 1.26 \times 6 = 7.6 \) V. The valve does not move.

Practice 3: Read five test points
{ .q-title }

With the switch on, a technician reads: battery 12.6 V, after the fuse 12.6 V, after the switch 0 V, at the coil 0 V, ground side of the coil 0 V. Name the fault.

??? question answer "Answer"
    The switch does not close: its contact is defective, or it is not operated. The voltage is present up to the switch and absent after it.

Practice 4: A battery cable
{ .q-title }

=== "US customary"

    A liftgate motor draws 150 A. The cable has a resistance of 0.16 ohms for each 1,000 ft, and the complete path is 60 ft. One terminal is corroded and adds 0.01 ohms. Calculate the voltage that is lost in the cable and in the terminal.

    ??? question answer "Answer"
        Cable: \( 60 \times 0.16 / 1{,}000 = 0.0096 \) ohms, and \( 150 \times 0.0096 = 1.4 \) V. Terminal: \( 150 \times 0.01 = 1.5 \) V. One corroded terminal loses as much as the whole cable.

=== "SI (metric)"

    A liftgate motor draws 150 A. The cable has a resistance of 0.5 ohms for each 1,000 m, and the complete path is 18 m. One terminal is corroded and adds 0.01 ohms. Calculate the voltage that is lost in the cable and in the terminal.

    ??? question answer "Answer"
        Cable: \( 18 \times 0.5 / 1{,}000 = 0.009 \) ohms, and \( 150 \times 0.009 = 1.4 \) V. Terminal: \( 150 \times 0.01 = 1.5 \) V. One corroded terminal loses as much as the whole cable.

Practice 5: Hydraulic and electrical
{ .q-title }

Name the electrical quantity or component that corresponds to each of these: (a) pressure, (b) flow rate, (c) a restriction, (d) a relief valve, (e) the return line.

??? question answer "Answer"
    (a) Voltage. (b) Current. (c) A resistance. (d) A fuse. (e) The ground wire or the frame.

## Challenge problem

A solenoid valve at the rear of a planter frame worked in the shop, where the technician connected it to a battery with two short wires. In the field it does not move, with a harness of 45 ft (14 m) from the tractor to the valve. The battery has 12.6 V, the fuse is in good condition, and a test lamp at the disconnected plug lights. The coil has a resistance of 7 ohms and requires at least 9.6 V. (a) Calculate the voltage at the coil for a harness of 18 AWG (1.0 mm²) wire in good condition, with a return wire of the same size. (b) State whether the wire size is the cause. (c) Explain the result of the test lamp. (d) Describe the measurements that find the fault, and name the two most probable places on an implement.

??? question "What a good answer includes"
    - (a) US customary: the complete path is 90 ft, so \( R = 90 \times 6.4 / 1{,}000 = 0.58 \) ohms. \( I = 12.6 / 7.58 = 1.66 \) A, and \( V_\text{coil} = 1.66 \times 7 = 11.6 \) V. SI: the complete path is 28 m, so \( R = 28 \times 18 / 1{,}000 = 0.50 \) ohms. \( I = 12.6 / 7.5 = 1.68 \) A, and \( V_\text{coil} = 11.8 \) V.
    - (b) No. The wire in good condition leaves more than the 9.6 V that the coil requires.
    - (c) The lamp draws very little current, so a poor connection loses almost no voltage, and the lamp lights. Under the current of the coil, the same connection loses several volts.
    - (d) With the coil connected and the switch on, measure the voltage at the coil, at both of its sides, and then follow the voltage from the battery toward the coil. The most probable places are the connector between the tractor and the implement, and the ground connection of the implement.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[AWG]: American Wire Gauge
