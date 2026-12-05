# Lesson 3.6 The Relief Valve

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.6 of 11</p>

**A practical question.** A loader has a relief valve set at 2,500 psi (17.5 MPa). With a heavy bucket the gauge reads 2,300 psi (16 MPa), which is below the setting. The loader still lifts, but much slower than with a light bucket, and the oil gets hot. If the relief valve opens only at its setting, why is the loader slow?

## What you will be able to do

After this lesson, you will be able to:

- Explain how a direct-acting relief valve works.
- Read the ISO symbol of a relief valve.
- Explain the difference between the pressure at which a relief valve starts to open and its setting.
- Compare a direct-acting relief valve with a pilot-operated relief valve.
- Calculate the flow and the heat at a relief valve that is partly open.
- State the safe rules for relief valve settings.

## Before you start

This lesson uses these ideas:

- The relief valve limits the pressure and protects the system (Lesson 3.1).
- A positive displacement pump needs a relief valve (Lesson 3.3).
- Flow through an open relief valve becomes heat: \( P = p \times Q \) (Lesson 4.4).
- A poppet on a seat seals tightly (Lesson 2.3).

## How a direct-acting relief valve works

A **direct-acting relief valve** has three main parts: a poppet, a spring and an adjusting screw.

- The pressure of the system pushes on the poppet. The force is the pressure multiplied by the area of the seat.
- The spring pushes the poppet onto its seat.
- When the force of the pressure is larger than the force of the spring, the poppet lifts. Oil passes to the reservoir.
- The adjusting screw changes the force of the spring, and so the pressure at which the valve opens.

The valve is **normally closed**: it is closed until pressure opens it. It senses the pressure at its **inlet**.

## The ISO symbol

<figure markdown>
![The ISO symbol of a pressure relief valve, with notes. A square is the valve. An arrow inside it is beside the flow line, which shows that the valve is normally closed. A zigzag line at one side is the spring, and an arrow across it means adjustable. A dashed line from the inlet to the other side is the pilot line: the inlet pressure pushes against the spring.](assets/relief-valve-symbol.svg)
<figcaption>Figure 3.6-1. How to read the ISO symbol of a relief valve.</figcaption>
</figure>

Read the symbol like a balance. The spring pushes the arrow away from the flow line. The pressure in the dashed pilot line pushes it toward the flow line. When the pressure wins, the arrow lines up with the ports and the oil passes.

A relief valve symbol is not a check valve symbol. A check valve has a ball in a V-shaped seat and no adjustment. A relief valve has a square, an arrow, an adjustable spring and a pilot line.

## Start of opening and setting

A relief valve does not snap from closed to fully open. To pass more oil, the poppet must lift further. To lift further, it must compress the spring more, and that takes more pressure. So there are two pressures:

- The **cracking pressure** is the pressure at which the valve starts to open.
- The **setting**, or full-flow pressure, is the pressure at which the valve passes the full pump flow.

The difference between them is called the **pressure override**. Between the two pressures, the valve is partly open. Part of the pump flow already goes to the reservoir, and the actuator gets only the rest.

This answers the practical question. At 2,300 psi (16 MPa) the relief valve of the loader is already partly open. Part of the pump flow passes it and becomes heat, and the loader is slow.

## Direct-acting and pilot-operated

A **pilot-operated relief valve** has two stages. A small direct-acting valve, the pilot stage, senses the pressure. When it opens, it lets the system pressure open a large main poppet. The main poppet does not have to compress a strong spring, so the valve goes from closed to fully open within a small rise of pressure.

<p class="table-caption">Table 3.6-1. Direct-acting and pilot-operated relief valves. The percentages are typical values.</p>

| | Direct-acting | Pilot-operated |
| --- | --- | --- |
| Parts | A poppet and one strong spring | A small pilot valve and a main poppet with a light spring |
| Starts to open at | About 80% of the setting | About 95% of the setting |
| Speed of response | Very fast | A little slower |
| Size for a large flow | Large and heavy | Compact |
| Typical use | Small flows, shock protection at a cylinder or a motor port | The main relief valve of a system |

With a pilot-operated relief valve, the system can work closer to the setting before any flow is lost.

## Rules for relief valves

!!! warning "The setting is a safety limit"
    - Every circuit with a positive displacement pump has a relief valve, or a pump control that limits the pressure.
    - No shut-off valve is fitted between the pump and its relief valve.
    - Only trained people change a setting, with a gauge and the manufacturer's procedure. A higher setting does not make a worn machine strong again. It can burst a hose or break a part.
    - A relief valve that opens often is a sign of a fault or of wrong use: an overload, a function held against its stop, or a setting that is too low.

A relief valve is a safety valve. It is not a way to control speed or force during normal work. Each time it opens, the power of the flow through it becomes heat.

