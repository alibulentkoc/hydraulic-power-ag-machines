# Lesson 16.1 The Spreader Truck: Two Motors on One Pump

<p class="lesson-path">Chapter 16. The Spreader Truck: Priority Valves and Flow Dividers | Lesson 16.1 of 3</p>

A spreader truck applies lime or dry fertilizer to a field. A conveyor in the floor of the box carries the material to the rear of the truck. There it falls on a spinner, a disc with vanes, which throws it out in a wide band. A hydraulic motor drives the conveyor, and a second hydraulic motor drives the spinner. One pump on the truck engine supplies both motors. The truck travels over hills and through soft ground, and the driver changes gears, so the engine speed changes all the time.

The question for this lesson: how do two motors on one pump each keep their own speed, when the engine speed changes and the two motors require different pressures?

After this lesson, you will be able to:

- Describe the functions of the conveyor and the spinner, and state what the speed of each determines.
- Calculate the application rate from the discharge, the spread width and the ground speed.
- Explain why two motors in parallel on one line do not share the flow rate of the pump.
- Describe the function of a spreader valve: a set flow rate to each motor, and the remainder to the reservoir.
- Determine which motor loses its speed when the pump delivers less than the two settings require.
- Calculate the power that the remainder of the flow rate converts into heat.

The lesson builds on earlier lessons: the flow rate of a fixed displacement pump, \( Q = V_d \times N \) (Lesson 5.2); the hydraulic power \( P = p \times Q \) (Lesson 5.4); a relief valve limits the pressure (Lesson 8.2); a pressure-compensated flow control valve holds a flow rate constant (Lesson 11.2); the speed and the pressure of a motor, \( N = Q / V_d \) and \( \Delta p = 2\pi \times T / V_d \), and a load that increases with the speed (Lesson 13.1).

## Operate the spreader

The animation shows the rear of the truck from the side and the circuit. The two parts move together.

<iframe class="interactive" src="interactive/spreader-truck.html" title="The spreader truck, two motors on one pump: sliders for the engine speed, the conveyor setting and the spinner setting, and a selection between a spreader valve and a tee. Left: the rear of the truck from the side, with the conveyor in the floor of the box and the spinner disc that throws the material out. Right: the circuit with the pump, the relief valve, the spreader valve or the tee, the conveyor motor and the spinner motor. A table states the flow rate of the pump, the flow rate and the speed of each motor, the flow rate that returns to the reservoir and the pressure at the pump"></iframe>

