# Lesson 16.2 The Priority Valve and the Flow Divider

<p class="lesson-path">Chapter 16. The Spreader Truck: Priority Valves and Flow Dividers | Lesson 16.2 of 3</p>

In Lesson 16.1, the spreader valve was a block with two sections. Each section sent a set flow rate to one motor and passed the remainder on. A mechanic who opens such a section finds few parts: a spool, a spring, an orifice with an adjustment, and some drilled passages. There is no sensor and no electronics.

The question for this lesson: how does a valve with one spool and one spring hold the flow rate at one port constant and send the remainder to a second port?

After this lesson, you will be able to:

- Name the parts and the three ports of a priority valve, and state the function of each.
- Explain how the spool holds the pressure difference across the control orifice constant.
- Determine the pressure at the inlet from the pressures at the two outlets.
- Calculate the power that a priority valve converts into heat.
- Describe a flow divider with a spool and a gear flow divider, and state the difference between a flow divider and a priority valve.
- Explain why a gear flow divider can produce a pressure above the pressure at its inlet.

The lesson builds on earlier lessons: the hydraulic power \( P = p \times Q \) (Lesson 5.4); the flow rate through an orifice depends on its opening and on the pressure difference across it, and a compensator holds this pressure difference constant (Lesson 11.2); the gear motor (Lesson 13.2); and the spreader valve with its priority flow and its excess flow (Lesson 16.1).

## Operate the valve

The animation shows a section through a priority valve, with its symbol beside it. The section and the symbol show the same condition.

<iframe class="interactive" src="interactive/priority-valve.html" title="The priority valve: sliders for the flow rate at the inlet, the setting, the pressure at the CF port and the pressure at the EF port. Left: a section through the valve with the spool, the spring, the adjustable control orifice and the ports IN, CF and EF. The spool moves, and the oil is colored by its pressure. Right: the symbol. A table states the priority flow, the excess flow, the pressure at the inlet, the pressure difference across the control orifice, the two outlet pressures and the power that becomes heat"></iframe>

