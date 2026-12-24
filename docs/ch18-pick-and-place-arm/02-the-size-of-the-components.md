# Lesson 18.2 The Size of the Components: Pressure, Cylinders, Pump and Lines

<p class="lesson-path">Chapter 18. The Pick-and-Place Arm: A Design Project | Lesson 18.2 of 3</p>

The designer of the arm now has a specification from Lesson 18.1: a cycle of ten steps, a largest force of 2,400 lb (10,800 N) at the lift cylinder, and a longest stroke of 47.3 in (1.18 m) in 4 s at the extension cylinder. The first circuit, with two equal cylinders and a pump at 2,000 psi (14 MPa), can do the task. Its pump delivers up to 6.3 hp (5.2 kW), and its actuators use at most 0.6 hp (0.5 kW). A catalog offers cylinders with many bores and pumps with many displacements. Each selection changes the others.

The question for this lesson: in which order does a designer select the pressure, the cylinders, the pump and the lines, and how does one selection change the others?

After this lesson, you will be able to:

- State the order of the steps of a design, from the load to the reservoir.
- Calculate the required pressure of a system from the load, a factor and the losses: a pressure budget.
- Select the bore of a cylinder for a force and a pressure, and explain the effect of the bore on the pressure and on the flow rate.
- Prepare a flow budget for the steps of a cycle, and select the flow rate and the displacement of the pump.
- Calculate the power of the drive, and select the lines, the relief valve setting and the reservoir with the guides of the earlier chapters.
- Compare two designs by the size of the pump, the power of the drive and the part of the energy that the actuators use.

The lesson builds on earlier lessons: the reservoir guide (Lesson 4.2); the displacement and the efficiency of a pump (Lessons 5.2 and 5.5); the hydraulic power (Lesson 5.4); the relief valve setting and the cracking pressure (Lesson 8.2); the force and the velocity of a cylinder (Lesson 10.2); the buckling of a rod (Lesson 10.3); the size of a line from the velocity guidelines (Lesson 12.3); and the cycle of the arm (Lesson 18.1).

## Size the arm

The animation is a design sheet for the arm of Lesson 18.1. The two charts show one cycle: the pressure of the lift cylinder, and the flow rate of each step. The bars at the right show the pressure budget, the flow rates and the power.

<iframe class="interactive" src="interactive/arm-sizing.html" title="The sizes of the arm, cylinders and pump: selections for the bore of the lift cylinder and the bore of the extension cylinder, and a slider for the pressure setting of the pump. Left: a chart of the pressure of the lift cylinder during one cycle, with lines for the required pressure, the pressure setting of the pump and the relief valve setting, and a chart of the flow rate of each step. Right: bars for the pressure budget, for the largest flow rate of each actuator and for the largest power. A table states the required pressure, the margin, the flow rate and the displacement of the pump, the power of the drive, the part of the energy that the actuators use, three line sizes and the volume of the reservoir"></iframe>

