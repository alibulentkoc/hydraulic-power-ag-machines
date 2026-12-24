# Lesson 9.3 Center Positions: Closed, Tandem, Open and Float

<p class="lesson-path">Chapter 9. The Liftgate: Directional Control Valves | Lesson 9.3 of 5</p>

The 4/3 valve of the folding platform in Lesson 9.2 blocks all four ports in its center position, and the liftgate works well with it. A shop has a second valve of the same model and installs it on a log splitter, in place of a valve that leaked. The log splitter splits as before. After ten minutes the oil is too hot to touch, also when no log is split. The old valve did not do this, and from the outside the two valves are the same.

The question for this lesson: what differs inside two valves with the same ports and the same lever, and which center position fits which pump?

After this lesson, you will be able to:

- Describe the closed, tandem, open and float center positions of a 4/3 valve, and identify each one in a symbol.
- State for each center position where the pump flow rate goes and what the cylinder does.
- Calculate the power that is converted into heat while a valve is in its center position.
- Match the center position of a valve to the type of pump.
- Explain the use and the hazard of the float position.

The lesson builds on earlier lessons: the center box of the symbol of a 4/3 valve, and the crossbar for a blocked port (Lesson 9.2); a fixed displacement pump delivers its flow rate continuously, and a pressure-compensated pump reduces its flow rate at its pressure setting (Lesson 5.3); the flow rate through an open relief valve is converted into heat, with \( P = p \times Q \) (Lessons 5.4 and 8.2); and the pump of the liftgate runs only while a button is held (Lesson 9.1).

## Compare four center positions

The animation shows a circuit with the valve in its center position: the pump, the relief valve, the center box of the valve symbol, and a cylinder with a load.

<iframe class="interactive" src="interactive/center-types.html" title="The center position of a directional control valve: buttons for a closed, tandem, open or float center and for a fixed displacement or pressure-compensated pump, a circuit with the pump, the relief valve, the center box of the valve and a loaded cylinder, and tiles that state the pump pressure, the condition of the cylinder and the power that is converted into heat"></iframe>

