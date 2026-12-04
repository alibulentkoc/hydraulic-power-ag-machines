# Lesson 6.1 Center Types: Closed, Tandem, Open and Float

<p class="lesson-path">Chapter 6. The Front-End Loader: Control, Holding and Lines | Lesson 6.1 of 6</p>

**A practical question.** A farmer fits a new valve to a wood splitter with a gear pump. The splitter works, but after ten minutes the oil is too hot to touch, even when no log is being split. The old valve never did this. The two valves look the same from outside. What is different inside?

## What you will be able to do

After this lesson, you will be able to:

- Describe the closed, tandem, open and float centers of a 4/3 valve.
- State for each center what happens to the pump flow and to the cylinder.
- Calculate the heat that a system makes while the lever is in the center.
- Match the center type to the type of pump.
- Explain what the float position of a tractor valve is for.

## Before you start

This lesson uses these ideas:

- The center box of a 4/3 valve symbol, and a bar for a blocked port (Lesson 4.1).
- A fixed pump always gives its flow. A pressure-compensated pump lowers its flow when the system does not use it (Lesson 7.3).
- Hydraulic power is \( P = p \times Q \). Flow through an open relief valve becomes heat (Lesson 4.4).

## Why the center position matters

A machine spends most of its time with the levers in the center. In that position the valve must answer two questions:

1. **Where does the pump flow go?** It can pass to the reservoir, or it can be blocked.
2. **What does the cylinder do?** It can be held, or it can be free to move.

The inside of the center box answers both. Four center types are common.

<figure markdown>
![Four center boxes of a 4/3 valve. Closed center: all four ports blocked. Tandem center: A and B blocked, P joined to T. Open center: all four ports joined. Float center: A and B joined to T, P blocked.](assets/center-types.svg)
<figcaption>Figure 6.1-1. The four common center types of a 4/3 valve.</figcaption>
</figure>

<p class="table-caption">Table 6.1-1. The four center types.</p>

| Center | P | A and B | Pump flow | Cylinder |
| --- | --- | --- | --- | --- |
| Closed | Blocked | Blocked | Blocked | Held |
| Tandem | Joined to T | Blocked | To the reservoir at low pressure | Held |
| Open | Joined to T, A and B | Joined to T | To the reservoir at low pressure | Free to move |
| Float | Blocked | Joined to T | Blocked | Free to move |

## The center and the pump must match

**A fixed pump needs a path.** A gear pump gives its full flow all the time. With a tandem or an open center, this flow returns to the reservoir at low pressure, and the pump uses little power. With a closed or a float center, P is blocked. The flow must then go through the relief valve at full pressure, and all of the pump's power becomes heat.

**A pressure-compensated pump needs a blocked P.** This pump lowers its own flow when the pressure reaches its setting. With a closed center it waits at high pressure with almost no flow, ready to work. With a tandem or an open center it would send its full flow to the reservoir and never build pressure for other valves.

<p class="table-caption">Table 6.1-2. Which center goes with which pump.</p>

| System | Pump | Valve center | In the center position |
| --- | --- | --- | --- |
| Open-center system | Fixed displacement (gear pump) | Tandem or open | Full flow at low pressure |
| Closed-center system | Pressure-compensated or load-sensing | Closed | Almost no flow, at high pressure |

This answers the practical question. The new valve has a closed center, and the splitter has a gear pump. In the center position the full pump flow goes through the relief valve.

In an open-center system with several valves, the flow passes through the center of each valve in turn on its way to the reservoir. Chapter 13 shows these circuits.

## Float

In a **float** center, both work ports are joined to the reservoir. The cylinder can move freely in both directions, so the implement follows the ground. A loader bucket in float slides along the ground when the tractor backs up. A mower deck in float follows the field.

Many tractor valves have float as a fourth position, beyond "lower". It also lets a hydraulic motor coast to a stop (Lesson 7.1).

!!! warning "Float lowers a raised load"
    In float, nothing holds the cylinder. A raised loader or implement comes down by its own weight as soon as the lever enters float. Make sure that no one is under or near the load.

## See it work

The lever is in the center, and a load pushes on the cylinder. Predict first, then try each step.

<iframe class="interactive" src="interactive/center-types.html" title="Center types: buttons for a closed, tandem, open or float center and for a fixed or pressure-compensated pump, a circuit with the pump, the relief valve, the center box of the valve and a loaded cylinder, and tiles that state the pump pressure, the state of the cylinder and the heat"></iframe>

