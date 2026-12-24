# Lesson 15.2 The Closed Circuit: Charge Pump and Valves

<p class="lesson-path">Chapter 15. The Zero-Turn Mower: Hydrostatic Drives | Lesson 15.2 of 3</p>

After the winter, the owner of the zero-turn mower pushes it out of the shed with the engine stopped. The wheels do not turn until a small lever at each drive is moved. In the summer, the mower is driven against a tree stump, and one wheel stops. The engine labors, and after a short time the drive is hot. The manual states an oil level for a small reservoir, an interval for a filter, and a warning not to tow the mower.

The question for this lesson: a closed circuit has no reservoir in its loop, so how is the oil that leaks replaced, how is the drive protected from an overload, and how can the mower be pushed?

After this lesson, you will be able to:

- Explain why a closed circuit requires a charge pump.
- State the functions of the charge pump, the charge check valves and the charge relief valve.
- Explain why the line at low pressure is at the charge pressure and not at zero.
- Describe the high-pressure relief valves of a closed circuit, and why they do not protect the drive from heat.
- Explain how the oil of a closed circuit is cooled and filtered.
- State the function of the bypass valve.
- Relate common faults of a hydrostatic drive to the components of its circuit.

The lesson builds on earlier lessons: cavitation at the inlet of a pump (Lesson 2.3); the check valve (Lesson 3.3); power that is lost becomes heat (Lesson 5.4); the relief valve (Lesson 8.2); the case drain and the cross-port relief valves of a motor (Lesson 13.2); and the hydrostatic drive of the zero-turn mower (Lesson 15.1).

## The complete circuit of one wheel drive

The animation shows one drive wheel of the mower and the complete closed circuit of this wheel. The two parts move together.

<iframe class="interactive" src="interactive/closed-circuit.html" title="The closed circuit of a wheel drive: a slider for the lever, buttons for the load of the wheel (level, uphill, blocked), the bypass valve (closed, open) and the engine (run, stop). Left: a drive wheel on level ground, on a slope or against an obstacle. Right: the closed circuit with the main pump and the motor joined by the lines A and B, a charge pump with a filter and a charge relief valve, two check valves, two high-pressure relief valves, a bypass valve and two case drains. A table states the wheel speed, the pressures in the two lines, the flow rates and the leakage"></iframe>

