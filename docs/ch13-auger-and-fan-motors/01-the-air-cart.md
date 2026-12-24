# Lesson 13.1 The Air Cart: A Fan Motor and an Auger Motor

<p class="lesson-path">Chapter 13. The Auger and the Fan: Hydraulic Motors | Lesson 13.1 of 3</p>

An air cart is the seed tank of an air seeder. It has two hydraulic motors. The fan motor turns a fan at approximately 4,000 rpm during the whole working day, and the air of the fan carries the seed through hoses to the openers. The auger motor turns the fill auger at approximately 400 rpm for some minutes, when the tank is filled from a truck. Both motors receive oil from the pump of the same tractor, at the same pressure setting.

The question for this lesson: why does one motor turn fast with a small torque and the other slowly with a large torque, and what determines the speed and the pressure of each?

After this lesson, you will be able to:

- State the function of a hydraulic motor, and identify its symbol in a circuit.
- Calculate the ideal speed of a motor from the flow rate and the displacement.
- Calculate the pressure at a motor from the torque of its load.
- Explain why a motor stalls, and how a DCV reverses a motor.
- Explain why the pressure at a fan motor increases with its speed.
- Explain the function of the check valve at a fan motor.

The lesson builds on earlier lessons: the load determines the pressure (Lesson 3.1); a check valve passes the oil in one direction (Lesson 3.3); the displacement of a pump, \( Q = V_d \times N \) (Lesson 5.2); a pressure-compensated pump holds its pressure setting and delivers only the flow rate that the system uses (Lesson 5.3); and the positions of a DCV (Lesson 9.2).

## Operate the fan and the auger

The animation shows the air cart at the left and its circuit at the right. The two parts move together.

<iframe class="interactive" src="interactive/air-cart.html" title="The fan and the auger of an air cart: buttons for the fan (run, stop), a slider for the flow rate to the fan motor, buttons for the auger (forward, stop, reverse) and for its load (empty, grain, plugged). Left: the air cart with a fan that turns and an auger that moves grain. Right: the circuit with a pressure-compensated pump, two flow rate settings, two directional control valves, the fan motor with a check valve and the auger motor. A table states the speed, the pressure and the torque of each motor"></iframe>