[Open the animation in a new tab](interactive/arm-sizing.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the values after **Reset**, which are the first circuit of Lesson 18.1, record the required pressure, the margin, the flow rate of the pump, the power of the drive and the part of the energy that the actuators use.
3. Select the next larger bore for the lift cylinder. Record the same values. State which have decreased and which have increased.
4. Select the smallest bore for the extension cylinder. Observe the chart of the flow rates.
5. Reduce the pressure setting of the pump in steps to the lowest value with a positive margin. Record the values of step 2 again.
6. Compare the power of the drive of step 5 with the power of step 2.
7. Select the largest bore for the lift cylinder, and repeat step 5. Explain why the flow rate of the pump is now larger.

## The order of the steps

A design begins at the load and ends at the reservoir. Each step uses the results of the steps before it.

<p class="table-caption">Table 18.2-1. The order of the steps of a design.</p>

| Step | Question | Equation or guide |
| --- | --- | --- |
| 1. Task | Which forces, travels and times? | The cycle and the largest values (Lesson 18.1) |
| 2. Pressure | Which pressure do the components permit, and which pressure is economical? | Below the rating of the weakest component |
| 3. Actuators | Which piston area gives the force at this pressure? | \( A = F / p \), and for a motor \( V_d = 2\pi \times T / \Delta p \) |
| 4. Required pressure | Which pressure must the pump hold? | The pressure budget |
| 5. Flow rates | Which flow rate does each step require? | \( Q = A \times \text{stroke} / t \): the flow budget |
| 6. Pump | Which displacement delivers the largest flow rate? | \( V_d = Q / N \) |
| 7. Drive | Which power does the pump require? | \( P = p \times Q / \eta \) |
| 8. Lines | Which sizes carry the flow rates? | The velocity guidelines (Lesson 12.3) |
| 9. Protection | Which relief valve setting? | Above the pump setting, below the rating of the weakest component |
| 10. Reservoir and heat | Which volume of oil, and where does the heat go? | The guide of Lesson 4.2, and the losses |

The steps are not passed once. After step 3, the designer selects a standard bore, which is not the calculated one, and repeats the calculation of the pressure. After step 7, the power of the drive can be too large, and the designer returns to step 2. A design is a loop of this kind until the results agree with one another and with the catalog.

## The required pressure: a pressure budget

The pump must hold more than the static pressure of the load. The designer lists the parts in a **pressure budget**.

\[
p_\text{required} = f \times p_\text{load} + \Delta p_\text{losses}
\]

- The factor \( f \) covers what the static calculation does not include: the force to accelerate the load, the friction of the seals and the pivots, and a load that is heavier than specified. This chapter uses 1.3. The designer of a real machine takes the factor from experience with similar machines or from a standard for the type of machine.
- The losses are the pressure differences across the DCV, the lines, the fittings and the filter at the largest flow rate. They are taken from the data of the components. This chapter uses 150 psi (1.0 MPa).

The pressure setting of the pump is selected at or slightly above the required pressure. The relief valve setting is above the pump setting, so that the relief valve remains closed in normal operation (Lesson 8.2), and below the pressure rating of the weakest component.

<p class="table-caption">Table 18.2-2. The pressure budget of the arm with a lift cylinder of 2 in (50 mm) bore.</p>

| Item | US customary | SI |
| --- | --- | --- |
| Largest static pressure of the load | 765 psi | 5.5 MPa |
| With the factor of 1.3 | 995 psi | 7.15 MPa |
| Losses in the valves and the lines | 150 psi | 1.0 MPa |
| Required pressure | 1,145 psi | 8.15 MPa |
| Pressure setting of the pump | 1,200 psi | 8.5 MPa |
| Relief valve setting, 15% above the pump setting | 1,380 psi | 9.8 MPa |

## The bore of a cylinder

For a force \( F \) and an available pressure \( p \), the piston area is \( A = F / p \). A catalog lists standard bores, and the designer selects the next larger one. The bore has two effects in opposite directions.

- The pressure of the load decreases with the area: \( p = F / A \).
- The flow rate for a given stroke and time increases with the area: \( Q = A \times \text{stroke} / t \).

The area increases with the square of the bore. A step from 1.5 in to 2 in (40 mm to 50 mm) increases the area by the factor 1.78 (1.56). The pressure decreases by this factor, and the flow rate increases by it.

The effect on the system depends on the function of the cylinder in the cycle.

- The lift cylinder determines the pressure of the system and requires a small flow rate. A larger bore reduces the pressure of the whole system, and its additional flow rate is not important while it remains below the flow rate of the extension cylinder.
- The extension cylinder determines the flow rate of the pump and requires a small pressure. A smaller bore reduces the pump, the drive and the lines, and its higher pressure is not important while it remains far below the pressure of the lift cylinder.

A good design brings the flow rates of the steps near to one another and does not make one actuator much stronger than its load requires. Step 7 of the animation shows the limit: with the largest bore, the lift cylinder becomes the actuator with the largest flow rate, and the pump grows again.

Two checks limit a small bore. The rod of a long, thin cylinder can buckle under a pushing force (Lesson 10.3). The extension cylinder of the arm has a long stroke, so this check is required for it. And a small cylinder at a high velocity requires lines and ports that are large for its size.

## The flow budget and the pump

The **flow budget** lists the flow rate of each step. The pump must deliver the largest one, with an addition for the leakage of the pump and the valves. This chapter adds 10%.

<p class="table-caption">Table 18.2-3. The flow budget of the arm with a lift cylinder of 2 in (50 mm) bore and an extension cylinder of 1 in (25 mm) bore.</p>

| Step | Actuator | Flow rate, US customary | Flow rate, SI |
| --- | --- | --- | --- |
| 2 | Lift cylinder, raise | 2.3 gpm | 8.4 L/min |
| 3 | Extension cylinder, extend | 2.4 gpm | 8.7 L/min |
| 4 and 9 | Rotator motor | 0.3 gpm | 1.2 L/min |
| 8 | Extension cylinder, retract | 1.5 gpm | 5.1 L/min |
| | Largest flow rate | 2.4 gpm | 8.7 L/min |
| | Pump, with 10% | 2.7 gpm | 9.6 L/min |

The displacement of the pump follows from its flow rate and its speed, \( V_d = Q / N \) (Lesson 5.2). The designer selects the next larger displacement of the catalog. The power of the drive is the hydraulic power divided by the overall efficiency of the pump (Lesson 5.5):

\[
P_\text{drive} = \frac{p \times Q}{\eta_o}
\]

The flow budget also gives the largest flow rate in each line. The return line can carry more than the pump delivers: when a cylinder retracts, the oil that leaves its cap end is the pump flow rate multiplied by the ratio of the two areas.

## Lines, relief valve and reservoir

The remaining components follow from guides of the earlier chapters. The animation calculates them for each design.

- Lines: the inside diameter follows from the largest flow rate of the line and the guideline velocity, which is 20 ft/s (6 m/s) for a pressure line, 10 ft/s (3 m/s) for a return line and 4 ft/s (1.2 m/s) for the inlet line of the pump (Lesson 12.3). The next larger standard size is selected. Each hose must have a working pressure at or above the relief valve setting.
- Relief valve: the pump of this arm is pressure-compensated and limits its own pressure. The relief valve is the protection in the case that the control of the pump fails. Its setting is approximately 15% above the pump setting.
- Reservoir: for a stationary system, the volume of oil is approximately three times the volume that the pump delivers in one minute (Lesson 4.2).

## The two designs compared

<p class="table-caption">Table 18.2-4. The first circuit of Lesson 18.1 and the revised design. Values of the animation.</p>

| | First circuit | Revised design |
| --- | --- | --- |
| Bore of the lift cylinder | 1.5 in (40 mm) | 2 in (50 mm) |
| Bore of the extension cylinder | 1.5 in (40 mm) | 1 in (25 mm) |
| Required pressure | 1,920 psi (12.2 MPa) | 1,140 psi (8.2 MPa) |
| Pressure setting of the pump | 2,000 psi (14 MPa) | 1,200 psi (8.5 MPa) |
| Flow rate of the pump | 6.0 gpm (24.5 L/min) | 2.7 gpm (9.6 L/min) |
| Displacement of the pump at 1,800 rpm | 0.77 in³/rev (13.6 cm³/rev) | 0.34 in³/rev (5.3 cm³/rev) |
| Power of the drive | 8.2 hp (6.7 kW) | 2.2 hp (1.6 kW) |
| Part of the energy that the actuators use | 7% (6%) | 15% (15%) |
| Volume of oil in the reservoir | 18 gal (74 L) | 8 gal (29 L) |

The task, the cycle time and the forces are the same. The revised design has a pump of less than one half of the size and a drive of approximately one quarter of the power. The designer has changed only two bores and one setting.

One value remains poor. Also in the revised design, the actuators use only 15% of the energy that the pump delivers. The reason is the type of the circuit. The pump holds one pressure during the whole cycle, and this pressure is determined by one step. In every other step, a DCV throttles the difference, and the difference becomes heat. For an arm that operates a few hours each day with a drive of 2 hp (1.6 kW), this is acceptable. For a machine with a large power, the designer selects a pump whose pressure follows the load. The heat of the losses must leave the system through the walls of the reservoir or through a cooler.

## Worked example: the revised design

=== "US customary"

    Given: the largest force of the lift cylinder is 2,400 lb. The designer intends a pump setting of approximately 1,200 psi. The factor is 1.3, and the losses are 150 psi. The catalog lists bores of 1.5 in, 2 in and 2.5 in. The lift cylinder travels 11.4 in in 4 s. The extension cylinder has a bore of 1 in and travels 47.3 in in 4 s. The pump turns at 1,800 rpm and has an overall efficiency of 85%.

    Find: (a) the bore of the lift cylinder and the required pressure, (b) the flow rate and the displacement of the pump, and (c) the power of the drive at a pump setting of 1,200 psi.

    Step 1: Pressure that is available for the static load. The losses are subtracted from the intended setting, and the result is divided by the factor.

    \[
    p = \frac{1{,}200\ \text{psi} - 150\ \text{psi}}{1.3} = 808\ \text{psi}
    \]

    Step 2: Piston area and bore.

    \[
    A = \frac{2{,}400\ \text{lb}}{808\ \text{psi}} = 2.97\ \text{in}^2 \qquad d = \sqrt{\frac{4 \times 2.97\ \text{in}^2}{\pi}} = 1.94\ \text{in}
    \]

    The next larger bore of the catalog is 2 in, with an area of 3.14 in².

    Step 3: Required pressure with the selected bore.

    \[
    p_\text{load} = \frac{2{,}400\ \text{lb}}{3.14\ \text{in}^2} = 764\ \text{psi} \qquad p_\text{required} = 1.3 \times 764\ \text{psi} + 150\ \text{psi} = 1{,}143\ \text{psi}
    \]

    Step 4: Flow rates of the two cylinders. The piston area of the extension cylinder is 0.785 in².

    \[
    Q_\text{lift} = \frac{3.14\ \text{in}^2 \times 11.4\ \text{in}}{4\ \text{s}} = 8.95\ \frac{\text{in}^3}{\text{s}} \qquad Q_\text{extension} = \frac{0.785\ \text{in}^2 \times 47.3\ \text{in}}{4\ \text{s}} = 9.28\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 5: Flow rate and displacement of the pump, with 10%.

    \[
    Q = 1.1 \times 9.28\ \frac{\text{in}^3}{\text{s}} = 10.2\ \frac{\text{in}^3}{\text{s}} = 613\ \frac{\text{in}^3}{\text{min}} = 2.7\ \text{gpm} \qquad V_d = \frac{613\ \text{in}^3/\text{min}}{1{,}800\ \text{rev/min}} = 0.34\ \frac{\text{in}^3}{\text{rev}}
    \]

    Step 6: Power of the drive.

    \[
    P_\text{drive} = \frac{1{,}200\ \text{psi} \times 10.2\ \text{in}^3/\text{s}}{0.85} = 14{,}400\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 2.2\ \text{hp}
    \]

    The lift cylinder has a bore of 2 in, and the required pressure is 1,143 psi, which is below the pump setting of 1,200 psi. The pump delivers 2.7 gpm with a displacement of 0.34 in³/rev, and the drive supplies 2.2 hp.

=== "SI (metric)"

    Given: the largest force of the lift cylinder is 10,800 N. The designer intends a pump setting of approximately 8.5 MPa. The factor is 1.3, and the losses are 1.0 MPa. The catalog lists bores of 40 mm, 50 mm and 63 mm. The lift cylinder travels 0.284 m in 4 s. The extension cylinder has a bore of 25 mm and travels 1.18 m in 4 s. The pump turns at 1,800 rpm and has an overall efficiency of 85%.

    Find: (a) the bore of the lift cylinder and the required pressure, (b) the flow rate and the displacement of the pump, and (c) the power of the drive at a pump setting of 8.5 MPa.

    Step 1: Pressure that is available for the static load. The losses are subtracted from the intended setting, and the result is divided by the factor.

    \[
    p = \frac{8.5\ \text{MPa} - 1.0\ \text{MPa}}{1.3} = 5.77\ \text{MPa}
    \]

    Step 2: Piston area and bore.

    \[
    A = \frac{10{,}800\ \text{N}}{5{,}770{,}000\ \text{N/m}^2} = 0.00187\ \text{m}^2 \qquad d = \sqrt{\frac{4 \times 0.00187\ \text{m}^2}{\pi}} = 0.0488\ \text{m} = 48.8\ \text{mm}
    \]

    The next larger bore of the catalog is 50 mm, with an area of 0.001963 m².

    Step 3: Required pressure with the selected bore.

    \[
    p_\text{load} = \frac{10{,}800\ \text{N}}{0.001963\ \text{m}^2} = 5.50\ \text{MPa} \qquad p_\text{required} = 1.3 \times 5.50\ \text{MPa} + 1.0\ \text{MPa} = 8.15\ \text{MPa}
    \]

    Step 4: Flow rates of the two cylinders. The piston area of the extension cylinder is 0.000491 m².

    \[
    Q_\text{lift} = \frac{0.001963\ \text{m}^2 \times 0.284\ \text{m}}{4\ \text{s}} = 0.000139\ \frac{\text{m}^3}{\text{s}} \qquad Q_\text{extension} = \frac{0.000491\ \text{m}^2 \times 1.18\ \text{m}}{4\ \text{s}} = 0.000145\ \frac{\text{m}^3}{\text{s}}
    \]

    Step 5: Flow rate and displacement of the pump, with 10%.

    \[
    Q = 1.1 \times 0.000145\ \frac{\text{m}^3}{\text{s}} = 0.000160\ \frac{\text{m}^3}{\text{s}} = 9.6\ \frac{\text{L}}{\text{min}} \qquad V_d = \frac{9{,}600\ \text{cm}^3/\text{min}}{1{,}800\ \text{rev/min}} = 5.3\ \frac{\text{cm}^3}{\text{rev}}
    \]

    Step 6: Power of the drive.

    \[
    P_\text{drive} = \frac{8{,}500{,}000\ \text{N/m}^2 \times 0.000160\ \text{m}^3/\text{s}}{0.85} = 1{,}600\ \text{W} = 1.6\ \text{kW}
    \]

    The lift cylinder has a bore of 50 mm, and the required pressure is 8.15 MPa, which is below the pump setting of 8.5 MPa. The pump delivers 9.6 L/min with a displacement of 5.3 cm³/rev, and the drive supplies 1.6 kW.

These are the values of step 5 of the animation. A catalog pump has a standard displacement that is slightly larger, and the designer then repeats the calculation with the real flow rate.

## Back to the arm

The question was in which order a designer selects the pressure, the cylinders, the pump and the lines, and how one selection changes the others.

The order follows the path of the power backward: from the load to the actuators, from the actuators to the required pressure and the flow rates, from these to the pump and its drive, and then to the lines, the relief valve and the reservoir. The bore of a cylinder connects the two budgets. A larger bore reduces the pressure and increases the flow rate. The lift cylinder, which determines the pressure, received a larger bore. The extension cylinder, which determines the flow rate, received a smaller one. The pump and the drive of the revised design are a fraction of those of the first circuit, for the same task.

## Check your understanding

Check your understanding 1: A larger bore
{ .q-title }

A designer replaces a cylinder by one with twice the piston area, for the same force, stroke and time. State the change of the pressure and of the flow rate.

??? question answer "Answer"
    The pressure of the load is one half, because \( p = F / A \). The flow rate doubles, because \( Q = A \times \text{stroke} / t \). The power of the motion, which is their product, is the same.

Check your understanding 2: The factor
{ .q-title }

A student sets the pump to the largest static pressure of the load, without a factor. Predict the behavior of the arm.

??? question answer "Answer"
    The arm holds the load at rest. At each start of a motion, the force to accelerate the load and the friction add to the static force, and the pressure is not sufficient. The motion begins slowly or not at all, and a crate that is slightly heavier than specified cannot be raised with the extended boom.

Check your understanding 3: The return line
{ .q-title }

The pump delivers 2 gpm (8 L/min) to the rod end of a cylinder whose piston area is twice its rod-end area. State the flow rate in the return line.

??? question answer "Answer"
    The oil that leaves the cap end is the pump flow rate multiplied by the ratio of the areas: 4 gpm (16 L/min). The return line and the return filter are sized for this flow rate.

Check your understanding 4: Still 15%
{ .q-title }

In the revised design, the actuators use 15% of the energy from the pump. A student concludes that the calculation has an error. Explain the result.

??? question answer "Answer"
    The pump holds its pressure setting during the whole cycle. Only the lift cylinder with the extended boom requires nearly this pressure. The extension cylinder and the rotator require a small pressure, and each DCV throttles the difference, which becomes heat. The result is a property of a circuit with one constant pressure, not an error.

## What to remember

- A design proceeds from the task to the actuators, the required pressure, the flow rates, the pump, the drive, the lines, the protection and the reservoir, and it is repeated until the results agree.
- The pressure budget: \( p_\text{required} = f \times p_\text{load} + \Delta p_\text{losses} \).
- A larger bore reduces the pressure and increases the flow rate, each in proportion to the area.
- The actuator that determines the pressure can receive a larger bore, and the actuator that determines the flow rate a smaller one.
- The flow budget lists the flow rate of each step. The pump delivers the largest one with an addition for leakage.
- \( V_d = Q / N \) and \( P_\text{drive} = p \times Q / \eta_o \).
- The return line can carry more than the flow rate of the pump.
- A pump with one constant pressure converts a large part of its energy into heat when the steps of a cycle require very different pressures.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. With which step does a design begin?**

- The forces, the travels and the times of the task
- The displacement of the pump
- The size of the reservoir

Each later step uses these values.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The largest static pressure of a load is 1,000 psi (7 MPa). The factor is 1.3, and the losses are 150 psi (1 MPa). What is the required pressure?**

- 1,150 psi (8 MPa)
- 1,300 psi (9.1 MPa)
- 1,450 psi (10.1 MPa)

The static pressure is multiplied by the factor, and the losses are added.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The bore of a cylinder is doubled. What happens to the flow rate for the same stroke and time?**

- It doubles
- It increases by the factor four
- It is one half

The flow rate is proportional to the area, and the area is proportional to the square of the bore.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. In the arm, which cylinder receives the smaller bore in the revised design, and why?**

- The extension cylinder, because it determines the flow rate of the pump
- The lift cylinder, because it determines the pressure
- Both, because small cylinders cost less

Its pressure remains far below the pressure of the lift cylinder.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A pump must deliver 3,600 in³/min (54,000 cm³/min) at 1,800 rpm. What is its displacement?**

- 0.5 in³/rev (7.5 cm³/rev)
- 2 in³/rev (30 cm³/rev)
- 6,480,000 in³/rev

The displacement is the flow rate divided by the speed.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. Why can the return line carry more than the flow rate of the pump?**

- The oil expands in the cylinder
- The relief valve adds its flow
- The cap end of a retracting cylinder displaces more oil than its rod end receives

The ratio of the two areas multiplies the flow rate.
{: .why }
</div>

## Practice questions

Practice 1: A pressure budget
{ .q-title }

=== "US customary"

    The largest static pressure of a load is 1,400 psi. The factor is 1.3, and the losses are 200 psi. Calculate the required pressure, and a relief valve setting 15% above a pump setting of 2,100 psi.

    ??? question answer "Answer"
        \( p_\text{required} = 1.3 \times 1{,}400 + 200 = 2{,}020 \) psi. The relief valve setting is \( 1.15 \times 2{,}100 = 2{,}415 \) psi.

=== "SI (metric)"

    The largest static pressure of a load is 10 MPa. The factor is 1.3, and the losses are 1.5 MPa. Calculate the required pressure, and a relief valve setting 15% above a pump setting of 15 MPa.

    ??? question answer "Answer"
        \( p_\text{required} = 1.3 \times 10 + 1.5 = 14.5 \) MPa. The relief valve setting is \( 1.15 \times 15 = 17.3 \) MPa.

Practice 2: A bore
{ .q-title }

=== "US customary"

    A cylinder must supply 6,000 lb. The pump setting is 2,000 psi, the factor is 1.3, and the losses are 150 psi. Calculate the smallest bore, and select from 2 in, 2.5 in and 3 in.

    ??? question answer "Answer"
        The pressure for the static load is \( (2{,}000 - 150) / 1.3 = 1{,}423 \) psi. \( A = 6{,}000 / 1{,}423 = 4.22 \) in², and \( d = 2.32 \) in. The bore of 2.5 in is selected.

=== "SI (metric)"

    A cylinder must supply 27,000 N. The pump setting is 14 MPa, the factor is 1.3, and the losses are 1.0 MPa. Calculate the smallest bore, and select from 50 mm, 63 mm and 80 mm.

    ??? question answer "Answer"
        The pressure for the static load is \( (14 - 1.0) / 1.3 = 10 \) MPa. \( A = 27{,}000 / 10{,}000{,}000 = 0.0027 \) m², and \( d = 58.6 \) mm. The bore of 63 mm is selected.

Practice 3: A flow budget
{ .q-title }

=== "US customary"

    A cycle has three steps: a cylinder of 3.14 in² that travels 20 in in 4 s, a cylinder of 1.77 in² that travels 36 in in 3 s, and a motor that requires 2 in³/s. Calculate the three flow rates and the flow rate of the pump with 10%.

    ??? question answer "Answer"
        \( 3.14 \times 20 / 4 = 15.7 \) in³/s. \( 1.77 \times 36 / 3 = 21.2 \) in³/s. The motor requires 2 in³/s. The pump delivers \( 1.1 \times 21.2 = 23.3 \) in³/s, which is 6.1 gpm.

=== "SI (metric)"

    A cycle has three steps: a cylinder of 20 cm² that travels 50 cm in 4 s, a cylinder of 12.6 cm² that travels 90 cm in 3 s, and a motor that requires 30 cm³/s. Calculate the three flow rates and the flow rate of the pump with 10%.

    ??? question answer "Answer"
        \( 20 \times 50 / 4 = 250 \) cm³/s. \( 12.6 \times 90 / 3 = 378 \) cm³/s. The motor requires 30 cm³/s. The pump delivers \( 1.1 \times 378 = 416 \) cm³/s, which is 25 L/min.

Practice 4: The pump and the drive
{ .q-title }

=== "US customary"

    A pump must deliver 6 gpm at 1,800 rpm and 2,000 psi, with an overall efficiency of 85%. Calculate the displacement and the power of the drive.

    ??? question answer "Answer"
        \( Q = 6 \times 231 = 1{,}386 \) in³/min, which is 23.1 in³/s. \( V_d = 1{,}386 / 1{,}800 = 0.77 \) in³/rev. \( P = 2{,}000 \times 23.1 / 0.85 = 54{,}350 \) in lb/s, which is 8.2 hp.

=== "SI (metric)"

    A pump must deliver 24 L/min at 1,800 rpm and 14 MPa, with an overall efficiency of 85%. Calculate the displacement and the power of the drive.

    ??? question answer "Answer"
        \( V_d = 24{,}000 / 1{,}800 = 13.3 \) cm³/rev. \( Q = 0.0004 \) m³/s. \( P = 14{,}000{,}000 \times 0.0004 / 0.85 = 6{,}590 \) W, which is 6.6 kW.

Practice 5: The return line
{ .q-title }

=== "US customary"

    A cylinder has a bore of 2 in and a rod of 1 in. The pump delivers 3 gpm to its rod end. Calculate the flow rate in the return line, and its smallest inside diameter for 10 ft/s.

    ??? question answer "Answer"
        The areas are 3.14 in² and 2.36 in². The return flow rate is \( 3 \times 3.14 / 2.36 = 4 \) gpm, which is 15.4 in³/s. \( A = 15.4 / 120 = 0.128 \) in², and \( d = 0.40 \) in.

=== "SI (metric)"

    A cylinder has a bore of 50 mm and a rod of 25 mm. The pump delivers 12 L/min to its rod end. Calculate the flow rate in the return line, and its smallest inside diameter for 3 m/s.

    ??? question answer "Answer"
        The areas are 19.63 cm² and 14.73 cm². The return flow rate is \( 12 \times 19.63 / 14.73 = 16 \) L/min, which is 0.000267 m³/s. \( A = 0.000267 / 3 = 0.0000889 \) m², and \( d = 10.6 \) mm.

Practice 6: Two designs
{ .q-title }

Design A has a pump of 6 gpm (24 L/min) at 2,000 psi (14 MPa). Design B does the same task with 2.7 gpm (10 L/min) at 1,200 psi (8.5 MPa). Name four components that are smaller or less expensive in design B, and one that is larger.

??? question answer "Answer"
    The pump, the drive, the lines and the reservoir are smaller, and the components can have a lower pressure rating. The lift cylinder is larger, because it supplies the same force at a lower pressure.

## Challenge problem

A customer requests the arm for crates of 300 lb (1,400 N), with the same geometry and the same cycle. The largest force of the lift cylinder is then 3,200 lb (15,000 N). The catalog lists bores of 1.5 in, 2 in, 2.5 in and 3 in (40 mm, 50 mm, 63 mm and 80 mm). The lift cylinder travels 11.4 in (0.284 m) in 4 s. The extension cylinder has a bore of 1 in (25 mm) and requires 9.28 in³/s (0.000145 m³/s). The factor is 1.3, and the losses are 150 psi (1.0 MPa). Compare the bores of 2 in and 2.5 in (50 mm and 63 mm) for the lift cylinder: for each, calculate the required pressure, a pump setting, the flow rate of the pump with 10% and the power of the drive with an efficiency of 85%. Select one, and give the reasons.

??? question "What a good answer includes"
    - With 2 in (50 mm): the load pressure is \( 3{,}200 / 3.14 = 1{,}019 \) psi (\( 15{,}000 / 0.001963 = 7.64 \) MPa). The required pressure is \( 1.3 \times 1{,}019 + 150 = 1{,}475 \) psi (\( 1.3 \times 7.64 + 1.0 = 10.9 \) MPa). A pump setting of 1,500 psi (11 MPa) is suitable.
    - With 2 in (50 mm): the lift cylinder requires 8.95 in³/s (0.000139 m³/s), so the extension cylinder determines the pump: \( 1.1 \times 9.28 = 10.2 \) in³/s, which is 2.7 gpm (0.000160 m³/s, which is 9.6 L/min). The drive: \( 1{,}500 \times 10.2 / 0.85 = 18{,}000 \) in lb/s, which is 2.7 hp (\( 11{,}000{,}000 \times 0.000160 / 0.85 = 2{,}070 \) W, which is 2.1 kW).
    - With 2.5 in (63 mm): the area is 4.91 in² (0.003117 m²). The load pressure is 652 psi (4.81 MPa), and the required pressure is 998 psi (7.26 MPa). A pump setting of 1,000 psi to 1,100 psi (7.5 MPa) is suitable.
    - With 2.5 in (63 mm): the lift cylinder requires \( 4.91 \times 11.4 / 4 = 14.0 \) in³/s (\( 0.003117 \times 0.284 / 4 = 0.000221 \) m³/s), which is now the largest flow rate. The pump delivers 15.4 in³/s, which is 4.0 gpm (0.000243 m³/s, which is 14.6 L/min). The drive: \( 1{,}050 \times 15.4 / 0.85 = 19{,}000 \) in lb/s, which is 2.9 hp (\( 7{,}500{,}000 \times 0.000243 / 0.85 = 2{,}140 \) W, which is 2.1 kW).
    - The power of the drive is nearly the same for both. The bore of 2 in (50 mm) gives the smaller pump, the smaller lines and the smaller reservoir at a higher pressure. The bore of 2.5 in (63 mm) gives a lower pressure and a pump that is 50% larger. A selection of 2 in (50 mm), with the statement that all components must be rated for the higher relief valve setting. A selection of the larger bore is acceptable if the reason is a low pressure rating of an available component.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
