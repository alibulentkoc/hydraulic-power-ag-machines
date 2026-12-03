# Lesson 13.3 Wiring a Valve and Finding Electrical Faults

<p class="lesson-path">Chapter 13. Electrohydraulic Control (optional) | Lesson 13.3 of 4</p>

**A practical question.** A solenoid valve on a planter worked in the shop. In the field, with the long harness to the back of the frame, it does not shift. The battery is full, the fuse is good, and a test lamp at the coil lights up. Why is the lamp on and the valve still not working?

## What you will be able to do

After this lesson, you will be able to:

- Read a simple wiring diagram of a solenoid valve.
- Explain what the fuse, the switch, the relay, the diode and the ground do.
- Calculate the voltage that a long wire loses.
- Find a fault with a voltmeter by measuring along the circuit.
- Explain why a test must be made with the circuit under load.

## Before you start

This lesson uses these ideas:

- A solenoid needs enough voltage at its coil to shift the spool (Lesson 13.1).
- Ohm's law: \( I = V / R \) (Lesson 13.1).
- Pulse width modulation (Lesson 13.2).

## A circuit is a loop

Current flows only in a closed loop: from the positive terminal of the battery, through the parts, and back to the negative terminal. On a machine, the steel frame is often the return path. It is called **ground**.

A hydraulic circuit and an electrical circuit are close relatives.

<p class="table-caption">Table 13.3-1. Hydraulic and electrical circuits compared.</p>

| Hydraulic | Electrical |
| --- | --- |
| Pressure (psi, MPa) | Voltage (V) |
| Flow (gpm, L/min) | Current (A) |
| A restriction that drops pressure | A resistance that drops voltage (ohms) |
| Pump | Battery or alternator |
| Relief valve | Fuse |
| Directional control valve | Switch or relay |
| Return line to the reservoir | Ground wire or frame |

## Three ways to wire a valve

![Three wiring diagrams. First: a battery, a fuse, a switch and the coil of the valve in series, with the return through the ground. A diode across the coil is marked. Second: a small switch feeds the coil of a relay, and the contact of the relay switches the current of the valve coil. Third: a controller gets a signal from a joystick and a sensor, and its output sends a pulsed current to the coil of a proportional valve.](assets/wiring-diagrams.svg)
<figcaption>Figure 13.3-1. Three ways to wire a solenoid valve. Simplified.</figcaption>

**1. A switch in series.** The current goes from the battery through a fuse and a switch to the coil, and back through the ground. This is the simplest circuit. The switch carries the full coil current.

**2. A relay.** A relay is a switch that is moved by its own small coil. A small switch in the cab, or a controller, feeds the relay coil with a small current. The relay contact then switches the large current of the valve coil through a short, thick wire. The small switch lasts longer, and the long wire to the cab can be thin.

**3. A controller.** For a proportional valve, a controller replaces the switch. It reads a joystick and sensors, and it sends a pulsed current to the coil (Lesson 13.2). Many controllers also measure the coil current, so they can report an open coil or a short circuit.

<p class="table-caption">Table 13.3-2. The parts of a valve circuit.</p>

| Part | What it does |
| --- | --- |
| Fuse | Opens the circuit when the current is too high. It protects the wire from fire. It is close to the battery. |
| Switch | Opens and closes the circuit by hand. |
| Relay | Opens and closes a large current with a small one. |
| Connector | Lets you separate the harness. It is the most common place for corrosion. |
| Coil | Makes the magnetic force that shifts the valve. A plain coil has no positive and negative side. |
| Diode across the coil | When the current is switched off, the coil makes a short, high voltage peak. The diode takes this peak and protects the switch or the controller. A coil with a diode has a marked positive side. |
| Ground | The return path to the battery. A ground wire, or the frame. |

## Voltage lost in the wire

Every wire has a small resistance. The current through it uses a part of the voltage:

\[
V_\text{lost} = I \times R_\text{wire}
\]

The resistance of a wire rises with its length and falls with its cross section. Count the full loop: the wire to the coil and the wire back.

