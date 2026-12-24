# Lesson 16.3 Actuators in Parallel and in Series

<p class="lesson-path">Chapter 16. The Spreader Truck: Priority Valves and Flow Dividers | Lesson 16.3 of 3</p>

A manufacturer changes the spreader truck from one spinner to two. Two discs side by side, which turn in opposite directions, give a wider and more uniform band. Each disc has its own motor, and the two motors must turn at the same speed. The spinner section of the spreader valve has only one outlet. The designer must connect two motors to it and has four possibilities: a tee, one motor after the other, a flow divider with a spool, or a gear flow divider.

The question for this lesson: which connection gives two motors the same speed, and what does each connection cost in pressure and in heat?

After this lesson, you will be able to:

- State the rules for the flow rate and the pressure of actuators in parallel and in series.
- Calculate the speeds of two motors and the pressure at the pump for a connection in series.
- Determine whether two loads in series exceed the relief valve setting.
- Calculate the pressure at the pump and the heat for a flow divider with a spool and for a gear flow divider.
- Compare the power from the pump, the power to the loads and the heat for the four connections.
- Select a connection for two actuators that must move together.

The lesson builds on earlier lessons: the hydraulic power \( P = p \times Q \) (Lesson 5.4); a relief valve limits the pressure (Lesson 8.2); the speed and the pressure of a motor, \( N = Q / V_d \) and \( \Delta p = 2\pi \times T / V_d \) (Lesson 13.1); the case drain of a motor (Lesson 13.2); two motors on a tee (Lesson 16.1); and the two flow dividers (Lesson 16.2).

## Operate the four connections

The animation shows one pump with its relief valve and two equal motors. Each motor turns a disc that shows its speed. The load of each motor is given as the pressure difference that its torque requires.

<iframe class="interactive" src="interactive/parallel-series.html" title="Two motors on one pump, four connections: a selection between parallel, series, a flow divider with a spool and a gear flow divider, and sliders for the loads of motor A and motor B. The circuit shows the pump, the relief valve, the connection and the two motors, each with a disc that turns at the speed of the motor. A table states the two motor speeds, the pressure at the pump, the power from the pump, the power to the two loads and the power that becomes heat"></iframe>