[Open the animation in a new tab](interactive/spreader-truck.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the **Spreader valve**, set the engine speed to 1,200 rpm, 1,600 rpm and 2,000 rpm. At each speed, record the flow rate of the pump, the two motor speeds and the flow rate from the valve to the reservoir.
3. Change the conveyor setting. Observe the conveyor and the spinner. State which speed changes.
4. Select **Reset**. Reduce the engine speed in steps to 600 rpm. Find the engine speed at which the spinner begins to lose speed, and read the message.
5. Select **Reset**, and then select **Tee**. Set the engine speed to 800 rpm. Read the two motor speeds, the pressure at the pump and the message.
6. Increase the engine speed in steps. Find the engine speed at which the conveyor begins to move.
7. With the tee at 2,000 rpm, compare the two motor speeds with the values of step 2.

## The machine: a conveyor and a spinner

The **conveyor** is a chain with cross bars, or a belt, in the floor of the box. It is also named the floor chain. At the rear of the box, the material passes under a gate. The opening of the gate and the speed of the conveyor determine the **discharge**: the mass of material that leaves the box in each minute.

The **spinner** is a disc with vanes on a vertical shaft. Some trucks have two discs. The speed of the spinner determines the distance of the throw, and therefore the **spread width**. A spinner that is too slow gives a narrow band with too much material in it. A spinner that is too fast breaks the granules and throws the fine particles into the wind.

The two motors have very different duties.

<p class="table-caption">Table 16.1-1. The two motors of the spreader truck in this lesson (example values).</p>

| | Conveyor motor | Spinner motor |
| --- | --- | --- |
| Duty | A low speed with a large torque | A high speed with a small torque |
| Displacement | 12 in³/rev (200 cm³/rev) | 1.5 in³/rev (25 cm³/rev) |
| Usual speed | Approximately 120 rpm | Approximately 800 rpm |
| Pressure that the load requires | 1,200 psi (8 MPa), nearly constant | Approximately 500 psi (3.5 MPa), increasing with the speed |
| Its speed determines | The discharge | The spread width |

The pump is a gear pump with a fixed displacement. A power take-off (PTO) on the transmission of the truck drives it, so its speed follows the engine speed. In this lesson, the pump turns at the engine speed. With \( Q = V_d \times N \), a pump of 2.31 in³/rev (40 cm³/rev) delivers 7 gpm (28 L/min) at 700 rpm and 20 gpm (80 L/min) at 2,000 rpm.

## The application rate

The purpose of the machine is an **application rate**: a mass of material on each unit of field area, in lb/acre or kg/ha. An agronomist prescribes it from a soil test. The discharge \( \dot{m} \) is the mass that leaves the box in each minute. The area that the truck covers in each minute is the spread width \( w \) multiplied by the ground speed \( v \). The application rate is the ratio of the two:

\[
R = \frac{\dot{m}}{w \times v}
\]

All three quantities must be constant for a uniform application. The conveyor speed determines \( \dot{m} \), the spinner speed determines \( w \), and the driver holds \( v \). A conveyor speed that changes with each change of the engine speed gives stripes of too much and too little material across the field. Too little lime leaves the soil acid. Too much fertilizer is a cost and can damage the crop and the water.

## Two motors on one line: the lower pressure decides

The simplest circuit is a tee: the pump line divides into one line to each motor. The two motors are then **in parallel**. The animation shows that this circuit fails.

The two inlets of the motors are connected, so the pressure at both inlets is the same. The pump increases this pressure only until the oil can move. The oil can move as soon as the pressure reaches the value that the easier motor requires. The spinner motor requires approximately 500 psi (3.5 MPa) and turns. The conveyor motor requires 1,200 psi (8 MPa), the pressure does not reach this value, and the conveyor does not move.

The whole flow rate of the pump now passes through the small spinner motor. Its speed is far above its usual speed. The load of a spinner increases with its speed, as the load of a fan does (Lesson 13.1), so the pressure increases with the engine speed. At a high engine speed, the spinner requires 1,200 psi (8 MPa). Only then does the conveyor begin to move, with the flow rate that the spinner does not take.

The rule for actuators in parallel on one line:

- The pressure is the same at all of them.
- The oil flows first to the actuator that requires the lowest pressure.
- An actuator that requires a higher pressure does not move until the pressure of the others has increased to its value.

With a tee, the driver sets neither speed. Both speeds change with the engine speed and with the loads. A second defect is the engine speed itself: a pump with a fixed displacement delivers a flow rate that is proportional to its speed, so every change of the engine speed changes the speed of a motor.

## The spreader valve: a set flow rate for each motor

The **spreader valve** has one inlet from the pump, one port to each motor and one port to the reservoir. It has two sections, and each section has a knob or a lever in the cab.

- The conveyor section sends the set flow rate to the conveyor motor. This flow rate does not change with the pressure of the motor and does not change with the flow rate that enters the valve.
- The remainder passes to the spinner section, which sends its set flow rate to the spinner motor in the same way.
- The remainder of the second section returns to the reservoir.

Each section is a flow control valve with pressure compensation (Lesson 11.2) and a third port for the remainder. The flow rate that a section controls is named the **priority flow**, and the remainder is named the **excess flow**. A valve of this construction is a **priority valve**. Lesson 16.2 shows its internal parts.

With this valve, each motor receives its own flow rate at its own pressure. The speed of each motor is \( N = Q / V_d \) with the flow rate of its setting. The engine speed has no effect, while the pump delivers at least the sum of the two settings.

Below this limit, the order of the sections decides. The conveyor section is first, so the conveyor motor still receives its setting, and the spinner motor receives what remains. The designer has placed the conveyor first because the discharge determines the application rate. The driver of a real truck selects a gear in which the engine remains above the limit.

## The cost: the excess flow becomes heat

The pump has a fixed displacement, so it delivers its whole flow rate at every engine speed. The excess flow leaves the pump at the pressure of the pump and arrives in the reservoir at zero pressure. It has done no work. Its power becomes heat:

\[
P_\text{heat} = p \times Q_\text{excess}
\]

At a high engine speed, the excess flow is larger than the flow of the two motors together. A spreader truck therefore has an oil cooler or a large reservoir. This is the same loss as with every flow control valve on a pump with a fixed displacement (Lesson 11.3).

## Worked example: the motor speeds and the application rate

=== "US customary"

    Given: the conveyor setting is 6 gpm, and the spinner setting is 5 gpm. The conveyor motor has 12 in³/rev, and the spinner motor has 1.5 in³/rev. At the present gate opening, the conveyor discharges 1.2 lb of fertilizer for each revolution of its motor. The spread width is 40 ft, and the ground speed is 8 mph.

    Find: (a) the two motor speeds, (b) the application rate, and (c) the application rate if the driver travels at 10 mph.

    Step 1: Speed of the conveyor motor.

    \[
    Q = 6\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} = 1{,}386\ \frac{\text{in}^3}{\text{min}} \qquad N = \frac{1{,}386\ \text{in}^3/\text{min}}{12\ \text{in}^3/\text{rev}} = 115.5\ \frac{\text{rev}}{\text{min}}
    \]

    Step 2: Speed of the spinner motor.

    \[
    Q = 5\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} = 1{,}155\ \frac{\text{in}^3}{\text{min}} \qquad N = \frac{1{,}155\ \text{in}^3/\text{min}}{1.5\ \text{in}^3/\text{rev}} = 770\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Discharge.

    \[
    \dot{m} = 1.2\ \frac{\text{lb}}{\text{rev}} \times 115.5\ \frac{\text{rev}}{\text{min}} = 138.6\ \frac{\text{lb}}{\text{min}}
    \]

    Step 4: Ground speed in ft/min.

    \[
    v = 8\ \frac{\text{mi}}{\text{h}} \times \frac{5{,}280\ \text{ft}}{1\ \text{mi}} \times \frac{1\ \text{h}}{60\ \text{min}} = 704\ \frac{\text{ft}}{\text{min}}
    \]

    Step 5: Application rate.

    \[
    R = \frac{138.6\ \text{lb/min}}{40\ \text{ft} \times 704\ \text{ft/min}} = 0.00492\ \frac{\text{lb}}{\text{ft}^2} \times \frac{43{,}560\ \text{ft}^2}{1\ \text{acre}} = 214\ \frac{\text{lb}}{\text{acre}}
    \]

    Step 6: At 10 mph, the ground speed is 880 ft/min. The discharge and the width are the same.

    \[
    R = \frac{138.6\ \text{lb/min}}{40\ \text{ft} \times 880\ \text{ft/min}} = 0.00394\ \frac{\text{lb}}{\text{ft}^2} \times \frac{43{,}560\ \text{ft}^2}{1\ \text{acre}} = 172\ \frac{\text{lb}}{\text{acre}}
    \]

    The conveyor motor turns at 115.5 rpm and the spinner motor at 770 rpm. The application rate is 214 lb/acre at 8 mph and 172 lb/acre at 10 mph.