[Open the animation in a new tab](interactive/center-types.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the **Closed** center and the **Fixed displacement** pump, read the pump pressure and the power that is converted into heat.
3. Select **Tandem**. Read the pressure and the power again, and state whether the cylinder is held.
4. Select **Open**. Observe the cylinder.
5. Select **Float**. State what differs from the open center.
6. Return to **Closed**, and select the **Pressure-compensated** pump. Compare the power with step 2.

## Two questions for the center position

Most machines spend most of their time with the valves in the center position. In this position the valve answers two questions.

1. Where does the pump flow rate go? It passes to the reservoir, or the pump port is blocked.
2. What does the actuator do? It is held, or it is free to move.

The center box of the symbol states both answers. Four center positions are common.

<figure markdown>
![Four center boxes of a valve with four ports and three positions. Closed center: all four ports are blocked. Tandem center: A and B are blocked, and P is connected to T. Open center: all four ports are connected. Float center: A and B are connected to T, and P is blocked.](assets/center-types.svg)
<figcaption>Figure 9.3-1. The four common center positions of a 4/3 valve. Simplified.</figcaption>
</figure>

<p class="table-caption">Table 9.3-1. The four center positions.</p>

| Center | Port P | Ports A and B | Pump flow rate | Actuator |
| --- | --- | --- | --- | --- |
| Closed | Blocked | Blocked | Has no path through the valve | Held |
| Tandem | Connected to T | Blocked | To the reservoir at low pressure | Held |
| Open | Connected to T, A and B | Connected to T | To the reservoir at low pressure | Free to move |
| Float | Blocked | Connected to T | Has no path through the valve | Free to move |

The difference is in the spool. The lands of each spool have different widths or additional passages, so the same body with another spool has another center position. The outside of the valve does not show it. The catalog number and the symbol on the nameplate do.

## The four center positions in section view

The page [Directional control valves in section view](interactive/dcv-sections.html#closed){target="_blank" rel="noopener"} shows what is different inside the spool for each center position.

1. Select the [closed center valve](interactive/dcv-sections.html#closed){target="_blank" rel="noopener"}, and select the center position. Read the pressure at the pump and the state of the relief valve.
2. Select the [open center valve](interactive/dcv-sections.html#open){target="_blank" rel="noopener"}. In the center position, compare the width of the lands with the width of the grooves. State which ports are connected, and what the cylinder does.
3. Select the [tandem center valve](interactive/dcv-sections.html#tandem){target="_blank" rel="noopener"}. Find the passage in the spool that connects P to T in the center position. Read the pressure at the pump.
4. Select the [float center valve](interactive/dcv-sections.html#float){target="_blank" rel="noopener"}. Find the two notches that connect A and B to T. Observe the cylinder, and read where the flow of the pump goes.
5. In the calculator, read the power loss in the center position for the closed center valve and for the tandem center valve with the same pump. State the ratio of the two values.

## The center position and the pump must match

A fixed displacement pump delivers its flow rate whenever its shaft turns. This flow rate requires a path.

- With a tandem center or an open center, the flow rate returns to the reservoir through the valve at a low pressure, and the pump requires little power.
- With a closed center or a float center, port P is blocked. The only path is the relief valve, at the relief valve setting. All of the hydraulic power of the pump is converted into heat.

This is the fault of the log splitter. Its engine drives a gear pump continuously, and the valve from the liftgate has a closed center. In the center position, the full pump flow rate passes the relief valve.

A pressure-compensated pump is the opposite case. It reduces its own flow rate when the pressure reaches its setting. With a closed center, it stays at high pressure with almost no flow rate, ready for the next motion, and little power is lost. With a tandem center or an open center, its flow rate would return to the reservoir, the pressure would not increase, and other valves on the same pump would not receive the pressure that they require.

<p class="table-caption">Table 9.3-2. Systems, pumps and center positions.</p>

| System | Pump | Center position | In the center position |
| --- | --- | --- | --- |
| Open-center system | Fixed displacement, driven continuously | Tandem or open | The full flow rate at low pressure |
| Closed-center system | Pressure-compensated or load-sensing | Closed | Almost no flow rate, at high pressure |
| Power unit on demand | Fixed displacement, driven by an electric motor only during a motion | Closed | The pump is stopped |

The third row is the liftgate. Its motor runs only while the driver holds a button, so its pump never delivers oil against a closed valve for more than a moment. The same valve on a pump that runs continuously is the wrong valve.

In an open-center system with several valves, the pump flow rate passes through the center of each valve in turn on its way to the reservoir. A fitting that is called a power beyond sleeve leads this flow rate from the first valve to a second valve, so that two valves share one pump. Chapter 19 shows such circuits.

## Float

In a **float** center, both work ports are connected to the reservoir. The cylinder moves freely in both directions under an external force, so an implement follows the ground. A loader bucket in float slides along the ground when the tractor reverses, and a mower deck in float follows the surface of the field. A hydraulic motor in float coasts to a stop.

Many tractor DCVs (SCVs) have float as a fourth position, beyond the position that lowers the implement.

!!! warning "Safety: float lowers a raised load"
    In float, nothing holds the cylinder. A raised loader or implement descends under its own weight as soon as the lever enters the float position. Make certain that no person is under or near the load. Float is not the center position: the center position of these valves blocks the work ports, and float opens them.

## Worked example: the log splitter with the wrong valve

=== "US customary"

    Given: the gear pump of the log splitter delivers 11 gpm, and the relief valve setting is 2,500 psi. The oil that passes through a tandem center loses 60 psi.

    Find: the power that is converted into heat in the center position with (a) the closed center and (b) a tandem center.

    Step 1: Flow rate in the units of the calculation.

    \[
    Q = 11\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 42.4\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 2: Closed center. The full flow rate passes the relief valve at 2,500 psi.

    \[
    P = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 42.4\ \frac{\text{in}^3}{\text{s}} = 106{,}000\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{106{,}000}{6{,}600} = 16.1\ \text{hp}
    \]

    Step 3: Tandem center. The full flow rate passes the valve at 60 psi.

    \[
    P = 60\ \frac{\text{lb}}{\text{in}^2} \times 42.4\ \frac{\text{in}^3}{\text{s}} = 2{,}540\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{2{,}540}{6{,}600} = 0.39\ \text{hp}
    \]

    With the closed center, 16.1 hp heats the oil whenever the machine waits, which is 12 kW. With a tandem center the value is 0.39 hp, approximately one fortieth.

=== "SI (metric)"

    Given: the gear pump of the log splitter delivers 40 L/min, and the relief valve setting is 17.5 MPa. The oil that passes through a tandem center loses 0.4 MPa.

    Find: the power that is converted into heat in the center position with (a) the closed center and (b) a tandem center.

    Step 1: Flow rate in the units of the calculation.

    \[
    Q = 40\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000667\ \frac{\text{m}^3}{\text{s}}
    \]

    Step 2: Closed center. The full flow rate passes the relief valve at 17.5 MPa.

    \[
    P = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 11{,}700\ \text{W} = 11.7\ \text{kW}
    \]

    Step 3: Tandem center. The full flow rate passes the valve at 0.4 MPa.

    \[
    P = 400{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 267\ \text{W} = 0.27\ \text{kW}
    \]

    With the closed center, 11.7 kW heats the oil whenever the machine waits. With a tandem center the value is 0.27 kW, approximately one fortieth.

The pressure loss through the tandem center is an example value. The engine supplies this power and, in addition, the losses of the pump. A log splitter with a two-stage pump (Lesson 8.3) loses less at the relief valve setting, because its large pump is unloaded, but the small pump still delivers its flow rate through the relief valve.

## Back to the log splitter

The question was what differs inside two valves with the same ports and the same lever, and which center position fits which pump.

The spools differ. The valve from the liftgate has a closed center: in the center position its lands block port P. On the liftgate this is correct, because the pump is stopped. On the log splitter the gear pump runs continuously, the flow rate has no path except the relief valve, and 16.1 hp (11.7 kW) heats the oil while the machine waits. The original valve of the log splitter had a tandem center, which connects P to T and blocks A and B. The flow rate returns to the reservoir at low pressure, and the wedge is held.

A fixed displacement pump that runs continuously requires a tandem or open center. A pressure-compensated pump requires a closed center. A person who replaces a valve compares the catalog number or the symbol on the nameplate, not the outside of the valve.

## Check your understanding

Check your understanding 1: Tandem or open
{ .q-title }

A loader must hold its load when the lever is released, and its gear pump must not heat the oil. Which center position is suitable, tandem or open?

??? question answer "Answer"
    Tandem. Both center positions return the pump flow rate to the reservoir at low pressure. Only the tandem center blocks A and B, so only it holds the load.

Check your understanding 2: A valve for the wrong system
{ .q-title }

A valve with a tandem center is added to a tractor with a pressure-compensated pump. Describe the fault.

??? question answer "Answer"
    The pump flow rate returns through the tandem center to the reservoir. The pressure does not increase to the setting of the pump, so the pump delivers its full flow rate continuously, other valves receive too little pressure, and the oil heats. A pressure-compensated pump requires a blocked port P.

Check your understanding 3: Float and a raised bucket
{ .q-title }

A loader is raised 6 ft (2 m). The operator moves the lever into float. What happens?

??? question answer "Answer"
    The loader descends under its own weight. Float connects both ports of the cylinders to the reservoir, so nothing holds the load. Float is not the center position, which blocks the work ports.

## What to remember

- The center position determines where the pump flow rate goes and what the actuator does.
- Closed: all ports blocked. Tandem: P to T, actuator held. Open: all ports connected. Float: A and B to T, P blocked.
- A fixed displacement pump that runs continuously requires a tandem or open center. With a blocked port P, its full flow rate passes the relief valve and is converted into heat.
- A pressure-compensated pump requires a closed center.
- A pump that runs only during a motion, as on the liftgate, can work with a closed center.
- The power that is converted into heat in the center position is the pressure multiplied by the flow rate.
- Float lets an implement follow the ground. It also lets a raised load descend.
- Two valves that are the same from the outside can have different center positions. The catalog number and the symbol state the difference.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which center position connects P to T and blocks A and B?**

- Closed
- Tandem
- Float

The tandem center unloads the pump and holds the actuator.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A gear pump that runs continuously supplies a valve with a closed center. Where does the pump flow rate go in the center position?**

- Through the valve to the reservoir at low pressure
- Into the cylinder
- Through the relief valve at the relief valve setting

Port P is blocked, so the relief valve is the only path. The hydraulic power is converted into heat.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. Which center position does a pressure-compensated pump require?**

- Closed
- Tandem
- Open

With port P blocked, the pump holds the pressure and reduces its flow rate to almost zero.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. In which two center positions is the actuator free to move?**

- Closed and tandem
- Open and float
- Tandem and float

Open and float connect the work ports to the reservoir.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. An operator moves the lever of a raised loader into float. What happens?**

- The loader is held
- The loader rises
- The loader descends under its own weight

Float connects both work ports to the reservoir, so nothing holds the load.
{: .why }
</div>

## Practice questions

Practice 1: Name the center position
{ .q-title }

Name the center position for each description: (a) all four ports blocked, (b) P connected to T, and A and B blocked, (c) A and B connected to T, and P blocked, (d) all four ports connected.

??? question answer "Answer"
    (a) Closed. (b) Tandem. (c) Float. (d) Open.

Practice 2: Held or free
{ .q-title }

For each center position, state whether the actuator is held or free: closed, tandem, open, float.

??? question answer "Answer"
    Closed: held. Tandem: held. Open: free. Float: free.

Practice 3: Heat in the center position
{ .q-title }

=== "US customary"

    A fixed displacement pump delivers 8 gpm. The valve has a closed center, and the relief valve setting is 2,000 psi. Calculate the power that is converted into heat in the center position.

    ??? question answer "Answer"
        \( Q = 8 \times 231 / 60 = 30.8 \) in³/s. \( P = 2{,}000 \times 30.8 = 61{,}600\ \text{in} \cdot \text{lb/s} \), which is 9.3 hp.

=== "SI (metric)"

    A fixed displacement pump delivers 30 L/min. The valve has a closed center, and the relief valve setting is 14 MPa. Calculate the power that is converted into heat in the center position.

    ??? question answer "Answer"
        \( Q = 30 / 60{,}000 = 0.0005 \) m³/s. \( P = 14{,}000{,}000 \times 0.0005 = 7{,}000 \) W, which is 7 kW.

Practice 4: Match the pump
{ .q-title }

State the center position for (a) a loader valve on a tractor with a gear pump, (b) a valve on a large tractor with a pressure-compensated pump, (c) the valve of a power unit whose electric motor runs only while a button is held.

??? question answer "Answer"
    (a) A tandem center, or an open center where the load is not to be held. (b) A closed center. (c) A closed center is suitable, because the pump is stopped in the center position.

Practice 5: Float
{ .q-title }

State one use of float and one hazard.

??? question answer "Answer"
    Use: a mower deck or a loader bucket follows the ground. Hazard: a raised load descends as soon as the lever enters float.

## Challenge problem

A log splitter has a gear pump of 13 gpm (50 L/min) and a relief valve setting of 2,250 psi (15.5 MPa). The owner has two valves: one with a closed center, and one with a tandem center that loses 50 psi (0.35 MPa). (a) For each valve, calculate the power that is converted into heat while the log splitter waits. (b) State which valve is correct. (c) State two changes of the machine with which the closed-center valve could be used. (d) The reservoir holds 5 gal (19 L). Explain, without a calculation, why the oil of this machine heats so rapidly with the wrong valve, with reference to Lesson 4.2.

??? question "What a good answer includes"
    - (a) US customary: the flow rate is 50.05 in³/s. Closed center: \( 2{,}250 \times 50.05 / 6{,}600 = 17.1 \) hp. Tandem center: \( 50 \times 50.05 / 6{,}600 = 0.38 \) hp. SI: the flow rate is 0.000833 m³/s. Closed center: \( 15{,}500{,}000 \times 0.000833 = 12{,}900 \) W, which is 12.9 kW. Tandem center: \( 350{,}000 \times 0.000833 = 290 \) W.
    - (b) The valve with the tandem center.
    - (c) A pump that reduces its own flow rate, such as a pressure-compensated pump, or a relief valve that is vented in the center position (Lesson 8.2), or a change of the valve to an open-center function with the parts that its manufacturer offers.
    - (d) The reservoir is small in relation to the pump flow rate, so the oil stays in it for only approximately 20 s and has little time and little surface to transfer heat. All of the lost power enters this small volume of oil.


*[DCV]: directional control valve
*[SCV]: selective control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
