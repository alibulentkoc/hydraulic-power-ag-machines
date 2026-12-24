# Lesson 15.1 The Zero-Turn Mower: A Pump and a Motor for Each Wheel

<p class="lesson-path">Chapter 15. The Zero-Turn Mower: Hydrostatic Drives | Lesson 15.1 of 3</p>

A zero-turn mower has no steering wheel, no gearbox, no clutch and no differential. The operator has two levers. With both levers forward, the mower travels straight. With one lever further forward than the other, it turns. With one lever forward and one lever back, it turns about its own center. Between forward and reverse, the engine does not change its speed or its direction.

The question for this lesson: how do two levers determine the speed, the direction and the steering of a machine, without a gearbox and without a DCV?

After this lesson, you will be able to:

- Describe a hydrostatic drive: a variable displacement pump and a motor in a closed circuit.
- Explain how the swashplate angle of the pump determines the speed and the direction of the motor.
- Calculate the wheel speed and the ground speed from the displacements, the pump speed and the wheel diameter.
- Calculate the radius of a turn from the speeds of the two drive wheels.
- Explain why a control by displacement loses less power than a control by a valve.
- State the limits of the neutral position.

The lesson builds on earlier lessons: the axial piston pump and its swashplate (Lesson 5.3); a DCV reverses an actuator (Lesson 9.2); a flow control valve with a fixed displacement pump converts the excess power into heat (Lesson 11.3); and the speed and the pressure of a motor, \( N = Q / V_d \) and \( \Delta p = 2\pi \times T / V_d \) (Lesson 13.1).

## Drive the mower

The animation shows the mower from above and its two drive circuits. The two parts move together.

<iframe class="interactive" src="interactive/zero-turn.html" title="The drive of a zero-turn mower: sliders for the left lever and the right lever, and buttons for six maneuvers. Left: the mower from above on a lawn, which moves as the levers command and leaves a mowed strip. Right: two closed circuits, each with a variable displacement pump and a wheel motor, driven by one engine. A table states the speed of the mower, the radius of the turn, the flow rate of each pump, the speed of each wheel and the swashplate angles"></iframe>

