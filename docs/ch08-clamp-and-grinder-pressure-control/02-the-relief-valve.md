# Lesson 8.2 The Relief Valve

<p class="lesson-path">Chapter 8. The Clamp and the Grinder: Pressure Control Valves | Lesson 8.2 of 3</p>

The power unit of the grinding fixture also supplies a small shop press. When the press pushes a tight bushing, the gauge indicates 2,300 psi (16 MPa). The relief valve setting is 2,500 psi (17.5 MPa), so the relief valve should be closed. The ram still moves, but at less than one half of its normal speed, and the oil of the power unit becomes hot.

The question for this lesson: how does a relief valve open, why can a machine be slow and hot at a pressure below the relief valve setting, and which type of relief valve avoids this?

After this lesson, you will be able to:

- Explain how a direct-acting relief valve works, with the balance of forces on its poppet.
- Read the symbol of a relief valve.
- Distinguish the cracking pressure from the relief valve setting, and define the pressure override.
- Calculate the flow rate through a relief valve that is partly open, and the power that it converts into heat.
- Explain how a pilot-operated relief valve works, and state the function of its vent port.
- State the rules for the location and the adjustment of a relief valve.

The lesson builds on earlier lessons: the relief valve limits the pressure and protects the system (Lesson 4.1); a positive displacement pump delivers its flow rate against any resistance (Lesson 5.2); the flow rate through an open relief valve is converted into heat, with \( P = p \times Q \) (Lessons 4.1 and 5.4); a poppet on a seat, and the cracking pressure of a check valve (Lesson 3.3); and the accuracy of a pressure gauge (Lesson 7.2).

## Load a relief valve

The animation shows a direct-acting relief valve as a section view, with its symbol under it. The chart at the right shows the pressure against the flow rate through the valve.

<iframe class="interactive" src="interactive/relief-valve.html" title="Inside a relief valve: sliders for the relief valve setting and the pressure that the load requires, buttons for a direct-acting or a pilot-operated valve, a section view with a poppet, a spring and an adjusting screw, the symbol of the valve, a chart of pressure against the flow rate through the valve, and tiles that state the system pressure, the two flow rates and the heat"></iframe>

