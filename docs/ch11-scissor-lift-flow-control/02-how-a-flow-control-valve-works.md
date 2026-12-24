# Lesson 11.2 How a Flow Control Valve Limits the Flow Rate

<p class="lesson-path">Chapter 11. The Scissor Lift Table: Flow Control Valves | Lesson 11.2 of 3</p>

The owner of the lift table of Lesson 11.1 wants a slower lift for delicate loads. A needle valve is installed in the line from the pump to the cylinder and is closed partly. The table now rises more slowly. Three other things have changed as well. The speed of the lift now depends on the load. The electric motor draws its largest current during the whole lift. The oil heats. In the lowering line of the same table, a pressure-compensated flow control valve keeps the time of the descent the same for all loads.

The question for this lesson: how does a valve limit a flow rate, where does the rest of the flow of the pump go, and how does a pressure-compensated valve keep its flow rate when the load changes?

After this lesson, you will be able to:

- Explain how a restriction limits a flow rate, and state how the flow rate changes with the pressure difference.
- Apply the orifice equation.
- Describe a fixed orifice, a needle valve and a flow control valve with a check valve, and identify their symbols.
- Explain where the rest of the flow goes when a flow control valve limits the flow of a fixed-displacement pump.
- Calculate the heat that a flow control valve and a relief valve produce.
- Explain the operation of a pressure-compensated flow control valve.

The lesson builds on earlier lessons: the speed of an actuator is the flow rate divided by the area (Lesson 10.2); a fixed-displacement pump delivers its flow rate at any pressure, and a variable displacement pump changes it (Lesson 5.2); hydraulic power is pressure multiplied by flow rate (Lesson 5.4); the flow of a pump through an open relief valve becomes heat (Lesson 8.2); and the needle valve and the pressure-compensated valve of the lift table (Lesson 11.1).

## Operate the valve

The animation shows a flow control valve as a section view, with its symbol at the upper right. A fixed-displacement pump supplies a cylinder through the valve, and a relief valve protects the pump.

<iframe class="interactive" src="interactive/flow-control.html" title="A flow control valve: sliders for the opening of the valve and the pressure that the load requires, a selection of a needle valve or a pressure-compensated valve, a section view of the valve with its needle, its seat and its compensator spool, the symbol of the valve, and a table that states the flow rates, the pressures, the speed and the heat"></iframe>