[Open the animation in a new tab](interactive/zero-turn.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Forward**. In each circuit, find the line at the higher pressure and the direction of the flow.
3. Move both levers to the same higher value. Record the flow rate of a pump, the wheel speed and the speed of the mower at three lever positions.
4. Select **Reverse**. State what has changed in each circuit, and what has not changed at the engine.
5. Select **Wide**. Compare the two flow rates and the two wheel speeds, and read the radius of the turn.
6. Select **Zero**. Compare the two circuits.
7. Select **Pivot**. Read the message.
8. Select **Neutral**. Read the flow rate of each pump. The engine still turns both pumps.

## A hydrostatic drive

A **hydrostatic drive** is a pump and a motor that transmit the power of an engine to a wheel or a shaft. It is also named a hydrostatic transmission. In its usual form, the pump has a variable displacement, and the two ports of the pump are connected directly to the two ports of the motor.

This is a **closed circuit**. The oil that leaves the motor does not return to the reservoir. It returns directly to the inlet of the pump. All the circuits of the earlier chapters were open circuits: the pump takes oil from the reservoir, and the actuator returns it to the reservoir through a DCV.

The zero-turn mower has two such drives. One engine turns two pumps at the same speed, and each pump supplies the motor of one drive wheel. The two front wheels are casters, which follow freely.

## The swashplate determines the speed and the direction

Each pump is a variable axial piston pump (Lesson 5.3). Its displacement depends on the angle of its swashplate, and the lever of the operator moves the swashplate.

- Swashplate at zero: the pistons do not move in their bores. The displacement is zero, and the pump delivers no flow, although the engine turns it. This is neutral.
- Swashplate tilted forward: the pump delivers oil into one of the two lines. A larger angle gives a larger displacement and a larger flow rate.
- Swashplate tilted to the other side: the pistons now deliver during the other half of each revolution. The pump takes oil from the first line and delivers it into the second. The flow in the circuit is reversed, and the motor turns in the opposite direction.

The pump therefore has the functions of three components of an open circuit. It is the pump, it is the flow control, and it is the DCV. The flow rate of the pump is

\[
Q = V_p \times N_p
\]

where \( V_p \) is the displacement at the present swashplate angle and \( N_p \) is the speed of the pump shaft. In the animation, the displacement is proportional to the position of the lever.

## From the lever to the ground speed

The motor receives the whole flow rate of its pump. Its speed follows from Lesson 13.1:

\[
N_m = \frac{Q}{V_m} = N_p \times \frac{V_p}{V_m}
\]

The ratio of the two displacements acts as a gear ratio. In a gearbox, the ratio has a few fixed steps. In a hydrostatic drive, the ratio changes without steps from zero to its maximum, in both directions, while the machine moves and under load.

A wheel with the diameter \( D \) travels the distance \( \pi \times D \) in each revolution. The speed of the wheel over the ground is

\[
v = \pi \times D \times N_m
\]

These are ideal values. Leakage in the pump and in the motor reduces the speed under load (Lesson 15.3).

## Steering with two speeds

The mower has no steered wheels. It turns because its two drive wheels have different speeds. With \( v_o \) as the speed of the outer wheel, \( v_i \) as the speed of the inner wheel and \( w \) as the distance between the two drive wheels, the radius of the turn to the center of the mower is

\[
R = \frac{w}{2} \times \frac{v_o + v_i}{v_o - v_i}
\]

A wheel that turns backward has a negative speed.

<p class="table-caption">Table 15.1-1. The maneuvers of a zero-turn mower.</p>

| Levers | Wheels | Motion |
| --- | --- | --- |
| Both in neutral | Both stopped | The mower is stopped |
| Both forward, equal | Equal speeds | Straight travel. The lever position determines the speed |
| Both back, equal | Equal speeds, backward | Straight travel in reverse |
| Both forward, unequal | Unequal speeds | A curve toward the slower wheel |
| One forward, one in neutral | One wheel stopped | A turn about the stopped wheel, with a radius of one half of the distance between the wheels. The stopped wheel twists on the turf and damages it |
| One forward, one back, equal | Equal speeds in opposite directions | A turn about the center of the mower: a radius of zero |

## A control by displacement, not by a valve

An open circuit with a fixed displacement pump controls the speed of an actuator with a flow control valve. The pump delivers its whole flow rate at the pressure of the relief valve setting, the valve passes a part of it, and the remainder returns through the relief valve. The power of the remainder becomes heat (Lesson 11.3).

A hydrostatic drive has no valve in the path of the main flow. The pump delivers only the flow rate that the motor requires, at the pressure that the load requires. At a low speed, the pump has a small displacement and takes little power from the engine. This is the principal advantage of a control by displacement, and the reason why travel drives that operate for many hours are hydrostatic.

The second advantage is the control itself. One lever gives every speed between full forward and full reverse without a step, without a clutch and without an interruption of the drive.

## Neutral is not a parking brake

In neutral, the pump delivers no flow. The oil between the pump and the motor cannot move, so the motor cannot turn freely, and the mower does not roll. Two limits apply.

- Every pump and every motor has internal leakage. On a slope, the weight of the mower turns the motors slowly against this leakage, and the mower creeps. A mechanical parking brake holds the mower.
- With the engine stopped, the motors are still connected to the pumps, so the mower cannot be pushed. Each drive has a **bypass valve**, which connects the two lines of the circuit. With the bypass valves open, the wheels turn freely, and the mower can be moved by hand. Lesson 15.2 shows this valve.

Hydrostatic drives are common wherever a machine requires a speed without steps and frequent changes of direction: combines, self-propelled sprayers and windrowers, skid steer loaders, compact tractors and wheel loaders. A windrower and a skid steer loader steer in the same way as the zero-turn mower, with two drives.

## Worked example: the ground speed and the radius of a turn

=== "US customary"

    Given: each pump has a displacement of 0.61 in³/rev at the full lever position and turns at 3,000 rpm. Each wheel motor has 12 in³/rev. The drive wheels have a diameter of 20 in and are 40 in apart.

    Find: (a) the ground speed with both levers at 70%, and (b) the radius of the turn with the left lever at 100% and the right lever at 60%.

    Step 1: Displacement and flow rate of a pump at 70%.

    \[
    V_p = 0.70 \times 0.61\ \frac{\text{in}^3}{\text{rev}} = 0.427\ \frac{\text{in}^3}{\text{rev}} \qquad Q = 0.427\ \frac{\text{in}^3}{\text{rev}} \times 3{,}000\ \frac{\text{rev}}{\text{min}} = 1{,}281\ \frac{\text{in}^3}{\text{min}}
    \]

    Step 2: Speed of the motor and the wheel.

    \[
    N_m = \frac{1{,}281\ \text{in}^3/\text{min}}{12\ \text{in}^3/\text{rev}} = 106.8\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Ground speed.

    \[
    v = \pi \times 20\ \text{in} \times 106.8\ \frac{\text{rev}}{\text{min}} = 6{,}710\ \frac{\text{in}}{\text{min}} \times \frac{60\ \text{min}}{1\ \text{h}} \times \frac{1\ \text{mi}}{63{,}360\ \text{in}} = 6.4\ \text{mph}
    \]

    Step 4: Wheel speeds for the turn. The same steps give 152.5 rpm and 9,580 in/min at 100%, and 91.5 rpm and 5,750 in/min at 60%.

    Step 5: Radius of the turn.

    \[
    R = \frac{40\ \text{in}}{2} \times \frac{9{,}580 + 5{,}750}{9{,}580 - 5{,}750} = 20\ \text{in} \times 4.0 = 80\ \text{in} = 6.7\ \text{ft}
    \]

    The mower travels at 6.4 mph with both levers at 70%. With the levers at 100% and 60%, it turns to the right with a radius of 6.7 ft.

=== "SI (metric)"

    Given: each pump has a displacement of 10 cm³/rev at the full lever position and turns at 3,000 rpm. Each wheel motor has 200 cm³/rev. The drive wheels have a diameter of 0.5 m and are 1.0 m apart.

    Find: (a) the ground speed with both levers at 70%, and (b) the radius of the turn with the left lever at 100% and the right lever at 60%.

    Step 1: Displacement and flow rate of a pump at 70%.

    \[
    V_p = 0.70 \times 10\ \frac{\text{cm}^3}{\text{rev}} = 7\ \frac{\text{cm}^3}{\text{rev}} \qquad Q = 7\ \frac{\text{cm}^3}{\text{rev}} \times 3{,}000\ \frac{\text{rev}}{\text{min}} = 21{,}000\ \frac{\text{cm}^3}{\text{min}}
    \]

    Step 2: Speed of the motor and the wheel.

    \[
    N_m = \frac{21{,}000\ \text{cm}^3/\text{min}}{200\ \text{cm}^3/\text{rev}} = 105\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Ground speed.

    \[
    v = \pi \times 0.5\ \text{m} \times 105\ \frac{\text{rev}}{\text{min}} = 164.9\ \frac{\text{m}}{\text{min}} \times \frac{60\ \text{min}}{1\ \text{h}} \times \frac{1\ \text{km}}{1{,}000\ \text{m}} = 9.9\ \frac{\text{km}}{\text{h}}
    \]

    Step 4: Wheel speeds for the turn. The same steps give 150 rpm and 235.6 m/min at 100%, and 90 rpm and 141.4 m/min at 60%.

    Step 5: Radius of the turn.

    \[
    R = \frac{1.0\ \text{m}}{2} \times \frac{235.6 + 141.4}{235.6 - 141.4} = 0.5\ \text{m} \times 4.0 = 2.0\ \text{m}
    \]

    The mower travels at 9.9 km/h with both levers at 70%. With the levers at 100% and 60%, it turns to the right with a radius of 2.0 m.

These are ideal values with example dimensions. The real speed is lower by the leakage of the pump and the motor, and the tires slip slightly on grass.

## Back to the mower

The question was how two levers determine the speed, the direction and the steering of a machine, without a gearbox and without a DCV.

Each lever moves the swashplate of one variable displacement pump. The angle of the swashplate determines the flow rate of the pump, and the flow rate determines the speed of the wheel motor. A swashplate that is tilted to the other side reverses the flow and the wheel. The pump is therefore the flow control and the DCV of its circuit, and the ratio of the two displacements is a gear ratio without steps.

The steering results from the difference between the two wheel speeds. Equal speeds give straight travel, unequal speeds give a curve, and equal speeds in opposite directions turn the mower about its own center.

## Check your understanding

Check your understanding 1: The engine in reverse
{ .q-title }

A student states that the engine of a zero-turn mower must turn backward when the mower travels in reverse. Correct the statement.

??? question answer "Answer"
    The engine and the pump shafts always turn in the same direction. For reverse, the swashplate of each pump is tilted to the other side, so the pump delivers its flow into the other line of the closed circuit, and the motor turns in the opposite direction.

Check your understanding 2: One half of the engine speed
{ .q-title }

The operator reduces the engine speed to one half, and the levers remain at the same position. State the change of the ground speed.

??? question answer "Answer"
    It is one half. The flow rate of each pump is its displacement multiplied by its speed. The displacement is the same, and the pump speed is one half.

Check your understanding 3: A closed circuit
{ .q-title }

State the difference between an open circuit and a closed circuit.

??? question answer "Answer"
    In an open circuit, the pump takes oil from the reservoir, and the oil returns from the actuator to the reservoir. In a closed circuit, the oil returns from the motor directly to the inlet of the pump.

Check your understanding 4: The mower creeps
{ .q-title }

A zero-turn mower is stopped on a slope with both levers in neutral and the parking brake released. It moves slowly down the slope. Is a pump defective?

??? question answer "Answer"
    Not necessarily. In neutral, the oil between the pump and the motor is blocked only by the clearances of the pump and the motor. The weight on the slope turns the motors slowly against this leakage. Considerable creep indicates wear. The parking brake holds the mower.

## What to remember

- A hydrostatic drive is a variable displacement pump and a motor, usually in a closed circuit: the motor returns its oil directly to the pump.
- The swashplate angle of the pump determines the flow rate. A swashplate at zero is neutral, and a swashplate tilted to the other side reverses the flow.
- The speed of the motor is \( N_m = N_p \times V_p / V_m \). The ratio of the displacements is a gear ratio without steps.
- The ground speed of a wheel is \( v = \pi \times D \times N_m \).
- A zero-turn mower steers with the difference between its two wheel speeds: \( R = (w / 2) \times (v_o + v_i) / (v_o - v_i) \).
- A control by displacement delivers only the flow rate and the pressure that the load requires, so it loses little power as heat.
- Neutral is not a parking brake. A bypass valve permits the machine to be pushed.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What determines the speed of a wheel motor of a hydrostatic drive at a constant engine speed?**

- The relief valve setting
- The swashplate angle of the pump
- A flow control valve

The swashplate angle determines the displacement and the flow rate of the pump.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. How does a hydrostatic drive reverse the motor?**

- The swashplate of the pump is tilted to the other side
- The engine turns in the opposite direction
- A DCV exchanges the two lines

The pump then delivers its flow into the other line of the closed circuit.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Where does the oil from the outlet of the motor go in a closed circuit?**

- To the reservoir
- Through a DCV to the reservoir
- Directly to the inlet of the pump

The two ports of the motor are connected to the two ports of the pump.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Both wheels of a zero-turn mower turn at the same speed in opposite directions. What is the radius of the turn?**

- One half of the distance between the wheels
- Zero
- The distance between the wheels

The center between the wheels does not move.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. The displacement of the pump is doubled, and the pump speed is the same. What happens to the speed of the motor?**

- It doubles
- It remains the same
- It is one half

The speed of the motor is proportional to the ratio of the two displacements.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. Why does a control by displacement lose less power than a flow control valve with a fixed displacement pump?**

- The oil has a lower viscosity
- The engine turns more slowly
- The pump delivers only the flow rate that the motor requires

No excess flow passes through a relief valve.
{: .why }
</div>

## Practice questions

Practice 1: The maximum speed
{ .q-title }

=== "US customary"

    With the values of the worked example, calculate the ground speed with both levers at 100%.

    ??? question answer "Answer"
        \( Q = 0.61 \times 3{,}000 = 1{,}830 \) in³/min. \( N_m = 1{,}830 / 12 = 152.5 \) rpm. \( v = \pi \times 20 \times 152.5 = 9{,}580 \) in/min, which is 9.1 mph.

=== "SI (metric)"

    With the values of the worked example, calculate the ground speed with both levers at 100%.

    ??? question answer "Answer"
        \( Q = 10 \times 3{,}000 = 30{,}000 \) cm³/min. \( N_m = 30{,}000 / 200 = 150 \) rpm. \( v = \pi \times 0.5 \times 150 = 235.6 \) m/min, which is 14.1 km/h.

Practice 2: The lever position for a speed
{ .q-title }

=== "US customary"

    Estimate the lever position for a ground speed of 4 mph.

    ??? question answer "Answer"
        The speed is proportional to the lever position: \( 4 / 9.1 = 0.44 \), so 44%.

=== "SI (metric)"

    Estimate the lever position for a ground speed of 6 km/h.

    ??? question answer "Answer"
        The speed is proportional to the lever position: \( 6 / 14.1 = 0.43 \), so 43%.

Practice 3: The radius of a turn
{ .q-title }

=== "US customary"

    The outer wheel turns at 120 rpm and the inner wheel at 60 rpm. The wheels are 40 in apart. Calculate the radius of the turn.

    ??? question answer "Answer"
        The ground speeds are proportional to the wheel speeds. \( R = 20 \times (120 + 60) / (120 - 60) = 60 \) in, which is 5 ft.

=== "SI (metric)"

    The outer wheel turns at 120 rpm and the inner wheel at 60 rpm. The wheels are 1.0 m apart. Calculate the radius of the turn.

    ??? question answer "Answer"
        The ground speeds are proportional to the wheel speeds. \( R = 0.5 \times (120 + 60) / (120 - 60) = 1.5 \) m.

Practice 4: The pressure during travel
{ .q-title }

=== "US customary"

    The mower weighs 1,400 lb with its operator, and the rolling resistance is 8% of the weight. Each of the two drive wheels supplies one half of this force at a radius of 10 in. Calculate the torque of a wheel and the pressure difference across a motor of 12 in³/rev.

    ??? question answer "Answer"
        The force is \( 0.08 \times 1{,}400 = 112 \) lb, so 56 lb for each wheel. \( T = 56 \times 10 = 560 \) in lb. \( \Delta p = 2\pi \times 560 / 12 = 293 \) psi.

=== "SI (metric)"

    The mower weighs 6,400 N with its operator, and the rolling resistance is 8% of the weight. Each of the two drive wheels supplies one half of this force at a radius of 0.25 m. Calculate the torque of a wheel and the pressure difference across a motor of 200 cm³/rev.

    ??? question answer "Answer"
        The force is \( 0.08 \times 6{,}400 = 512 \) N, so 256 N for each wheel. \( T = 256 \times 0.25 = 64 \) N m. \( \Delta p = 2\pi \times 64 / 0.0002 = 2{,}010{,}000 \) N/m², which is 2.0 MPa.

Practice 5: Two turns
{ .q-title }

State the difference between a pivot turn and a zero turn, and why operators avoid the pivot turn.

??? question answer "Answer"
    In a pivot turn, one wheel is stopped, and the mower turns about it. In a zero turn, the two wheels turn in opposite directions, and the mower turns about its center. The stopped wheel of the pivot turn twists on the grass under the weight of the mower and tears the turf.

Practice 6: Three components in one
{ .q-title }

Name the three components of an open circuit whose functions the variable pump of a hydrostatic drive has.

??? question answer "Answer"
    The pump, the flow control valve and the DCV. The swashplate angle determines the flow rate, and the side of its tilt determines the direction.

## Challenge problem

A designer selects the wheel motors of a new zero-turn mower. Each pump has 0.61 in³/rev (10 cm³/rev) at 3,000 rpm. The drive wheels have a diameter of 18 in (0.45 m). The maximum ground speed must be approximately 8 mph (13 km/h). Motors with 10, 12 and 15 in³/rev (160, 200 and 250 cm³/rev) are available. Select a motor, and calculate the maximum speed. Then calculate the largest force of the two wheels on the ground at a pressure of 3,000 psi (20 MPa), and compare it with the force on a slope of 15 degrees, for a weight of 1,400 lb (6,400 N) and a rolling resistance of 8%.

??? question "What a good answer includes"
    - The wheel speed for the required ground speed: US customary, \( 8 \times 63{,}360 / 60 / (\pi \times 18) = 149 \) rpm. SI, \( 13{,}000 / 60 / (\pi \times 0.45) = 153 \) rpm.
    - The displacement of the motor: \( 1{,}830 / 149 = 12.3 \) in³/rev (\( 30{,}000 / 153 = 196 \) cm³/rev). The motor with 12 in³/rev (200 cm³/rev) is selected.
    - The maximum speed with this motor: 152.5 rpm and 8.2 mph (150 rpm and 12.7 km/h).
    - The largest torque of one motor: \( 3{,}000 \times 12 / 2\pi = 5{,}730 \) in lb (\( 20{,}000{,}000 \times 0.0002 / 2\pi = 637 \) N m). The force of one wheel at a radius of 9 in is 637 lb (at 0.225 m: 2,830 N), and of two wheels 1,270 lb (5,660 N).
    - The force on the slope: \( 1{,}400 \times \sin 15^\circ + 112 = 474 \) lb (\( 6{,}400 \times \sin 15^\circ + 512 = 2{,}170 \) N). The drive supplies more than twice this force.
    - A statement that a smaller motor would give a higher speed and a smaller force, and that these are ideal values.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[rpm]: revolutions per minute
*[DCV]: directional control valve
