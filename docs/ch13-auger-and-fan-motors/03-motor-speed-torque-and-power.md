# Lesson 13.3 Motor Speed, Torque and Power

<p class="lesson-path">Chapter 13. The Auger and the Fan: Hydraulic Motors | Lesson 13.3 of 3</p>

Lesson 13.1 calculated the auger motor of the air cart as an ideal motor: 385 rpm (400 rpm) and 1,570 psi (10.7 MPa) with grain. On the machine, a tachometer shows 366 rpm (380 rpm), and a gauge at the motor shows 1,750 psi (11.9 MPa). Later in the season, with wet grain, the auger stops, and the pressure is at its maximum. A dealer proposes a motor with twice the displacement.

The question for this lesson: why do the real values differ from the ideal values, how much power does a motor deliver, and what does a larger motor change?

After this lesson, you will be able to:

- Calculate the real speed and the real torque of a motor with its volumetric and mechanical efficiencies.
- Calculate the shaft power, the hydraulic power and the overall efficiency of a motor.
- Determine the three efficiencies of a motor from test data.
- Determine whether a motor turns its load or stalls.
- State the changes that a larger displacement causes.
- Select the displacement of a motor for a load and a speed.

The lesson builds on earlier lessons: the ideal speed \( N = Q / V_d \) and the ideal torque \( T = \Delta p \times V_d / 2\pi \) of a motor (Lesson 13.1); the hydraulic power \( P = p \times Q \) (Lesson 5.4); and the three efficiencies of a pump (Lesson 5.5).

## Compare an ideal motor with a real motor

The animation shows a motor that turns an auger. At the start, it has the values of the auger motor of the air cart.

<iframe class="interactive" src="interactive/motor-performance.html" title="The speed, torque and power of a motor: sliders for the flow rate and the torque of the load, buttons for three displacements, a checkbox for a real motor with losses, a drawing of the motor with a pressure gauge and an auger that turns, and a table that states the speed, the pressure, the largest torque, the shaft power, the hydraulic power and the overall efficiency"></iframe>

