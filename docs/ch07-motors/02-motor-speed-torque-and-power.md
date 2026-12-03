# Lesson 7.2 Motor Speed, Torque and Power

<p class="lesson-path">Chapter 7. Motors and Rotary Actuators | Lesson 7.2 of 2</p>

**A practical question.** The auger of a grain cart works well with dry grain. With wet, heavy grain it slows down and stops, and the tractor's hydraulic system makes a hissing sound. The flow from the tractor has not changed. A dealer suggests a motor with a larger displacement. What will the larger motor change?

## What you will be able to do

After this lesson, you will be able to:

- Calculate the speed of a motor from the flow and the displacement.
- Calculate the torque of a motor from the pressure and the displacement.
- Calculate the pressure that a load torque needs, and tell if the motor will turn or stall.
- Calculate the power of a motor and its overall efficiency.
- Explain what changes when a motor with a larger displacement is fitted.

## Before you start

This lesson uses these ideas:

- Flow sets the speed of a motor. Pressure sets its torque (Lesson 7.1).
- The torque and the power of a pump, and the three efficiencies (Lesson 5.3).
- Hydraulic power: \( P = p \times Q \) (Lesson 2.3).

One point about pressure. The torque of a motor comes from the **pressure difference** between its two ports: the pressure at the inlet minus the pressure at the outlet. Its symbol is \( \Delta p \) (say "delta p"). When the outlet goes straight to the reservoir, the outlet pressure is close to zero, and \( \Delta p \) is close to the inlet pressure.

## Speed

Each turn of the shaft takes one displacement of oil:

\[
N_\text{theoretical} = \frac{Q}{V_d}
\]

A little oil leaks past the moving parts and does not turn the shaft. The **volumetric efficiency** \( \eta_v \) is the share of the flow that does:

\[
N_\text{actual} = \eta_v \times \frac{Q}{V_d}
\]

## Torque

In one turn, the oil does the work \( \Delta p \times V_d \), and the shaft does the work \( T \times 2\pi \). With no friction these are equal:

\[
T_\text{theoretical} = \frac{\Delta p \times V_d}{2\pi}
\]

This is the pump equation of Lesson 5.3. Friction inside the motor takes part of the torque. The **mechanical efficiency** \( \eta_m \) is the share that reaches the shaft:

\[
T_\text{actual} = \eta_m \times \frac{\Delta p \times V_d}{2\pi}
\]

<figure markdown>
![A motor shaft with a drum. A rope on the drum lifts a weight. The torque on the shaft is the force in the rope multiplied by the radius of the drum.](assets/torque-on-a-shaft.svg)
<figcaption>Figure 7.2-1. Torque is a force multiplied by its distance from the center of the shaft.</figcaption>
</figure>

### The load sets the pressure

A motor does not choose its pressure. The load needs a certain torque, and the pressure rises until the motor gives that torque. Rearrange the torque equation:

\[
\Delta p = \frac{2\pi \times T}{\eta_m \times V_d}
\]

If this pressure is above the relief setting, the motor **stalls**: it stops, and the pump flow passes through the relief valve as heat. The hiss in the practical question is the relief valve.

Starting is the hardest moment. A motor gives less torque from a standstill than when it turns, because friction is highest at rest. A motor that only just carries its load when it runs may not start it.

## Power

The power at the shaft is the torque multiplied by the angular speed:

\[
P_\text{shaft} = T \times \omega \qquad \omega = N \times \frac{2\pi}{60}
\]

The power that the oil brings to the motor is \( \Delta p \times Q \). The **overall efficiency** compares the two:

\[
\eta_o = \frac{P_\text{shaft}}{\Delta p \times Q} = \eta_v \times \eta_m
\]

For a motor, the hydraulic power is the power **in** and the shaft power is the power **out**. For a pump it is the other way around.

## A larger motor: a trade

<p class="table-caption">Table 7.2-1. What a larger displacement changes, at the same flow and the same load.</p>

| Quantity | With a motor of twice the displacement |
| --- | --- |
| Speed | One half |
| Pressure that the load needs | One half |
| Largest torque at the relief setting | Twice as large |
| Power to the load | One half, because the speed is one half |