[Open the animation in a new tab](interactive/air-cart.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Run** for the fan. Read the speed, the pressure and the torque of the fan motor.
3. Move the slider from the lowest flow rate to the highest. Record the speed and the pressure at three flow rates.
4. Select **Forward** for the auger with the load **Grain**. Compare the speed, the pressure and the torque of the two motors.
5. Select the load **Empty**. State which of the three values of the auger motor change.
6. Select the load **Plugged**. Read the pressure, the speed and the message.
7. Select **Stop** and then **Reverse** for the auger. Find the change in the symbol of DCV 2, and observe the auger for some seconds.
8. Select **Stop** for the fan. Follow the oil through the check valve while the fan coasts.

## A hydraulic motor

A **hydraulic motor** converts hydraulic power into the rotation of a shaft. Oil at pressure enters one port, turns the shaft, and leaves at low pressure through the other port. A motor is the reverse of a pump: a pump receives the rotation of a shaft and delivers oil, and a motor receives oil and delivers the rotation of a shaft. Lesson 13.2 shows the parts of a motor.

In a circuit, the symbol of a motor is a circle with a solid triangle that points into the circle. The triangle of a pump points out of the circle. A motor that turns in both directions has two triangles. In the animation, the fan motor has one triangle, and the auger motor has two.

The **displacement** of a motor, \( V_d \), is the volume of oil that the motor requires for one revolution of its shaft, without leakage. It is the same property as the displacement of a pump (Lesson 5.2). The fan motor of the air cart is small, and the auger motor is six times as large.

## The flow rate determines the speed

Each revolution requires the volume \( V_d \). A flow rate \( Q \) therefore turns the shaft at this speed:

\[
N = \frac{Q}{V_d}
\]

where \( N \) is the shaft speed in revolutions per minute, with \( Q \) as a volume per minute. This is the ideal speed. A real motor turns slightly slower, because a small part of the oil leaks past the moving parts (Lesson 13.3).

Two statements follow from the equation.

- For one motor, the speed is proportional to the flow rate. The operator sets the speed of the fan with the flow rate setting of the tractor DCV (SCV).
- For one flow rate, a smaller motor turns faster. A fan requires a high speed, so its motor is small.

The pressure is not in this equation. The speed of an ideal motor does not depend on its load.

## The load determines the pressure

The load of a motor is a **torque**: a force multiplied by its distance from the center of the shaft. The units of torque are inch-pounds (in lb) and newton-meters (N m).

During one revolution, the oil does the work \( \Delta p \times V_d \), where \( \Delta p \) is the pressure difference between the two ports. The shaft does the work \( T \times 2\pi \). Without friction, the two are equal:

\[
T = \frac{\Delta p \times V_d}{2\pi} \qquad \Delta p = \frac{2\pi \times T}{V_d}
\]

The second form is the form for a machine. The load determines the torque, and the torque determines the pressure. The auger requires a certain torque to move the grain, and the pressure at the motor rises to the value that produces this torque. It does not rise further.

Two statements follow.

- For one motor, a larger load gives a higher pressure. The pressure at the auger motor is low with an empty auger and higher with grain.
- For one load, a larger motor requires a lower pressure. An auger requires a large torque, so its motor is large.

<p class="table-caption">Table 13.1-1. The two motors of the air cart in the animation, at the start values. Ideal values.</p>

| Property | Fan motor | Auger motor |
| --- | --- | --- |
| Displacement | 1.0 in³/rev (16 cm³/rev) | 6 in³/rev (100 cm³/rev) |
| Flow rate | 16 gpm (64 L/min) | 10 gpm (40 L/min) |
| Speed | 3,700 rpm (4,000 rpm) | 385 rpm (400 rpm) |
| Torque of the load | 270 in lb (36 N m) | 1,500 in lb (170 N m) |
| Pressure at the motor | 1,710 psi (14 MPa) | 1,570 psi (10.7 MPa) |

The two pressures are similar. The speeds differ by a factor of ten, and the torques by a factor of five. The displacement makes this difference: a small motor converts the flow rate into a high speed, and a large motor converts the pressure into a large torque.

## A load that changes with the speed: the fan

The torque that a fan requires is not constant. It increases approximately with the square of the speed. At twice the speed, a fan requires approximately four times the torque, and the motor requires four times the pressure.

For this reason, an increase of the flow rate to the fan motor increases both the speed and the pressure. The pressure is still determined by the load. The load of a fan depends on its speed.

The pressure setting of the pump limits the speed of the fan. If the fan requires a pressure above this setting, the motor does not reach the speed that the flow rate setting demands.

## A load that is too large: the stall

The pressure at a motor cannot exceed the pressure of its supply. In the animation, the supply is the pressure setting of the pressure-compensated pump. In a circuit with a fixed displacement pump, it is the relief valve setting. The largest torque of the motor is the torque at this pressure:

\[
T_{max} = \frac{p_{max} \times V_d}{2\pi}
\]

A plugged auger requires more torque than this. The motor does not turn: it is **stalled**. The pressure at its inlet is at the maximum, and no oil passes through it. A stalled motor is not damaged at once, but with a fixed displacement pump the whole flow rate passes through the relief valve and becomes heat (Lesson 8.2).

The operator stops the auger and reverses it. DCV 2 has three positions. In **Forward**, it connects the pump to one port of the motor and the other port to the reservoir. In **Reverse**, it exchanges the two ports, and the motor turns in the opposite direction. The speed is the same, because the flow rate is the same. The auger moves the grain back, and the plug becomes loose.

A person does not clear a plugged auger by hand while its hydraulic line is connected and the engine runs. A motor that is released from a plug starts at once with its full torque.

## The stop of a fan

A fan at 4,000 rpm has considerable kinetic energy. When DCV 1 blocks both lines, the fan continues to turn, and its motor now acts as a pump: it takes oil from its inlet line and delivers it into its outlet line. Both lines are blocked. The pressure in the outlet line rises sharply, and the pressure in the inlet line falls until the oil cavitates (Lesson 2.3).

The check valve between the two ports prevents this. It passes oil from the outlet of the motor back to its inlet. The oil circulates through the motor and the check valve, and the fan coasts to a stop.

The check valve has a second consequence. If the two hoses of the fan motor are exchanged, the oil of the pump passes through the check valve and not through the motor, and the fan does not turn (Lesson 12.1). Lesson 13.2 treats the stop of a motor in more detail.

## Worked example: the auger motor

=== "US customary"

    Given: the auger motor has a displacement of 6 in³/rev and receives 10 gpm. The auger requires a torque of 1,500 in lb with grain. The pressure setting of the pump is 2,900 psi.

    Find: (a) the speed, (b) the pressure at the motor, and (c) the largest torque of the motor.

    Step 1: Flow rate as a volume per minute.

    \[
    Q = 10\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} = 2{,}310\ \frac{\text{in}^3}{\text{min}}
    \]

    Step 2: Speed.

    \[
    N = \frac{Q}{V_d} = \frac{2{,}310\ \text{in}^3/\text{min}}{6\ \text{in}^3/\text{rev}} = 385\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Pressure for the torque of the load.

    \[
    \Delta p = \frac{2\pi \times T}{V_d} = \frac{2\pi \times 1{,}500\ \text{in} \cdot \text{lb}}{6\ \text{in}^3} = 1{,}570\ \frac{\text{lb}}{\text{in}^2}
    \]

    Step 4: Largest torque, at the pressure setting of the pump.

    \[
    T_{max} = \frac{2{,}900\ \text{lb/in}^2 \times 6\ \text{in}^3}{2\pi} = 2{,}770\ \text{in} \cdot \text{lb}
    \]

    The auger turns at 385 rpm with 1,570 psi at the motor. The motor stalls if the auger requires more than 2,770 in lb.

=== "SI (metric)"

    Given: the auger motor has a displacement of 100 cm³/rev and receives 40 L/min. The auger requires a torque of 170 N m with grain. The pressure setting of the pump is 20 MPa.

    Find: (a) the speed, (b) the pressure at the motor, and (c) the largest torque of the motor.

    Step 1: Flow rate as a volume per minute.

    \[
    Q = 40\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} = 40{,}000\ \frac{\text{cm}^3}{\text{min}}
    \]

    Step 2: Speed.

    \[
    N = \frac{Q}{V_d} = \frac{40{,}000\ \text{cm}^3/\text{min}}{100\ \text{cm}^3/\text{rev}} = 400\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Displacement in cubic meters, and the pressure for the torque of the load.

    \[
    V_d = 100\ \text{cm}^3 \times \frac{1\ \text{m}^3}{1{,}000{,}000\ \text{cm}^3} = 0.0001\ \text{m}^3
    \]

    \[
    \Delta p = \frac{2\pi \times T}{V_d} = \frac{2\pi \times 170\ \text{N} \cdot \text{m}}{0.0001\ \text{m}^3} = 10{,}680{,}000\ \frac{\text{N}}{\text{m}^2} = 10.7\ \text{MPa}
    \]

    Step 4: Largest torque, at the pressure setting of the pump.

    \[
    T_{max} = \frac{20{,}000{,}000\ \text{N/m}^2 \times 0.0001\ \text{m}^3}{2\pi} = 318\ \text{N} \cdot \text{m}
    \]

    The auger turns at 400 rpm with 10.7 MPa at the motor. The motor stalls if the auger requires more than 318 N m.

These are ideal values. In a real motor, leakage reduces the speed and friction increases the pressure for the same torque (Lesson 13.3). The pressure at the outlet of the motor is taken as zero.

## Back to the air cart

The question was why one motor turns fast with a small torque and the other slowly with a large torque, and what determines the speed and the pressure of each.

The displacement makes the difference. The fan motor has a small displacement, so a moderate flow rate turns it at approximately 4,000 rpm, and its torque at a given pressure is small. The auger motor has six times the displacement, so a similar flow rate turns it at approximately 400 rpm, and its torque at the same pressure is six times as large.

For each motor, the flow rate and the displacement determine the speed, and the torque of the load and the displacement determine the pressure. The pump of the tractor determines neither the speed nor the pressure: the flow rate setting of each DCV determines the flow rate, and the pressure setting of the pump is only the upper limit.

## Check your understanding

Check your understanding 1: Twice the flow rate
{ .q-title }

The flow rate to the auger motor is doubled, and the load of the auger is the same. State the change of the speed and of the pressure.

??? question answer "Answer"
    The speed doubles, because \( N = Q / V_d \). The pressure remains the same, because the torque of the load is the same. In a real machine, an auger at a higher speed moves more grain and requires a somewhat larger torque.

Check your understanding 2: The fan is different
{ .q-title }

The flow rate to the fan motor is doubled. Why does the pressure not remain the same?

??? question answer "Answer"
    The torque that a fan requires increases approximately with the square of its speed. Twice the speed requires approximately four times the torque, and four times the pressure. If this pressure is above the pressure setting of the pump, the fan does not reach twice the speed.

Check your understanding 3: A larger motor
{ .q-title }

The auger motor is replaced by a motor with twice the displacement. The flow rate and the load are the same. State the change of the speed and of the pressure.

??? question answer "Answer"
    The speed is one half, and the pressure is one half. A larger motor exchanges speed for torque.

Check your understanding 4: The stalled motor
{ .q-title }

A motor is stalled. State the pressure at its inlet, the flow rate through it and its speed.

??? question answer "Answer"
    The pressure is at the maximum of the supply: the pressure setting of the pump, or the relief valve setting. The flow rate through an ideal motor is zero, and the speed is zero.

## What to remember

- A hydraulic motor converts hydraulic power into the rotation of a shaft. Its symbol is a circle with a triangle that points into the circle.
- The displacement is the volume of oil for one revolution.
- The flow rate determines the speed: \( N = Q / V_d \).
- The load determines the pressure: \( \Delta p = 2\pi \times T / V_d \).
- A small motor turns fast with a small torque. A large motor turns slowly with a large torque.
- The torque of a fan increases approximately with the square of its speed, so the pressure at a fan motor increases with the speed.
- A motor stalls when the load requires more torque than the motor produces at the maximum pressure.
- A DCV reverses a motor by an exchange of its two ports.
- A check valve between the ports permits a fan to coast to a stop.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What determines the speed of an ideal hydraulic motor?**

- The flow rate and the displacement
- The pressure and the displacement
- The pressure setting of the pump

Each revolution requires the volume of the displacement, so the speed is the flow rate divided by the displacement.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. What determines the pressure at a motor that turns?**

- The flow rate
- The torque of the load and the displacement
- The pressure setting of the pump

The pressure rises to the value that produces the torque of the load. The pressure setting is only the upper limit.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Two motors receive the same flow rate. Which motor turns faster?**

- The motor with the larger displacement
- The motor with the larger load
- The motor with the smaller displacement

A smaller motor requires less oil for each revolution.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. How does the symbol of a motor differ from the symbol of a pump?**

- The triangle points into the circle
- The triangle points out of the circle
- The circle has an arrow across it

The triangle shows the direction of the oil power: into a motor, out of a pump.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. An auger is plugged, and its motor is stalled. What is the pressure at the motor inlet?**

- Zero
- The maximum pressure of the supply
- The pressure for the torque of an empty auger

The load requires more torque than the motor produces, so the pressure rises to its limit.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. Why does the fan motor have a check valve between its two ports?**

- It limits the speed of the fan
- It reverses the fan
- It lets the oil circulate while the fan coasts to a stop

The fan drives the motor as a pump after the DCV closes. The check valve returns this oil to the inlet of the motor.
{: .why }
</div>

## Practice questions

Practice 1: The speed of a motor
{ .q-title }

=== "US customary"

    A motor has a displacement of 2.5 in³/rev and receives 12 gpm. Calculate the ideal speed.

    ??? question answer "Answer"
        \( Q = 12 \times 231 = 2{,}772 \) in³/min. \( N = 2{,}772 / 2.5 = 1{,}110 \) rpm.

=== "SI (metric)"

    A motor has a displacement of 40 cm³/rev and receives 45 L/min. Calculate the ideal speed.

    ??? question answer "Answer"
        \( Q = 45{,}000 \) cm³/min. \( N = 45{,}000 / 40 = 1{,}125 \) rpm.

Practice 2: The pressure at a motor
{ .q-title }

=== "US customary"

    The motor of Practice 1 drives a load of 900 in lb. Calculate the pressure difference across the motor.

    ??? question answer "Answer"
        \( \Delta p = 2\pi \times 900 / 2.5 = 2{,}260 \) psi.

=== "SI (metric)"

    The motor of Practice 1 drives a load of 100 N m. Calculate the pressure difference across the motor.

    ??? question answer "Answer"
        \( V_d = 0.00004 \) m³. \( \Delta p = 2\pi \times 100 / 0.00004 = 15{,}700{,}000 \) N/m², which is 15.7 MPa.

Practice 3: The flow rate for a speed
{ .q-title }

=== "US customary"

    The fan motor of the air cart (1.0 in³/rev) must turn at 4,500 rpm. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = V_d \times N = 1.0 \times 4{,}500 = 4{,}500 \) in³/min, which is \( 4{,}500 / 231 = 19.5 \) gpm.

