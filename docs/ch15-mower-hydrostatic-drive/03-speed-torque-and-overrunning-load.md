# Lesson 15.3 Speed, Torque and a Load That Overruns

<p class="lesson-path">Chapter 15. The Zero-Turn Mower: Hydrostatic Drives | Lesson 15.3 of 3</p>

The zero-turn mower climbs a slope of 15 degrees. With the levers at the same position as on level ground, it is slightly slower, and with the levers fully forward, the engine labors. Then the mower descends the same slope. It has no brake pedal, but it does not become faster: the speed still follows the levers, and the sound of the engine rises.

The question for this lesson: what determines the pressure, the power and the real speed of a hydrostatic drive under load, and what holds the mower on a descent?

After this lesson, you will be able to:

- Calculate the force and the torque at the drive wheels on a slope.
- Calculate the pressure, the real speed, the power and the overall efficiency of a hydrostatic drive.
- Explain why a drive cannot supply its largest force and its highest speed at the same time.
- Describe a load that overruns: the exchange of the functions of the pump and the motor, and of the two lines.
- State the limits of the braking by the engine.
- State the rules for the operation of a machine with a hydrostatic drive on a slope.

The lesson builds on earlier lessons: hydraulic power, \( P = p \times Q \) (Lesson 5.4); an overrunning load and the counterbalance valve (Lesson 8.3); the efficiencies of a motor (Lesson 13.3); the ideal speed of the hydrostatic drive (Lesson 15.1); and the charge pressure and the leakage of the closed circuit (Lesson 15.2).

## Drive up and down a slope

The animation shows the mower on a slope and one of its two drive circuits, with a bar for the power of the engine. The two parts move together.

<iframe class="interactive" src="interactive/drive-on-slope.html" title="A hydrostatic drive on a slope: a slider for the slope from 20 degrees downhill to 20 degrees uphill, and a slider for the position of both levers. Left: the mower from the side on the slope, with an arrow for the force of the ground on the drive wheels. Right: one closed circuit with the engine, the pump, the lines A and B and the motor, the direction of the power, and a bar of the power that the engine delivers or absorbs with its two limits. A table states the speed, the two pressures, the force, the power at the wheels, the power of the engine and the overall efficiency"></iframe>