=== "SI (metric)"

    Given: the conveyor setting is 24 L/min, and the spinner setting is 20 L/min. The conveyor motor has 200 cm³/rev, and the spinner motor has 25 cm³/rev. At the present gate opening, the conveyor discharges 0.5 kg of fertilizer for each revolution of its motor. The spread width is 12 m, and the ground speed is 12 km/h.

    Find: (a) the two motor speeds, (b) the application rate, and (c) the application rate if the driver travels at 15 km/h.

    Step 1: Speed of the conveyor motor.

    \[
    Q = 24\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} = 24{,}000\ \frac{\text{cm}^3}{\text{min}} \qquad N = \frac{24{,}000\ \text{cm}^3/\text{min}}{200\ \text{cm}^3/\text{rev}} = 120\ \frac{\text{rev}}{\text{min}}
    \]

    Step 2: Speed of the spinner motor.

    \[
    Q = 20\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} = 20{,}000\ \frac{\text{cm}^3}{\text{min}} \qquad N = \frac{20{,}000\ \text{cm}^3/\text{min}}{25\ \text{cm}^3/\text{rev}} = 800\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Discharge.

    \[
    \dot{m} = 0.5\ \frac{\text{kg}}{\text{rev}} \times 120\ \frac{\text{rev}}{\text{min}} = 60\ \frac{\text{kg}}{\text{min}}
    \]

    Step 4: Ground speed in m/min.

    \[
    v = 12\ \frac{\text{km}}{\text{h}} \times \frac{1{,}000\ \text{m}}{1\ \text{km}} \times \frac{1\ \text{h}}{60\ \text{min}} = 200\ \frac{\text{m}}{\text{min}}
    \]

    Step 5: Application rate.

    \[
    R = \frac{60\ \text{kg/min}}{12\ \text{m} \times 200\ \text{m/min}} = 0.025\ \frac{\text{kg}}{\text{m}^2} \times \frac{10{,}000\ \text{m}^2}{1\ \text{ha}} = 250\ \frac{\text{kg}}{\text{ha}}
    \]

    Step 6: At 15 km/h, the ground speed is 250 m/min. The discharge and the width are the same.

    \[
    R = \frac{60\ \text{kg/min}}{12\ \text{m} \times 250\ \text{m/min}} = 0.020\ \frac{\text{kg}}{\text{m}^2} \times \frac{10{,}000\ \text{m}^2}{1\ \text{ha}} = 200\ \frac{\text{kg}}{\text{ha}}
    \]

    The conveyor motor turns at 120 rpm and the spinner motor at 800 rpm. The application rate is 250 kg/ha at 12 km/h and 200 kg/ha at 15 km/h.