[Open the animation in a new tab](interactive/center-types.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With the **Closed** center and the **Fixed displacement** pump, read the pump pressure and the heat.
3. Choose **Tandem**. Read the pressure and the heat again. Check that the cylinder is still held.
4. Choose **Open**. Watch the cylinder.
5. Choose **Float**. Find what differs from the open center.
6. Return to **Closed** and choose the **Pressure-compensated** pump. Compare the heat with step 2.

The table and the tiles state the same results as text.

## Worked example: heat in the center position

A machine has a fixed pump. Compare a closed center with a tandem center while the lever is in the center.

=== "US customary"

    **Given:** the pump flow is 12 gpm. The relief valve is set at 2,500 psi. Oil that passes through a tandem center loses 60 psi.

    **Find:** the power that becomes heat with (a) a closed center and (b) a tandem center.

    **Step 1. Flow in consistent units.**

    \[
    Q = 12\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 46.2\ \frac{\text{in}^3}{\text{s}}
    \]

    **Step 2. Closed center.** The full flow passes the relief valve at 2,500 psi.

    \[
    P = p \times Q = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 46.2\ \frac{\text{in}^3}{\text{s}} = 115{,}500\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 17.5\ \text{hp}
    \]

    **Step 3. Tandem center.** The full flow passes the valve at 60 psi.

    \[
    P = 60\ \frac{\text{lb}}{\text{in}^2} \times 46.2\ \frac{\text{in}^3}{\text{s}} = 2{,}772\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 0.42\ \text{hp}
    \]

    **What the answer means:** with the closed center, 17.5 hp heats the oil whenever the machine waits. That is about the heat of thirteen 1,000 W heaters. With the tandem center it is 0.42 hp, about 40 times less.

=== "SI (metric)"

    **Given:** the pump flow is 45 L/min. The relief valve is set at 17.5 MPa. Oil that passes through a tandem center loses 0.4 MPa.

    **Find:** the power that becomes heat with (a) a closed center and (b) a tandem center.

    **Step 1. Flow in consistent units.**

    \[
    Q = 45\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.00075\ \frac{\text{m}^3}{\text{s}}
    \]

    **Step 2. Closed center.** The full flow passes the relief valve at 17.5 MPa.

    \[
    P = p \times Q = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.00075\ \frac{\text{m}^3}{\text{s}} = 13{,}125\ \text{W} = 13.1\ \text{kW}
    \]

    **Step 3. Tandem center.** The full flow passes the valve at 0.4 MPa.

    \[
    P = 400{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.00075\ \frac{\text{m}^3}{\text{s}} = 300\ \text{W} = 0.3\ \text{kW}
    \]

    **What the answer means:** with the closed center, 13.1 kW heats the oil whenever the machine waits. That is the heat of thirteen 1,000 W heaters. With the tandem center it is 0.3 kW, about 40 times less.

**Assumptions:** the pump has a fixed displacement, and the pressure loss through the tandem center is an example value. The engine supplies this power plus the losses in the pump.

## Check your understanding

??? question "Check your understanding 1: Tandem or open?"
    A loader must hold its load when the lever is released, and its gear pump must not heat the oil. Which center fits: tandem or open?

    **Answer:** tandem.

    **Why:** both centers send the pump flow to the reservoir. Only the tandem center blocks A and B, so only it holds the load.

??? question "Check your understanding 2: The wrong valve on a new tractor"
    A valve with a tandem center is added to a tractor that has a pressure-compensated pump. What goes wrong?

    **Answer:** the pump flow passes through the tandem center to the reservoir, so the pump runs at full flow all the time and cannot hold its standby pressure. Other valves get little pressure, and the oil heats.

    **Why:** a pressure-compensated pump needs a blocked P port to build pressure and reduce its flow.

??? question "Check your understanding 3: Float and a raised bucket"
    A loader is raised 6 ft (2 m). The operator pushes the lever into float. What happens?

    **Answer:** the loader comes down by its own weight.

    **Why:** float joins both cylinder ports to the reservoir, so nothing holds the load.

    **A common wrong answer** is "the loader stays, because float is like neutral." Neutral blocks the ports. Float opens them.

## On the farm

**Buying a valve.** Valves for loaders, splitters and implements are sold as "open center" or "closed center". The body and the levers look the same. Read the label or the catalog, and match the valve to the pump of the machine or the tractor. Many valves can be changed from one type to the other with a plug.

**Power beyond.** An open-center valve passes the pump flow on to the reservoir through its center. A fitting called a power beyond sleeve sends that flow to a second valve instead, so that two valves can share one pump.

**Float on a tractor remote.** Use float for implements that must follow the ground, such as a mower, and for single-acting cylinders that come down by their own weight.

## Common mistakes

- **Choosing a valve by its ports and levers only.** The center type must match the pump.
- **Using a closed center with a gear pump.** The full flow goes through the relief valve, and the oil overheats.
- **Using a tandem or open center with a pressure-compensated pump.** The pump cannot build its standby pressure.
- **Mixing up open and tandem.** Both unload the pump. Only the tandem center holds the cylinder.
- **Treating float as neutral.** Float lets a raised load come down.

## Key points

- The center position decides where the pump flow goes and what the cylinder does.
- Closed: all ports blocked. Tandem: P to T, cylinder held. Open: all ports joined. Float: A and B to T, P blocked.
- A fixed pump needs a tandem or an open center. With a blocked P, its full flow goes through the relief valve as heat.
- A pressure-compensated pump needs a closed center.
- Heat in the center position is the pressure multiplied by the flow.
- Float lets an implement follow the ground. It also lets a raised load come down.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Which center blocks all four ports?**

- Closed
- Tandem
- Open

In a closed center, P, T, A and B are all blocked.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. Which center holds the cylinder and also sends the pump flow to the reservoir?**

- Closed
- Tandem
- Float

A tandem center joins P to T and blocks A and B.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A gear pump supplies a valve with a closed center. The lever is in the center. Where does the flow go?**

- Through the valve to the reservoir
- Through the relief valve
- Nowhere: the pump stops

A fixed pump cannot stop its flow, so the pressure rises until the relief valve opens.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. Which center type goes with a pressure-compensated pump?**

- Closed
- Tandem
- Open

The pump needs a blocked P port to hold its pressure and reduce its flow.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A raised loader is put into float. What happens?**

- It stays where it is
- It comes down by its own weight
- It rises

Float joins both cylinder ports to the reservoir, so nothing holds the load.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Name the center"
    Name the center type for each description: (a) all four ports blocked, (b) P joined to T, A and B blocked, (c) A and B joined to T, P blocked, (d) all four ports joined.

    **Answer:** (a) closed, (b) tandem, (c) float, (d) open.

??? question "Practice 2: Held or free?"
    For each center type, state if the cylinder is held or free: closed, tandem, open, float.

    **Answer:** closed: held. Tandem: held. Open: free. Float: free.

??? question "Practice 3: Heat in the center"
    === "US customary"

        A fixed pump gives 8 gpm. The valve has a closed center and the relief valve is set at 2,000 psi. How much power becomes heat while the lever is in the center?

        **Answer:** \( Q = 8 \times 231 / 60 = 30.8 \) in³/s. \( P = 2{,}000 \times 30.8 / 6{,}600 = 9.3 \) hp.

    === "SI (metric)"

        A fixed pump gives 30 L/min. The valve has a closed center and the relief valve is set at 14 MPa. How much power becomes heat while the lever is in the center?

        **Answer:** \( Q = 30 / 60{,}000 = 0.0005 \) m³/s. \( P = 14{,}000{,}000 \times 0.0005 = 7{,}000 \) W = 7 kW.

??? question "Practice 4: Match the pump"
    Which center type goes with (a) a gear pump on a loader, (b) a pressure-compensated pump on a large tractor?

    **Answer:** (a) a tandem center (or an open center where the load need not be held). (b) A closed center.

??? question "Practice 5: Float"
    Give one use of float and one hazard.

    **Answer:** use: a mower deck or a loader bucket follows the ground. Hazard: a raised load comes down as soon as the lever enters float.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** the new valve has a closed center, and the splitter has a fixed gear pump. In the center position P is blocked, so the full pump flow goes through the relief valve and all its power becomes heat. A valve with a tandem or open center returns the flow to the reservoir at low pressure.

## Challenge problem

A wood splitter has a gear pump of 11 gpm (42 L/min) and a relief valve set at 2,250 psi (15.5 MPa). The owner has two valves: one with a closed center and one with a tandem center that loses 50 psi (0.35 MPa). For each valve, find the power that becomes heat while the splitter waits. Then state which valve to use, and what would have to change to use the other one.

??? question "What a good answer includes"
    - US customary: the flow is 42.35 in³/s. Closed center: 2,250 x 42.35 / 6,600 = 14.4 hp. Tandem center: 50 x 42.35 / 6,600 = 0.32 hp.
    - SI: the flow is 0.0007 m³/s. Closed center: 15,500,000 x 0.0007 = 10,850 W = 10.9 kW. Tandem center: 350,000 x 0.0007 = 245 W = 0.25 kW.
    - Use the valve with the tandem center.
    - The closed-center valve needs a pump that reduces its own flow, such as a pressure-compensated pump, or a change of the valve to an open center if the maker allows it.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