[Open the animation in a new tab](interactive/motor-performance.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the speed, the pressure, the shaft power and the hydraulic power of the ideal motor.
3. Select **Real motor**. Record the same four values, and the overall efficiency.
4. Increase the torque of the load in steps until the motor stalls. Record the torque at which it stalls, and compare it with the largest torque in the table.
5. Select **Reset**, and then the largest motor. Read the speed and the pressure.
6. Select the smallest motor with the start value of the load. Explain the result.
7. For the largest motor, find the flow rate that gives the speed of the start condition.

## The real speed: the volumetric efficiency

In an ideal motor, the whole flow rate turns the shaft. In a real motor, a small part of the oil passes through the clearances from the inlet to the outlet, or into the case, without turning the shaft. The **volumetric efficiency** \( \eta_v \) is the part of the flow rate that turns the shaft.

\[
N_\text{actual} = \eta_v \times \frac{Q}{V_d} \qquad \eta_v = \frac{Q_\text{theoretical}}{Q_\text{actual}}
\]

\( Q_\text{theoretical} = V_d \times N \) is the flow rate that an ideal motor requires for the speed \( N \), and \( Q_\text{actual} \) is the flow rate that the real motor receives.

This ratio is the inverse of the ratio for a pump in Lesson 5.5. A pump delivers less than its theoretical flow rate. A motor requires more than its theoretical flow rate.

The leakage increases with the pressure and with wear. A worn motor turns more slowly under load than a new motor at the same flow rate, and the volumetric efficiency is the best indication of its condition.

## The real torque: the mechanical efficiency

In an ideal motor, the whole pressure difference produces torque at the shaft. In a real motor, friction at the bearings, the seals and the moving parts consumes a part of this torque. The **mechanical efficiency** \( \eta_m \) is the part that reaches the shaft.

\[
T_\text{actual} = \eta_m \times \frac{\Delta p \times V_d}{2\pi} \qquad \eta_m = \frac{T_\text{actual}}{T_\text{theoretical}}
\]

On a machine, the load determines the torque, so the equation is used in its other form. A real motor requires a higher pressure than an ideal motor for the same load:

\[
\Delta p = \frac{2\pi \times T}{\eta_m \times V_d}
\]

If this pressure is above the maximum pressure of the supply, the motor stalls (Lesson 13.1).

The start is the most demanding condition. Friction is largest at a standstill, so a motor produces less torque at the start than during rotation. A motor that only just carries its load at speed does not start it. Catalogs state a starting torque for this reason.

## Power and the overall efficiency

<figure markdown>
![A motor shaft with a drum. A rope on the drum lifts a weight. The torque on the shaft is the force in the rope multiplied by the radius of the drum.](assets/torque-on-a-shaft.svg)
<figcaption>Figure 13.3-1. Torque is a force multiplied by its distance from the center of the shaft.</figcaption>
</figure>

The power at a shaft is the torque multiplied by the angular speed in radians per second:

\[
P_\text{shaft} = T \times \omega \qquad \omega = N \times \frac{2\pi\ \text{rad}}{1\ \text{rev}} \times \frac{1\ \text{min}}{60\ \text{s}}
\]

The power that the oil brings to the motor is the hydraulic power, \( P_\text{hydraulic} = \Delta p \times Q \). The **overall efficiency** compares the two:

\[
\eta_o = \frac{P_\text{shaft}}{P_\text{hydraulic}} = \eta_v \times \eta_m
\]

For a motor, the hydraulic power is the input and the shaft power is the output. For a pump, it is the reverse. The difference between the two powers becomes heat in the oil.

<p class="table-caption">Table 13.3-1. The three efficiencies of a motor, compared with those of a pump (Lesson 5.5).</p>

| Efficiency | Motor | Pump | Loss |
| --- | --- | --- | --- |
| Volumetric, \( \eta_v \) | Theoretical flow rate divided by the actual flow rate | Actual flow rate divided by the theoretical flow rate | Leakage through the clearances |
| Mechanical, \( \eta_m \) | Actual torque divided by the theoretical torque | Theoretical torque divided by the actual torque | Friction |
| Overall, \( \eta_o = \eta_v \times \eta_m \) | Shaft power divided by the hydraulic power | Hydraulic power divided by the shaft power | Both |

One error is common. The shaft power divided by \( \Delta p \times V_d \times N \) is the mechanical efficiency, not the overall efficiency, because \( V_d \times N \) is the theoretical flow rate and not the actual flow rate.

<p class="table-caption">Table 13.3-2. Typical overall efficiencies of motors at their rated conditions. These are ranges for orientation. The data sheet of the manufacturer applies.</p>

| Type of motor | Overall efficiency |
| --- | --- |
| Gear motor | 75% to 85% |
| Geroller motor | 75% to 85% |
| Vane motor | 75% to 85% |
| Piston motor | 85% to 95% |

The efficiencies are not constants. They decrease at a very low speed, where the leakage is a large part of the flow rate, and at a low pressure, where the friction is a large part of the torque.

## A larger motor exchanges speed for torque

<p class="table-caption">Table 13.3-3. The changes with a motor of twice the displacement, at the same flow rate and the same load.</p>

| Quantity | With twice the displacement |
| --- | --- |
| Speed | One half |
| Pressure that the load requires | One half |
| Largest torque at the maximum pressure | Twice as large |
| Power to the load | One half, because the speed is one half |

A larger motor does not add power. The power of the supply is its pressure multiplied by its flow rate, and the motor only converts it. A larger motor converts the same hydraulic power into a larger torque at a lower speed.

## The selection of a motor

The load states two requirements: a torque and a speed. The supply states two limits: a maximum pressure and a maximum flow rate.

1. Select a working pressure below the maximum pressure of the supply, so that a reserve remains for the start and for a larger load. A common value is approximately 70% of the relief valve setting.
2. Calculate the minimum displacement from the torque and this pressure: \( V_d = 2\pi \times T / (\eta_m \times \Delta p) \). Select the next larger motor of the catalog.
3. Calculate the flow rate for the speed: \( Q = V_d \times N / \eta_v \). Compare it with the flow rate that the supply delivers.
4. Compare the speed and the pressure with the limits on the data sheet of the motor: the maximum continuous pressure, the maximum speed and the minimum speed.
5. Compare the starting torque of the motor with the torque that the load requires at the start.

A small motor on a tractor with a large flow rate can exceed its maximum speed. The flow rate setting of the tractor DCV (SCV) is then reduced.

<p class="table-caption">Table 13.3-4. Hydraulic motors on agricultural machines, and the requirement that determines the selection. The manual of the machine applies.</p>

| Machine | Load of the motor | Requirement that determines the selection |
| --- | --- | --- |
| Planter | Vacuum fan | A high speed and a small torque. The flow rate at the full speed of the fan |
| Air cart | Fan for seed and fertilizer | A high speed for many hours. The hydraulic power that the tractor delivers continuously |
| Seed tender | Unloading auger | The torque at the start of a full auger, and the flow rate for the speed |
| Grain cart | Unloading auger | A large torque. A large motor at a low pressure, or a small motor at a high pressure |
| Combine header | Reel | The speed follows the ground speed. A flow control valve determines it |
| Rotary tiller | Rotor | A large torque with shock loads. Cross-port relief valves protect the motor |
| Belt conveyor | Drive pulley | A constant torque at a low speed |

The [applications page of the hydraulic motors site](https://alibulentkoc.github.io/hydraulic-motors/applications.html){target="_blank" rel="noopener"} has worked examples with calculators for these machines. The examples that are marked "Published data" use the values that manufacturers state, with links to the sources.

1. Open the example of the seed tender auger. Read the speed for the stated displacement and flow rate. Then find the flow rate for the speed at which the unloading rates are stated, and compare it with the range of flow rates that the manufacturer states.
2. Open the example of the air cart fan. Compare the flow rate that the motor requires at its full speed with the flow rate that the manufacturer demands from the tractor, and read the explanation of the difference.
3. Open the example of the grain cart auger. State why twice the flow rate does not give twice the unloading rate.
4. Open the [simulator](https://alibulentkoc.github.io/hydraulic-motors/simulator.html){target="_blank" rel="noopener"}, and select "Motor performance". Select the example of the worn motor. Compare the two parts of the lost power, leakage and friction, with those of the first example.

The [formulas page](https://alibulentkoc.github.io/hydraulic-motors/formulas.html){target="_blank" rel="noopener"} of the same site gives the motor equations in the forms with unit constants that data sheets use.

## Worked example 1: the real auger motor

=== "US customary"

    Given: the auger motor has a displacement of 6 in³/rev and receives 10 gpm. The auger requires 1,500 in lb. The volumetric efficiency is 95%, and the mechanical efficiency is 90%. The pressure at the outlet is zero.

    Find: (a) the speed, (b) the pressure at the inlet, (c) the shaft power and (d) the overall efficiency.

    Step 1: Speed.

    \[
    N = \eta_v \times \frac{Q}{V_d} = 0.95 \times \frac{10\ \text{gal/min} \times 231\ \text{in}^3/\text{gal}}{6\ \text{in}^3/\text{rev}} = 0.95 \times 385\ \text{rpm} = 366\ \text{rpm}
    \]

    Step 2: Pressure.

    \[
    \Delta p = \frac{2\pi \times T}{\eta_m \times V_d} = \frac{2\pi \times 1{,}500\ \text{in} \cdot \text{lb}}{0.90 \times 6\ \text{in}^3} = 1{,}745\ \text{psi}
    \]

    Step 3: Angular speed and shaft power.

    \[
    \omega = 366\ \frac{\text{rev}}{\text{min}} \times \frac{2\pi\ \text{rad}}{1\ \text{rev}} \times \frac{1\ \text{min}}{60\ \text{s}} = 38.3\ \frac{\text{rad}}{\text{s}}
    \]

    \[
    P_\text{shaft} = 1{,}500\ \text{in} \cdot \text{lb} \times 38.3\ \frac{\text{rad}}{\text{s}} = 57{,}450\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 8.7\ \text{hp}
    \]

    Step 4: Hydraulic power. The flow rate is \( 10 \times 231 / 60 = 38.5 \) in³/s.

    \[
    P_\text{hydraulic} = 1{,}745\ \frac{\text{lb}}{\text{in}^2} \times 38.5\ \frac{\text{in}^3}{\text{s}} = 67{,}180\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 10.2\ \text{hp}
    \]

    Step 5: Overall efficiency.

    \[
    \eta_o = \frac{57{,}450\ \text{in} \cdot \text{lb/s}}{67{,}180\ \text{in} \cdot \text{lb/s}} = 0.855 = 86\% \qquad \text{check: } 0.95 \times 0.90 = 0.855
    \]

    The real motor turns at 366 rpm with approximately 1,750 psi. These are the values that the tachometer and the gauge show. Of 10.2 hp of hydraulic power, 8.7 hp reaches the auger, and 1.5 hp becomes heat.

=== "SI (metric)"

    Given: the auger motor has a displacement of 100 cm³/rev and receives 40 L/min. The auger requires 170 N m. The volumetric efficiency is 95%, and the mechanical efficiency is 90%. The pressure at the outlet is zero.

    Find: (a) the speed, (b) the pressure at the inlet, (c) the shaft power and (d) the overall efficiency.

    Step 1: Speed.

    \[
    N = \eta_v \times \frac{Q}{V_d} = 0.95 \times \frac{40{,}000\ \text{cm}^3/\text{min}}{100\ \text{cm}^3/\text{rev}} = 0.95 \times 400\ \text{rpm} = 380\ \text{rpm}
    \]

    Step 2: Pressure, with the displacement in cubic meters.

    \[
    \Delta p = \frac{2\pi \times T}{\eta_m \times V_d} = \frac{2\pi \times 170\ \text{N} \cdot \text{m}}{0.90 \times 0.0001\ \text{m}^3} = 11{,}870{,}000\ \frac{\text{N}}{\text{m}^2} = 11.9\ \text{MPa}
    \]

    Step 3: Angular speed and shaft power.

    \[
    \omega = 380\ \frac{\text{rev}}{\text{min}} \times \frac{2\pi\ \text{rad}}{1\ \text{rev}} \times \frac{1\ \text{min}}{60\ \text{s}} = 39.8\ \frac{\text{rad}}{\text{s}}
    \]

    \[
    P_\text{shaft} = 170\ \text{N} \cdot \text{m} \times 39.8\ \frac{\text{rad}}{\text{s}} = 6{,}770\ \text{W} = 6.8\ \text{kW}
    \]

    Step 4: Hydraulic power. The flow rate is \( 40 / 60{,}000 = 0.000667 \) m³/s.

    \[
    P_\text{hydraulic} = 11{,}870{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 7{,}910\ \text{W} = 7.9\ \text{kW}
    \]

    Step 5: Overall efficiency.

    \[
    \eta_o = \frac{6.77\ \text{kW}}{7.91\ \text{kW}} = 0.855 = 86\% \qquad \text{check: } 0.95 \times 0.90 = 0.855
    \]

    The real motor turns at 380 rpm with 11.9 MPa. These are the values that the tachometer and the gauge show. Of 7.9 kW of hydraulic power, 6.8 kW reaches the auger, and 1.1 kW becomes heat.

The efficiencies are example values. The efficiencies of a real motor are read from its data sheet for the speed and the pressure of the application.

## Worked example 2: the efficiencies from a test

=== "US customary"

    Given: a motor with a displacement of 6 in³/rev is tested. At a pressure difference of 1,800 psi, it turns at 350 rpm, receives 9.6 gpm and produces 1,550 in lb.

    Find: the volumetric, the mechanical and the overall efficiency.

    Step 1: Theoretical flow rate for the measured speed, and the volumetric efficiency.

    \[
    Q_\text{theoretical} = V_d \times N = 6\ \frac{\text{in}^3}{\text{rev}} \times 350\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 9.09\ \text{gpm} \qquad \eta_v = \frac{9.09\ \text{gpm}}{9.6\ \text{gpm}} = 0.95
    \]

    Step 2: Theoretical torque for the measured pressure, and the mechanical efficiency.

    \[
    T_\text{theoretical} = \frac{1{,}800\ \text{lb/in}^2 \times 6\ \text{in}^3}{2\pi} = 1{,}720\ \text{in} \cdot \text{lb} \qquad \eta_m = \frac{1{,}550\ \text{in} \cdot \text{lb}}{1{,}720\ \text{in} \cdot \text{lb}} = 0.90
    \]

    Step 3: Overall efficiency.

    \[
    \eta_o = \eta_v \times \eta_m = 0.95 \times 0.90 = 0.85
    \]

    The motor has a volumetric efficiency of 95%, a mechanical efficiency of 90% and an overall efficiency of 85%.

=== "SI (metric)"

    Given: a motor with a displacement of 100 cm³/rev is tested. At a pressure difference of 12 MPa, it turns at 350 rpm, receives 37 L/min and produces 172 N m.

    Find: the volumetric, the mechanical and the overall efficiency.

    Step 1: Theoretical flow rate for the measured speed, and the volumetric efficiency.

    \[
    Q_\text{theoretical} = V_d \times N = 100\ \frac{\text{cm}^3}{\text{rev}} \times 350\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 35\ \frac{\text{L}}{\text{min}} \qquad \eta_v = \frac{35\ \text{L/min}}{37\ \text{L/min}} = 0.95
    \]

    Step 2: Theoretical torque for the measured pressure, and the mechanical efficiency.

    \[
    T_\text{theoretical} = \frac{12{,}000{,}000\ \text{N/m}^2 \times 0.0001\ \text{m}^3}{2\pi} = 191\ \text{N} \cdot \text{m} \qquad \eta_m = \frac{172\ \text{N} \cdot \text{m}}{191\ \text{N} \cdot \text{m}} = 0.90
    \]

    Step 3: Overall efficiency.

    \[
    \eta_o = \eta_v \times \eta_m = 0.95 \times 0.90 = 0.85
    \]

    The motor has a volumetric efficiency of 95%, a mechanical efficiency of 90% and an overall efficiency of 85%.

A check is possible with the two powers: the shaft power from the measured torque and speed, divided by the hydraulic power from the measured pressure and flow rate, gives the same overall efficiency.

## Back to the air cart

The question was why the real values differ from the ideal values, how much power a motor delivers, and what a larger motor changes.

The real motor is slower than the ideal motor, because a part of the flow rate leaks inside the motor, and it requires a higher pressure, because friction consumes a part of the torque. With a volumetric efficiency of 95% and a mechanical efficiency of 90%, the auger motor turns at 366 rpm (380 rpm) and requires 1,750 psi (11.9 MPa). It delivers 8.7 hp (6.8 kW) to the auger from 10.2 hp (7.9 kW) of hydraulic power.

=== "US customary"

    Wet grain requires approximately 2,600 in lb. The motor then requires \( 2\pi \times 2{,}600 / (0.90 \times 6) = 3{,}030 \) psi, which is above the maximum pressure of 2,900 psi. The motor stalls.

    A motor with 12 in³/rev requires one half of this pressure, 1,510 psi, so it turns the wet grain with a reserve. At 10 gpm, it turns at 183 rpm, one half of the speed, so the tank is filled in twice the time. For the first speed, the flow rate setting is increased to 20 gpm, if the tractor delivers it.

=== "SI (metric)"

    Wet grain requires approximately 290 N m. The motor then requires \( 2\pi \times 290 / (0.90 \times 0.0001) = 20{,}200{,}000 \) N/m², which is 20.2 MPa and above the maximum pressure of 20 MPa. The motor stalls.

    A motor with 200 cm³/rev requires one half of this pressure, 10.1 MPa, so it turns the wet grain with a reserve. At 40 L/min, it turns at 190 rpm, one half of the speed, so the tank is filled in twice the time. For the first speed, the flow rate setting is increased to 80 L/min, if the tractor delivers it.

The larger motor does not add power. It converts the pressure and the flow rate of the tractor into a larger torque at a lower speed.

## Check your understanding

Check your understanding 1: A worn motor
{ .q-title }

A motor has become slower under load during some years, although the flow rate to it is the same. Without load, its speed is almost normal. Which efficiency has decreased, and why does the load have an effect?

??? question answer "Answer"
    The volumetric efficiency. Wear has increased the clearances, and the leakage through a clearance increases with the pressure. Without load, the pressure is low and the leakage is small. Under load, a larger part of the flow rate passes through the clearances.

Check your understanding 2: The inverse ratio
{ .q-title }

The volumetric efficiency of a pump is the actual flow rate divided by the theoretical flow rate. For a motor, it is the theoretical flow rate divided by the actual flow rate. Why?

??? question answer "Answer"
    An efficiency is the useful part divided by the total. A pump with leakage delivers less than its theoretical flow rate, so the actual flow rate is the useful part. A motor with leakage requires more than its theoretical flow rate, so the theoretical flow rate, which turns the shaft, is the useful part.

Check your understanding 3: More power
{ .q-title }

An owner replaces a motor by a larger motor "to get more power at the auger". The flow rate and the load are the same. Is the power at the auger larger?

??? question answer "Answer"
    No. The speed is lower and the torque of the load is the same, so the power at the auger is lower. A larger motor increases the largest possible torque. More power requires a higher flow rate or a higher pressure from the supply.

Check your understanding 4: The start
{ .q-title }

A conveyor motor carries its load at speed with a pressure close to the relief valve setting. After a stop with a full conveyor, it does not start. Explain.

??? question answer "Answer"
    Friction is largest at a standstill, so the starting torque of a motor is lower than its torque at speed, and a full conveyor requires more torque at the start. The pressure for the start is above the relief valve setting. A motor with a larger displacement, or a start with an empty conveyor, is the solution.

## What to remember

- The real speed is \( N = \eta_v \times Q / V_d \). Leakage reduces the speed.
- The real pressure for a load is \( \Delta p = 2\pi \times T / (\eta_m \times V_d) \). Friction increases the pressure.
- For a motor, \( \eta_v \) is the theoretical flow rate divided by the actual flow rate, and \( \eta_m \) is the actual torque divided by the theoretical torque. Both ratios are the inverse of those for a pump.
- The shaft power is \( T \times \omega \), with \( \omega \) in radians per second. The hydraulic power is \( \Delta p \times Q \).
- The overall efficiency is the shaft power divided by the hydraulic power, and \( \eta_o = \eta_v \times \eta_m \).
- A motor with twice the displacement turns at one half of the speed and requires one half of the pressure. It does not add power.
- A motor is selected from the torque and a working pressure with a reserve, and then from the speed and the available flow rate.
- A motor produces less torque at the start than at speed.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. A real motor receives the same flow rate as an ideal motor of the same displacement. How does its speed compare?**

- It is higher
- It is lower
- It is the same

A part of the flow rate leaks inside the motor and does not turn the shaft.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. A real motor drives the same load as an ideal motor of the same displacement. How does its pressure compare?**

- It is higher
- It is lower
- It is the same

Friction consumes a part of the torque, so a higher pressure is required for the same load.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. What is the overall efficiency of a motor?**

- The hydraulic power divided by the shaft power
- The actual flow rate divided by the theoretical flow rate
- The shaft power divided by the hydraulic power

For a motor, the shaft power is the output and the hydraulic power is the input.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A motor is replaced by a motor with twice the displacement. The flow rate and the load are the same. What changes?**

- The speed doubles
- The speed and the pressure are one half
- The power to the load doubles

Each revolution requires twice the oil, and the same pressure produces twice the torque.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. A motor has a volumetric efficiency of 90% and a mechanical efficiency of 90%. What is its overall efficiency?**

- 81%
- 90%
- 180%

The overall efficiency is the product: 0.90 multiplied by 0.90 is 0.81.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. At which condition does a motor produce the smallest torque for a given pressure?**

- At its rated speed
- At its maximum speed
- At the start, from a standstill

Friction is largest at a standstill.
{: .why }
</div>

## Practice questions

Practice 1: The real speed
{ .q-title }

=== "US customary"

    A motor with 4.5 in³/rev receives 8 gpm. Its volumetric efficiency is 92%. Calculate the speed.

    ??? question answer "Answer"
        The ideal speed is \( 8 \times 231 / 4.5 = 411 \) rpm. The real speed is \( 0.92 \times 411 = 378 \) rpm.

=== "SI (metric)"

    A motor with 80 cm³/rev receives 30 L/min. Its volumetric efficiency is 92%. Calculate the speed.

    ??? question answer "Answer"
        The ideal speed is \( 30{,}000 / 80 = 375 \) rpm. The real speed is \( 0.92 \times 375 = 345 \) rpm.

Practice 2: The real torque
{ .q-title }

=== "US customary"

    A motor with 9 in³/rev has a pressure difference of 2,000 psi. Its mechanical efficiency is 88%. Calculate the torque at the shaft.

    ??? question answer "Answer"
        The ideal torque is \( 2{,}000 \times 9 / (2\pi) = 2{,}865 \) in lb. The real torque is \( 0.88 \times 2{,}865 = 2{,}520 \) in lb.

=== "SI (metric)"

    A motor with 160 cm³/rev has a pressure difference of 14 MPa. Its mechanical efficiency is 88%. Calculate the torque at the shaft.

    ??? question answer "Answer"
        The ideal torque is \( 14{,}000{,}000 \times 0.00016 / (2\pi) = 357 \) N m. The real torque is \( 0.88 \times 357 = 314 \) N m.

Practice 3: Does the motor stall?
{ .q-title }

=== "US customary"

    A load requires 3,000 in lb from a motor with 12 in³/rev and a mechanical efficiency of 90%. The relief valve setting is 2,500 psi. (a) Calculate the pressure that the load requires. (b) Does the motor turn?

    ??? question answer "Answer"
        (a) \( \Delta p = 2\pi \times 3{,}000 / (0.90 \times 12) = 1{,}750 \) psi. (b) Yes. The pressure is below the relief valve setting.

=== "SI (metric)"

    A load requires 400 N m from a motor with 200 cm³/rev and a mechanical efficiency of 90%. The relief valve setting is 17.5 MPa. (a) Calculate the pressure that the load requires. (b) Does the motor turn?

    ??? question answer "Answer"
        (a) \( \Delta p = 2\pi \times 400 / (0.90 \times 0.0002) = 13{,}960{,}000 \) N/m², which is 14.0 MPa. (b) Yes. The pressure is below the relief valve setting.

Practice 4: The shaft power
{ .q-title }

=== "US customary"

    A motor produces 1,200 in lb at 300 rpm. Calculate the shaft power.

    ??? question answer "Answer"
        \( \omega = 300 \times 2\pi / 60 = 31.4 \) rad/s. \( P = 1{,}200 \times 31.4 = 37{,}700 \) in lb/s, which is \( 37{,}700 / 6{,}600 = 5.7 \) hp.

=== "SI (metric)"

    A motor produces 150 N m at 300 rpm. Calculate the shaft power.

    ??? question answer "Answer"
        \( \omega = 300 \times 2\pi / 60 = 31.4 \) rad/s. \( P = 150 \times 31.4 = 4{,}710 \) W, which is 4.7 kW.

Practice 5: The efficiencies from a test
{ .q-title }

=== "US customary"

    A motor with 4 in³/rev is tested. At 2,000 psi, it turns at 500 rpm, receives 9.5 gpm and produces 1,150 in lb. Calculate the three efficiencies.

    ??? question answer "Answer"
        \( Q_\text{theoretical} = 4 \times 500 / 231 = 8.66 \) gpm, so \( \eta_v = 8.66 / 9.5 = 0.91 \). \( T_\text{theoretical} = 2{,}000 \times 4 / (2\pi) = 1{,}273 \) in lb, so \( \eta_m = 1{,}150 / 1{,}273 = 0.90 \). \( \eta_o = 0.91 \times 0.90 = 0.82 \).

=== "SI (metric)"

    A motor with 65 cm³/rev is tested. At 14 MPa, it turns at 500 rpm, receives 35.5 L/min and produces 131 N m. Calculate the three efficiencies.

    ??? question answer "Answer"
        \( Q_\text{theoretical} = 65 \times 500 / 1{,}000 = 32.5 \) L/min, so \( \eta_v = 32.5 / 35.5 = 0.92 \). \( T_\text{theoretical} = 14{,}000{,}000 \times 0.000065 / (2\pi) = 145 \) N m, so \( \eta_m = 131 / 145 = 0.90 \). \( \eta_o = 0.92 \times 0.90 = 0.83 \).

Practice 6: The flow rate for a speed
{ .q-title }

=== "US customary"

    A reel must turn at 250 rpm. Its motor has 11 in³/rev and a volumetric efficiency of 93%. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = V_d \times N / \eta_v = 11 \times 250 / 0.93 = 2{,}957 \) in³/min, which is \( 2{,}957 / 231 = 12.8 \) gpm.

=== "SI (metric)"

    A reel must turn at 250 rpm. Its motor has 200 cm³/rev and a volumetric efficiency of 93%. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = V_d \times N / \eta_v = 200 \times 250 / 0.93 = 53{,}760 \) cm³/min, which is 53.8 L/min.

Practice 7: Use the animation
{ .q-title }

In the animation, select **Real motor** with the start values. Record the shaft power, the hydraulic power and the overall efficiency. Then calculate the power that becomes heat.

??? question answer "Answer"
    In US customary units: 8.7 hp, 10.2 hp and 86%, so 1.5 hp becomes heat. In SI units: 6.8 kW, 7.9 kW and 86%, so 1.1 kW becomes heat.

## Challenge problem

The conveyor of a bale wagon requires 2,200 in lb (250 N m) at 150 rpm. The tractor delivers up to 15 gpm (57 L/min), and its relief valve setting is 2,500 psi (17.5 MPa). Motors with 6, 12 and 18 in³/rev (100, 200 and 300 cm³/rev) are available, with a mechanical efficiency of 90% and a volumetric efficiency of 95%. Select a motor so that the working pressure is at most 70% of the relief valve setting, and calculate the flow rate.

??? question "What a good answer includes"
    - The pressure limit: 70% of the relief valve setting is 1,750 psi (12.25 MPa).
    - US customary: with \( \Delta p = 2\pi \times T / (\eta_m \times V_d) \), the three motors require approximately 2,560 psi, 1,280 psi and 850 psi. The motor with 12 in³/rev is the smallest that is suitable. The flow rate is \( 12 \times 150 / 0.95 = 1{,}895 \) in³/min, which is 8.2 gpm.
    - SI: the three motors require approximately 17.5 MPa, 8.7 MPa and 5.8 MPa. The motor with 200 cm³/rev is the smallest that is suitable. The flow rate is \( 200 \times 150 / 0.95 = 31{,}600 \) cm³/min, which is 31.6 L/min.
    - The flow rate is within the flow rate that the tractor delivers.
    - A check of the starting torque of the motor against the torque of a full conveyor at the start, and of the speed against the minimum speed on the data sheet.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
*[SCV]: selective control valve