[Open the animation in a new tab](interactive/closed-circuit.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the start values, read the pressures in line A and line B. Find the check valve that is open, and the path of the oil from the charge pump.
3. Compare the flow rate of the main pump with the flow rate through the motor. Find where the difference leaves the loop.
4. Select **Uphill**. Record the pressure in line A, the leakage and the wheel speed.
5. Move the lever to a reverse position. State which line now has the higher pressure and which check valve is open.
6. Move the lever forward, and select **Blocked**. Find the valve that has opened, follow the oil, and read the power that becomes heat.
7. Move the lever to zero. Read the two pressures and the flow over the charge relief valve.
8. Select **Stop** for the engine, and then **Open** for the bypass valve. Read the two messages.

## A loop alone is not sufficient

Lesson 15.1 showed the closed circuit as a pump, a motor and two lines. Such a loop does not operate for long, for three reasons.

- Leakage: a small part of the oil passes through the clearances of the pump and the motor into their housings, and it leaves the loop through the case drains (Lesson 13.2). Without a replacement, the loop would lose its oil.
- The inlet of the pump: the main pump takes its oil from the line that returns from the motor. If this line is not completely filled at a pressure above the pressure of the atmosphere, the pump cavitates (Lesson 2.3).
- Heat and contamination: the same oil passes through the pump and the motor again and again. It does not pass through a reservoir, where it could cool, or through a filter.

A second, small circuit solves the three problems: the charge circuit.

## The charge pump

The **charge pump** is a small fixed displacement pump on the shaft of the main pump. It takes cool oil from the reservoir through a filter and delivers it to the loop. Its displacement is a small part of the displacement of the main pump, typically 10% to 20%.

The **charge relief valve** limits the pressure of the charge circuit to the **charge pressure**. On a mower, the charge pressure is low, approximately 100 psi (0.7 MPa). On large drives it is higher.

Two **charge check valves** connect the charge circuit to the loop, one to each line. A check valve opens only toward a line whose pressure is below the charge pressure.

- The line at high pressure holds its check valve closed.
- The line at low pressure receives oil through its check valve whenever its pressure falls below the charge pressure.

The line at low pressure is therefore not at zero. It is at the charge pressure, and it is always full. The pressure that the load determines is the difference between the two lines:

\[
p_\text{high} = p_\text{charge} + \Delta p_\text{load}
\]

In the animation, the load on level ground requires 290 psi (2.0 MPa). The line at high pressure is at 390 psi (2.7 MPa), and the other line is at 100 psi (0.7 MPa).

The charge pump always delivers more oil than the loop loses. The remainder returns to the reservoir over the charge relief valve, usually through the housing of the pump, where it removes heat. When the direction of travel is reversed, the two lines exchange their functions, and the other check valve opens.

## Cooling and filtering by exchange

The oil that leaks to the case is hot. It leaves through the case drains and returns to the reservoir, on larger machines through a cooler. The charge pump replaces it with cool, filtered oil. The oil of the loop is exchanged in this way, a small part at a time.

On machines with a large power, this exchange is not sufficient. Their motors have a **flushing valve**, which removes an additional flow of oil from the line at low pressure and sends it to the cooler. The charge pump of such a drive is larger.

The filter of the charge circuit is the only filter of the drive. A filter that is blocked reduces the charge flow, and the charge pressure falls.

## The high-pressure relief valves

A closed circuit has two **high-pressure relief valves**, one for each direction. They are the cross-port relief valves of Lesson 13.2. Each valve senses the pressure in one line. When this pressure reaches the setting, the valve passes oil to the other line, not to the reservoir.

This arrangement keeps the oil in the loop, so the line at low pressure does not lose its oil while the valve is open. It has one serious consequence. With a blocked wheel, the whole flow of the pump passes through the relief valve and returns directly to the pump. The whole power of the drive becomes heat in a small volume of oil that does not leave the loop, apart from the leakage. In the animation, this is 8.9 hp (6.7 kW) at a lever position of 70%.

The high-pressure relief valves protect the drive from a pressure that is too high. They do not protect it from heat. A drive that operates over its relief valve for more than a few seconds overheats. The operator returns the lever toward neutral: with a smaller displacement, the same pressure requires less power of the engine, and less power becomes heat.

Many small drives have no separate high-pressure relief valves. The combined check and relief valves, or the limit of the engine power, protect them. Larger pumps have a pressure limiter, which reduces the displacement of the pump when the pressure reaches a limit, so that almost no flow passes through a relief valve.

## The bypass valve

With the engine stopped, the motor is still connected to the pump. A wheel that is pushed turns its motor, and the motor acts as a pump (Lesson 13.2). The oil cannot pass through the main pump, whose swashplate is at zero, so the wheel is held.

The **bypass valve** connects line A directly to line B. When it is open, the oil of the motor circulates through it, and the wheel turns freely. It is also named a tow valve or a free-wheel valve.

Two rules apply.

- The bypass valve is closed before the mower is driven. With an open bypass valve, the flow of the pump returns through the valve, and the wheel has no drive.
- A machine with a hydrostatic drive is moved in this way only slowly and for a short distance, as its manual states. With the engine stopped, the charge pump does not operate, so the motors turn without a supply of oil and without lubrication from the charge circuit.

<p class="table-caption">Table 15.2-1. The components of a closed circuit.</p>

| Component | Function |
| --- | --- |
| Main pump, variable displacement | It determines the speed and the direction of the motor |
| Motor | It turns the wheel |
| Charge pump | It replaces the oil that leaks from the loop, and it keeps the line at low pressure filled |
| Charge relief valve | It limits the charge pressure and returns the remainder of the charge flow |
| Two charge check valves | They admit charge oil to the line whose pressure is below the charge pressure |
| Two high-pressure relief valves | They limit the pressure in each line and pass the oil to the other line |
| Bypass valve | It connects the two lines, so that the machine can be pushed |
| Case drains | They return the leakage, with its heat, to the reservoir |
| Filter | It cleans the oil that the charge pump delivers |

On a zero-turn mower, the pump, the motor and all these valves are often in one housing for each wheel, with a small reservoir. The circuit inside the housing is the circuit of this lesson.

## Faults and their causes

The circuit explains the common faults of a hydrostatic drive.

<p class="table-caption">Table 15.2-2. Faults of a hydrostatic drive and probable causes. These are typical relations. The manual of the machine states the tests.</p>

| Observation | Probable cause | Reason |
| --- | --- | --- |
| Noise, a jerky drive and little force in both directions | A low charge pressure: a low oil level, a blocked filter or a worn charge pump | The line at low pressure is not filled, and the main pump cavitates |
| Normal in one direction, weak in the other | A high-pressure relief valve or a check valve of one side that does not close | Oil passes from the line at high pressure to the other line in one direction only |
| Normal when cold, slow and weak when hot | Wear of the pump or the motor | The leakage increases as the viscosity of the oil decreases |
| No drive, and the engine does not labor | An open bypass valve | The flow of the pump returns through the valve |
| The machine creeps with the lever in neutral | The linkage of the swashplate is not adjusted to zero | The pump delivers a small flow |

## Worked example: the charge flow, the leakage and the heat

=== "US customary"

    Given: the charge pump has a displacement of 0.13 in³/rev and turns at 3,000 rpm. With the lever at 70%, the main pump delivers 5.55 gpm. On the slope, the leakage is 0.16 gpm. With a blocked wheel, the leakage is 0.30 gpm, the line at high pressure is at 3,000 psi, and the other line is at 100 psi. The motor has 12 in³/rev.

    Find: (a) the flow rate of the charge pump, (b) the wheel speed on the slope, compared with the ideal speed, and (c) the power that becomes heat with the blocked wheel.

    Step 1: Charge flow.

    \[
    Q_c = 0.13\ \frac{\text{in}^3}{\text{rev}} \times 3{,}000\ \frac{\text{rev}}{\text{min}} = 390\ \frac{\text{in}^3}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 1.69\ \text{gpm}
    \]

    Step 2: Flow rate through the motor on the slope, and the wheel speed.

    \[
    Q_m = 5.55 - 0.16 = 5.39\ \text{gpm} \qquad N = \frac{5.39\ \text{gal/min} \times 231\ \text{in}^3/\text{gal}}{12\ \text{in}^3/\text{rev}} = 103.8\ \text{rpm}
    \]

    The ideal speed is \( 5.55 \times 231 / 12 = 106.8 \) rpm. The real speed is 97% of it.

    Step 3: Flow rate over the high-pressure relief valve with the blocked wheel, in volume per second.

    \[
    Q_r = 5.55 - 0.30 = 5.25\ \text{gpm} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 20.2\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 4: Power that becomes heat. The pressure difference across the valve is \( 3{,}000 - 100 = 2{,}900 \) psi.

    \[
    P = 2{,}900\ \frac{\text{lb}}{\text{in}^2} \times 20.2\ \frac{\text{in}^3}{\text{s}} = 58{,}600\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 8.9\ \text{hp}
    \]

    The charge pump delivers 1.69 gpm, approximately ten times the leakage on the slope. The wheel turns at 103.8 rpm on the slope. With the blocked wheel, 8.9 hp becomes heat in the loop.

=== "SI (metric)"

    Given: the charge pump has a displacement of 2.1 cm³/rev and turns at 3,000 rpm. With the lever at 70%, the main pump delivers 21 L/min. On the slope, the leakage is 0.6 L/min. With a blocked wheel, the leakage is 1.2 L/min, the line at high pressure is at 21 MPa, and the other line is at 0.7 MPa. The motor has 200 cm³/rev.

    Find: (a) the flow rate of the charge pump, (b) the wheel speed on the slope, compared with the ideal speed, and (c) the power that becomes heat with the blocked wheel.

    Step 1: Charge flow.

    \[
    Q_c = 2.1\ \frac{\text{cm}^3}{\text{rev}} \times 3{,}000\ \frac{\text{rev}}{\text{min}} = 6{,}300\ \frac{\text{cm}^3}{\text{min}} = 6.3\ \frac{\text{L}}{\text{min}}
    \]

    Step 2: Flow rate through the motor on the slope, and the wheel speed.

    \[
    Q_m = 21 - 0.6 = 20.4\ \frac{\text{L}}{\text{min}} \qquad N = \frac{20{,}400\ \text{cm}^3/\text{min}}{200\ \text{cm}^3/\text{rev}} = 102\ \text{rpm}
    \]

    The ideal speed is \( 21{,}000 / 200 = 105 \) rpm. The real speed is 97% of it.

    Step 3: Flow rate over the high-pressure relief valve with the blocked wheel, in volume per second.

    \[
    Q_r = 21 - 1.2 = 19.8\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.00033\ \frac{\text{m}^3}{\text{s}}
    \]

    Step 4: Power that becomes heat. The pressure difference across the valve is \( 21 - 0.7 = 20.3 \) MPa.

    \[
    P = 20{,}300{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.00033\ \frac{\text{m}^3}{\text{s}} = 6{,}700\ \text{W} = 6.7\ \text{kW}
    \]

    The charge pump delivers 6.3 L/min, approximately ten times the leakage on the slope. The wheel turns at 102 rpm on the slope. With the blocked wheel, 6.7 kW becomes heat in the loop.

The leakage values are the example values of the animation. The leakage of a real drive is read from the data of the manufacturer, and it increases with wear and with the temperature of the oil.

## Back to the mower

The question was how the oil that leaks is replaced, how the drive is protected from an overload, and how the mower can be pushed.

A charge pump takes cool, filtered oil from the small reservoir and supplies it through two check valves to the line at low pressure. It replaces the leakage, keeps this line filled at the charge pressure, and exchanges the hot oil of the loop. This is the reason for the oil level and the filter in the manual.

Two high-pressure relief valves limit the pressure and pass the oil from one line to the other. At the tree stump, one of them opened. The whole power of the drive became heat in the small loop, so the drive was hot after a short time. The valves protect from pressure, not from heat.

The small lever at each drive is the bypass valve. It connects the two lines, so that the motor can turn with the engine stopped. The warning not to tow the mower follows from the charge pump, which does not operate with the engine stopped.

## Check your understanding

Check your understanding 1: Not at zero
{ .q-title }

Why is the line that returns the oil from the motor at the charge pressure, and not at zero?

??? question answer "Answer"
    The main pump takes its oil from this line, not from a reservoir. The charge pump keeps the line filled and above the pressure of the atmosphere through a check valve, so that the main pump does not cavitate.

Check your understanding 2: Reverse
{ .q-title }

The mower changes from forward to reverse. State what changes at the two charge check valves.

??? question answer "Answer"
    The two lines exchange their functions. The line that was at high pressure is now at the charge pressure, and its check valve opens. The check valve of the other line, which is now at high pressure, closes.

Check your understanding 3: To the other line
{ .q-title }

Why do the high-pressure relief valves of a closed circuit pass the oil to the other line, and not to the reservoir?

??? question answer "Answer"
    The oil remains in the loop, and the line at low pressure, from which the pump takes its oil, remains filled. If the valve passed the whole flow of the pump to the reservoir, the small charge pump could not replace it, and the main pump would cavitate.

Check your understanding 4: A blocked filter
{ .q-title }

The filter of the charge circuit is blocked. State the first effect in the circuit, and the effect that the operator observes.

??? question answer "Answer"
    The charge flow decreases, and the charge pressure falls. The line at low pressure is no longer filled, and the main pump cavitates. The operator hears noise, and the drive is jerky and weak in both directions.

## What to remember

- A closed circuit loses oil through leakage, its pump takes oil from the return line, and its oil does not pass through a reservoir. It therefore requires a charge circuit.
- The charge pump supplies cool, filtered oil through two check valves to the line at low pressure.
- The line at low pressure is at the charge pressure. The load determines the difference between the two lines.
- The charge relief valve limits the charge pressure and returns the remainder of the charge flow.
- The oil of the loop is cooled and filtered by exchange: hot oil leaves through the case drains, and the charge pump replaces it.
- Two high-pressure relief valves pass oil from one line to the other. They protect from pressure, not from heat.
- The bypass valve connects the two lines, so that the machine can be pushed slowly for a short distance. It is closed for driving.
- A low charge pressure causes cavitation, noise and a weak drive in both directions.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What is the principal function of the charge pump?**

- It drives the wheel at a low speed
- It replaces the oil that leaks from the loop and keeps the line at low pressure filled
- It cools the engine

Without the charge pump, the loop loses its oil, and the main pump cavitates.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. Which charge check valve is open during forward travel?**

- The valve to the line at low pressure
- The valve to the line at high pressure
- Both valves

The high pressure holds its check valve closed. The other line receives the charge oil.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. The load requires a pressure difference of 1,000 psi (7 MPa), and the charge pressure is 100 psi (0.7 MPa). What is the pressure in the line at high pressure?**

- 900 psi (6.3 MPa)
- 1,000 psi (7 MPa)
- 1,100 psi (7.7 MPa)

The line at low pressure is at the charge pressure, and the load determines the difference.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A wheel is blocked, and a high-pressure relief valve is open. Where does the oil go?**

- To the reservoir
- To the other line of the loop
- To the case drain

The valve is connected between the two lines.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. From what do the high-pressure relief valves not protect the drive?**

- A pressure that is too high
- A burst hose
- Heat

With an open relief valve, the whole power becomes heat in the small volume of the loop.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. A mower has no drive at one wheel, and the engine does not labor. What is checked first?**

- The bypass valve of this drive
- The relief valve setting
- The tire pressure

An open bypass valve returns the flow of the pump without a load.
{: .why }
</div>

## Practice questions

Practice 1: The charge flow
{ .q-title }

=== "US customary"

    A charge pump has a displacement of 0.2 in³/rev and turns at 2,800 rpm. Calculate its flow rate.

    ??? question answer "Answer"
        \( Q = 0.2 \times 2{,}800 = 560 \) in³/min, which is \( 560 / 231 = 2.4 \) gpm.

=== "SI (metric)"

    A charge pump has a displacement of 3.3 cm³/rev and turns at 2,800 rpm. Calculate its flow rate.

    ??? question answer "Answer"
        \( Q = 3.3 \times 2{,}800 = 9{,}240 \) cm³/min, which is 9.2 L/min.

Practice 2: The two pressures
{ .q-title }

=== "US customary"

    The charge pressure of a drive is 150 psi. The motor has 12 in³/rev, and the wheel requires a torque of 3,000 in lb. Calculate the pressures in the two lines.

    ??? question answer "Answer"
        \( \Delta p = 2\pi \times 3{,}000 / 12 = 1{,}570 \) psi. The line at low pressure is at 150 psi, and the line at high pressure is at 1,720 psi.

=== "SI (metric)"

    The charge pressure of a drive is 1 MPa. The motor has 200 cm³/rev, and the wheel requires a torque of 340 N m. Calculate the pressures in the two lines.

    ??? question answer "Answer"
        \( \Delta p = 2\pi \times 340 / 0.0002 = 10{,}680{,}000 \) N/m², which is 10.7 MPa. The line at low pressure is at 1 MPa, and the line at high pressure is at 11.7 MPa.

Practice 3: The heat at the full lever position
{ .q-title }

=== "US customary"

    With the values of the worked example and the lever at 100%, the main pump delivers 7.92 gpm against a blocked wheel. Calculate the power that becomes heat.

    ??? question answer "Answer"
        \( Q_r = 7.92 - 0.30 = 7.62 \) gpm, which is 29.3 in³/s. \( P = 2{,}900 \times 29.3 = 85{,}000 \) in lb/s, which is 12.9 hp.

=== "SI (metric)"

    With the values of the worked example and the lever at 100%, the main pump delivers 30 L/min against a blocked wheel. Calculate the power that becomes heat.

    ??? question answer "Answer"
        \( Q_r = 30 - 1.2 = 28.8 \) L/min, which is 0.00048 m³/s. \( P = 20{,}300{,}000 \times 0.00048 = 9{,}740 \) W, which is 9.7 kW.

Practice 4: Use the animation
{ .q-title }

In the animation, record the leakage and the wheel speed at a lever position of 70% on level ground, on the slope, and with the blocked wheel. Explain the relation between the pressure and the leakage.

??? question answer "Answer"
    In US customary units: 0.08 gpm and 105 rpm, 0.16 gpm and 104 rpm, and 0.30 gpm and 0 rpm. In SI units: 0.3 L/min and 103 rpm, 0.6 L/min and 102 rpm, and 1.2 L/min and 0 rpm. The leakage passes through clearances from the line at high pressure, so it increases with the pressure.

Practice 5: Weak when hot
{ .q-title }

A hydrostatic drive is normal during the first 20 minutes and then becomes slow on slopes. Name the probable cause, and explain it.

??? question answer "Answer"
    Wear of the pump or the motor. The viscosity of the oil decreases as its temperature rises, so more oil passes through the worn clearances. On a slope the pressure is high, the leakage is a large part of the flow rate of the pump, and less oil turns the motor.

Practice 6: The mower is towed
{ .q-title }

State two reasons why a hydrostatic mower is not towed at speed with the engine stopped, also with open bypass valves.

??? question answer "Answer"
    The charge pump does not operate, so the oil that leaks from the loop is not replaced, and the motors turn without a supply of cool oil. The oil that circulates through the small bypass valve at a high flow rate also becomes hot.

## Challenge problem

A zero-turn mower drives normally in forward. In reverse, the right wheel is weak: it stops on a slight slope, although the engine does not labor. The left wheel is normal in both directions. Use the circuit of this lesson to name the components that can cause this fault, to exclude the components that cannot, and to propose an order of tests.

??? question "What a good answer includes"
    - The fault is in the right drive only, and in one direction only. Components that act in both directions are excluded: the charge pump, the filter, the charge relief valve, the bypass valve and general wear of the pump or the motor.
    - In reverse, the other line of the right drive is at high pressure. A component that connects this line to the line at low pressure is the probable cause: the high-pressure relief valve of this line (a low setting, or a valve held open by contamination), or the charge check valve of this line, which does not close.
    - The engine does not labor, which agrees with oil that passes through a valve at a low pressure, and not with a mechanical load.
    - An order of tests: the oil level and the linkage first, because they are simple; then a pressure measurement in the two lines in forward and in reverse, if the drive has test ports; then an exchange of the two relief valves or check valves between the sides, where the design permits it. If the fault changes to the forward direction, the valve is the cause.
    - A statement that the manual of the drive states the test ports and the permitted work, and that many small drives are sealed units.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