## See it work

A fixed pump works against a load. Predict first, then try each step.

<iframe class="interactive" src="interactive/relief-valve.html" title="Inside a relief valve: sliders for the relief valve setting and the pressure that the load needs, buttons for a direct-acting or pilot-operated valve, a section view with a poppet and a spring, the ISO symbol, a chart of pressure against the flow through the valve, and tiles that state the pressure, the flows and the heat"></iframe>

[Open the animation in a new tab](interactive/relief-valve.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Raise the pressure that the load needs in steps. Find the pressure at which the poppet first lifts.
3. Keep raising it to the setting. Watch the flow to the actuator.
4. Raise it above the setting. Read the system pressure and the heat.
5. Return to a load just below the setting. Choose **Pilot-operated** and compare the flow to the actuator.
6. Lower the setting. Find what happens to a load that moved before.
7. Look at the ISO symbol while the valve opens and closes.

The table and the tiles state the same results as text.

!!! example "Full simulation"
    The [pressure control valves site](https://alibulentkoc.github.io/hydraulic-pressure-valves/){target="_blank" rel="noopener"} has moving cross sections of the direct-acting relief valve and the pilot-operated relief valve, with the pilot stage that this lesson does not draw. Each valve has a pressure slider, gauges, a pressure trace, the farm applications of Table 3.6-2, a calculator and a quiz.

## Worked example: a relief valve that is partly open

A fixed pump lifts a heavy load.

=== "US customary"

    **Given:** the pump gives 10 gpm. The relief valve is direct-acting, with a setting of 2,500 psi. It starts to open at 80% of the setting. The load needs 2,300 psi.

    **Find:** (a) the pressure at which the valve starts to open, (b) the flow through the valve, (c) the flow to the actuator, and (d) the heat.

    **Step 1. Start of opening.**

    \[
    0.80 \times 2{,}500\ \text{psi} = 2{,}000\ \text{psi}
    \]

    **Step 2. Flow through the valve.** Between 2,000 psi and 2,500 psi the flow through the valve rises from zero to 10 gpm. At 2,300 psi the valve is this far along:

    \[
    \frac{2{,}300 - 2{,}000}{2{,}500 - 2{,}000} = 0.60 \qquad Q_\text{relief valve} = 0.60 \times 10\ \text{gpm} = 6\ \text{gpm}
    \]

    **Step 3. Flow to the actuator.**

    \[
    10\ \text{gpm} - 6\ \text{gpm} = 4\ \text{gpm}
    \]

    **Step 4. Heat.** The flow through the valve is \( 6 \times 231 / 60 = 23.1 \) in³/s.

    \[
    P = 2{,}300\ \frac{\text{lb}}{\text{in}^2} \times 23.1\ \frac{\text{in}^3}{\text{s}} = 53{,}130\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 8.1\ \text{hp}
    \]

    **What the answer means:** the gauge is below the setting, but only 4 of the 10 gpm reach the actuator, so it moves at 40% of its speed. A pilot-operated valve with the same setting starts to open at about 2,375 psi. At 2,300 psi it is closed, and the actuator gets the full 10 gpm.

=== "SI (metric)"

    **Given:** the pump gives 40 L/min. The relief valve is direct-acting, with a setting of 17.5 MPa. It starts to open at 80% of the setting. The load needs 16 MPa.

    **Find:** (a) the pressure at which the valve starts to open, (b) the flow through the valve, (c) the flow to the actuator, and (d) the heat.

    **Step 1. Start of opening.**

    \[
    0.80 \times 17.5\ \text{MPa} = 14\ \text{MPa}
    \]

    **Step 2. Flow through the valve.** Between 14 MPa and 17.5 MPa the flow through the valve rises from zero to 40 L/min. At 16 MPa the valve is this far along:

    \[
    \frac{16 - 14}{17.5 - 14} = 0.57 \qquad Q_\text{relief valve} = 0.57 \times 40\ \text{L/min} = 22.9\ \text{L/min}
    \]

    **Step 3. Flow to the actuator.**

    \[
    40\ \text{L/min} - 22.9\ \text{L/min} = 17.1\ \text{L/min}
    \]

    **Step 4. Heat.** The flow through the valve is \( 22.9 / 60{,}000 = 0.000381 \) m³/s.

    \[
    P = 16{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000381\ \frac{\text{m}^3}{\text{s}} = 6{,}100\ \text{W} = 6.1\ \text{kW}
    \]

    **What the answer means:** the gauge is below the setting, but only 17 of the 40 L/min reach the actuator, so it moves at 43% of its speed. A pilot-operated valve with the same setting starts to open at about 16.6 MPa. At 16 MPa it is closed, and the actuator gets the full 40 L/min.

**Assumptions:** the flow through the valve rises in a straight line between the start of opening and the setting. The values of 80% and 95% are typical. Use the manufacturer's curve for a real valve.

## Check your understanding

??? question "Check your understanding 1: Reading the symbol"
    In the symbol of a relief valve, the arrow is drawn beside the flow line, not on it. What does this show?

    **Answer:** the valve is normally closed.

    **Why:** the symbol shows the valve at rest. The spring holds the arrow away from the ports until the pilot pressure pushes it into line.

??? question "Check your understanding 2: A slow machine below the setting"
    A machine is slow under a heavy load, and its gauge reads a little below the relief valve setting. Name one possible cause that is in the relief valve itself.

    **Answer:** the valve is partly open, because the pressure is above its cracking pressure.

    **Why:** a relief valve opens gradually. A worn or dirty poppet seat, or a weak spring, makes it open even earlier.

??? question "Check your understanding 3: More force"
    An owner turns the relief valve up by 500 psi (3.5 MPa) to lift a heavier load. Name two risks.

    **Answer:** a hose, a fitting or a cylinder can burst, and the structure or the pump can be overloaded.

    **Why:** every part of the machine was chosen for the original pressure. The relief valve setting is the safety limit of the whole machine.

## On the farm

**The answer to the practical question.** The loader's relief valve starts to open below its setting. At 2,300 psi (16 MPa) part of the pump flow already passes it, so the lift is slow and the oil is heated. If this happens with loads that the loader carried before, have the relief valve and the pump tested.

**More than one relief valve.** A machine usually has a main relief valve at the pump or in the valve block. Many loader and backhoe valves also have small relief valves at the work ports, called port relief valves or shock valves. They protect a cylinder when a sudden outside force hits it while the control valve is in the center.

**How to hear it.** An open relief valve makes a hiss or a squeal, and the engine works harder. When you hear it, the function has reached its limit. Release the lever.

### Relief valves on farm machines

These are real uses of relief valves on agricultural machines.

<p class="table-caption">Table 3.6-2. Relief valves on farm machines. Typical values. Use the service manual for a real machine.</p>

| Machine | Where the valve is | What it does | Typical value |
| --- | --- | --- | --- |
| Tractors | Main system relief valve | Protects the pump, the hoses and the cylinders when a cylinder reaches its end or an implement jams. | Open-center tractors: often 2,000 to 2,500 psi (14 to 17.5 MPa) |
| Sprayers with a PTO-driven pump | Bypass and relief valve of the boom | Roller and piston pumps are positive displacement pumps. When the boom valves close, the valve returns the flow to the tank. | Boom pressure: often 30 to 60 psi (0.2 to 0.4 MPa) |
| Augers and post-hole diggers | Relief valve across the motor ports | Limits the torque when the auger hits a rock or a root. It protects the motor and the gearbox. | Set below the rated pressure of the motor |
| High-flow tractors and combines | Pilot-operated main relief valve | Header lift and unloading auger circuits move a large flow. The pilot-operated valve keeps the pressure close to the setting over the whole flow range. | Often 2,500 to 3,000 psi (17.5 to 21 MPa) or more |
| PTO hydraulic pumps | Pilot-operated relief valve with a vent port | A small solenoid valve connects the vent port to the tank. The relief valve then opens at a low pressure, and the pump works without load while the operator waits. | Vented pressure: about 50 to 150 psi (0.3 to 1 MPa) |
| Implements with two pressures | Small remote relief valve on the vent line | Gives a second, lower setting, for example a gentle mode for a reel. | Remote setting below the main setting |

## Common mistakes

- **Thinking that the relief valve is closed until the setting.** It starts to open at the cracking pressure, which is lower. Above that pressure, part of the pump flow already goes to the reservoir.
- **Raising the setting to get more force.** The setting protects the hoses, the pump and the frame. A higher setting can break a part. Find the reason for the low force first.
- **Reading the symbol as a check valve.** A check valve has a ball in a V-shaped seat. A relief valve has a square, an arrow, an adjustable spring and a dashed pilot line.
- **Working for long periods at the relief valve pressure.** All the flow through the relief valve becomes heat. The oil gets hot and loses viscosity.

## Key points

- A direct-acting relief valve has a poppet, a spring and an adjusting screw. It is normally closed and senses its inlet pressure.
- In the ISO symbol, a square holds an arrow that sits beside the flow line. A spring with an arrow shows the adjustment, and a dashed pilot line comes from the inlet.
- The valve starts to open at the cracking pressure and passes the full pump flow at the setting. The difference is the pressure override.
- A valve that is partly open takes flow away from the actuator and makes heat.
- A pilot-operated relief valve has a small override. It suits the main relief valve of a system.
- The setting is a safety limit. Only trained people change it.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What does a relief valve sense?**

- The pressure at its outlet
- The pressure at its inlet
- The flow of the pump
- The temperature of the oil

The pilot line comes from the inlet. The valve opens when the inlet pressure overcomes the spring.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. In the ISO symbol, the arrow is drawn beside the flow line. What does this show?**

- The valve is normally closed
- The valve is normally open
- The valve is broken
- The oil flows up

The symbol shows the valve at rest. The spring holds the arrow away from the ports.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What is the cracking pressure?**

- The pressure at which a hose bursts
- The pressure at which the valve starts to open
- The pressure at full pump flow
- The pressure in the reservoir

The valve starts to open at the cracking pressure. It passes the full pump flow at the setting.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A relief valve is partly open while a cylinder moves. What do you see?**

- The cylinder moves faster
- The cylinder moves slower, and the oil gets warmer
- Nothing changes
- The pump stops

Part of the pump flow passes the relief valve. That flow does no work and becomes heat.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Which relief valve has the smaller pressure override?**

- Direct-acting
- Pilot-operated
- Both are the same
- Neither has an override

A pilot-operated valve stays closed until the pressure is close to the setting. It suits the main relief valve of a system.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Parts"
    Name the part of a direct-acting relief valve that (a) seals the inlet, (b) sets the opening pressure, (c) changes the setting.

    **Answer:** (a) the poppet on its seat, (b) the spring, (c) the adjusting screw.

??? question "Practice 2: Start of opening"
    === "US customary"

        A direct-acting relief valve is set at 3,000 psi and starts to open at 80% of the setting. (a) At what pressure does it start to open? (b) How large is the pressure override?

        **Answer:** (a) \( 0.80 \times 3{,}000 = 2{,}400 \) psi. (b) \( 3{,}000 - 2{,}400 = 600 \) psi.

    === "SI (metric)"

        A direct-acting relief valve is set at 21 MPa and starts to open at 80% of the setting. (a) At what pressure does it start to open? (b) How large is the pressure override?

        **Answer:** (a) \( 0.80 \times 21 = 16.8 \) MPa. (b) \( 21 - 16.8 = 4.2 \) MPa.

??? question "Practice 3: Flow split"
    === "US customary"

        The valve of Practice 2 is on a pump of 12 gpm. The load needs 2,700 psi. What flow reaches the actuator?

        **Answer:** the valve is \( (2{,}700 - 2{,}400) / 600 = 0.5 \) of the way open. It passes 6 gpm, and 6 gpm reach the actuator.

    === "SI (metric)"

        The valve of Practice 2 is on a pump of 45 L/min. The load needs 18.9 MPa. What flow reaches the actuator?

        **Answer:** the valve is \( (18.9 - 16.8) / 4.2 = 0.5 \) of the way open. It passes 22.5 L/min, and 22.5 L/min reach the actuator.

??? question "Practice 4: Heat at the setting"
    === "US customary"

        A cylinder reaches the end of its stroke, and the operator holds the lever. The pump gives 12 gpm and the relief valve is set at 3,000 psi. How much heat is made?

        **Answer:** \( Q = 12 \times 231 / 60 = 46.2 \) in³/s. \( P = 3{,}000 \times 46.2 / 6{,}600 = 21 \) hp.

    === "SI (metric)"

        A cylinder reaches the end of its stroke, and the operator holds the lever. The pump gives 45 L/min and the relief valve is set at 21 MPa. How much heat is made?

        **Answer:** \( Q = 45 / 60{,}000 = 0.00075 \) m³/s. \( P = 21{,}000{,}000 \times 0.00075 = 15{,}750 \) W = 15.8 kW.

??? question "Practice 5: Which type?"
    Choose a relief valve type for each use: (a) the main relief valve of a system with a large flow, (b) a small valve at a cylinder port that must react to a sudden shock.

    **Answer:** (a) pilot-operated, (b) direct-acting.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** a relief valve starts to open below its setting and opens further as the pressure rises. At a pressure a little below the setting, part of the pump flow already passes the valve to the reservoir. The loader gets less flow, so it lifts slowly, and the flow through the valve heats the oil.

## Challenge problem

A loader lifts slowly when the bucket is full, and the oil is hot after an hour. With an empty bucket the speed is normal. A gauge at the pump shows a pressure a little below the relief valve setting when the full bucket rises. Explain what happens in the relief valve. Then list what you would check before anyone touches the adjusting screw.

??? question "What a good answer includes"
    - The load pressure is above the cracking pressure, so the relief valve is partly open.
    - Part of the pump flow goes to the reservoir. The cylinder gets less flow, so it is slow.
    - The flow through the relief valve becomes heat.
    - Checks: the weight of the load against the rating of the machine, the setting against the manual with a gauge, and the type and condition of the valve.
    - Only a trained person changes the setting, and only to the value in the manual.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