[Open the animation in a new tab](interactive/drive-on-slope.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. On level ground with the start value of the levers, record the speed, the pressure in line A, the power at the wheels, the power of the engine and the overall efficiency.
3. Increase the slope to 15 degrees uphill. Record the same values. State which values have changed considerably and which have changed little.
4. Move the levers to 100% on the steepest uphill slope. Read the message, and find the lever position at which the power of the engine is at its limit.
5. On level ground, reduce the levers to 10%. Read the overall efficiency, and compare it with step 2.
6. Move the slope slowly from zero to 10 degrees downhill. Find the slope at which the higher pressure changes from line A to line B.
7. At 15 degrees downhill, change the lever position. State what determines the speed, and read the power that the engine absorbs.
8. Move the levers to 100% on the steepest downhill slope. Read the message.

## The force and the torque at the wheels

At constant speed, the drive wheels supply the force that the travel requires. On a slope with the angle \( \theta \), this is the rolling resistance and the component of the weight along the slope:

\[
F = W \times \left( c_r \times \cos\theta + \sin\theta \right)
\]

where \( W \) is the weight of the mower and \( c_r \) is the coefficient of rolling resistance, approximately 0.08 on short grass. On a descent, \( \theta \) is negative. The two wheels share the force, so the torque of one wheel with the radius \( r \) is

\[
T = \frac{F \times r}{2}
\]

On a slope of 15 degrees, the force is approximately four times the force on level ground. The slope, not the speed, determines the load of the drive.

## The pressure, the speed and the power

The pressure: the motor converts a pressure difference into the torque of the wheel. With the mechanical efficiency of the motor (Lesson 13.3):

\[
\Delta p = \frac{2\pi \times T}{\eta_m \times V_m} \qquad p_\text{high} = p_\text{charge} + \Delta p
\]

The speed: the pump delivers the flow rate \( Q_p = V_p \times N_p \). A part of it leaks from the line at high pressure in the pump and in the motor. The motor turns with the remainder:

\[
N_m = \frac{Q_p - Q_\text{leak}}{V_m}
\]

The leakage increases with the pressure. For this reason the mower is slightly slower on the slope at the same lever position, and a worn drive is considerably slower.

The power: the power at the wheels is the force multiplied by the ground speed. The power that the engine supplies to one pump is the hydraulic power of the pump divided by its mechanical efficiency, and the charge pump takes a small additional power.

\[
P_\text{wheels} = F \times v \qquad P_\text{engine} = 2 \times \frac{\Delta p \times Q_p}{\eta_{m,p}} + P_\text{charge}
\]

The efficiency: the overall efficiency of the drive is the power at the wheels divided by the power from the engine. It is the product of the volumetric and the mechanical efficiencies of the pump and of the motor. For a hydrostatic drive at its rated conditions, it is typically 70% to 85%. A gearbox reaches 95% or more. The lower efficiency is the price of a ratio without steps.

The efficiency is not constant. At a low lever position, the flow rate of the pump is small, and the leakage and the power of the charge pump are a larger part of it. In the animation, the efficiency on level ground falls from 77% at a lever position of 70% to 47% at 10%.

## The limit of the engine

A drive has two limits.

- The pressure limit: the largest force follows from the setting of the high-pressure relief valves and the displacement of the motors. It does not depend on the speed.
- The power limit: the engine supplies a limited power. The power at the wheels is the force multiplied by the speed, so at a higher speed a smaller force is available:

\[
F_\text{max} = \frac{\eta \times P_\text{engine}}{v}
\]

<p class="table-caption">Table 15.3-1. The largest force of the two drive wheels of the mower in the animation, with 12 hp (9 kW) from the engine and an overall efficiency of 80%. Ideal example values.</p>

| Ground speed | Largest force | Limit |
| --- | --- | --- |
| 3 mph (5 km/h) | 1,020 lb (4,760 N) | Pressure: the setting of the high-pressure relief valves |
| 6 mph (10 km/h) | 600 lb (2,590 N) | Power of the engine |
| 9 mph (14 km/h) | 400 lb (1,850 N) | Power of the engine |

The largest pressure and the largest flow rate of a drive do not occur together. Their product, which is named the corner power, is larger than the power of the engine. The designer selects the engine for the work of the machine, and the drive converts this power into a large force at a low speed or a small force at a high speed.

The operator of a hydrostatic machine has the function of a gear selector. When the engine labors on a slope, the levers are moved toward neutral. The pump then has a smaller displacement, the same pressure requires less torque from the engine, and the mower climbs at a lower speed. On slippery grass, a third limit applies before the other two: the grip of the tires.

## A load that overruns

On a descent, the component of the weight along the slope acts in the direction of the travel. When it exceeds the rolling resistance, the mower is pushed: the load overruns (Lesson 8.3). With a rolling resistance of 8%, this occurs on slopes steeper than approximately 5 degrees.

The closed circuit responds without a valve.

1. The wheel now turns the motor. The motor acts as a pump and delivers oil into its outlet line. This is line B, the return line of level travel.
2. The main pump can accept only its own flow rate, which the swashplate determines. The pressure in line B rises to the value that holds the mower back.
3. The oil at pressure in line B drives the main pump, which acts as a motor and turns the engine.
4. The engine does not deliver power. It absorbs power by its friction and its compression, as the engine of a vehicle that descends in a low gear. Its speed rises slightly.

The functions of the two machines and of the two lines are exchanged, and the direction of the oil is not. The lever position still determines the speed. The mower is slightly faster than the ideal value, because the leakage now passes around the pump.

<p class="table-caption">Table 15.3-2. A load that opposes the motion and a load that overruns, in a closed circuit.</p>

| Property | The wheels drive the mower | The mower drives the wheels |
| --- | --- | --- |
| Line at the higher pressure | The line from the pump to the motor | The line from the motor to the pump |
| Motor | Acts as a motor | Acts as a pump |
| Main pump | Acts as a pump | Acts as a motor |
| Engine | Delivers power | Absorbs power |
| Real speed, compared with the ideal speed | Slightly lower | Slightly higher |
| Charge check valve that is open | To the return line | To the line from the pump |

An open circuit requires a counterbalance valve to hold a load that overruns, and this valve converts the power into heat (Lesson 8.3). The closed circuit returns the power to the engine. This is a second advantage of the hydrostatic drive.

## The limits of the braking

The braking by the engine has limits, and each of them is a hazard on a slope.

- The power that the engine absorbs: it is considerably smaller than the power that the engine delivers. If the power from the wheels exceeds it, the mower drives the engine above its permitted speed, and the mower becomes faster. The operator descends at a low lever position: the same force at a lower speed is less power.
- The pressure: the high-pressure relief valve of line B limits the braking force. If it opens, oil passes from line B to line A, and the mower becomes faster.
- The grip of the tires: the whole braking force acts at the two drive wheels. If they slide on wet grass, the mower has no brake and, because it steers with the same wheels, no steering.
- A stopped engine: without the engine, the charge pump does not operate, and the oil that leaks from the loop is not replaced. The mower creeps down the slope. The parking brake holds it.

!!! warning "Safety: slopes"
    The manual of a zero-turn mower states the steepest slope on which it may be operated, often 15 degrees. The limit follows from the grip of the drive wheels, which supply the drive, the braking and the steering, and from the risk that the mower overturns. A descent is made slowly, with the levers near neutral, and never in neutral with the bypass valves open.

## Worked example: a slope of 15 degrees

=== "US customary"

    Given: the mower weighs 1,400 lb, and the rolling resistance is 8%. The drive wheels have a radius of 10 in. Each motor has 12 in³/rev, and each pump delivers 5.55 gpm at a lever position of 70%. The mechanical efficiency of each pump and each motor is 92%. The charge pressure is 100 psi, the leakage of one drive at this pressure is 0.17 gpm, and the charge pumps take 0.2 hp.

    Find, for a climb of 15 degrees: (a) the force and the torque, (b) the pressure, (c) the speed, and (d) the power and the overall efficiency.

    Step 1: Force of the two wheels and torque of one wheel.

    \[
    F = 1{,}400\ \text{lb} \times \left( 0.08 \times \cos 15^\circ + \sin 15^\circ \right) = 1{,}400\ \text{lb} \times 0.336 = 470\ \text{lb}
    \]

    \[
    T = \frac{470\ \text{lb} \times 10\ \text{in}}{2} = 2{,}350\ \text{in} \cdot \text{lb}
    \]

    Step 2: Pressure.

    \[
    \Delta p = \frac{2\pi \times 2{,}350\ \text{in} \cdot \text{lb}}{0.92 \times 12\ \text{in}^3} = 1{,}340\ \text{psi} \qquad p_\text{high} = 100 + 1{,}340 = 1{,}440\ \text{psi}
    \]

    Step 3: Speed of the wheel and ground speed.

    \[
    N_m = \frac{(5.55 - 0.17)\ \text{gal/min} \times 231\ \text{in}^3/\text{gal}}{12\ \text{in}^3/\text{rev}} = 103.6\ \text{rpm}
    \]

    \[
    v = 2\pi \times 10\ \text{in} \times 103.6\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{min}}{60\ \text{s}} = 108.5\ \frac{\text{in}}{\text{s}} = 6.2\ \text{mph}
    \]

    Step 4: Power at the wheels.

    \[
    P_\text{wheels} = 470\ \text{lb} \times 108.5\ \frac{\text{in}}{\text{s}} = 51{,}000\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 7.7\ \text{hp}
    \]

    Step 5: Power of the engine. The flow rate of one pump is \( 5.55 \times 231 / 60 = 21.4 \) in³/s.

    \[
    P_\text{engine} = 2 \times \frac{1{,}340\ \text{lb/in}^2 \times 21.4\ \text{in}^3/\text{s}}{0.92} = 62{,}300\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 9.4\ \text{hp} \qquad 9.4 + 0.2 = 9.6\ \text{hp}
    \]

    Step 6: Overall efficiency.

    \[
    \eta = \frac{7.7\ \text{hp}}{9.6\ \text{hp}} = 0.80
    \]

    On the slope, the pressure is 1,440 psi and the speed is 6.2 mph. The engine supplies 9.6 hp, and 7.7 hp reaches the wheels.