The motor speeds are ideal values. The discharge for each revolution and the spread width are example values. On a real spreader, they are measured in a calibration with the material that is applied.

The last step shows the limit of this valve. It holds the discharge constant in time. The application rate is then correct at one ground speed only, and the driver must hold this speed.

## Back to the spreader truck

The question was how two motors on one pump each keep their own speed, when the engine speed changes and the two motors require different pressures.

With a tee, they do not. Two motors in parallel on one line have the same inlet pressure, and the oil flows to the motor that requires the lower pressure. The spinner takes the whole flow rate, and the conveyor does not move.

The spreader valve measures a set flow rate to each motor. Each flow rate is independent of the pressure of its motor and of the flow rate of the pump. The speed of each motor follows from its setting and its displacement. The remainder of the pump flow returns to the reservoir, and its power becomes heat. When the pump delivers too little, the conveyor section is served first.

## Check your understanding

Check your understanding 1: One half for each
{ .q-title }

A student states that a tee divides the flow rate of the pump into two equal parts. Correct the statement.

??? question answer "Answer"
    A tee does not determine the division. The two outlets have the same pressure, and the oil flows to the actuator that requires the lower pressure. Two equal parts occur only if the two actuators require exactly the same pressure at equal flow rates.

Check your understanding 2: A hill
{ .q-title }

The truck climbs a hill, and the engine speed falls from 1,800 rpm to 1,400 rpm. The spreader valve is set as in the worked example. State the change of the two motor speeds and of the excess flow.

??? question answer "Answer"
    The two motor speeds do not change, because the pump still delivers more than the sum of the two settings. The excess flow to the reservoir is smaller, because the pump delivers less.

Check your understanding 3: Which motor is first
{ .q-title }

Explain why the conveyor section, and not the spinner section, is the first section of the valve.

??? question answer "Answer"
    The first section is served first when the pump delivers too little. The conveyor determines the discharge and therefore the application rate, which is the purpose of the machine.

Check your understanding 4: A faster truck
{ .q-title }

The driver increases the ground speed by 25% and changes nothing at the valve. State the change of the application rate.

??? question answer "Answer"
    The discharge and the spread width are the same, and the truck covers 25% more area in each minute. The application rate is \( 1 / 1.25 = 0.8 \) of its value, which is 20% lower.

## What to remember

- The conveyor speed determines the discharge, and the spinner speed determines the spread width. The application rate is \( R = \dot{m} / (w \times v) \).
- Actuators in parallel on one line have the same pressure. The oil flows first to the actuator that requires the lowest pressure.
- A tee does not divide a flow rate in a fixed ratio.
- A spreader valve sends a set flow rate to each motor, independent of the pressure and of the engine speed, and returns the excess flow to the reservoir.
- The flow rate that a section controls is the priority flow. The remainder is the excess flow.
- When the pump delivers less than the sum of the settings, the first section is served first.
- The excess flow converts the power \( p \times Q_\text{excess} \) into heat.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Two motors are connected to one pump line by a tee. Which motor turns first?**