A larger motor trades speed for torque. This answers the practical question: the larger motor needs less pressure to turn the wet grain, so it does not stall. It also turns the auger slower, so the cart takes longer to unload unless the tractor can supply more flow.

## See it work

A hydraulic motor turns an auger. Predict first, then try each step.

<iframe class="interactive" src="interactive/motor-performance.html" title="Motor speed, torque and power: sliders for the flow and the load torque, buttons for three motor sizes, a checkbox for a real motor with losses, a drawing of the motor turning an auger with a pressure gauge, and tiles that state the speed, the pressure and the power"></iframe>

[Open the animation in a new tab](interactive/motor-performance.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Read the speed and the pressure. Then double the flow and read them again.
3. Return the flow to its first value. Increase the load torque in steps and watch the pressure.
4. Keep increasing the load until the motor stalls. Read the message.
5. Choose the larger motor. Read the speed and the pressure.
6. Choose the smallest motor with the first load. Find out why it stalls.
7. Select **Real motor**. Compare the speed and the pressure with the values with no losses.

The table and the tiles state the same results as text.

!!! example "Full simulation"
    The [motor applications page](https://alibulentkoc.github.io/hydraulic-motors/applications.html){target="_blank" rel="noopener"} has worked examples with calculators for the machines in Table 7.2-2: planter vacuum fan, air cart fan, seed auger, grain cart auger, header reel, clean grain elevator and tillage rotor. The [formulas page](https://alibulentkoc.github.io/hydraulic-motors/formulas.html){target="_blank" rel="noopener"} gives the motor equations in SI and US forms.
    
    The [hydraulic dynamometer activity](https://alibulentkoc.github.io/hydraulic-dynamometer/){target="_blank" rel="noopener"} measures the torque and the power of a motor on a test rig.

## A complete machine: the granular spreader truck

A spreader truck carries dry fertilizer or lime in a hopper. It has two hydraulic motors, and each one does a different job. Operate the drawing first. Then read the circuit.

The conveyor motor turns slowly with a high torque. It moves a belt or a chain on the floor of the hopper. The belt carries a layer of material under the gate to the rear. The belt speed and the gate opening set how much material leaves the hopper each minute.

The spinner motor turns fast with a low torque. It turns a disc that throws the material in a wide band behind the truck. The spinner speed sets the width of the band.

<iframe class="interactive" src="interactive/spreader.html?v=7" title="Granular spreader truck: sliders for the flow to the conveyor motor, the flow to the spinner motor and the ground speed, a lever for manual or automatic rate control, a lever for dry or wet material, a drawing of the truck from above and from the side, the circuit with ISO symbols for one pump, a priority valve and two motors, and tiles that state the application rate, the belt speed, the spinner speed and the band width"></iframe>

[Open the animation in a new tab](interactive/spreader.html){target="_blank" rel="noopener"}

### Read the circuit

One pump supplies both motors. Follow the oil from the bottom to the top.

1. The square with the letter M is the engine. The circle with a triangle that points out is the fixed pump. The line below it comes from the reservoir.
2. The square with an arrow and a spring, at the right of the pump, is the main relief valve. Its arrow is not in line with the ports, so the valve is closed.
3. The frame with the dash-dot line above the pump is the priority valve. The frame shows that the parts inside are one valve. It has three ports: the inlet below, the priority port at the left and the port for the remaining flow at the right.
    - The two arcs with a long arrow are an adjustable orifice in the priority line. Its opening sets the flow to the conveyor motor.
    - The three boxes are the positions of the compensator spool. The lines of the ports end at the box that is in use.
    - The left box is the rest position, with the pump off. The spring holds it there. The inlet connects to the priority port, and the right port is closed.
    - The middle box, with dashed sides, is the working position. The inlet connects to both ports, so oil flows to both motors. With the pump on, the spool is here, and the drawing shows this box at the ports.
    - The right box is the other end position. The inlet connects to the right port only.
    - The long lines above and below the boxes mean that the spool can stop at any place between the end positions. In the working position it opens one port more and the other port less until the flows are correct.
    - The two dashed lines outside the boxes are pilot lines. One brings the pressure before the orifice to the right end of the spool. The other brings the pressure after the orifice to the spring end.
    - The spool moves until the pressure difference across the orifice balances the spring. A constant pressure difference across an orifice gives a constant flow (Lesson 9.1). All the flow above this value leaves at the right port.
4. The circle with a triangle that points in is a motor. The oil leaves each motor and returns to the reservoir.
5. The second relief valve, at the left, protects the conveyor motor line. It opens when the belt cannot move.
6. The square with two arcs and a long arrow, below the spinner motor, is an adjustable flow control valve with three ports. It sends a set flow to the spinner motor and returns the remaining flow to the reservoir.
7. The dashed line from the rate controller is an electrical signal. It is not an oil line.

Why a priority valve? Two motors on one pump do not share the flow by themselves. The oil takes the easier path, so a change of load at one motor changes the speed of the other. The priority valve gives the conveyor motor its set flow at any load. The application rate depends on this flow, so the conveyor comes first.

### Try this

1. Answer the prediction question at the top.
2. Increase the flow to the conveyor motor. Read the belt speed and the application rate.
3. Read the flow at the right port of the priority valve. Add it to the conveyor flow, and compare the sum with the pump flow.
4. Set both flows to their largest values. Find out why the spinner motor does not get its set flow.
5. Return to the first values and increase the ground speed. Read the application rate again.
6. Select Automatic and change the ground speed. Watch the flow at the priority valve.
7. Select Wet, packed. Find the relief valve that opens, and read the pressures.

### The application rate, step by step

The values are the first values of the animation.

=== "US customary"

    The flow to the conveyor motor is 4 gpm, and the motor displacement is 12 in³/rev. A 6:1 gearbox is between the motor and the drive roller. The roller diameter is 6 in.

    \[
    N_\text{motor} = \frac{4\ \text{gal/min} \times 231\ \text{in}^3/\text{gal}}{12\ \text{in}^3/\text{rev}} = 77\ \text{rpm}
    \qquad
    N_\text{roller} = \frac{77\ \text{rpm}}{6} = 12.8\ \text{rpm}
    \]

    \[
    v_\text{belt} = \pi \times 6\ \text{in} \times 12.8\ \text{rev/min} \times \frac{1\ \text{ft}}{12\ \text{in}} = 20.2\ \text{ft/min}
    \]

    The gate opening is 1.5 in by 30 in, which is 0.3125 ft². The material weighs 60 lb/ft³.

    \[
    \text{Material each minute} = 20.2\ \text{ft/min} \times 0.3125\ \text{ft}^2 \times 60\ \text{lb/ft}^3 = 378\ \text{lb/min}
    \]

    The ground speed is 10 mph, which is 880 ft/min. The band is 51 ft wide.

    \[
    \text{Area each minute} = 880\ \text{ft/min} \times 51\ \text{ft} \times \frac{1\ \text{acre}}{43{,}560\ \text{ft}^2} = 1.03\ \text{acre/min}
    \]

    \[
    \text{Application rate} = \frac{378\ \text{lb/min}}{1.03\ \text{acre/min}} \approx 370\ \text{lb/acre}
    \]

=== "SI (metric)"

    The flow to the conveyor motor is 15 L/min, and the motor displacement is 200 cm³/rev. A 6:1 gearbox is between the motor and the drive roller. The roller diameter is 150 mm.

    \[
    N_\text{motor} = \frac{15\ \text{L/min} \times 1{,}000\ \text{cm}^3/\text{L}}{200\ \text{cm}^3/\text{rev}} = 75\ \text{rpm}
    \qquad
    N_\text{roller} = \frac{75\ \text{rpm}}{6} = 12.5\ \text{rpm}
    \]

    \[
    v_\text{belt} = \pi \times 0.150\ \text{m} \times 12.5\ \text{rev/min} = 5.89\ \text{m/min}
    \]

    The gate opening is 40 mm by 750 mm, which is 0.030 m². The material has a density of 1,000 kg/m³.

    \[
    \text{Material each minute} = 5.89\ \text{m/min} \times 0.030\ \text{m}^2 \times 1{,}000\ \text{kg/m}^3 = 177\ \text{kg/min}
    \]

    The ground speed is 16 km/h, which is 267 m/min. The band is 15.2 m wide.

    \[
    \text{Area each minute} = 267\ \text{m/min} \times 15.2\ \text{m} \times \frac{1\ \text{ha}}{10{,}000\ \text{m}^2} = 0.405\ \text{ha/min}
    \]

    \[
    \text{Application rate} = \frac{177\ \text{kg/min}}{0.405\ \text{ha/min}} \approx 435\ \text{kg/ha}
    \]

A motor turns the flow into a speed. The machine turns that speed into the quantity that the farmer needs, here the application rate. This is why a rate controller measures the ground speed and changes the flow to the conveyor motor.

## Worked example: a motor on an auger

An internal gear motor turns the auger of a grain cart.

=== "US customary"

    **Given:** the displacement is 6 in³/rev. The flow is 10 gpm. The auger needs a torque of 150 lb-ft. The volumetric efficiency is 95% and the mechanical efficiency is 90%. The motor outlet is at zero pressure, and the relief valve is set at 3,000 psi.

    **Find:** (a) the speed, (b) the pressure at the motor inlet, (c) the power at the shaft and (d) the overall efficiency.

    **Step 1. Speed.**

    \[
    N_\text{theoretical} = \frac{10\ \text{gal/min} \times 231\ \text{in}^3/\text{gal}}{6\ \text{in}^3/\text{rev}} = 385\ \text{rpm}
    \]

    \[
    N_\text{actual} = 0.95 \times 385\ \text{rpm} = 366\ \text{rpm}
    \]

    **Step 2. Torque in inch-pounds.**

    \[
    T = 150\ \text{lb} \cdot \text{ft} \times \frac{12\ \text{in}}{1\ \text{ft}} = 1{,}800\ \text{in} \cdot \text{lb}
    \]

    **Step 3. Pressure.**

    \[
    \Delta p = \frac{2\pi \times T}{\eta_m \times V_d} = \frac{2\pi \times 1{,}800\ \text{in} \cdot \text{lb}}{0.90 \times 6\ \text{in}^3} = 2{,}090\ \text{psi}
    \]

    This is below the relief setting of 3,000 psi, so the motor turns.

    **Step 4. Shaft power.**

    \[
    \omega = 366\ \frac{\text{rev}}{\text{min}} \times \frac{2\pi\ \text{rad}}{1\ \text{rev}} \times \frac{1\ \text{min}}{60\ \text{s}} = 38.3\ \frac{\text{rad}}{\text{s}}
    \]

    \[
    P_\text{shaft} = 1{,}800\ \text{in} \cdot \text{lb} \times 38.3\ \frac{\text{rad}}{\text{s}} = 68{,}940\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 10.4\ \text{hp}
    \]

    **Step 5. Power in and overall efficiency.** The flow is \( 10 \times 231 / 60 = 38.5 \) in³/s.

    \[
    P_\text{in} = \Delta p \times Q = 2{,}090\ \frac{\text{lb}}{\text{in}^2} \times 38.5\ \frac{\text{in}^3}{\text{s}} = 80{,}470\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 12.2\ \text{hp}
    \]

    \[
    \eta_o = \frac{10.4\ \text{hp}}{12.2\ \text{hp}} = 0.85 = 85\%
    \]

    **Check:** \( \eta_v \times \eta_m = 0.95 \times 0.90 = 0.855 \). The two results agree.

    **What the answer means:** the auger turns at 366 rpm and the gauge reads about 2,100 psi. The motor uses about 70% of the pressure that the system can give, so it has a margin for heavier grain.

=== "SI (metric)"

    **Given:** the displacement is 100 cm³/rev. The flow is 40 L/min. The auger needs a torque of 200 N-m. The volumetric efficiency is 95% and the mechanical efficiency is 90%. The motor outlet is at zero pressure, and the relief valve is set at 21 MPa.

    **Find:** (a) the speed, (b) the pressure at the motor inlet, (c) the power at the shaft and (d) the overall efficiency.

    **Step 1. Speed.**

    \[
    N_\text{theoretical} = \frac{40\ \text{L/min} \times 1{,}000\ \text{cm}^3/\text{L}}{100\ \text{cm}^3/\text{rev}} = 400\ \text{rpm}
    \]

    \[
    N_\text{actual} = 0.95 \times 400\ \text{rpm} = 380\ \text{rpm}
    \]

    **Step 2. Displacement in cubic meters.**

    \[
    V_d = 100\ \text{cm}^3 \times \frac{1\ \text{m}^3}{1{,}000{,}000\ \text{cm}^3} = 0.0001\ \text{m}^3
    \]

    **Step 3. Pressure.**

    \[
    \Delta p = \frac{2\pi \times T}{\eta_m \times V_d} = \frac{2\pi \times 200\ \text{N} \cdot \text{m}}{0.90 \times 0.0001\ \text{m}^3} = 13{,}960{,}000\ \frac{\text{N}}{\text{m}^2} = 14.0\ \text{MPa}
    \]

    This is below the relief setting of 21 MPa, so the motor turns.

    **Step 4. Shaft power.**

    \[
    \omega = 380\ \frac{\text{rev}}{\text{min}} \times \frac{2\pi\ \text{rad}}{1\ \text{rev}} \times \frac{1\ \text{min}}{60\ \text{s}} = 39.8\ \frac{\text{rad}}{\text{s}}
    \]

    \[
    P_\text{shaft} = 200\ \text{N} \cdot \text{m} \times 39.8\ \frac{\text{rad}}{\text{s}} = 7{,}960\ \text{W} = 7.96\ \text{kW}
    \]

    **Step 5. Power in and overall efficiency.** The flow is \( 40 / 60{,}000 = 0.000667 \) m³/s.

    \[
    P_\text{in} = \Delta p \times Q = 13{,}960{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 9{,}310\ \text{W} = 9.31\ \text{kW}
    \]

    \[
    \eta_o = \frac{7.96\ \text{kW}}{9.31\ \text{kW}} = 0.855 = 85.5\%
    \]

    **Check:** \( \eta_v \times \eta_m = 0.95 \times 0.90 = 0.855 \). The two results agree.

    **What the answer means:** the auger turns at 380 rpm and the gauge reads about 14 MPa. The motor uses about two thirds of the pressure that the system can give, so it has a margin for heavier grain.

**Assumptions:** the flow, the load and the oil temperature are steady. The efficiencies are example values. Pressure losses in the hoses and the valve are ignored, so the pump must give a little more pressure than the motor inlet shows.

## Check your understanding

??? question "Check your understanding 1: Twice the load"
    The load torque on a motor doubles. The flow stays the same and the motor does not stall. What happens to the speed, the pressure and the power?

    **Answer:** the speed stays almost the same. The pressure doubles. The power doubles.

    **Why:** flow sets speed. Torque needs pressure in proportion. Power is torque multiplied by speed.

??? question "Check your understanding 2: A motor that will not start"
    A conveyor motor turns a loaded belt without trouble once it runs. After a stop with a full belt, it does not start again. Why?

    **Answer:** a motor gives less torque at a standstill than when it turns, and the belt also needs extra torque to start moving.

    **Why:** friction inside the motor and in the conveyor is highest at rest. The pressure reaches the relief setting before the torque is enough. Unload part of the belt, or use a motor with a larger displacement.

??? question "Check your understanding 3: Which motor is faster?"
    Two motors receive the same flow. Motor A has twice the displacement of motor B. Which turns faster, and by how much?

    **Answer:** motor B turns twice as fast.

    **Why:** \( N = Q / V_d \). The smaller motor needs less oil for each turn.

    **A common wrong answer** is "the larger motor is faster because it is more powerful." A larger motor gives more torque, not more speed.

## On the farm

**The answer to the practical question.** Wet grain needs more torque. The pressure rose to the relief setting, the motor stalled, and the relief valve hissed. A motor with a larger displacement gives the same torque at a lower pressure, so it keeps turning. The price is speed: at the same flow, the larger motor turns the auger slower.

**Read the motor plate against the tractor.** A motor has a largest continuous pressure and a largest speed. Compare them with the tractor's relief setting and with the speed at the tractor's full flow. A small motor on a tractor with a large flow can turn too fast and fail early.

**A hydrostatic drive is a pump and a motor.** In the drive of a combine, a variable pump supplies a motor. The motor speed is the pump flow divided by the motor displacement, so the swashplate of the pump sets the ground speed with no gear change (Lesson 5.2).

### Hydraulic motors on farm machines

These are real motor drives on agricultural machines, with the quantity that decides the choice of the motor.

<p class="table-caption">Table 7.2-2. Hydraulic motors on farm machines. Typical values. Use the service manual for a real machine.</p>

| Machine | What the motor drives | What decides the choice |
| --- | --- | --- |
| Planter | Vacuum fan | High speed and low torque. The flow that the fan needs at full speed. |
| Air cart | Seed and fertilizer fan | High speed for many hours. The hydraulic power that the tractor can supply. |
| Seed tender or gravity box | Unloading auger | The torque to start a full auger, and the flow for the target speed. |
| Grain cart | Unloading auger | A large torque. Compare a large motor at low pressure with a small motor at high pressure. |
| Combine header | Reel | The speed must follow the ground speed. A flow control sets it. |
| Rotary tiller | Rotor | A high torque with shock loads. Relief valves at the motor ports protect it. |
| Belt conveyor | Head pulley | A steady torque at low speed. |

## Common mistakes

- **Expecting a larger motor to turn faster.** A larger displacement gives more torque and less speed.
- **Using the inlet pressure when the outlet is not at zero.** Torque comes from the pressure difference between the two ports.
- **Mixing torque units.** Change lb-ft to in-lb before you use psi and in³. Change cm³ to m³ before you use pascals.
- **Using rpm in the power equation.** Change the speed to radians per second first.
- **Putting the efficiencies on the wrong side.** A real motor turns slower and gives less torque than the theoretical values.
- **Sizing a motor for the running load only.** Starting needs more torque than running.

## Key points

- Speed: \( N = \eta_v \times Q / V_d \). Flow and displacement set the speed.
- Torque: \( T = \eta_m \times \Delta p \times V_d / (2\pi) \). Pressure and displacement set the torque.
- The load sets the pressure: \( \Delta p = 2\pi \times T / (\eta_m \times V_d) \). Above the relief setting, the motor stalls.
- Shaft power: \( P = T \times \omega \). Overall efficiency: \( \eta_o = \eta_v \times \eta_m \).
- A larger displacement gives more torque and less speed at the same pressure and flow.
- A motor gives less torque from a standstill than when it turns.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. The flow to a motor doubles and the load stays the same. What changes?**

- The speed doubles
- The torque doubles
- The pressure doubles

Flow sets the speed. The load, and so the pressure, did not change.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. The load torque rises and the flow stays the same. What happens at the motor?**

- The speed falls in proportion
- The pressure rises
- The displacement changes

The motor needs more pressure to give more torque. The speed stays almost the same.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. A motor is replaced by one with twice the displacement, at the same flow and load. What happens?**

- Half the speed and half the pressure
- Twice the speed and half the pressure
- Half the speed and twice the pressure

Each turn takes twice the oil, and each unit of pressure gives twice the torque.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The load needs more pressure than the relief setting. What happens?**

- The motor turns slowly
- The motor stalls and the relief valve opens
- The pump gives more flow

The pressure cannot rise above the relief setting, so the torque is too small.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. For a motor, which is the power out?**

- The hydraulic power
- The shaft power
- The heat

A motor takes in hydraulic power and gives out shaft power. A pump does the opposite.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Speed"
    === "US customary"

        A motor of 4.5 in³/rev receives 8 gpm. What is its theoretical speed?

        **Answer:** \( N = 8 \times 231 / 4.5 = 411 \) rpm.

    === "SI (metric)"

        A motor of 80 cm³/rev receives 30 L/min. What is its theoretical speed?

        **Answer:** \( N = 30{,}000 / 80 = 375 \) rpm.

??? question "Practice 2: Torque"
    === "US customary"

        A motor of 9 in³/rev has a pressure difference of 2,000 psi. What is its theoretical torque in lb-ft?

        **Answer:** \( T = 2{,}000 \times 9 / (2\pi) = 2{,}865 \) in-lb. \( 2{,}865 / 12 = 239 \) lb-ft.

    === "SI (metric)"

        A motor of 160 cm³/rev has a pressure difference of 14 MPa. What is its theoretical torque?

        **Answer:** \( V_d = 0.00016 \) m³. \( T = 14{,}000{,}000 \times 0.00016 / (2\pi) = 357 \) N-m.

??? question "Practice 3: Will it stall?"
    === "US customary"

        A load needs 250 lb-ft from a motor of 12 in³/rev. The relief valve is set at 2,500 psi. Ignore losses. (a) What pressure does the load need? (b) Does the motor turn?

        **Answer:** (a) \( T = 250 \times 12 = 3{,}000 \) in-lb. \( \Delta p = 2\pi \times 3{,}000 / 12 = 1{,}570 \) psi. (b) Yes. The pressure is below the relief setting.

    === "SI (metric)"

        A load needs 400 N-m from a motor of 200 cm³/rev. The relief valve is set at 17.5 MPa. Ignore losses. (a) What pressure does the load need? (b) Does the motor turn?

        **Answer:** (a) \( \Delta p = 2\pi \times 400 / 0.0002 = 12{,}570{,}000 \) Pa = 12.6 MPa. (b) Yes. The pressure is below the relief setting.

??? question "Practice 4: Power"
    === "US customary"

        A motor gives 100 lb-ft at 300 rpm. What is its shaft power in hp?

        **Answer:** \( T = 1{,}200 \) in-lb. \( \omega = 300 \times 2\pi / 60 = 31.4 \) rad/s. \( P = 1{,}200 \times 31.4 = 37{,}700 \) in-lb/s = 5.7 hp.

    === "SI (metric)"

        A motor gives 150 N-m at 300 rpm. What is its shaft power in kW?

        **Answer:** \( \omega = 300 \times 2\pi / 60 = 31.4 \) rad/s. \( P = 150 \times 31.4 = 4{,}710 \) W = 4.7 kW.

??? question "Practice 5: Choose a displacement"
    === "US customary"

        A reel must turn at 250 rpm. The tractor supplies 12 gpm. What displacement is needed? Ignore losses.

        **Answer:** \( V_d = Q / N = 12 \times 231 / 250 = 11.1 \) in³/rev.

    === "SI (metric)"

        A reel must turn at 250 rpm. The tractor supplies 50 L/min. What displacement is needed? Ignore losses.

        **Answer:** \( V_d = Q / N = 50{,}000 / 250 = 200 \) cm³/rev.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** wet grain needs more torque, so the pressure rose to the relief setting and the motor stalled. A motor with a larger displacement gives the same torque at a lower pressure, so it keeps turning. At the same flow it turns slower, so unloading takes longer.

## Challenge problem

A bale wagon conveyor needs 180 lb-ft (250 N-m) at 150 rpm. The tractor gives up to 15 gpm (57 L/min), and its relief valve is set at 2,500 psi (17.5 MPa). Motors of 6, 12 and 18 in³/rev (100, 200 and 300 cm³/rev) are offered. Ignore losses. Choose a motor so that the working pressure is below 70% of the relief setting. Then find the flow that gives 150 rpm with that motor.

??? question "What a good answer includes"
    - The pressure limit is 70% of the relief setting: 1,750 psi (12.25 MPa).
    - US customary: the load needs about 2,260 psi, 1,130 psi and 750 psi with the three motors. The motor of 12 in³/rev is the smallest that fits. Flow: 12 x 150 / 231 = 7.8 gpm.
    - SI: the load needs about 15.7 MPa, 7.9 MPa and 5.2 MPa. The motor of 200 cm³/rev is the smallest that fits. Flow: 200 x 150 / 1,000 = 30 L/min.
    - The flow is within what the tractor can give. A note that real motors need a little more flow and pressure, because of losses.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[hp]: horsepower
*[kW]: kilowatts