<p class="table-caption">Table 13.3-3. Resistance of copper wire. Typical values at room temperature.</p>

| Wire size | Resistance |
| --- | --- |
| 18 AWG (about 0.8 mm²) | 6.4 ohms for each 1,000 ft (21 ohms for each 1,000 m) |
| 16 AWG (about 1.3 mm²) | 4.0 ohms for each 1,000 ft (13 ohms for each 1,000 m) |
| 14 AWG (about 2.1 mm²) | 2.5 ohms for each 1,000 ft (8.3 ohms for each 1,000 m) |
| 1.0 mm² | 18 ohms for each 1,000 m |
| 1.5 mm² | 12 ohms for each 1,000 m |

A good wire loses little. A corroded connector or a rusty ground bolt can have several ohms and lose several volts.

## Measure under load

A voltmeter takes almost no current. A test lamp takes very little. With almost no current, a bad connection loses almost no voltage, so the reading looks good.

The coil takes 1 to 2 A. With this current, the same bad connection loses several volts. So:

- Measure with the coil connected and the switch on.
- Measure at the coil, not at the battery.
- Measure on both sides of the coil. The ground side must be near 0 V.

This answers the practical question. The test lamp needs very little current, so it lights up through a corroded connector. The coil needs much more current, and the connector then takes most of the voltage.

!!! tip "Follow the voltage"
    Put the black probe of the voltmeter on the negative terminal of the battery. Move the red probe along the circuit, from the battery toward the coil. The fault is between the last good reading and the first bad one. Then check the ground side of the coil. It must read near zero.

!!! warning "Before you touch the wiring"
    - A wire that touches the frame can get red hot in seconds. Do not replace a fuse with a larger one.
    - A valve can shift when you connect a wire. Keep people away from the part of the machine that can move.
    - Do not push a probe through the insulation of a wire. Water gets in, and the wire corrodes from inside. Measure at the connectors.

## See it work

A voltmeter reads five test points of a valve circuit. Predict first, then try each step.

<iframe class="interactive" src="interactive/wiring-faults.html" title="Find the electrical fault: buttons for the switch and for four faults, a button that hides a fault, a wiring diagram with a battery, fuse, switch, connector, valve coil and ground, voltmeter readings at five test points, and tiles that state the current, the voltage across the coil and the state of the valve"></iframe>