- The motor with the larger displacement
- The motor that requires the lower pressure
- The motor that is nearer to the pump

The pressure increases only to the value that the easier motor requires.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. What does the speed of the spinner determine?**

- The discharge
- The ground speed
- The spread width

A faster disc throws the material farther.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The engine speed increases, and the pump already delivers more than the two settings of the spreader valve require. What changes?**

- The excess flow to the reservoir
- The speed of the conveyor motor
- The speed of the spinner motor

Each section still sends its set flow rate to its motor. The valve returns the additional flow to the reservoir.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. The pump delivers less than the sum of the two settings. Which motor keeps its speed in the valve of this lesson?**

- The conveyor motor
- The spinner motor
- Neither motor

The conveyor section is the first section, so it is served first.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The discharge and the spread width are constant. The ground speed doubles. What happens to the application rate?**

- It doubles
- It remains the same
- It is one half

The same mass is applied to twice the area.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**6. What happens to the power of the excess flow?**

- It returns to the engine
- It becomes heat in the oil
- It drives the spinner

The excess flow loses the whole pressure of the pump on its path to the reservoir and does no work.
{: .why }
</div>

## Practice questions

Practice 1: Two motor speeds
{ .q-title }

=== "US customary"

    The conveyor setting is 4 gpm, and the spinner setting is 6 gpm. Calculate the speeds of the conveyor motor (12 in³/rev) and of the spinner motor (1.5 in³/rev).

    ??? question answer "Answer"
        Conveyor: \( 4 \times 231 = 924 \) in³/min, and \( 924 / 12 = 77 \) rpm. Spinner: \( 6 \times 231 = 1{,}386 \) in³/min, and \( 1{,}386 / 1.5 = 924 \) rpm.

=== "SI (metric)"

    The conveyor setting is 16 L/min, and the spinner setting is 24 L/min. Calculate the speeds of the conveyor motor (200 cm³/rev) and of the spinner motor (25 cm³/rev).

    ??? question answer "Answer"
        Conveyor: \( 16{,}000 / 200 = 80 \) rpm. Spinner: \( 24{,}000 / 25 = 960 \) rpm.

Practice 2: The lowest engine speed
{ .q-title }

=== "US customary"

    The pump has 2.31 in³/rev and turns at the engine speed. The settings are 6 gpm and 5 gpm. Calculate the lowest engine speed at which both motors receive their settings.

    ??? question answer "Answer"
        The sum is 11 gpm, which is \( 11 \times 231 = 2{,}541 \) in³/min. \( N = 2{,}541 / 2.31 = 1{,}100 \) rpm.

=== "SI (metric)"

    The pump has 40 cm³/rev and turns at the engine speed. The settings are 24 L/min and 20 L/min. Calculate the lowest engine speed at which both motors receive their settings.

    ??? question answer "Answer"
        The sum is 44 L/min, which is 44,000 cm³/min. \( N = 44{,}000 / 40 = 1{,}100 \) rpm.

Practice 3: Below the limit
{ .q-title }

=== "US customary"

    With the values of Practice 2, the engine turns at 900 rpm. Calculate the flow rate to each motor and the speed of the spinner motor (1.5 in³/rev).

    ??? question answer "Answer"
        The pump delivers \( 2.31 \times 900 = 2{,}079 \) in³/min, which is 9 gpm. The conveyor motor receives 6 gpm. The spinner motor receives 3 gpm, which is 693 in³/min, and turns at \( 693 / 1.5 = 462 \) rpm in place of 770 rpm.

=== "SI (metric)"

    With the values of Practice 2, the engine turns at 900 rpm. Calculate the flow rate to each motor and the speed of the spinner motor (25 cm³/rev).

    ??? question answer "Answer"
        The pump delivers \( 40 \times 900 = 36{,}000 \) cm³/min, which is 36 L/min. The conveyor motor receives 24 L/min. The spinner motor receives 12 L/min and turns at \( 12{,}000 / 25 = 480 \) rpm in place of 800 rpm.

Practice 4: An application rate
{ .q-title }