[Open the animation in a new tab](interactive/priority-valve.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Find the three ports, the spool, the spring and the control orifice. Follow the two paths of the oil from the IN port.
3. Reduce the flow rate at IN in steps to zero. At each step, record the priority flow, the excess flow and the pressure difference across the control orifice. Find the flow rate at which the EF port closes.
4. Select **Reset**. Change the pressure at CF from zero to its maximum. Observe the spool, and record the pressure at IN and the priority flow.
5. Select **Reset**. Increase the pressure at EF in steps. Find the value above which the pressure at IN follows the pressure at EF. Observe the second edge of the spool.
6. Change the setting. Observe the needle of the control orifice and the two flow rates.
7. Select **Reset**. Read the power that becomes heat. Then set the pressure at EF to the pressure at CF, and read it again.

## The parts and the ports

A **priority valve** has three ports. Many manufacturers mark them with these letters:

- IN: the inlet from the pump.
- CF: the controlled flow. This is the priority flow of Lesson 16.1. The circuit at this port is served first.
- EF: the excess flow. It is the remainder, and it can supply a second circuit or return to the reservoir.

The valve has four working parts.

- The **control orifice** is in the path from IN to CF. A needle with a knob or a lever adjusts its opening, which is the setting of the valve. Some priority valves have a fixed orifice and therefore a fixed priority flow.
- The **spool** slides in a bore. It has two lands with a narrow part between them. The oil from the IN port enters the bore around the narrow part.
- The **spring** pushes the spool toward its rest position. In this position, the first land closes the passage to the EF port, and the path to the control orifice is fully open.
- Two **pilot passages** bring two pressures to the ends of the spool. The pressure before the control orifice acts on the end without the spring. The pressure after the control orifice, which is the pressure at CF, acts on the end with the spring.

## The balance of the spool

Both ends of the spool have the same area \( A \). The pressure before the orifice, \( p_1 \), pushes the spool against the spring. The pressure at CF and the spring force \( F_s \) push it back. When the spool is at rest between its end positions, the forces are equal:

\[
p_1 \times A = p_{CF} \times A + F_s \qquad \text{so} \qquad p_1 - p_{CF} = \frac{F_s}{A}
\]

The pressure difference across the control orifice is the spring force divided by the area of the spool end. It does not depend on the pressure at CF, on the pressure at EF or on the flow rate of the pump. In this lesson, it is named the **spring value**. A usual spring value is approximately 100 psi (0.7 MPa).

The flow rate through an orifice depends on its opening and on the pressure difference across it (Lesson 11.2). The needle determines the opening, and the spool holds the pressure difference at the spring value. The flow rate through the orifice is therefore constant. This is the priority flow.

The spool holds the balance by its position.

- If more oil passes through the orifice than the setting, the pressure difference increases. The spool moves against the spring and opens the passage to the EF port further. More oil leaves at EF, and less passes through the orifice.
- If less oil passes through the orifice, the pressure difference decreases. The spring moves the spool back and closes the passage to EF, and more oil passes through the orifice.

The spool finds the position of balance in a fraction of a second, and it corrects its position continuously while the pressures and the flow rate change.

## Three conditions

<p class="table-caption">Table 16.2-1. The three conditions of a priority valve.</p>

| Condition | Spool | Priority flow at CF | Excess flow at EF | Pressure at IN |
| --- | --- | --- | --- | --- |
| The flow rate at IN is below the setting | At rest. The passage to EF is closed | The whole flow rate at IN | None | The pressure at CF plus a difference that is smaller than the spring value |
| Above the setting, and the pressure at EF is the lower one | The first land throttles the passage to EF | The setting | The remainder | The pressure at CF plus the spring value |
| Above the setting, and the pressure at EF is the higher one | Moved further. The second land throttles the path to the control orifice | The setting | The remainder | The pressure at EF |

The third condition distinguishes a priority valve from a simple bypass. The EF port can supply a circuit that requires a higher pressure than the priority circuit. The pump must then produce the higher pressure. The second land of the spool reduces this pressure for the priority circuit, so the pressure before the orifice is still the pressure at CF plus the spring value.

For the pressure at the inlet, one rule covers the second and the third condition:

\[
p_{IN} = \text{the larger of}\ \left( p_{CF} + \frac{F_s}{A} \right)\ \text{and}\ p_{EF}
\]

The losses in the open passages are ignored in this rule. In a real valve, they add a small pressure.

## The heat in a priority valve

Each of the two flows loses pressure in the valve, and neither does work there. The power that becomes heat is the sum of two parts:

\[
P_\text{heat} = Q_{CF} \times (p_{IN} - p_{CF}) + Q_{EF} \times (p_{IN} - p_{EF})
\]

The first part is small while the pressure at CF is the higher one, because the difference is then only the spring value. The second part is large when a large excess flow returns to the reservoir at a low pressure. The heat is smallest when the two circuits require nearly the same pressure and the pump delivers little more than the two circuits use.

## Where priority valves are used

- A spreader valve consists of two priority valves in sequence. The EF port of the conveyor section supplies the IN port of the spinner section (Lesson 16.1).
- On many tractors, loaders and combines with a fixed displacement pump, a priority valve serves the steering first. The remainder supplies the other functions. The machine can then be steered at a low engine speed while a cylinder or a motor is in use.
- A priority valve with a fixed orifice supplies a motor that must have a constant speed, such as the motor of a fan or of a generator, from a pump whose speed changes.

## The flow divider

A **flow divider** has one inlet and two outlets. It divides the flow rate at the inlet into two parts with a fixed ratio, usually two equal parts. The ratio does not depend on the two outlet pressures. A flow divider differs from a priority valve in one point: it has no setting for a flow rate. If the flow rate at the inlet doubles, both parts double.

Two actuators on a tee do not share a flow rate (Lesson 16.1). A flow divider forces them to share it. Two constructions are common.

<figure markdown>
![Left: a section through a flow divider with a spool. Oil enters at the bottom, passes two equal fixed orifices and reaches the two ends of a free spool. Each end of the spool partly covers one outlet at the top. Its symbol is a box with one inlet, two orifices and two outlets. Right: a gear flow divider with two gear sections on one shaft, one inlet at the bottom and two outlets at the top. Its symbol is two motors on one shaft with a common inlet.](assets/flow-dividers.svg)
<figcaption>Figure 16.2-1. A flow divider with a spool and a gear flow divider, with their symbols in the style of ISO 1219. Simplified teaching drawings, not to scale.</figcaption>
</figure>

The **flow divider with a spool** has two equal fixed orifices and one free spool without a spring. The oil from the inlet passes through the two orifices to the two ends of the spool, and from there to the two outlets. Each end of the spool partly covers one outlet. Suppose that the load at outlet B increases. Less oil then flows through the orifice of side B, so the pressure after this orifice increases. This pressure pushes the spool toward side A, and the spool throttles outlet A. The spool comes to rest when the pressures at its two ends are equal. The two orifices then have the same pressure difference, and they pass the same flow rate. The spool has added a restriction on the side with the smaller load. This restriction converts pressure into heat.

The **gear flow divider** consists of two gear motors on one shaft, with a common inlet. It is also named a rotary flow divider. The two sections must turn at the same speed. Each section passes its displacement in each revolution, so two equal sections pass equal flow rates. Sections with different displacements divide the flow rate in the ratio of the displacements.

The gear flow divider does not throttle. The section with the smaller load operates as a motor, and it drives the section with the larger load through the shaft. That section operates as a pump and adds pressure. Without losses, the power at the inlet is equal to the sum of the power at the two outlets. For two equal sections, the result is

\[
p_{IN} = \frac{p_A + p_B}{2}
\]

The pressure at the inlet is the mean of the two outlet pressures. This has a consequence for safety: an outlet pressure can be above the pressure at the inlet. If outlet A has no load, the pressure at outlet B is twice the pressure at the inlet. This effect is named **pressure intensification**. The relief valve at the pump does not protect outlet B. A gear flow divider therefore requires a relief valve at each outlet.

<p class="table-caption">Table 16.2-2. A priority valve and two flow dividers.</p>

| | Priority valve | Flow divider with a spool | Gear flow divider |
| --- | --- | --- | --- |
| What it holds constant | The flow rate at CF | The ratio of the two outlet flows | The ratio of the two outlet flows |
| When the flow rate at the inlet changes | CF remains constant, EF changes | Both outlet flows change | Both outlet flows change |
| With unequal outlet pressures | Throttles one flow | Throttles the flow with the smaller load | Transfers power through the shaft |
| Heat | Considerable with a large excess flow at a low pressure | Considerable with very unequal loads | Small |
| Special point | The order of the ports determines the priority | Accurate only near its rated flow rate | Pressure intensification |

Most flow dividers also operate in the opposite direction. Two flows enter at the two outlets and leave together at the inlet, with the same ratio. A valve that is used in both directions is named a flow divider and combiner. It is used for two cylinders that must extend and retract together.

## Worked example: the pressures and the heat in a priority valve

=== "US customary"

    Given: a priority valve with a spring value of 100 psi receives 14 gpm. Its setting is 6 gpm. The circuit at CF requires 1,200 psi.

    Find: the two flow rates, the pressure at IN and the power that becomes heat in the valve, (a) with 600 psi at EF and (b) with 1,800 psi at EF.

    Step 1: Flow rates. The flow rate at IN is above the setting, so the priority flow is 6 gpm, and the excess flow is \( 14 - 6 = 8 \) gpm.

    \[
    Q_{CF} = 6\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 23.1\ \frac{\text{in}^3}{\text{s}} \qquad Q_{EF} = 8\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 30.8\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 2: Pressure at IN for case (a). The pressure at CF plus the spring value is 1,300 psi. This is above 600 psi, so

    \[
    p_{IN} = 1{,}300\ \text{psi}
    \]

    Step 3: Heat for case (a).

    \[
    P_\text{heat} = 23.1\ \frac{\text{in}^3}{\text{s}} \times 100\ \frac{\text{lb}}{\text{in}^2} + 30.8\ \frac{\text{in}^3}{\text{s}} \times 700\ \frac{\text{lb}}{\text{in}^2} = 2{,}310 + 21{,}560 = 23{,}870\ \frac{\text{in} \cdot \text{lb}}{\text{s}}
    \]

    \[
    P_\text{heat} = 23{,}870\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 3.6\ \text{hp}
    \]

    Step 4: Pressure at IN for case (b). 1,800 psi is above 1,300 psi, so

    \[
    p_{IN} = 1{,}800\ \text{psi}
    \]

    Step 5: Heat for case (b). The excess flow loses no pressure. The priority flow loses \( 1{,}800 - 1{,}200 = 600 \) psi.

    \[
    P_\text{heat} = 23.1\ \frac{\text{in}^3}{\text{s}} \times 600\ \frac{\text{lb}}{\text{in}^2} = 13{,}860\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 2.1\ \text{hp}
    \]

    In both cases, the priority flow is 6 gpm and the excess flow is 8 gpm. The pressure at IN is 1,300 psi in case (a) and 1,800 psi in case (b). The valve converts 3.6 hp and 2.1 hp into heat.

=== "SI (metric)"

    Given: a priority valve with a spring value of 0.7 MPa receives 56 L/min. Its setting is 24 L/min. The circuit at CF requires 8 MPa.

    Find: the two flow rates, the pressure at IN and the power that becomes heat in the valve, (a) with 4 MPa at EF and (b) with 12 MPa at EF.

    Step 1: Flow rates. The flow rate at IN is above the setting, so the priority flow is 24 L/min, and the excess flow is \( 56 - 24 = 32 \) L/min.

    \[
    Q_{CF} = 24\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000400\ \frac{\text{m}^3}{\text{s}} \qquad Q_{EF} = 32\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000533\ \frac{\text{m}^3}{\text{s}}
    \]

    Step 2: Pressure at IN for case (a). The pressure at CF plus the spring value is 8.7 MPa. This is above 4 MPa, so

    \[
    p_{IN} = 8.7\ \text{MPa}
    \]

    Step 3: Heat for case (a). The priority flow loses 0.7 MPa, and the excess flow loses \( 8.7 - 4 = 4.7 \) MPa.

    \[
    P_\text{heat} = 0.000400\ \frac{\text{m}^3}{\text{s}} \times 700{,}000\ \frac{\text{N}}{\text{m}^2} + 0.000533\ \frac{\text{m}^3}{\text{s}} \times 4{,}700{,}000\ \frac{\text{N}}{\text{m}^2} = 280 + 2{,}510 = 2{,}790\ \text{W} = 2.8\ \text{kW}
    \]

    Step 4: Pressure at IN for case (b). 12 MPa is above 8.7 MPa, so

    \[
    p_{IN} = 12\ \text{MPa}
    \]

    Step 5: Heat for case (b). The excess flow loses no pressure. The priority flow loses \( 12 - 8 = 4 \) MPa.

    \[
    P_\text{heat} = 0.000400\ \frac{\text{m}^3}{\text{s}} \times 4{,}000{,}000\ \frac{\text{N}}{\text{m}^2} = 1{,}600\ \text{W} = 1.6\ \text{kW}
    \]

    In both cases, the priority flow is 24 L/min and the excess flow is 32 L/min. The pressure at IN is 8.7 MPa in case (a) and 12 MPa in case (b). The valve converts 2.8 kW and 1.6 kW into heat.

These values are for a valve that holds the spring value exactly and has no other losses. In a real valve, the priority flow increases slightly with the flow rate at the inlet, and the open passages add a small pressure loss. Set the animation to these values, and compare.

## Back to the spreader truck

The question was how a valve with one spool and one spring holds the flow rate at one port constant and sends the remainder to a second port.

The priority flow passes through a control orifice. The pressures before and after this orifice act on the two ends of a spool, and a spring acts on the side of the lower pressure. The spool is in balance only when the pressure difference across the orifice is equal to the spring force divided by the area of the spool end. A constant pressure difference across a constant opening gives a constant flow rate. The spool keeps this balance by its position: it opens the passage to the EF port for the remainder, and it throttles the flow that has pressure in excess.

The spreader valve of the truck consists of two such valves in sequence. The conveyor section receives the flow of the pump, and its EF port supplies the spinner section.

## Check your understanding

Check your understanding 1: No spring
{ .q-title }

The spring of a priority valve breaks. Predict the priority flow.

??? question answer "Answer"
    Without the spring force, a very small pressure difference across the control orifice moves the spool. The spool opens the passage to the EF port almost completely. The priority flow decreases to a small value, and nearly the whole flow rate leaves at EF.

Check your understanding 2: A stiffer spring
{ .q-title }

A technician installs a spring with twice the force. The opening of the control orifice is not changed. State the change of the priority flow.

??? question answer "Answer"
    The pressure difference across the orifice doubles. The flow rate through an orifice is proportional to the square root of the pressure difference (Lesson 11.2), so the priority flow increases by the factor \( \sqrt{2} \), which is approximately 1.4.

Check your understanding 3: A priority valve or a flow divider
{ .q-title }

A fan motor must turn at a constant speed while the engine speed changes. Is a flow divider suitable?

??? question answer "Answer"
    No. A flow divider holds a ratio. Each outlet flow changes in proportion to the flow rate of the pump, so the fan speed would follow the engine speed. A priority valve holds the flow rate at its CF port constant.

Check your understanding 4: A blocked outlet
{ .q-title }

One outlet of a gear flow divider with two equal sections is connected to a cylinder that has reached the end of its stroke. The other outlet is connected to a cylinder that still moves. State what the divider does.

??? question answer "Answer"
    The two sections are on one shaft, so they can only turn together. The blocked section cannot pass oil, and both sections stop. The second cylinder stops also. The pressure at the blocked outlet increases until a relief valve at this outlet opens. That section then passes oil again, and the second cylinder can complete its stroke.

## What to remember

- A priority valve has the ports IN, CF and EF. It holds the flow rate at CF at its setting and sends the remainder to EF.
- The spool holds the pressure difference across the control orifice at the spring value: \( p_1 - p_{CF} = F_s / A \).
- Below the setting, the EF port is closed, and the whole flow rate leaves at CF.
- The pressure at IN is the larger of the pressure at CF plus the spring value and the pressure at EF.
- The heat is \( Q_{CF} \times (p_{IN} - p_{CF}) + Q_{EF} \times (p_{IN} - p_{EF}) \).
- A flow divider holds the ratio of two outlet flows, not a flow rate.
- A flow divider with a spool throttles the side with the smaller load. A gear flow divider transfers power through its shaft.
- A gear flow divider can produce an outlet pressure above its inlet pressure. Each outlet requires a relief valve.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What does the spool of a priority valve hold constant?**

- The pressure at the CF port
- The pressure difference across the control orifice
- The pressure at the IN port

The spring force and the area of the spool end determine this difference.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The flow rate at IN is below the setting. Where does the oil leave?**

- One half at each outlet
- At the EF port
- At the CF port

The spool is at rest and closes the passage to EF.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The spring value is 100 psi (0.7 MPa). The pressure at CF is 900 psi (6 MPa), and the EF port is connected to the reservoir. What is the pressure at IN?**

- 1,000 psi (6.7 MPa)
- 900 psi (6 MPa)
- 100 psi (0.7 MPa)

It is the pressure at CF plus the spring value.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The flow rate at the inlet of a flow divider with two equal outlets doubles. What happens at the outlets?**

- One outlet flow remains constant
- Both outlet flows double
- Both outlet flows remain constant

A flow divider holds a ratio, not a flow rate.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. Why does a gear flow divider produce little heat with unequal loads?**

- The section with the smaller load drives the other section through the shaft
- Its orifices are large
- It has a spring with a small force

It transfers power between the sections and does not throttle.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. A gear flow divider with two equal sections has 1,500 psi (10 MPa) at its inlet. Outlet A has no load. What is the largest pressure at outlet B, without losses?**

- 750 psi (5 MPa)
- 1,500 psi (10 MPa)
- 3,000 psi (20 MPa)

The inlet pressure is the mean of the two outlet pressures.
{: .why }
</div>

## Practice questions

Practice 1: The spring value
{ .q-title }

=== "US customary"

    The spring of a priority valve has a force of 24 lb. The area of the spool end is 0.2 in². Calculate the pressure difference across the control orifice.

    ??? question answer "Answer"
        \( F_s / A = 24 / 0.2 = 120 \) psi.

=== "SI (metric)"

    The spring of a priority valve has a force of 100 N. The area of the spool end is 125 mm². Calculate the pressure difference across the control orifice.

    ??? question answer "Answer"
        \( A = 0.000125 \) m². \( F_s / A = 100 / 0.000125 = 800{,}000 \) N/m², which is 0.8 MPa.

Practice 2: The two flow rates
{ .q-title }

=== "US customary"

    A priority valve has a setting of 4 gpm. State the priority flow and the excess flow for 10 gpm and for 3 gpm at IN.

    ??? question answer "Answer"
        At 10 gpm: 4 gpm at CF and 6 gpm at EF. At 3 gpm: 3 gpm at CF and none at EF.

=== "SI (metric)"

    A priority valve has a setting of 16 L/min. State the priority flow and the excess flow for 40 L/min and for 12 L/min at IN.

    ??? question answer "Answer"
        At 40 L/min: 16 L/min at CF and 24 L/min at EF. At 12 L/min: 12 L/min at CF and none at EF.

Practice 3: The pressure at the inlet
{ .q-title }

=== "US customary"

    The spring value is 100 psi, and the valve receives more than its setting. Determine the pressure at IN for (a) 900 psi at CF and 300 psi at EF, and (b) 900 psi at CF and 1,500 psi at EF.

    ??? question answer "Answer"
        (a) 1,000 psi, because \( 900 + 100 \) is above 300. (b) 1,500 psi, because 1,500 is above 1,000.

=== "SI (metric)"

    The spring value is 0.7 MPa, and the valve receives more than its setting. Determine the pressure at IN for (a) 6 MPa at CF and 2 MPa at EF, and (b) 6 MPa at CF and 10 MPa at EF.

    ??? question answer "Answer"
        (a) 6.7 MPa, because \( 6 + 0.7 \) is above 2. (b) 10 MPa, because 10 is above 6.7.

Practice 4: The heat
{ .q-title }

=== "US customary"

    A priority valve with a spring value of 100 psi receives 12 gpm. Its setting is 5 gpm, the pressure at CF is 1,500 psi, and the EF port is connected to the reservoir. Calculate the power that becomes heat.

    ??? question answer "Answer"
        \( p_{IN} = 1{,}600 \) psi. \( Q_{CF} = 19.25 \) in³/s and \( Q_{EF} = 26.95 \) in³/s. \( P = 19.25 \times 100 + 26.95 \times 1{,}600 = 45{,}050 \) in lb/s, which is 6.8 hp.

=== "SI (metric)"

    A priority valve with a spring value of 0.7 MPa receives 48 L/min. Its setting is 20 L/min, the pressure at CF is 10 MPa, and the EF port is connected to the reservoir. Calculate the power that becomes heat.

    ??? question answer "Answer"
        \( p_{IN} = 10.7 \) MPa. \( Q_{CF} = 0.000333 \) m³/s and \( Q_{EF} = 0.000467 \) m³/s. \( P = 0.000333 \times 700{,}000 + 0.000467 \times 10{,}700{,}000 = 5{,}230 \) W, which is 5.2 kW.

Practice 5: Pressure intensification
{ .q-title }

=== "US customary"

    A gear flow divider with two equal sections has 1,500 psi at its inlet. Outlet A has 400 psi. Calculate the pressure at outlet B, without losses.

    ??? question answer "Answer"
        \( p_B = 2 \times p_{IN} - p_A = 3{,}000 - 400 = 2{,}600 \) psi.

=== "SI (metric)"

    A gear flow divider with two equal sections has 10 MPa at its inlet. Outlet A has 3 MPa. Calculate the pressure at outlet B, without losses.

    ??? question answer "Answer"
        \( p_B = 2 \times p_{IN} - p_A = 20 - 3 = 17 \) MPa.

Practice 6: Two flow dividers
{ .q-title }

Two motors with very unequal loads must turn at the same speed for many hours. Select a flow divider with a spool or a gear flow divider, and give the reason.

??? question answer "Answer"
    The gear flow divider. A flow divider with a spool throttles the flow of the motor with the smaller load down from the pressure of the larger load, and this power becomes heat during the whole time. The gear flow divider transfers the power through its shaft to the other section. It requires a relief valve at each outlet.

## Challenge problem

A loader has a fixed displacement pump that delivers 20 gpm (80 L/min) at the working engine speed and 6 gpm (24 L/min) at idle. A priority valve with a fixed orifice supplies the steering with 4 gpm (16 L/min) at its CF port. Its spring value is 100 psi (0.7 MPa). The EF port supplies the DCV of the loader. Determine the two flow rates at idle and at the working engine speed. For the working engine speed, determine the pressure at IN and the heat in the priority valve in two cases: (a) the steering requires 1,500 psi (10 MPa), and the loader DCV is in its center position with 100 psi (0.7 MPa) at EF; (b) the steering requires 300 psi (2 MPa), and the loader lifts with 2,500 psi (17 MPa) at EF. Explain why the steering is connected to the CF port.

??? question "What a good answer includes"
    - At idle: 4 gpm (16 L/min) to the steering and 2 gpm (8 L/min) to the loader. At the working engine speed: 4 gpm (16 L/min) and 16 gpm (64 L/min).
    - Case (a): the pressure at IN is 1,600 psi (10.7 MPa). The priority flow loses 100 psi (0.7 MPa), and the excess flow loses 1,500 psi (10 MPa).
    - The heat in case (a): US customary, \( 15.4 \times 100 + 61.6 \times 1{,}500 = 93{,}940 \) in lb/s, which is 14.2 hp. SI, \( 0.000267 \times 700{,}000 + 0.001067 \times 10{,}000{,}000 = 10{,}850 \) W, which is 10.9 kW.
    - Case (b): the pressure at IN is 2,500 psi (17 MPa). The excess flow loses nothing, and the priority flow loses 2,200 psi (15 MPa).
    - The heat in case (b): US customary, \( 15.4 \times 2{,}200 = 33{,}880 \) in lb/s, which is 5.1 hp. SI, \( 0.000267 \times 15{,}000{,}000 = 4{,}000 \) W, which is 4.0 kW.
    - A statement that the large heat of case (a) occurs only while the steering is under a high load, which is a short time.
    - The reason for the priority: the steering is a safety function. With the steering at CF, it receives its flow rate at every engine speed and with every load on the loader. If the pump delivers less than 4 gpm (16 L/min), the steering receives the whole flow rate.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