[Open the animation in a new tab](interactive/flow-control.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the flow rate to the cylinder and the flow rate through the relief valve. Add them, and compare the sum with the flow rate of the pump.
3. Increase the opening in steps until the relief valve closes. Read the pressure before the valve.
4. Return the opening to 20%. Increase the pressure that the load requires, and read the speed of the cylinder.
5. Select **Pressure-compensated**, and change the load again. Compare the speed with step 4.
6. Find the compensator spool, its spring and the two passages to its ends.
7. Read the heat at a small opening and at a large opening.

## A restriction

A **restriction** is a small opening in a line. A restriction with a short, sharp edge is an **orifice**. The oil accelerates to pass the opening, and this requires pressure. The pressure after the restriction is therefore lower than the pressure before it. The difference is the pressure difference, \( \Delta p \).

Two quantities determine the flow rate through a restriction.

- The area of the opening. A larger area passes a larger flow rate.
- The pressure difference. A larger pressure difference pushes a larger flow rate through the opening.

The flow rate is not in proportion to the pressure difference. It is in proportion to its square root.

\[
\frac{Q_2}{Q_1} = \sqrt{\frac{\Delta p_2}{\Delta p_1}}
\]

Four times the pressure difference gives twice the flow rate. One quarter of the pressure difference gives one half.

The pressure that the oil loses in a restriction does no work. The power becomes heat.

\[
P_{heat} = \Delta p \times Q
\]

## The orifice equation

The square root comes from the orifice equation.

\[
Q = C_d \times A \times \sqrt{\frac{2 \times \Delta p}{\rho}}
\]

\( A \) is the area of the opening, \( \rho \) is the density of the oil, and \( C_d \) is the discharge coefficient. For a sharp-edged orifice, \( C_d \) is approximately 0.6. It accounts for the jet, which is narrower than the opening.

=== "US customary"

    Given: an orifice with a diameter of 0.125 in and a pressure difference of 1,500 psi. The density of the oil is 0.0000814 lb s²/in⁴, which corresponds to 54 lb/ft³.

    \[
    A = \frac{\pi \times (0.125\ \text{in})^2}{4} = 0.01227\ \text{in}^2
    \]

    \[
    Q = 0.6 \times 0.01227\ \text{in}^2 \times \sqrt{\frac{2 \times 1{,}500\ \text{lb/in}^2}{0.0000814\ \text{lb} \cdot \text{s}^2/\text{in}^4}} = 0.6 \times 0.01227\ \text{in}^2 \times 6{,}070\ \text{in/s} = 44.7\ \text{in}^3/\text{s}
    \]

    This is \( 44.7 \times 60 / 231 = 11.6 \) gpm.

=== "SI (metric)"

    Given: an orifice with a diameter of 3 mm and a pressure difference of 10 MPa. The density of the oil is 870 kg/m³.

    \[
    A = \frac{\pi \times (0.003\ \text{m})^2}{4} = 0.00000707\ \text{m}^2
    \]

    \[
    Q = 0.6 \times 0.00000707\ \text{m}^2 \times \sqrt{\frac{2 \times 10{,}000{,}000\ \text{N/m}^2}{870\ \text{kg/m}^3}} = 0.6 \times 0.00000707\ \text{m}^2 \times 151.6\ \text{m/s} = 0.000643\ \text{m}^3/\text{s}
    \]

    This is 38.6 L/min.

The viscosity is not in the equation. The flow rate through a sharp-edged orifice therefore changes little with the temperature of the oil. A long, narrow passage behaves differently: its flow rate depends strongly on the viscosity.

## Three simple valves

<figure markdown>
![Four symbols on a horizontal line. A fixed orifice: two arcs that narrow the line. A needle valve: the two arcs with an arrow across them. A flow control valve with a check valve: a needle valve with a check valve on a parallel line. A pressure-compensated flow control valve: a needle valve in a frame with a small arrow on the flow line.](assets/flow-control-symbols.svg)
<figcaption>Figure 11.2-1. Symbols of flow control valves. The arrow across a symbol shows that the valve is adjustable. Simplified.</figcaption>
</figure>

<p class="table-caption">Table 11.2-1. Simple flow control valves.</p>

| Valve | Construction | Typical use |
| --- | --- | --- |
| Fixed orifice | A plate or a fitting with a small hole | A fixed limit of a speed, for example in the port of a cylinder |
| Needle valve | A tapered needle that closes a seat as its stem is turned | An adjustable limit of a speed in both directions |
| Flow control valve with a check valve | A needle valve with a check valve in parallel | A limit of a speed in one direction, and free flow in the other |

Many cylinders of implements have a fixed orifice in a port fitting. It limits the speed at which a wing folds or a heavy part descends. If such a fitting is replaced by a fitting without an orifice, the motion can become dangerously fast.

## Where the rest of the flow goes

A flow control valve does not reduce the flow rate of a fixed-displacement pump. It limits only the part that passes to the actuator. When the valve is closed partly, four things follow.

1. The valve passes less oil than the pump delivers.
2. The pressure before the valve rises.
3. At the relief valve setting, the relief valve opens.
4. The valve passes the flow rate that the relief valve setting pushes through it. The rest of the flow of the pump passes through the relief valve.

The pump therefore operates at the relief valve setting during the whole motion, also with a small load. Heat is produced at two places: in the relief valve, by the flow that passes through it, and in the flow control valve, by the oil that loses pressure there.

This explains two of the observations at the lift table. The motor draws its largest current, because the pump operates at the relief valve setting. The oil heats, because most of the hydraulic power becomes heat.

With a fixed-displacement pump, a simple flow control valve determines the speed by the conversion of the power that is not required into heat. This is acceptable for a small flow rate and for a motion of short duration. For a large flow rate or a long operating time, a variable displacement pump or another circuit is used. Lesson 11.3 compares three circuits.

## Why the speed changes with the load

The flow rate through the valve follows the pressure difference across it. Two cases occur at the lift table.

In the line from the pump, the pressure before the valve is the relief valve setting, and the pressure after it is the pressure that the load requires.

\[
\Delta p = p_{relief} - p_{load}
\]

A larger load leaves a smaller pressure difference, so the valve passes less oil, and the actuator is slower. This is the third observation at the lift table: with the needle valve in the pump line, the speed of the lift depends on the load.

In the lowering line, the pump is stopped. The pressure before the valve is the pressure of the load, and the pressure after it is the pressure of the reservoir, which is almost zero.

\[
\Delta p = p_{load}
\]

A larger load gives a larger pressure difference, so the table descends faster. The same valve therefore has the opposite effect in the two lines.

## The pressure-compensated flow control valve

A **pressure-compensated** flow control valve has a second element in series with its adjustable orifice: the **compensator**. The compensator is a small spool with a spring. The pressure before the orifice acts on one end of the spool. The pressure after the orifice and the spring act on the other end. The spool moves until the two sides balance, and in this position it throttles the oil that enters the valve.

The result is a constant pressure difference across the adjustable orifice. The spring determines its value, which is small in comparison with the system pressure. With a constant pressure difference and a constant opening, the flow rate is constant. When the load changes, the spool moves and takes up the change of the pressure.

The speed then does not change with the load, while the pressure difference across the whole valve is above the value that the spring requires. Below this value, the valve behaves as a needle valve. Some valves also compensate the temperature of the oil.

A pressure-compensated valve is used where the speed must not change with the load: the descent of a lift table, a conveyor of a seeder, the floor chain of a spreader or a feed roll. The flow control of a tractor DCV (SCV), which a knob or a setting on a display adjusts, is also pressure-compensated. A hydraulic motor or a cylinder of an implement then keeps its speed when its load changes.

A pressure-compensated valve keeps the flow rate constant. It does not save power: the compensator converts the pressure that is not required into heat, as the needle valve does.

## Worked example: the speed and the heat with a needle valve

A fixed-displacement pump supplies a cylinder through a needle valve.

=== "US customary"

    Given: the pump delivers 10 gpm, and the relief valve setting is 2,500 psi. The load requires 1,000 psi. The needle valve is set so that it passes 4 gpm. The cylinder has a bore of 2.5 in, so its area is 4.91 in².

    Find: (a) the speed of the cylinder, (b) the flow rate through the relief valve, (c) the heat and the useful power, and (d) the flow rate if the load requires 2,000 psi.

    Step 1: Speed. The flow rate to the cylinder is \( 4 \times 231 / 60 = 15.4 \) in³/s.

    \[
    v = \frac{15.4\ \text{in}^3/\text{s}}{4.91\ \text{in}^2} = 3.1\ \text{in/s}
    \]

    Step 2: Flow rate through the relief valve.

    \[
    10\ \text{gpm} - 4\ \text{gpm} = 6\ \text{gpm} = 23.1\ \text{in}^3/\text{s}
    \]

    Step 3: Heat in the relief valve. The pressure of this oil decreases from 2,500 psi to zero.

    \[
    P = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 23.1\ \frac{\text{in}^3}{\text{s}} = 57{,}750\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad 57{,}750\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 8.75\ \text{hp}
    \]

    Step 4: Heat in the needle valve. The pressure difference is \( 2{,}500 - 1{,}000 = 1{,}500 \) psi.

    \[
    P = 1{,}500\ \frac{\text{lb}}{\text{in}^2} \times 15.4\ \frac{\text{in}^3}{\text{s}} = 23{,}100\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 3.5\ \text{hp}
    \]

    Step 5: Useful power. The cylinder receives 15.4 in³/s at 1,000 psi.

    \[
    P = 1{,}000\ \frac{\text{lb}}{\text{in}^2} \times 15.4\ \frac{\text{in}^3}{\text{s}} = 15{,}400\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 2.3\ \text{hp}
    \]

    Step 6: A larger load. The pressure difference decreases from 1,500 psi to \( 2{,}500 - 2{,}000 = 500 \) psi.

    \[
    Q_2 = 4\ \text{gpm} \times \sqrt{\frac{500\ \text{psi}}{1{,}500\ \text{psi}}} = 2.3\ \text{gpm}
    \]

    The pump delivers 14.6 hp to the oil. The load receives 2.3 hp, and 12.3 hp becomes heat. With the larger load, the cylinder receives 2.3 gpm in place of 4 gpm, so its speed is 58% of the first value.

=== "SI (metric)"

    Given: the pump delivers 40 L/min, and the relief valve setting is 17.5 MPa. The load requires 7 MPa. The needle valve is set so that it passes 15 L/min. The cylinder has a bore of 63 mm, so its area is 3,117 mm².

    Find: (a) the speed of the cylinder, (b) the flow rate through the relief valve, (c) the heat and the useful power, and (d) the flow rate if the load requires 14 MPa.

    Step 1: Speed. The flow rate to the cylinder is \( 15 \times 1{,}000{,}000 / 60 = 250{,}000 \) mm³/s.

    \[
    v = \frac{250{,}000\ \text{mm}^3/\text{s}}{3{,}117\ \text{mm}^2} = 80\ \text{mm/s}
    \]

    Step 2: Flow rate through the relief valve.

    \[
    40\ \text{L/min} - 15\ \text{L/min} = 25\ \text{L/min} = 416{,}700\ \text{mm}^3/\text{s}
    \]

    Step 3: Heat in the relief valve. The pressure of this oil decreases from 17.5 MPa to zero.

    \[
    P = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 416{,}700\ \frac{\text{mm}^3}{\text{s}} = 7{,}292{,}000\ \frac{\text{N} \cdot \text{mm}}{\text{s}} = 7{,}292\ \text{W} = 7.3\ \text{kW}
    \]

    Step 4: Heat in the needle valve. The pressure difference is \( 17.5 - 7 = 10.5 \) MPa.

    \[
    P = 10.5\ \frac{\text{N}}{\text{mm}^2} \times 250{,}000\ \frac{\text{mm}^3}{\text{s}} = 2{,}625\ \text{W} = 2.6\ \text{kW}
    \]

    Step 5: Useful power. The cylinder receives 250,000 mm³/s at 7 MPa.

    \[
    P = 7\ \frac{\text{N}}{\text{mm}^2} \times 250{,}000\ \frac{\text{mm}^3}{\text{s}} = 1{,}750\ \text{W} = 1.75\ \text{kW}
    \]

    Step 6: A larger load. The pressure difference decreases from 10.5 MPa to \( 17.5 - 14 = 3.5 \) MPa.

    \[
    Q_2 = 15\ \text{L/min} \times \sqrt{\frac{3.5\ \text{MPa}}{10.5\ \text{MPa}}} = 8.7\ \text{L/min}
    \]

    The pump delivers 11.7 kW to the oil. The load receives 1.75 kW, and 9.9 kW becomes heat. With the larger load, the cylinder receives 8.7 L/min in place of 15 L/min, so its speed is 58% of the first value.

These are ideal values. The pump has a fixed displacement, the relief valve keeps its setting exactly, and friction and the losses in the lines are ignored.

## Back to the lift table

The question was how a valve limits a flow rate, where the rest of the flow of the pump goes, and how a pressure-compensated valve keeps its flow rate.

A valve limits a flow rate with a small opening. The flow rate through the opening increases with its area and with the square root of the pressure difference. The needle valve in the pump line of the table passes only a part of the flow of the pump. The pressure rises to the relief valve setting, and the rest passes through the relief valve. The motor therefore draws its largest current, the oil heats, and the speed of the lift depends on the load, because the load changes the pressure difference across the needle valve.

The pressure-compensated valve in the lowering line has a compensator spool that keeps the pressure difference across its orifice constant. Its flow rate, and the time of the descent, do not change with the load.

A slower lift without heat requires a smaller flow rate at the source: a smaller pump, a slower motor, or a variable displacement pump.

## Check your understanding

Check your understanding 1: Where the flow goes
{ .q-title }

A fixed-displacement pump delivers 10 gpm (40 L/min). A needle valve passes 3 gpm (12 L/min) to a hydraulic motor. State where the other oil goes and at which pressure the pump operates.

??? question answer "Answer"
    The other 7 gpm (28 L/min) passes through the relief valve. The pump operates at the relief valve setting, because the pressure rises until the relief valve opens.

Check your understanding 2: Four times the pressure difference
{ .q-title }

The pressure difference across a fixed orifice increases to four times its first value. How does the flow rate change?

??? question answer "Answer"
    It doubles. The flow rate is in proportion to the square root of the pressure difference. The answer "four times" assumes a proportion that does not exist.

Check your understanding 3: The same valve, the opposite effect
{ .q-title }

A needle valve in the pump line makes a loaded table rise more slowly than an empty table. The same needle valve in the lowering line makes a loaded table descend faster. Explain.

??? question answer "Answer"
    In the pump line, the pressure difference is the relief valve setting minus the pressure of the load, so a larger load reduces it. In the lowering line, the pressure difference is the pressure of the load, so a larger load increases it.

Check your understanding 4: Power
{ .q-title }

A pressure-compensated flow control valve replaces a needle valve in a circuit with a fixed-displacement pump. Does the heat decrease?

??? question answer "Answer"
    No. The pump still operates at the relief valve setting, and the rest of its flow still passes through the relief valve. The compensator converts the pressure that is not required into heat. The valve keeps the speed constant, and it does not save power.

## What to remember

- A restriction limits a flow rate. The oil loses pressure in it, and the power becomes heat.
- The flow rate through an orifice is in proportion to its area and to the square root of the pressure difference.
- A needle valve is an adjustable restriction. A check valve in parallel gives free flow in one direction.
- A flow control valve does not reduce the flow rate of a fixed-displacement pump. The rest passes through the relief valve at the relief valve setting.
- In a pump line, a larger load reduces the pressure difference across a needle valve, and the actuator is slower. In a lowering line, a larger load increases it, and the load descends faster.
- A pressure-compensated valve keeps the pressure difference across its orifice constant, so the flow rate does not change with the load.
- A pressure-compensated valve does not save power.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. A needle valve limits the flow rate to a cylinder, and the pump has a fixed displacement. Where does the rest of the flow go?**

- It stays in the pump
- Through the relief valve
- Into the cylinder

The pressure before the valve rises to the relief valve setting, and the relief valve opens.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. The pressure difference across an orifice increases to four times its first value. What happens to the flow rate?**

- It doubles
- It is four times as large
- It is the same

The flow rate is in proportion to the square root of the pressure difference.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. A needle valve is in the pump line, and the load increases. What happens to the speed?**

- It increases
- It is the same
- It decreases

A larger load leaves a smaller pressure difference across the valve, so less oil passes.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. Which valve keeps the speed constant when the load changes?**

- A fixed orifice
- A needle valve
- A pressure-compensated flow control valve

Its compensator keeps the pressure difference across the orifice constant.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. What happens to the power that the oil loses in a restriction?**

- It becomes heat
- It is stored
- It returns to the pump

The power is the pressure difference multiplied by the flow rate.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**6. Which quantity is not in the orifice equation?**

- The density of the oil
- The viscosity of the oil
- The area of the opening

The flow rate through a sharp-edged orifice therefore changes little with the temperature.
{: .why }
</div>

## Practice questions

Practice 1: The division of the flow
{ .q-title }

=== "US customary"

    A fixed-displacement pump delivers 12 gpm. A flow control valve passes 5 gpm to a cylinder, and the relief valve setting is 2,000 psi. Calculate (a) the flow rate through the relief valve and (b) the heat that this flow produces.

    ??? question answer "Answer"
        (a) 7 gpm. (b) \( 7 \times 231 / 60 = 26.95 \) in³/s. \( P = 2{,}000 \times 26.95 = 53{,}900 \) in lb/s, which is 8.2 hp.

=== "SI (metric)"

    A fixed-displacement pump delivers 45 L/min. A flow control valve passes 20 L/min to a cylinder, and the relief valve setting is 14 MPa. Calculate (a) the flow rate through the relief valve and (b) the heat that this flow produces.

    ??? question answer "Answer"
        (a) 25 L/min. (b) 25 L/min is 416,700 mm³/s. \( P = 14 \times 416{,}700 = 5{,}833{,}000 \) N mm/s, which is 5.8 kW.

Practice 2: The square root
{ .q-title }

A needle valve passes 6 gpm (24 L/min) at a pressure difference of 1,600 psi (11.2 MPa). The opening is not changed. Calculate the flow rate at a pressure difference of 400 psi (2.8 MPa).

??? question answer "Answer"
    The pressure difference is one quarter, so the flow rate is one half: 3 gpm (12 L/min).

Practice 3: The load and the speed
{ .q-title }

=== "US customary"

    The relief valve setting is 2,500 psi. A needle valve in the pump line passes 5 gpm when the load requires 900 psi. Calculate the flow rate when the load requires 2,100 psi.

    ??? question answer "Answer"
        The pressure difference decreases from 1,600 psi to 400 psi. \( Q = 5 \times \sqrt{400 / 1{,}600} = 2.5 \) gpm.

=== "SI (metric)"

    The relief valve setting is 17.5 MPa. A needle valve in the pump line passes 20 L/min when the load requires 5.5 MPa. Calculate the flow rate when the load requires 14.5 MPa.

    ??? question answer "Answer"
        The pressure difference decreases from 12 MPa to 3 MPa. \( Q = 20 \times \sqrt{3 / 12} = 10 \) L/min.

Practice 4: The lift table
{ .q-title }

=== "US customary"

    The table of Lesson 11.1 has a needle valve in the pump line, and the relief valve setting is 2,500 psi. With a load of 1,500 lb, the cylinder pressure is 1,524 psi at the lowest position and 269 psi at full height. The needle valve passes 1.0 gpm at the lowest position. Calculate the flow rate at full height, and describe the motion of the table.

    ??? question answer "Answer"
        The pressure difference increases from \( 2{,}500 - 1{,}524 = 976 \) psi to \( 2{,}500 - 269 = 2{,}231 \) psi. \( Q = 1.0 \times \sqrt{2{,}231 / 976} = 1.5 \) gpm. The rod accelerates during the lift, because the pressure of the load decreases as the arms become steeper. The pump delivers 2 gpm, so the relief valve is open during the whole lift.

=== "SI (metric)"

    The table of Lesson 11.1 has a needle valve in the pump line, and the relief valve setting is 16 MPa. With a load of 700 kg, the cylinder pressure is 9.74 MPa at the lowest position and 1.72 MPa at full height. The needle valve passes 4.0 L/min at the lowest position. Calculate the flow rate at full height, and describe the motion of the table.

    ??? question answer "Answer"
        The pressure difference increases from \( 16 - 9.74 = 6.26 \) MPa to \( 16 - 1.72 = 14.28 \) MPa. \( Q = 4.0 \times \sqrt{14.28 / 6.26} = 6.0 \) L/min. The rod accelerates during the lift, because the pressure of the load decreases as the arms become steeper. The pump delivers 8 L/min, so the relief valve is open during the whole lift.

Practice 5: Name the valve
{ .q-title }

Name the valve for each description: (a) a fitting with a small hole, (b) an adjustable restriction for both directions, (c) an adjustable restriction with free flow in the other direction, (d) a valve that keeps its flow rate when the load changes.

??? question answer "Answer"
    (a) A fixed orifice. (b) A needle valve. (c) A flow control valve with a check valve. (d) A pressure-compensated flow control valve.

Practice 6: A valve that is open too far
{ .q-title }

A needle valve is opened until the full flow rate of the pump passes at a small pressure difference. State (a) whether the relief valve opens and (b) whether the valve controls the speed.

??? question answer "Answer"
    (a) No. (b) No. The cylinder receives the full flow rate, so the pump determines the speed.

## Challenge problem

A fixed-displacement pump delivers 15 gpm (57 L/min), and the relief valve setting is 2,500 psi (17.5 MPa). A flow control valve passes 3 gpm (11.4 L/min) to a small hydraulic motor that requires 800 psi (5.6 MPa). (a) Calculate the power that the motor receives and the power that becomes heat. (b) State the percentage of the pump power that becomes heat. (c) Propose two changes that reduce the heat, and state the limit of each.

??? question "What a good answer includes"
    - (a) US customary: the pump power is \( 2{,}500 \times 57.75 = 144{,}400 \) in lb/s, which is 21.9 hp. The motor receives \( 800 \times 11.55 = 9{,}240 \) in lb/s, which is 1.4 hp. The heat is 20.5 hp. SI: the pump power is 16.6 kW, the motor receives 1.1 kW, and the heat is 15.6 kW.
    - (b) Approximately 94%.
    - (c) A smaller pump for this motor, which then cannot supply other functions. A variable displacement pump, which costs more. A bleed-off circuit, which is suitable only for a load that opposes the motion (Lesson 11.3 treats it). A circuit that uses the rest of the flow for other work at low pressure.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
*[SCV]: selective control valve