=== "US customary"

    A spreader discharges 132 lb/min with a spread width of 50 ft at 6 mph. Calculate the application rate.

    ??? question answer "Answer"
        \( v = 6 \times 5{,}280 / 60 = 528 \) ft/min. \( R = 132 / (50 \times 528) = 0.005 \) lb/ft², which is \( 0.005 \times 43{,}560 = 218 \) lb/acre.

=== "SI (metric)"

    A spreader discharges 72 kg/min with a spread width of 15 m at 9 km/h. Calculate the application rate.

    ??? question answer "Answer"
        \( v = 9{,}000 / 60 = 150 \) m/min. \( R = 72 / (15 \times 150) = 0.032 \) kg/m², which is 320 kg/ha.

Practice 5: The heat of the excess flow
{ .q-title }

=== "US customary"

    At 2,000 rpm, the pump delivers 20 gpm at 1,300 psi. The two motors receive 11 gpm together. Calculate the power that the excess flow converts into heat.

    ??? question answer "Answer"
        The excess flow is 9 gpm, which is \( 9 \times 231 / 60 = 34.65 \) in³/s. \( P = 1{,}300 \times 34.65 = 45{,}050 \) in lb/s, which is \( 45{,}050 / 6{,}600 = 6.8 \) hp.

=== "SI (metric)"

    At 2,000 rpm, the pump delivers 80 L/min at 8.7 MPa. The two motors receive 44 L/min together. Calculate the power that the excess flow converts into heat.

    ??? question answer "Answer"
        The excess flow is 36 L/min, which is 0.0006 m³/s. \( P = 8{,}700{,}000 \times 0.0006 = 5{,}220 \) W, which is 5.2 kW.

Practice 6: A tee at a high engine speed
{ .q-title }

With the tee in the animation at 2,000 rpm, both motors turn. A student concludes that the tee is acceptable at a high engine speed. Give two reasons against this conclusion.

??? question answer "Answer"
    The spinner turns far above its usual speed, which breaks the granules and gives a wrong spread width. Neither speed can be set, and both change with the engine speed and with the load of the conveyor. The conveyor stops again as soon as the engine speed falls.

## Challenge problem

An agronomist prescribes 300 lb/acre (350 kg/ha) of a fertilizer. The spread width is 40 ft (12 m), and the driver intends to travel at 8 mph (12 km/h). The conveyor discharges 1.2 lb (0.5 kg) for each revolution of its motor, which has 12 in³/rev (200 cm³/rev). The spinner setting is 5 gpm (20 L/min). The pump has 2.31 in³/rev (40 cm³/rev) and turns at the engine speed. Determine the conveyor setting. Determine the lowest engine speed for the two settings. Describe what happens when the engine idles at 700 rpm with the valve open. Calculate the application rate if the driver travels at 10 mph (15 km/h) with the same settings.

??? question "What a good answer includes"
    - The area that the truck covers in each minute: \( 40 \times 704 = 28{,}160 \) ft²/min (\( 12 \times 200 = 2{,}400 \) m²/min).
    - The discharge that is required: \( 300 / 43{,}560 \times 28{,}160 = 194 \) lb/min (\( 0.035 \times 2{,}400 = 84 \) kg/min).
    - The speed of the conveyor motor: \( 194 / 1.2 = 162 \) rpm (\( 84 / 0.5 = 168 \) rpm).
    - The conveyor setting: \( 162 \times 12 = 1{,}940 \) in³/min, which is 8.4 gpm (\( 168 \times 200 = 33{,}600 \) cm³/min, which is 33.6 L/min).
    - The lowest engine speed: the sum is 13.4 gpm, which is 3,095 in³/min, and \( 3{,}095 / 2.31 = 1{,}340 \) rpm (53.6 L/min, and \( 53{,}600 / 40 = 1{,}340 \) rpm).
    - At 700 rpm, the pump delivers 7 gpm (28 L/min), which is less than the conveyor setting. The conveyor motor receives the whole flow rate and turns at 135 rpm (140 rpm). The spinner receives none, and the material falls in a pile.
    - At 10 mph (15 km/h), the application rate is \( 300 \times 8 / 10 = 240 \) lb/acre (\( 350 \times 12 / 15 = 280 \) kg/ha), which is 20% below the prescription.
    - A statement that the valve holds the discharge constant in time, so the driver must hold the ground speed, and that the values for the discharge and the width come from a calibration.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[hp]: horsepower
*[kW]: kilowatts
*[PTO]: power take-off