[Open the animation in a new tab](interactive/parallel-series.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Parallel**. Read the two speeds and the pressure at the pump. Then make the two loads equal, and change one load by one step.
3. Select **Reset**, and then select **Series**. Record the two speeds, the pressure at the pump and the pressure between the two motors.
4. In series, increase both loads in steps. Find the condition at which the relief valve opens.
5. Select **Reset**, and then select **Spool divider**. Record the two speeds, the pressure at the pump and the three values of the power.
6. Select **Gear divider**. Record the same values, and compare them with step 5.
7. With the gear divider, set the load of motor B to zero. Compare the pressure at the pump with the load of motor A.

## Actuators in parallel

Two actuators are **in parallel** when the flow of the pump divides, a part passes through each actuator, and the two parts return separately. The tee of Lesson 16.1 is a parallel connection.

- The flow rates add: \( Q = Q_A + Q_B \).
- The pressure is common: both inlets have the pressure of the pump line.

Nothing in a tee determines the division of the flow rate. The loads determine it. The pressure increases only to the value that the smaller load requires, and that actuator takes the flow. With two exactly equal loads, the two motors share the flow rate, but the smallest difference ends this balance.

A parallel connection is correct where each actuator has its own valve that determines its flow rate. The sections of a tractor DCV (SCV) and the two sections of the spreader valve are examples. Without such a valve, a parallel connection gives no control of the speeds.

## Actuators in series

Two actuators are **in series** when the whole flow passes through the first actuator and then through the second.

- The flow rate is common: \( Q_A = Q_B = Q \).
- The pressure differences add: \( p = \Delta p_A + \Delta p_B \).

Each motor turns at \( N = Q / V_d \) with the whole flow rate of the pump. Two equal motors therefore turn at the same speed with every combination of loads. Two motors with different displacements turn at speeds in the inverse ratio of their displacements. No valve is required.

The cost is pressure. Motor B requires its pressure difference above the pressure of the reservoir. Motor A requires its own pressure difference above the pressure at its outlet, which is the inlet pressure of motor B. The pump must produce the sum. If the sum is above the relief valve setting, the relief valve opens, and both motors stop, although neither load alone is too large.

Three points apply to real motors in series.

- The outlet of the first motor is under pressure. This pressure acts inside the motor housing on the shaft seal. The first motor therefore requires a case drain line to the reservoir, or a shaft seal for a high pressure (Lesson 13.2).
- The oil that leaks from the first motor through its case drain does not reach the second motor. The second motor is slower by a small amount.
- A load that stops one motor stops the flow, and therefore the other motor also.

On many spreaders with two spinners, the two spinner motors are in series.

## A flow divider: parallel with a forced division

A flow divider makes a parallel connection usable. It forces one half of the flow rate to each motor (Lesson 16.2). Each motor of two equal motors then turns at \( N = Q / (2 \times V_d) \), which is one half of the speed in series with the same pump.

The two flow dividers differ in the pressure at the pump.

- With a spool, the pump produces the pressure of the larger load: \( p = \text{the larger of}\ \Delta p_A\ \text{and}\ \Delta p_B \). The spool throttles the flow to the motor with the smaller load, and the heat is \( P_\text{heat} = (Q / 2) \times (\Delta p_\text{larger} - \Delta p_\text{smaller}) \).
- With two gear sections, the pump produces the mean: \( p = (\Delta p_A + \Delta p_B) / 2 \). Without losses, no power becomes heat.

## The four connections compared

<p class="table-caption">Table 16.3-1. Two equal motors on one pump of 10 gpm (40 L/min), with loads that require 1,200 psi (8 MPa) at motor A and 600 psi (4 MPa) at motor B. Ideal values from the animation.</p>

| | Parallel (tee) | Series | Flow divider with a spool | Gear flow divider |
| --- | --- | --- | --- | --- |
| Speed of motor A | 0 | 385 rpm (400 rpm) | 193 rpm (200 rpm) | 193 rpm (200 rpm) |
| Speed of motor B | 385 rpm (400 rpm) | 385 rpm (400 rpm) | 193 rpm (200 rpm) | 193 rpm (200 rpm) |
| Pressure at the pump | 600 psi (4 MPa) | 1,800 psi (12 MPa) | 1,200 psi (8 MPa) | 900 psi (6 MPa) |
| Rule for the pressure | The smaller load | The sum | The larger load | The mean |
| Power that becomes heat | None, but one motor does not turn | None | 1.75 hp (1.3 kW) | None |

The power is a check for every circuit. The power from the pump is \( p \times Q \) at the pump. The power to a load is \( \Delta p \times Q \) at its motor. The difference is the heat. In series and with the gear flow divider, the power from the pump is equal to the sum of the power of the two loads. With the spool, the pump delivers more than the loads receive.

Series gives twice the speed of the dividers with the same pump, at twice the mean pressure. For the same motor speed, a connection in series requires one half of the flow rate and twice the pressure of a connection with a gear flow divider. The power is the same.

The same rules apply to cylinders. Two cylinders on a tee do not extend together: the cylinder with the smaller load extends first. A flow divider and combiner makes them extend and retract together.

## Worked example: two spinner motors

=== "US customary"

    Given: a pump delivers 10 gpm to two equal motors of 6 in³/rev. The load of motor A requires 1,200 psi, and the load of motor B requires 600 psi. The relief valve setting is 2,500 psi.

    Find: the motor speeds, the pressure at the pump, the power from the pump and the heat, (a) in series, (b) with a flow divider with a spool and (c) with a gear flow divider.

    Step 1: Flow rate of the pump.

    \[
    Q = 10\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} = 2{,}310\ \frac{\text{in}^3}{\text{min}} = 38.5\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 2: Series. Each motor receives the whole flow rate.

    \[
    N = \frac{2{,}310\ \text{in}^3/\text{min}}{6\ \text{in}^3/\text{rev}} = 385\ \frac{\text{rev}}{\text{min}} \qquad p = 1{,}200 + 600 = 1{,}800\ \text{psi}
    \]

    This is below the relief valve setting of 2,500 psi, so the relief valve remains closed.

    \[
    P = 1{,}800\ \frac{\text{lb}}{\text{in}^2} \times 38.5\ \frac{\text{in}^3}{\text{s}} = 69{,}300\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 10.5\ \text{hp}
    \]

    Step 3: Flow divider with a spool. Each motor receives one half, 19.25 in³/s.

    \[
    N = \frac{1{,}155\ \text{in}^3/\text{min}}{6\ \text{in}^3/\text{rev}} = 192.5\ \frac{\text{rev}}{\text{min}} \qquad p = 1{,}200\ \text{psi}
    \]

    \[
    P = 1{,}200\ \frac{\text{lb}}{\text{in}^2} \times 38.5\ \frac{\text{in}^3}{\text{s}} = 46{,}200\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 7.0\ \text{hp}
    \]

    \[
    P_\text{heat} = 19.25\ \frac{\text{in}^3}{\text{s}} \times (1{,}200 - 600)\ \frac{\text{lb}}{\text{in}^2} = 11{,}550\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 1.75\ \text{hp}
    \]

    Step 4: Gear flow divider. The speeds are the same as in step 3.

    \[
    p = \frac{1{,}200 + 600}{2} = 900\ \text{psi} \qquad P = 900\ \frac{\text{lb}}{\text{in}^2} \times 38.5\ \frac{\text{in}^3}{\text{s}} = 34{,}650\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 5.25\ \text{hp}
    \]

    Step 5: Check with the power of the two loads at one half of the flow rate each.

    \[
    P_\text{loads} = 19.25 \times 1{,}200 + 19.25 \times 600 = 34{,}650\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 5.25\ \text{hp}
    \]

    In series, both motors turn at 385 rpm, and the pump delivers 10.5 hp at 1,800 psi. With either flow divider, both motors turn at 192.5 rpm, and the loads receive 5.25 hp. The pump delivers 7.0 hp at 1,200 psi with the spool, of which 1.75 hp becomes heat, and 5.25 hp at 900 psi with the gear sections.

=== "SI (metric)"

    Given: a pump delivers 40 L/min to two equal motors of 100 cm³/rev. The load of motor A requires 8 MPa, and the load of motor B requires 4 MPa. The relief valve setting is 17 MPa.

    Find: the motor speeds, the pressure at the pump, the power from the pump and the heat, (a) in series, (b) with a flow divider with a spool and (c) with a gear flow divider.

    Step 1: Flow rate of the pump.

    \[
    Q = 40\ \frac{\text{L}}{\text{min}} = 40{,}000\ \frac{\text{cm}^3}{\text{min}} \qquad Q = 40\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000667\ \frac{\text{m}^3}{\text{s}}
    \]

    Step 2: Series. Each motor receives the whole flow rate.

    \[
    N = \frac{40{,}000\ \text{cm}^3/\text{min}}{100\ \text{cm}^3/\text{rev}} = 400\ \frac{\text{rev}}{\text{min}} \qquad p = 8 + 4 = 12\ \text{MPa}
    \]

    This is below the relief valve setting of 17 MPa, so the relief valve remains closed.

    \[
    P = 12{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 8{,}000\ \text{W} = 8.0\ \text{kW}
    \]

    Step 3: Flow divider with a spool. Each motor receives one half, 0.000333 m³/s.

    \[
    N = \frac{20{,}000\ \text{cm}^3/\text{min}}{100\ \text{cm}^3/\text{rev}} = 200\ \frac{\text{rev}}{\text{min}} \qquad p = 8\ \text{MPa}
    \]

    \[
    P = 8{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 5{,}330\ \text{W} = 5.3\ \text{kW}
    \]

    \[
    P_\text{heat} = 0.000333\ \frac{\text{m}^3}{\text{s}} \times (8{,}000{,}000 - 4{,}000{,}000)\ \frac{\text{N}}{\text{m}^2} = 1{,}330\ \text{W} = 1.3\ \text{kW}
    \]

    Step 4: Gear flow divider. The speeds are the same as in step 3.

    \[
    p = \frac{8 + 4}{2} = 6\ \text{MPa} \qquad P = 6{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 4{,}000\ \text{W} = 4.0\ \text{kW}
    \]

    Step 5: Check with the power of the two loads at one half of the flow rate each.

    \[
    P_\text{loads} = 0.000333 \times 8{,}000{,}000 + 0.000333 \times 4{,}000{,}000 = 4{,}000\ \text{W} = 4.0\ \text{kW}
    \]

    In series, both motors turn at 400 rpm, and the pump delivers 8.0 kW at 12 MPa. With either flow divider, both motors turn at 200 rpm, and the loads receive 4.0 kW. The pump delivers 5.3 kW at 8 MPa with the spool, of which 1.3 kW becomes heat, and 4.0 kW at 6 MPa with the gear sections.

These are ideal values. Real motors and a real gear flow divider have leakage and friction, so the real speeds are somewhat lower, the real pressures are somewhat higher, and every connection produces some heat.

## Back to the spreader truck

The question was which connection gives two motors the same speed, and what each connection costs in pressure and in heat.

A tee gives no control: the motor with the smaller load takes the flow. A connection in series gives two equal motors the same speed without any valve. Its cost is pressure, because the pump must produce the sum of the two load pressures, and the first motor requires a case drain. A flow divider gives each motor one half of the flow rate. With a spool, the pump produces the pressure of the larger load, and the difference becomes heat. With gear sections, the pump produces the mean pressure, and little power becomes heat.

For the two spinner motors, the loads are small and nearly equal, and the sum of the two pressures is far below the relief valve setting. The designer connects them in series to the one outlet of the spinner section.

## Check your understanding

Check your understanding 1: Two rules
{ .q-title }

State what is common and what adds, for actuators in parallel and for actuators in series.

??? question answer "Answer"
    In parallel, the pressure is common, and the flow rates add. In series, the flow rate is common, and the pressure differences add.

Check your understanding 2: Neither load is too large
{ .q-title }

Two motors in series have loads that require 1,500 psi (10 MPa) each. The relief valve setting is 2,500 psi (17 MPa). A student states that both motors turn, because each load is below the setting. Correct the statement.

??? question answer "Answer"
    In series, the pump must produce the sum, 3,000 psi (20 MPa). This is above the relief valve setting. The relief valve opens, and both motors stop.

Check your understanding 3: The slower motor
{ .q-title }

Two equal motors in series are measured with a tachometer. The second motor is 2% slower than the first. Give the probable reason.

??? question answer "Answer"
    The first motor has a case drain. The oil that leaks into its housing returns to the reservoir through the drain line and does not reach the second motor.

Check your understanding 4: Half the pump
{ .q-title }

With the same pump and the same motors, the speed with a flow divider is one half of the speed in series. Does the connection in series therefore deliver more power without a cost?

??? question answer "Answer"
    No. In series, each motor receives the whole flow rate, but the pump must produce the sum of the two pressures. The power from the pump is twice as large. The engine must supply this power, and the pump, the lines and the first motor must be rated for the higher pressure.

## What to remember

- In parallel, the pressure is common and the flow rates add. The actuator with the smaller load moves first.
- In series, the flow rate is common and the pressure differences add. Two equal motors turn at the same speed.
- In series, the sum of the load pressures must remain below the relief valve setting, and the first motor requires a case drain.
- A flow divider with a spool requires the pressure of the larger load at the pump. The difference to the smaller load becomes heat.
- A gear flow divider requires the mean of the two load pressures at the pump.
- The power from the pump minus the power to the loads is the heat.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Two motors are in series. What is the same for both?**

- The pressure difference
- The flow rate
- The torque

The whole flow passes through the first motor and then through the second.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Two motors in series require 900 psi (6 MPa) and 700 psi (5 MPa). What is the pressure at the pump?**

- 700 psi (5 MPa)
- 900 psi (6 MPa)
- 1,600 psi (11 MPa)

The pressure differences add.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. Two motors are in parallel on a tee, with unequal loads. Which motor turns?**

- The motor with the smaller load
- The motor with the larger load
- Both, at one half of the speed

The pressure increases only to the value that the smaller load requires.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Why does the first of two motors in series require a case drain?**

- It turns faster than the second motor
- Its outlet is under pressure, which acts on its shaft seal
- It receives more flow than the second motor

The outlet of the first motor has the inlet pressure of the second motor.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. A gear flow divider supplies two motors with loads of 1,200 psi (8 MPa) and 600 psi (4 MPa). What is the pressure at the pump, without losses?**

- 900 psi (6 MPa)
- 1,200 psi (8 MPa)
- 1,800 psi (12 MPa)

It is the mean of the two load pressures.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. With which connection does power become heat in the ideal case, with unequal loads?**

- Series
- Gear flow divider
- Flow divider with a spool

The spool throttles the flow to the motor with the smaller load.
{: .why }
</div>

## Practice questions

Practice 1: Two motors in series
{ .q-title }

=== "US customary"

    A pump delivers 12 gpm to two equal motors of 8 in³/rev in series. The loads require 900 psi and 700 psi. Calculate the speed of the motors and the pressure at the pump.

    ??? question answer "Answer"
        \( Q = 12 \times 231 = 2{,}772 \) in³/min. \( N = 2{,}772 / 8 = 346.5 \) rpm for both motors. \( p = 900 + 700 = 1{,}600 \) psi.

=== "SI (metric)"

    A pump delivers 48 L/min to two equal motors of 125 cm³/rev in series. The loads require 6 MPa and 5 MPa. Calculate the speed of the motors and the pressure at the pump.

    ??? question answer "Answer"
        \( N = 48{,}000 / 125 = 384 \) rpm for both motors. \( p = 6 + 5 = 11 \) MPa.

Practice 2: Unequal motors in series
{ .q-title }

=== "US customary"

    A pump delivers 10 gpm to two motors in series. Motor A has 6 in³/rev, and motor B has 3 in³/rev. Calculate the two speeds.

    ??? question answer "Answer"
        \( Q = 2{,}310 \) in³/min. \( N_A = 2{,}310 / 6 = 385 \) rpm. \( N_B = 2{,}310 / 3 = 770 \) rpm.

=== "SI (metric)"

    A pump delivers 40 L/min to two motors in series. Motor A has 100 cm³/rev, and motor B has 50 cm³/rev. Calculate the two speeds.

    ??? question answer "Answer"
        \( N_A = 40{,}000 / 100 = 400 \) rpm. \( N_B = 40{,}000 / 50 = 800 \) rpm.

Practice 3: The limit in series
{ .q-title }

=== "US customary"

    The relief valve setting is 2,500 psi. The load of motor A requires 1,400 psi. Calculate the largest pressure difference that the load of motor B can require in series.

    ??? question answer "Answer"
        \( 2{,}500 - 1{,}400 = 1{,}100 \) psi.

=== "SI (metric)"

    The relief valve setting is 17 MPa. The load of motor A requires 9 MPa. Calculate the largest pressure difference that the load of motor B can require in series.

    ??? question answer "Answer"
        \( 17 - 9 = 8 \) MPa.

Practice 4: The heat of a spool
{ .q-title }

=== "US customary"

    A flow divider with a spool divides 12 gpm into two equal parts. The loads require 1,500 psi and 500 psi. Calculate the pressure at the pump and the heat.

    ??? question answer "Answer"
        The pressure at the pump is 1,500 psi. One half is 6 gpm, which is 23.1 in³/s. \( P = 23.1 \times 1{,}000 = 23{,}100 \) in lb/s, which is 3.5 hp.

=== "SI (metric)"

    A flow divider with a spool divides 48 L/min into two equal parts. The loads require 10 MPa and 4 MPa. Calculate the pressure at the pump and the heat.

    ??? question answer "Answer"
        The pressure at the pump is 10 MPa. One half is 24 L/min, which is 0.0004 m³/s. \( P = 0.0004 \times 6{,}000{,}000 = 2{,}400 \) W, which is 2.4 kW.

Practice 5: The same loads on gear sections
{ .q-title }

=== "US customary"

    A gear flow divider with two equal sections replaces the divider of Practice 4. Calculate the pressure at the pump, and the power that the pump no longer delivers.

    ??? question answer "Answer"
        \( p = (1{,}500 + 500) / 2 = 1{,}000 \) psi. The pressure at the pump is 500 psi lower at 46.2 in³/s, so the pump delivers \( 46.2 \times 500 = 23{,}100 \) in lb/s less, which is 3.5 hp. This is the heat of Practice 4.

=== "SI (metric)"

    A gear flow divider with two equal sections replaces the divider of Practice 4. Calculate the pressure at the pump, and the power that the pump no longer delivers.

    ??? question answer "Answer"
        \( p = (10 + 4) / 2 = 7 \) MPa. The pressure at the pump is 3 MPa lower at 0.0008 m³/s, so the pump delivers \( 0.0008 \times 3{,}000{,}000 = 2{,}400 \) W less, which is 2.4 kW. This is the heat of Practice 4.

Practice 6: A stopped motor
{ .q-title }

A load stops motor B completely. State what happens to motor A in parallel on a tee, in series, and with a gear flow divider.

??? question answer "Answer"
    On a tee, motor A takes the whole flow rate and turns at twice the speed of an equal division. In series, the flow stops, so motor A stops, and the relief valve opens. With a gear flow divider, the stopped section stops the shaft, so motor A stops, until a relief valve at the outlet of section B opens.

## Challenge problem

The spreader truck receives two spinners. Each spinner motor has 1.5 in³/rev (25 cm³/rev), must turn at 770 rpm (800 rpm) and requires 500 psi (3.5 MPa) at this speed. The spinner section of the spreader valve can be set to 8 gpm (32 L/min) at most. Compare a connection in series with a gear flow divider. For each, determine the flow rate that the section must deliver and the pressure at its outlet. Then determine the pressure for each connection if one spinner requires 700 psi (5 MPa) and the other 500 psi (3.5 MPa). Select a connection, and state what it requires.

??? question "What a good answer includes"
    - The flow rate of one motor: \( 770 \times 1.5 = 1{,}155 \) in³/min, which is 5 gpm (\( 800 \times 25 = 20{,}000 \) cm³/min, which is 20 L/min).
    - Series: the section delivers 5 gpm (20 L/min) at \( 500 + 500 = 1{,}000 \) psi (7 MPa).
    - Gear flow divider: the section delivers 10 gpm (40 L/min) at 500 psi (3.5 MPa). This is above the largest setting of the section, so this connection is not possible with this valve.
    - A statement that the power is the same in both cases: one half of the flow rate at twice the pressure.
    - With unequal loads: 1,200 psi (8.5 MPa) in series, and the mean, 600 psi (4.25 MPa), with the gear flow divider.
    - The selection of the connection in series, because the flow rate is within the range of the valve, the two speeds are equal without an additional component, and the pressure is far below the relief valve setting.
    - Its requirements: a case drain or a shaft seal for a high pressure at the first motor, lines for the higher pressure, and the knowledge that a spinner that is blocked stops both.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
*[SCV]: selective control valve