=== "SI (metric)"

    Given: the mower weighs 6,400 N, and the rolling resistance is 8%. The drive wheels have a radius of 0.25 m. Each motor has 200 cm³/rev, and each pump delivers 21 L/min at a lever position of 70%. The mechanical efficiency of each pump and each motor is 92%. The charge pressure is 0.7 MPa, the leakage of one drive at this pressure is 0.67 L/min, and the charge pumps take 0.15 kW.

    Find, for a climb of 15 degrees: (a) the force and the torque, (b) the pressure, (c) the speed, and (d) the power and the overall efficiency.

    Step 1: Force of the two wheels and torque of one wheel.

    \[
    F = 6{,}400\ \text{N} \times \left( 0.08 \times \cos 15^\circ + \sin 15^\circ \right) = 6{,}400\ \text{N} \times 0.336 = 2{,}150\ \text{N}
    \]

    \[
    T = \frac{2{,}150\ \text{N} \times 0.25\ \text{m}}{2} = 269\ \text{N} \cdot \text{m}
    \]

    Step 2: Pressure.

    \[
    \Delta p = \frac{2\pi \times 269\ \text{N} \cdot \text{m}}{0.92 \times 0.0002\ \text{m}^3} = 9{,}190{,}000\ \frac{\text{N}}{\text{m}^2} = 9.2\ \text{MPa} \qquad p_\text{high} = 0.7 + 9.2 = 9.9\ \text{MPa}
    \]

    Step 3: Speed of the wheel and ground speed.

    \[
    N_m = \frac{(21 - 0.67)\ \text{L/min} \times 1{,}000\ \text{cm}^3/\text{L}}{200\ \text{cm}^3/\text{rev}} = 101.7\ \text{rpm}
    \]

    \[
    v = 2\pi \times 0.25\ \text{m} \times 101.7\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{min}}{60\ \text{s}} = 2.66\ \frac{\text{m}}{\text{s}} = 9.6\ \frac{\text{km}}{\text{h}}
    \]

    Step 4: Power at the wheels.

    \[
    P_\text{wheels} = 2{,}150\ \text{N} \times 2.66\ \frac{\text{m}}{\text{s}} = 5{,}720\ \text{W} = 5.7\ \text{kW}
    \]

    Step 5: Power of the engine. The flow rate of one pump is \( 21 / 60{,}000 = 0.00035 \) m³/s.

    \[
    P_\text{engine} = 2 \times \frac{9{,}190{,}000\ \text{N/m}^2 \times 0.00035\ \text{m}^3/\text{s}}{0.92} = 6{,}990\ \text{W} \qquad 6.99 + 0.15 = 7.1\ \text{kW}
    \]

    Step 6: Overall efficiency.

    \[
    \eta = \frac{5.7\ \text{kW}}{7.1\ \text{kW}} = 0.80
    \]

    On the slope, the pressure is 9.9 MPa and the speed is 9.6 km/h. The engine supplies 7.1 kW, and 5.7 kW reaches the wheels.