=== "SI (metric)"

    The fan motor of the air cart (16 cm³/rev) must turn at 4,500 rpm. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = V_d \times N = 16 \times 4{,}500 = 72{,}000 \) cm³/min, which is 72 L/min.

Practice 4: The pressure of the fan
{ .q-title }

=== "US customary"

    The fan requires 2,000 psi at 4,000 rpm. Estimate the pressure at 3,000 rpm.

    ??? question answer "Answer"
        The torque is proportional to the square of the speed: \( 2{,}000 \times (3{,}000 / 4{,}000)^2 = 1{,}125 \) psi.

=== "SI (metric)"

    The fan requires 14 MPa at 4,000 rpm. Estimate the pressure at 3,000 rpm.

    ??? question answer "Answer"
        The torque is proportional to the square of the speed: \( 14 \times (3{,}000 / 4{,}000)^2 = 7.9 \) MPa.

Practice 5: Use the animation
{ .q-title }

In the animation, run the fan at three flow rates, and record the speed and the pressure. Show that the pressure is proportional to the square of the speed.

??? question answer "Answer"
    For each pair of readings, the ratio of the pressures is equal to the square of the ratio of the speeds. In US customary units, 10 gpm gives approximately 2,310 rpm and 670 psi, and 20 gpm gives approximately 4,620 rpm and 2,670 psi: twice the speed, four times the pressure.