[Open the animation in a new tab](interactive/wiring-faults.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With no fault, read the five test points. Note where the voltage is used.
3. Select each fault in turn. For each one, find the two test points between which the reading changes.
4. Select **Corroded connector** and switch the circuit off and on. Compare the readings at C and D.
5. Select **Hide a fault**. Find it from the readings, then select your answer.
6. Repeat until you can name each fault from the readings alone.

The table and the tiles state the same results as text.

## Worked example: a long harness

=== "US customary"

    **Given:** a 12 V coil of 8 ohms is 30 ft from the battery. The wire is 18 AWG, and a second wire of the same size comes back. The battery has 12.6 V.

    **Step 1. Resistance of the wire.** The loop is 60 ft long.

    \[
    R_\text{wire} = 60\ \text{ft} \times \frac{6.4\ \text{ohms}}{1{,}000\ \text{ft}} = 0.38\ \text{ohms}
    \]

    **Step 2. Current.**

    \[
    I = \frac{12.6\ \text{V}}{8 + 0.38\ \text{ohms}} = 1.50\ \text{A}
    \]

    **Step 3. Voltage lost in the wire, and voltage at the coil.**

    \[
    V_\text{lost} = 1.50\ \text{A} \times 0.38\ \text{ohms} = 0.6\ \text{V} \qquad V_\text{coil} = 12.6 - 0.6 = 12.0\ \text{V}
    \]

=== "SI (metric)"

    **Given:** a 12 V coil of 8 ohms is 10 m from the battery. The wire is 1.0 mm², and a second wire of the same size comes back. The battery has 12.6 V.

    **Step 1. Resistance of the wire.** The loop is 20 m long.

    \[
    R_\text{wire} = 20\ \text{m} \times \frac{18\ \text{ohms}}{1{,}000\ \text{m}} = 0.36\ \text{ohms}
    \]

    **Step 2. Current.**

    \[
    I = \frac{12.6\ \text{V}}{8 + 0.36\ \text{ohms}} = 1.51\ \text{A}
    \]

    **Step 3. Voltage lost in the wire, and voltage at the coil.**

    \[
    V_\text{lost} = 1.51\ \text{A} \times 0.36\ \text{ohms} = 0.5\ \text{V} \qquad V_\text{coil} = 12.6 - 0.5 = 12.1\ \text{V}
    \]

**Step 4. The same harness with a corroded connector of 6 ohms.**

\[
I = \frac{12.6\ \text{V}}{8 + 0.4 + 6\ \text{ohms}} = 0.88\ \text{A} \qquad V_\text{coil} = 0.88\ \text{A} \times 8\ \text{ohms} = 7.0\ \text{V}
\]

**What the answer means:** the good wire loses about half a volt, and the valve works. The corroded connector takes almost half of the voltage, and the valve does not shift. A thicker wire would not help. Clean or replace the connector.

**Assumptions:** the resistance of the coil and of the wire is for room temperature. Warm copper has a higher resistance.

## Check your understanding

??? question "Check your understanding 1: Fuse"
    A fuse blows again and again. A worker wants to fit a fuse with twice the rating. Why is this wrong?

    **Answer:** the fuse protects the wire. A larger fuse lets the wire overheat.

    **Why:** a fuse that blows shows a current that is too high, often from a wire that touches the frame. Find the cause.

??? question "Check your understanding 2: Where is the fault?"
    With the switch on, a voltmeter reads 12.5 V before a connector and 7 V after it. Where is the fault?

    **Answer:** in the connector.

    **Why:** a good connector loses almost nothing. A drop of 5.5 V across it means a high resistance, usually corrosion.

??? question "Check your understanding 3: Ground side"
    With the switch on, the positive side of a coil reads 12.3 V and the ground side reads 5 V. Does the valve shift?

    **Answer:** probably not. The coil has only 7.3 V.

    **Why:** the voltage across the coil is the difference of the two readings. The 5 V on the ground side shows a bad ground connection.

## On the farm

**The answer to the practical question.** The test lamp takes very little current, so it lights up through a bad connection. Measure the voltage at the coil with the coil connected and the switch on. A low reading points to a connector or the ground. On a long implement harness, the connector at the hitch is the first place to look.

**Connectors and water.** Implement connectors live in dust, fertilizer and wash water. Keep the caps on when they are not connected. Use the grease that the manufacturer recommends for the contacts. Green or white powder on a contact is corrosion.

**The ground is half of the circuit.** Many faults that come and go are bad grounds: a rusty bolt, a painted surface, or a loose ring terminal. A separate ground wire back to the battery is more reliable than the frame of a folding implement, which has pins and hinges in the path.

**Measure the coil.** With the connector off, an ohmmeter across the coil must read the value in the data of the valve, often 5 to 10 ohms for a 12 V coil. A reading with no end means an open coil. A reading near zero means a short circuit.

## Common mistakes

- **Testing with a lamp or with the coil unplugged.** A bad connection passes a small current. Measure with the coil connected and the switch on.
- **Fitting a larger fuse.** The fuse protects the wire. A larger fuse lets the wire burn.
- **Forgetting the ground side.** Half of the loop is the return path. Measure the ground side of the coil: it must be near 0 V.
- **Pushing a probe through the insulation.** Water enters and the wire corrodes from inside. Measure at the connectors.
- **Connecting a coil with a diode the wrong way round.** The diode then makes a short circuit, and the fuse blows. Follow the marks on the coil.

## Key points

- Current flows in a closed loop: battery, fuse, switch, coil, ground, battery.
- A fuse protects the wire. A relay lets a small current switch a large one. A diode across the coil protects the switch or the controller.
- Every resistance in the loop takes a part of the voltage: \( V_\text{lost} = I \times R \).
- Measure at the coil, with the coil connected and the switch on. A test with no load hides a bad connection.
- The ground side of a coil must read near 0 V. A higher reading means a bad ground.
- The fault is between the last good reading and the first bad one.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What does a fuse protect?**

- The battery
- The wire
- The valve spool
- The oil

A fuse opens the circuit before the wire overheats.
{: .why }
</div>

<div class="kq" data-ok="4" markdown>
**2. A coil takes 1.5 A through a connector with 4 ohms of corrosion. How much voltage does the connector take?**

- 0.4 V
- 1.5 V
- 4 V
- 6 V

V = I × R = 1.5 × 4 = 6 V.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Why is a relay used?**

- To make the valve faster
- To let a small current switch a large current
- To raise the voltage
- To cool the coil

The small switch carries only the current of the relay coil.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. With the switch on, the ground side of a coil reads 4 V. What is the fault?**

- A blown fuse
- An open coil
- A bad ground
- No fault

On a good circuit the ground side is near 0 V. A resistance in the ground path keeps voltage there.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Why must you measure the voltage with the coil connected?**

- The meter needs it
- A bad connection shows only when current flows
- The coil makes voltage
- It is faster

With no current, a resistance loses no voltage, and the reading looks good.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Voltage lost"
    A coil takes 2 A through a wire loop of 0.5 ohms. How much voltage does the wire lose?

    **Answer:** 1 V.

    **Why:** V = I × R = 2 × 0.5 = 1 V.

??? question "Practice 2: Wire size"
    A coil of 6 ohms is 50 ft (15 m) from the battery. Compare the wire loss for 18 AWG (1.0 mm²) and for 14 AWG (2.5 mm², 7.4 ohms for each 1,000 m). Take a current of 2 A.

    **Answer:** about 1.3 V (1.1 V) for the thin wire, and about 0.5 V (0.4 V) for the thick wire.

    **Why:** US: the loop is 100 ft. 18 AWG: 0.64 ohms × 2 A = 1.3 V. 14 AWG: 0.25 ohms × 2 A = 0.5 V. SI: the loop is 30 m. 1.0 mm²: 0.54 ohms × 2 A = 1.1 V. 2.5 mm²: 0.22 ohms × 2 A = 0.4 V.

??? question "Practice 3: Relay"
    Why does a relay let the wire from the cab to the valve block be thin?

    **Answer:** the wire from the cab carries only the small current of the relay coil.

    **Why:** the relay is near the valve. Its contact switches the large coil current through a short, thick wire.

??? question "Practice 4: Readings"
    Switch on. The readings are 12.6 V at the battery, 12.6 V after the fuse, 12.6 V after the switch, 12.6 V at the coil, and 0 V on the ground side. The valve does not shift, and the current is zero. What is the fault?

    **Answer:** an open coil.

    **Why:** full voltage reaches the coil and the ground is good, but no current flows. The wire inside the coil is broken.

??? question "Practice 5: Test lamp"
    A test lamp lights up at the coil connector, but the valve does not shift. Give one reason why the lamp is not a good test.

    **Answer:** the lamp takes much less current than the coil.

    **Why:** with a small current, a bad connection loses little voltage, so the lamp lights. With the coil current, the same connection loses most of the voltage.

## Challenge problem

A sprayer has six section valves at the back of the boom frame. All six work in the shop. In the field, two of them stop working when the boom is unfolded, and they work again when it is folded. Describe how you would find the fault with a voltmeter. Say where you would measure, in which state of the machine, and which readings would point to which part.

??? question "What a good answer includes"
    - The fault changes with the position of the boom, so look at the harness where it bends at a hinge, and at the ground path through the frame.
    - Measure with the boom unfolded, the section switched on, and the coil connected.
    - Black probe on the negative terminal of the battery. Move the red probe from the supply toward the coil of one of the two valves.
    - A drop between two points on the positive side points to a broken wire or a connector at the hinge.
    - A reading well above zero on the ground side points to a bad ground. A ground through a hinge pin is not reliable.
    - Safety: keep people away from the boom while it moves, and do not pierce the insulation.


*[AWG]: American wire gauge
*[PWM]: pulse width modulation
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