These are the example values of the animation. The efficiencies and the leakage of a real drive are read from the data of the manufacturer for the speed and the pressure of the application.

## Back to the mower

The question was what determines the pressure, the power and the real speed of a hydrostatic drive under load, and what holds the mower on a descent.

The slope determines the force at the wheels, and the force determines the pressure. The lever position determines the flow rate of the pumps, and the speed is this flow rate less the leakage, which increases with the pressure. The mower is therefore slightly slower on the climb. The power is the force multiplied by the speed. With the levers fully forward on the slope, the drives require more power than the engine supplies, and the engine labors until the operator moves the levers toward neutral.

On the descent, the mower drives the wheels. Each motor acts as a pump, the line from the motor to the pump has the higher pressure, and each main pump acts as a motor that turns the engine. The engine absorbs the power, and its sound rises. The lever position still determines the speed, within the limits of the engine, the relief valves and the grip of the tires.

## Check your understanding

Check your understanding 1: Slower on the slope
{ .q-title }

The levers are at the same position on level ground and on a climb, and the engine speed is the same. Why is the mower slower on the climb?

??? question answer "Answer"
    The pressure in the line from the pump to the motor is higher on the climb, so more oil leaks through the clearances of the pump and the motor. The pump delivers the same flow rate, and a smaller part of it turns the motor.

Check your understanding 2: The engine labors
{ .q-title }

The engine labors on a steep climb with the levers fully forward. The operator moves the levers halfway toward neutral, and the engine recovers. The force at the wheels has not changed. Explain.

??? question answer "Answer"
    The power is the force multiplied by the speed. At one half of the speed, the same force requires one half of the power. In the circuit, the pump has one half of its displacement, so the same pressure requires one half of the torque from the engine.

Check your understanding 3: The lines on a descent
{ .q-title }

On a steep descent in the forward direction, which line has the higher pressure, and which machine acts as the pump?

??? question answer "Answer"
    The line from the motor to the main pump, the return line of level travel. The wheel turns the motor, so the motor acts as the pump, and the main pump acts as a motor that turns the engine.

Check your understanding 4: Neutral on a descent
{ .q-title }