Practice 6: Exchanged hoses
{ .q-title }

After the air cart is connected to another tractor, the fan does not turn, although the lever is in the position for the flow. The auger operates in the wrong direction. State the cause of each observation.

??? question answer "Answer"
    The hoses of each motor are exchanged. At the auger motor, this reverses the direction. At the fan motor, the oil of the pump passes through the check valve from one port to the other and not through the motor, so the fan does not turn.

## Challenge problem

A new fill auger requires 2,200 in lb (250 N m) with wet grain, at a speed of 300 rpm. The pressure setting of the pump is 2,900 psi (20 MPa), and the designer permits at most 2,000 psi (14 MPa) at the motor for wet grain, so that a reserve remains. Motors are available with 4, 6, 8 and 10 in³/rev (65, 100, 125 and 160 cm³/rev). Select a motor, and calculate the pressure and the flow rate.

??? question "What a good answer includes"
    - The minimum displacement from the torque and the permitted pressure. US customary: \( V_d = 2\pi \times 2{,}200 / 2{,}000 = 6.9 \) in³/rev. SI: \( V_d = 2\pi \times 250 / 14{,}000{,}000 = 0.000112 \) m³, which is 112 cm³/rev.
    - The next larger motor: 8 in³/rev (125 cm³/rev).
    - The pressure with this motor: \( 2\pi \times 2{,}200 / 8 = 1{,}730 \) psi (\( 2\pi \times 250 / 0.000125 = 12.6 \) MPa).
    - The flow rate for 300 rpm: \( 8 \times 300 = 2{,}400 \) in³/min, which is 10.4 gpm (\( 125 \times 300 = 37{,}500 \) cm³/min, which is 37.5 L/min).
    - The largest torque at the pressure setting of the pump, as a check of the reserve: 3,690 in lb (398 N m).
    - A statement that these are ideal values, and that a real motor requires a somewhat higher pressure and flow rate.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[DCV]: directional control valve
*[SCV]: selective control valve