[Open the animation in a new tab](interactive/relief-valve.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Increase the pressure that the load requires in steps. Find the pressure at which the poppet first leaves its seat.
3. Continue to the relief valve setting. Read the flow rate to the actuator at each step.
4. Increase the pressure that the load requires above the relief valve setting. Read the system pressure and the heat.
5. Return to a pressure slightly below the setting. Select **Pilot-operated**, and compare the flow rate to the actuator.
6. Decrease the relief valve setting below the pressure that the load requires. State what happens to the actuator.

## The direct-acting relief valve

A **direct-acting relief valve** has three main parts: a poppet, a spring and an adjusting screw. Its inlet is connected to the pressure line, and its outlet to the reservoir.

Two forces act on the poppet. The pressure of the system acts on the area of the seat and pushes the poppet off the seat. The spring pushes the poppet onto the seat. The poppet leaves the seat when the force of the pressure exceeds the force of the spring:

\[
p \times A_\text{seat} > F_\text{spring}
\]

The adjusting screw compresses the spring. A larger compression gives a larger spring force, and the valve opens at a higher pressure. A lock nut holds the screw in its position.

The valve is normally closed, and it senses the pressure at its inlet. In these two properties it is the same as the sequence valve of Lesson 8.1. Its outlet leads to the reservoir.

<figure markdown>
![The symbol of a relief valve, with notes. A square represents the valve. An arrow inside it is beside the flow line, which shows that the valve is normally closed. A zigzag line at one side is the spring, and an oblique arrow across it shows that it is adjustable. A dashed line from the inlet to the other side is the pilot line: the pressure at the inlet acts against the spring.](assets/relief-valve-symbol.svg)
<figcaption>Figure 8.2-1. The symbol of a relief valve. Simplified.</figcaption>
</figure>

The symbol states the same balance of forces. The spring holds the arrow beside the flow line, so no path exists. The pressure in the dashed pilot line acts on the other side. When the force of the pressure exceeds the force of the spring, the arrow moves into the flow line, and the oil passes. The oblique arrow across the spring shows that the setting is adjustable.

## Cracking pressure, setting and pressure override

A relief valve does not change from closed to completely open at one pressure. To pass a larger flow rate, the poppet must move farther from its seat. To move farther, it must compress the spring more, and this requires a higher pressure. Two pressures therefore describe a relief valve.

- The **cracking pressure** is the pressure at which the poppet leaves its seat and the first oil passes.
- The **relief valve setting**, also called the full-flow pressure, is the pressure at which the valve passes the full pump flow rate.

The difference between the two is the **pressure override**. Between the cracking pressure and the setting, the valve is partly open. A part of the pump flow rate already returns to the reservoir, and the actuator receives only the rest. You saw this in step 3, and the chart shows it as the sloped part of the line.

This is the cause of the slow press. A direct-acting relief valve typically starts to open at approximately 80% of its setting, which is 2,000 psi (14 MPa) here. At 2,300 psi (16 MPa) the valve is partly open. More than one half of the pump flow rate passes it, the ram receives the rest, and the power of the flow rate through the valve is converted into heat.

## The pilot-operated relief valve

A **pilot-operated relief valve** has two stages. Its main stage is a large poppet or spool that is held closed by a light spring. A small orifice connects the inlet with the chamber behind the main poppet, so the same pressure acts on both of its sides, and the light spring is sufficient to hold it closed. The pilot stage is a small direct-acting relief valve that is connected to this chamber, and its spring carries the setting.

When the pressure reaches the setting of the pilot stage, the pilot poppet opens, and a small flow rate leaves the chamber. This flow rate must pass the orifice, so the pressure in the chamber falls below the pressure at the inlet. The difference lifts the main poppet against its light spring, and the main flow rate passes to the reservoir.

Because the main poppet works against a light spring only, the valve changes from closed to completely open within a small increase of pressure. A pilot-operated relief valve typically starts to open at approximately 95% of its setting. You saw the result in step 5: at the same pressure below the setting, the actuator receives the full pump flow rate.

The chamber behind the main poppet often has a third port, the **vent port**. It gives the valve two more functions.

- If the vent port is connected to the reservoir, for example by a small solenoid valve, the pressure in the chamber is almost zero, and the main poppet opens at a very low pressure. The pump then returns its flow rate to the reservoir at low pressure and produces little heat. This is called unloading the pump.
- If the vent port is connected to a second small relief valve at another place, this remote valve determines the setting, as long as it is below the setting of the pilot stage.

<p class="table-caption">Table 8.2-1. Direct-acting and pilot-operated relief valves. The percentages are typical values.</p>

| Property | Direct-acting | Pilot-operated |
| --- | --- | --- |
| Construction | A poppet and one strong spring | A main poppet with a light spring, and a small pilot stage |
| Cracking pressure | Approximately 80% of the setting | Approximately 95% of the setting |
| Response to a sudden pressure peak | Very fast | Slightly slower |
| Size for a large flow rate | Large and heavy | Compact |
| Vent port | No | Often yes: unloading and remote setting |
| Typical use | Small flow rates, protection of a cylinder or a hydraulic motor against pressure peaks | The main relief valve of a system |

The [pressure control valves site](https://alibulentkoc.github.io/hydraulic-pressure-valves/){target="_blank" rel="noopener"} has moving section views of both valves, with the pilot stage that the animation of this lesson does not draw.

## Where relief valves are, and how they are adjusted

A machine usually has more than one relief valve.

- The **main relief valve** is at the pump outlet or in the inlet section of the valve block. It protects the pump and the whole system.
- A **port relief valve** is at a work port of a DCV, between the valve and a cylinder. It protects the cylinder and its hoses when an external force acts on the cylinder while the DCV is in its center position and the oil is trapped. The main relief valve cannot limit this pressure, because the closed DCV separates it from the cylinder.

<p class="table-caption">Table 8.2-2. Relief valves on machines. Typical values. The service manual states the value for a machine.</p>

| Machine | Relief valve | Function | Typical value |
| --- | --- | --- | --- |
| Tractor with a fixed displacement pump | Main relief valve | Protects the pump, the hoses and the cylinders when a cylinder reaches its end or an implement is blocked | Often 2,000 to 2,900 psi (14 to 20 MPa) |
| Loader or backhoe valve | Port relief valves | Protect a cylinder against an external force while the DCV is in its center position | Above the main relief valve setting |
| Auger or post-hole digger | Relief valve at the hydraulic motor | Limits the torque when the auger meets a stone | Below the rated pressure of the motor |
| Power unit with a vented relief valve | Pilot-operated relief valve with a solenoid valve at the vent port | Unloads the pump while the operator waits | A few hundred psi (approximately 1 MPa) when vented |

!!! warning "Safety: the relief valve setting is a safety limit"
    Every circuit with a positive displacement pump has a relief valve, or a pump control that limits the pressure. No shutoff valve is permitted between the pump and its relief valve. Only a trained person adjusts a relief valve, with a suitable gauge and the procedure of the manufacturer. A higher setting does not restore the performance of a worn machine. It can burst a hose or break a component.

The adjustment follows the same principle on every machine. A gauge of suitable range and accuracy is connected at the test point that the manual names. The oil is at operating temperature, and the engine runs at the specified speed. A function is held against its end, so that the full pump flow rate passes the relief valve, and the gauge indicates the setting. The adjusting screw is turned in small steps, and the lock nut is tightened. The function is held only for the few seconds of each reading, because the full hydraulic power is converted into heat. Lesson 7.2 showed why the accuracy of the gauge decides the value of this adjustment.

A relief valve is a safety device. It is not a means to control the speed or the force of an actuator in normal work. A relief valve that opens often shows an overload, a function that is held against its end, or a setting that is too low. An open relief valve can often be heard as a hiss, and the engine speed decreases under the load.

## Worked example: a relief valve that is partly open

=== "US customary"

    Given: the pump delivers 10 gpm. The direct-acting relief valve has a setting of 2,500 psi and a cracking pressure of 80% of the setting. The load requires 2,300 psi.

    Find: (a) the cracking pressure, (b) the flow rate through the relief valve, (c) the flow rate to the actuator, and (d) the power that is converted into heat.

    Step 1: Cracking pressure.

    \[
    0.80 \times 2{,}500\ \text{psi} = 2{,}000\ \text{psi}
    \]

    Step 2: Flow rate through the relief valve. Between 2,000 psi and 2,500 psi, the flow rate through the valve increases from zero to 10 gpm. The pressure of 2,300 psi is at this part of the range:

    \[
    \frac{2{,}300 - 2{,}000}{2{,}500 - 2{,}000} = 0.60 \qquad Q_\text{relief valve} = 0.60 \times 10\ \text{gpm} = 6\ \text{gpm}
    \]

    Step 3: Flow rate to the actuator.

    \[
    10\ \text{gpm} - 6\ \text{gpm} = 4\ \text{gpm}
    \]

    Step 4: Power that is converted into heat. The flow rate through the valve is \( 6 \times 231 / 60 = 23.1 \) in³/s.

    \[
    P = 2{,}300\ \frac{\text{lb}}{\text{in}^2} \times 23.1\ \frac{\text{in}^3}{\text{s}} = 53{,}130\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{53{,}130}{6{,}600} = 8.1\ \text{hp}
    \]

    The gauge indicates a pressure below the setting, but only 4 of the 10 gpm reach the actuator, so it moves at 40% of its normal speed. A pilot-operated relief valve with the same setting has a cracking pressure of approximately \( 0.95 \times 2{,}500 = 2{,}375 \) psi. At 2,300 psi it is closed, and the actuator receives the full 10 gpm.

=== "SI (metric)"

    Given: the pump delivers 40 L/min. The direct-acting relief valve has a setting of 17.5 MPa and a cracking pressure of 80% of the setting. The load requires 16 MPa.

    Find: (a) the cracking pressure, (b) the flow rate through the relief valve, (c) the flow rate to the actuator, and (d) the power that is converted into heat.

    Step 1: Cracking pressure.

    \[
    0.80 \times 17.5\ \text{MPa} = 14\ \text{MPa}
    \]

    Step 2: Flow rate through the relief valve. Between 14 MPa and 17.5 MPa, the flow rate through the valve increases from zero to 40 L/min. The pressure of 16 MPa is at this part of the range:

    \[
    \frac{16 - 14}{17.5 - 14} = 0.57 \qquad Q_\text{relief valve} = 0.57 \times 40\ \text{L/min} = 22.9\ \text{L/min}
    \]

    Step 3: Flow rate to the actuator.

    \[
    40\ \text{L/min} - 22.9\ \text{L/min} = 17.1\ \text{L/min}
    \]

    Step 4: Power that is converted into heat. The flow rate through the valve is \( 22.9 / 60{,}000 = 0.000381 \) m³/s.

    \[
    P = 16{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000381\ \frac{\text{m}^3}{\text{s}} = 6{,}100\ \text{W} = 6.1\ \text{kW}
    \]

    The gauge indicates a pressure below the setting, but only 17.1 of the 40 L/min reach the actuator, so it moves at 43% of its normal speed. A pilot-operated relief valve with the same setting has a cracking pressure of approximately \( 0.95 \times 17.5 = 16.6 \) MPa. At 16 MPa it is closed, and the actuator receives the full 40 L/min.

The example assumes that the flow rate through the valve increases in a straight line between the cracking pressure and the setting. The values of 80% and 95% are typical. The data sheet of a valve gives its curve.

## Back to the slow press

The question was how a relief valve opens, why a machine can be slow and hot below the relief valve setting, and which type avoids this.

The poppet of a direct-acting relief valve leaves its seat when the force of the pressure exceeds the force of the spring, and it moves farther only as the pressure increases further. The valve of the power unit starts to open at approximately 2,000 psi (14 MPa). At the 2,300 psi (16 MPa) of the tight bushing, 6 of the 10 gpm (22.9 of the 40 L/min) return to the reservoir through the valve, the ram moves at 40% of its speed, and 8.1 hp (6.1 kW) heats the oil.

A pilot-operated relief valve with the same setting stays closed up to approximately 95% of the setting, so the press receives the full flow rate at this pressure. If the power unit also waits for long periods with the pump running, a vented pilot-operated relief valve unloads the pump and removes the second source of heat. The setting itself is not increased: it is the safety limit of the hoses, the pump and the frame.

## Check your understanding

Check your understanding 1: The arrow beside the flow line
{ .q-title }

In the symbol of a relief valve, the arrow is drawn beside the flow line and not in it. What does this show?

??? question answer "Answer"
    The valve is normally closed. The symbol shows the valve without pressure: the spring holds the arrow away from the ports until the pressure in the pilot line moves it into the flow line.

Check your understanding 2: A slow machine below the setting
{ .q-title }

A machine is slow under a heavy load, and its gauge indicates a pressure slightly below the relief valve setting. Name two possible causes in the relief valve.

??? question answer "Answer"
    The pressure is above the cracking pressure, so the valve is partly open. A weak spring, a worn seat or a particle on the seat makes the valve open at a still lower pressure.

Check your understanding 3: A cylinder in the center position
{ .q-title }

A loader with its DCV in the center position strikes a pile, and a lift cylinder hose bursts. The main relief valve is in good condition. Explain, and name the valve that prevents this.

??? question answer "Answer"
    The closed DCV traps the oil between the valve and the cylinder. The external force increases the pressure of this trapped oil, and the main relief valve is on the other side of the DCV, so it cannot limit it. A port relief valve at the work port of the DCV limits this pressure.

## What to remember

- In a direct-acting relief valve, the pressure on the seat area acts against a spring. The adjusting screw sets the spring force.
- The valve is normally closed, it senses the pressure at its inlet, and its outlet leads to the reservoir.
- The valve starts to open at the cracking pressure and passes the full pump flow rate at the relief valve setting. The difference is the pressure override.
- Between the two pressures, a part of the pump flow rate passes the valve. The actuator is slow, and the power of this flow rate is converted into heat.
- A pilot-operated relief valve has a main stage with a light spring and a small pilot stage. Its pressure override is small.
- The vent port of a pilot-operated relief valve permits unloading of the pump and a remote setting.
- The main relief valve protects the system. A port relief valve protects a cylinder while the DCV is closed.
- The relief valve setting is a safety limit. It is adjusted by a trained person with a gauge and the procedure of the manufacturer.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which two forces act on the poppet of a direct-acting relief valve?**

- The force of the pump shaft and the force of the load
- The force of the pressure on the seat area and the force of the spring
- The weight of the poppet and the force of the return flow

The poppet leaves its seat when the force of the pressure exceeds the force of the spring.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. What is the cracking pressure of a relief valve?**

- The pressure at which the first oil passes the valve
- The pressure at which the valve passes the full pump flow rate
- The pressure at which the valve body breaks

The full pump flow rate passes at the relief valve setting, which is higher.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. A direct-acting relief valve has a setting of 3,000 psi (20 MPa) and starts to open at 80% of it. The system works at 2,700 psi (18 MPa). What is the condition of the valve?**

- Closed
- Completely open
- Partly open

The cracking pressure is 2,400 psi (16 MPa), and the working pressure is between this value and the setting.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Why does a pilot-operated relief valve have a small pressure override?**

- Its spring is stronger
- Its main poppet works against a light spring only
- It has no spring

The pilot stage carries the setting, and the pressure difference across the orifice lifts the main poppet.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The vent port of a pilot-operated relief valve is connected to the reservoir. What happens?**

- The setting increases
- The valve cannot open
- The valve opens at a very low pressure, and the pump is unloaded

The pressure behind the main poppet is almost zero, so a low pressure at the inlet lifts it.
{: .why }
</div>

## Practice questions

Practice 1: Cracking pressure
{ .q-title }

=== "US customary"

    A direct-acting relief valve has a setting of 2,000 psi and a cracking pressure of 80% of the setting. Calculate the cracking pressure and the pressure override.

    ??? question answer "Answer"
        Cracking pressure: \( 0.80 \times 2{,}000 = 1{,}600 \) psi. Pressure override: \( 2{,}000 - 1{,}600 = 400 \) psi.

=== "SI (metric)"

    A direct-acting relief valve has a setting of 14 MPa and a cracking pressure of 80% of the setting. Calculate the cracking pressure and the pressure override.

    ??? question answer "Answer"
        Cracking pressure: \( 0.80 \times 14 = 11.2 \) MPa. Pressure override: \( 14 - 11.2 = 2.8 \) MPa.

Practice 2: Flow rate to the actuator
{ .q-title }

=== "US customary"

    The valve of Practice 1 is in a system with a pump flow rate of 12 gpm. The load requires 1,900 psi. Calculate the flow rate through the valve and the flow rate to the actuator. Assume a straight line.

    ??? question answer "Answer"
        \( (1{,}900 - 1{,}600) / 400 = 0.75 \). Through the valve: \( 0.75 \times 12 = 9 \) gpm. To the actuator: 3 gpm.

=== "SI (metric)"

    The valve of Practice 1 is in a system with a pump flow rate of 45 L/min. The load requires 13.3 MPa. Calculate the flow rate through the valve and the flow rate to the actuator. Assume a straight line.

    ??? question answer "Answer"
        \( (13.3 - 11.2) / 2.8 = 0.75 \). Through the valve: \( 0.75 \times 45 = 33.8 \) L/min. To the actuator: 11.2 L/min.

Practice 3: Heat at the setting
{ .q-title }

=== "US customary"

    An operator holds a cylinder against its end for 30 s. The pump delivers 12 gpm, and the relief valve setting is 2,000 psi. Calculate the power that is converted into heat.

    ??? question answer "Answer"
        \( Q = 12 \times 231 / 60 = 46.2 \) in³/s. \( P = 2{,}000 \times 46.2 = 92{,}400\ \text{in} \cdot \text{lb/s} \), which is \( 92{,}400 / 6{,}600 = 14 \) hp.

=== "SI (metric)"

    An operator holds a cylinder against its end for 30 s. The pump delivers 45 L/min, and the relief valve setting is 14 MPa. Calculate the power that is converted into heat.

    ??? question answer "Answer"
        \( Q = 45 / 60{,}000 = 0.00075 \) m³/s. \( P = 14{,}000{,}000 \times 0.00075 = 10{,}500 \) W, which is 10.5 kW.

Practice 4: The seat of a small valve
{ .q-title }

=== "US customary"

    The seat of a direct-acting relief valve has a diameter of 0.25 in. Calculate the spring force for a cracking pressure of 2,000 psi.

    ??? question answer "Answer"
        \( A = \pi \times 0.25^2 / 4 = 0.0491 \) in². \( F = 2{,}000 \times 0.0491 = 98 \) lb.

=== "SI (metric)"

    The seat of a direct-acting relief valve has a diameter of 6 mm. Calculate the spring force for a cracking pressure of 14 MPa.

    ??? question answer "Answer"
        \( A = \pi \times 6^2 / 4 = 28.3 \) mm². \( F = 14 \times 28.3 = 396 \) N.

Practice 5: Unloading
{ .q-title }

A power unit with a pump flow rate of 10 gpm (40 L/min) waits between cycles. Compare the power that is converted into heat (a) through a relief valve at 2,500 psi (17.5 MPa) and (b) through a vented pilot-operated relief valve at 100 psi (0.7 MPa).

??? question answer "Answer"
    US customary: \( Q = 38.5 \) in³/s. (a) \( 2{,}500 \times 38.5 / 6{,}600 = 14.6 \) hp. (b) \( 100 \times 38.5 / 6{,}600 = 0.6 \) hp. SI: \( Q = 0.000667 \) m³/s. (a) \( 17{,}500{,}000 \times 0.000667 = 11{,}700 \) W, which is 11.7 kW. (b) \( 700{,}000 \times 0.000667 = 470 \) W, which is 0.47 kW. The vented valve reduces the heat to a small part.

## Challenge problem

The owner of a tractor with a front loader reports that the loader no longer lifts a load that it lifted last year. A neighbor advises one more turn of the adjusting screw of the main relief valve. (a) List three possible causes of the lower lifting force that are not in the setting of the relief valve, with reference to Chapters 5 to 7. (b) Describe the measurement that shows whether the relief valve opens at its specified setting, with the instrument and the two conditions of the measurement. (c) The gauge of the owner has a range of 5,000 psi (35 MPa) and an accuracy of 2.5%. The specified setting is 2,500 psi (17.5 MPa) with a tolerance of 50 psi (0.35 MPa). Evaluate this gauge for the adjustment. (d) State two hazards of the advice of the neighbor.

??? question "What a good answer includes"
    - (a) A worn pump with large internal leakage at high pressure (Lesson 5.5), a relief valve that opens early because of a particle on its seat or a weak spring (Lesson 7.1), internal leakage in the loader valve after contamination (Lesson 6.1), or a heavier load than last year.
    - (b) A gauge, or a flow tester, at the test point or the couplers. The function is held against its end, or the load valve is closed, for a few seconds, with the oil at operating temperature and the engine at the specified speed.
    - (c) The possible error is \( 0.025 \times 5{,}000 = 125 \) psi (\( 0.025 \times 35 = 0.88 \) MPa), which is more than twice the tolerance. The gauge is not suitable for the adjustment. A test gauge or a digital pressure gauge is required.
    - (d) A pressure above the rating of the hoses, the pump and the cylinders can burst a hose or break a component, and the loader frame and the front axle of the tractor can be overloaded. The real fault is also not corrected.


*[DCV]: directional control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