An operator descends a slope and moves the levers to neutral to stop. The mower stops. A second operator opens the bypass valves to "coast" down the same slope. State what happens to the second mower.

??? question answer "Answer"
    With open bypass valves, the oil of each motor circulates through its bypass valve, and the pump does not hold it back. The mower has no braking from its drive and becomes faster. A descent is never made with open bypass valves.

## What to remember

- The force at the drive wheels is \( F = W \times (c_r \times \cos\theta + \sin\theta) \), and the torque of one of two wheels is \( F \times r / 2 \).
- The load determines the pressure: \( \Delta p = 2\pi \times T / (\eta_m \times V_m) \), above the charge pressure.
- The real speed is lower than the ideal speed by the leakage, which increases with the pressure.
- The overall efficiency of a hydrostatic drive is typically 70% to 85% at its rated conditions, and lower at a low speed.
- A drive has a pressure limit and a power limit. The largest force and the highest speed do not occur together.
- With a load that overruns, the motor acts as a pump, the main pump acts as a motor, the other line has the higher pressure, and the engine absorbs the power.
- The braking is limited by the power that the engine absorbs, by the relief valve and by the grip of the tires.
- A slope is descended slowly, and never with open bypass valves. The parking brake holds a stopped machine.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What determines the pressure difference across the wheel motor at constant speed?**

- The torque that the wheel requires
- The lever position
- The speed of the engine

The load determines the pressure. The lever position determines the flow rate.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Why is the real speed on a climb lower than the ideal speed?**

- The engine turns more slowly
- The displacement of the pump decreases
- Oil leaks from the line at high pressure

The leakage increases with the pressure and does not turn the motor.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The engine supplies a constant power. The ground speed is doubled. What happens to the largest force at the wheels?**

- It doubles
- It is one half
- It remains the same

The power is the force multiplied by the speed.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. On a steep descent, which machine acts as a pump?**

- The main pump only
- The wheel motor
- The charge pump only

The wheel turns the motor, and the motor delivers oil at pressure to the main pump.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. Where does the power go during a descent with a hydrostatic drive?**

- To the engine, which absorbs it
- To a counterbalance valve
- To the reservoir

The main pump acts as a motor and turns the engine.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. The power from the wheels on a descent exceeds the power that the engine absorbs. What does the operator do?**

- Move the levers further forward
- Open the bypass valves
- Move the levers toward neutral

A lower speed gives less power at the same force.
{: .why }
</div>

## Practice questions

Practice 1: The force on a slope
{ .q-title }

=== "US customary"

    Calculate the force of the two drive wheels for the mower of the worked example on a climb of 10 degrees.

    ??? question answer "Answer"
        \( F = 1{,}400 \times (0.08 \times \cos 10^\circ + \sin 10^\circ) = 1{,}400 \times 0.252 = 353 \) lb.

=== "SI (metric)"

    Calculate the force of the two drive wheels for the mower of the worked example on a climb of 10 degrees.

    ??? question answer "Answer"
        \( F = 6{,}400 \times (0.08 \times \cos 10^\circ + \sin 10^\circ) = 6{,}400 \times 0.252 = 1{,}615 \) N.

Practice 2: The pressure on this slope
{ .q-title }

=== "US customary"

    For Practice 1, calculate the torque of one wheel and the pressure in the line at high pressure.

    ??? question answer "Answer"
        \( T = 353 \times 10 / 2 = 1{,}765 \) in lb. \( \Delta p = 2\pi \times 1{,}765 / (0.92 \times 12) = 1{,}005 \) psi. The line is at \( 100 + 1{,}005 = 1{,}105 \) psi.

=== "SI (metric)"

    For Practice 1, calculate the torque of one wheel and the pressure in the line at high pressure.

    ??? question answer "Answer"
        \( T = 1{,}615 \times 0.25 / 2 = 202 \) N m. \( \Delta p = 2\pi \times 202 / (0.92 \times 0.0002) = 6{,}900{,}000 \) N/m², which is 6.9 MPa. The line is at \( 0.7 + 6.9 = 7.6 \) MPa.

Practice 3: The speed that the engine permits
{ .q-title }

=== "US customary"

    The engine supplies 12 hp, and the overall efficiency is 80%. Calculate the highest speed on a climb of 15 degrees, where the force is 470 lb.

    ??? question answer "Answer"
        The power at the wheels is \( 0.80 \times 12 \times 6{,}600 = 63{,}360 \) in lb/s. \( v = 63{,}360 / 470 = 135 \) in/s, which is 7.7 mph.

=== "SI (metric)"

    The engine supplies 9 kW, and the overall efficiency is 80%. Calculate the highest speed on a climb of 15 degrees, where the force is 2,150 N.

    ??? question answer "Answer"
        The power at the wheels is \( 0.80 \times 9{,}000 = 7{,}200 \) W. \( v = 7{,}200 / 2{,}150 = 3.35 \) m/s, which is 12.1 km/h.

Practice 4: The beginning of the overrun
{ .q-title }

The rolling resistance of a machine is 8% of its weight. Calculate the angle of the descent at which the load begins to overrun.

??? question answer "Answer"
    The force is zero when \( c_r \times \cos\theta = \sin\theta \), so \( \tan\theta = 0.08 \) and \( \theta = 4.6 \) degrees.

Practice 5: A descent
{ .q-title }

=== "US customary"

    On a descent of 15 degrees, the force that pushes the mower is \( 1{,}400 \times (\sin 15^\circ - 0.08 \times \cos 15^\circ) = 254 \) lb. Calculate the torque of one wheel and the pressure difference that the motor produces as a pump, with a mechanical efficiency of 92%.

    ??? question answer "Answer"
        \( T = 254 \times 10 / 2 = 1{,}270 \) in lb. The friction of the motor now reduces the pressure: \( \Delta p = 2\pi \times 1{,}270 \times 0.92 / 12 = 612 \) psi. Line B is at 712 psi.

=== "SI (metric)"

    On a descent of 15 degrees, the force that pushes the mower is \( 6{,}400 \times (\sin 15^\circ - 0.08 \times \cos 15^\circ) = 1{,}162 \) N. Calculate the torque of one wheel and the pressure difference that the motor produces as a pump, with a mechanical efficiency of 92%.

    ??? question answer "Answer"
        \( T = 1{,}162 \times 0.25 / 2 = 145 \) N m. The friction of the motor now reduces the pressure: \( \Delta p = 2\pi \times 145 \times 0.92 / 0.0002 = 4{,}190{,}000 \) N/m², which is 4.2 MPa. Line B is at 4.9 MPa.

Practice 6: Use the animation
{ .q-title }

On level ground, record the overall efficiency at lever positions of 10%, 40%, 70% and 100%. Explain the trend.

??? question answer "Answer"
    Approximately 47%, 71%, 77% and 79%. The mechanical losses are a constant part of the power, but the leakage and the power of the charge pumps are almost constant quantities. At a low lever position, they are a large part of the small power of the drive.

## Challenge problem

The owner of the mower of this lesson intends to mow a bank of 20 degrees, up and down, at the full lever position. Use the values of the worked example, an overall efficiency of 80%, a power of 12 hp (9 kW) from the engine, and a power of 5 hp (3.7 kW) that the engine absorbs as a brake. Determine the highest speed for the climb and for the descent, and advise the owner.

??? question "What a good answer includes"
    - The climb: the force is \( 1{,}400 \times (0.08 \times \cos 20^\circ + \sin 20^\circ) = 584 \) lb (2,670 N). The power at the wheels is at most \( 0.80 \times 12 = 9.6 \) hp (7.2 kW), so the speed is at most \( 63{,}360 / 584 = 108 \) in/s, which is 6.2 mph (\( 7{,}200 / 2{,}670 = 2.7 \) m/s, which is 9.7 km/h). The full lever position gives 9.1 mph (14.1 km/h), so the engine is overloaded.
    - The descent: the force that pushes the mower is \( 1{,}400 \times (\sin 20^\circ - 0.08 \times \cos 20^\circ) = 374 \) lb (1,710 N). The engine absorbs 5 hp (3.7 kW), and with an efficiency of 80% this is \( 5 / 0.80 = 6.25 \) hp (4.6 kW) at the wheels. The speed is at most \( 41{,}250 / 374 = 110 \) in/s, which is 6.3 mph (\( 4{,}600 / 1{,}710 = 2.7 \) m/s, which is 9.7 km/h).
    - Both limits are at approximately two thirds of the full lever position.
    - The advice: the bank is steeper than the limit of 15 degrees that the manuals of such mowers state. The limits of the drive are not the first hazard. The grip of the tires, which supply the braking and the steering, and the risk that the mower overturns are. The bank is not mowed with this machine.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
