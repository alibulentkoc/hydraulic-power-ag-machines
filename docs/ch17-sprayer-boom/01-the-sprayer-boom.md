# Lesson 17.1 The Sprayer Boom: A Height That Follows the Ground

<p class="lesson-path">Chapter 17. The Sprayer Boom: Proportional Valves and Sensors | Lesson 17.1 of 3</p>

The boom of a field sprayer carries a row of nozzles at a fixed height above the crop, usually approximately 20 in (50 cm). The field is not flat, and the sprayer travels at 5 mph to 15 mph (8 km/h to 24 km/h). No operator can correct the height of the boom all day while steering. A height sensor, a controller, a valve and a lift cylinder do this work. With one valve, the boom moves in jerks and the frame receives a shock at each correction. With another valve, the boom follows the ground smoothly.

The question for this lesson: how does a hydraulic circuit hold a boom at a set height above ground that changes, without an operator at the lever?

After this lesson, you will be able to:

- Explain why the height of the boom determines the quality of the application.
- Calculate the width of a spray pattern from the nozzle angle and the height.
- Distinguish open-loop control from closed-loop control, and name the four elements of a closed loop.
- Calculate the error, the command of the valve, the velocity of the cylinder and the flow rate for a proportional controller.
- Explain why a solenoid DCV that is only open or closed cannot follow the ground smoothly.
- Explain the effect of a gain that is too low and of a gain that is too high.

The lesson builds on earlier lessons: a pressure-compensated pump holds its pressure setting and delivers only the flow rate that the circuit uses (Lesson 5.3); the positions of a DCV with a closed center (Lesson 9.3); the solenoid DCV (Lesson 9.4); and the velocity of a cylinder, \( v = Q / A \) (Lesson 10.2).

## Operate the height control

The animation shows the rear of the sprayer from the side and the circuit of the boom lift. The boom is seen from its end. The two parts move together.

<iframe class="interactive" src="interactive/boom-control.html" title="The height control of a sprayer boom: a selection between a proportional valve and an on/off valve, and sliders for the gain of the controller and the travel speed. Left: the rear of the sprayer on rolling ground, with the boom, its height sensor and the lift cylinder. Right: the circuit with a controller, a directional control valve with three positions, a pressure-compensated pump and the lift cylinder, and a chart of the height error over the last 10 seconds. A table states the measured height, the error, the command of the valve, the flow rate to the cylinder and the largest error"></iframe>

[Open the animation in a new tab](interactive/boom-control.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the values after **Reset**, follow the loop once: the height sensor, the controller, the valve, the lift cylinder and the boom. Observe the valve symbol while the boom corrects.
3. Observe the chart for 10 seconds. Record the largest error.
4. Select **On/off**. Observe the valve symbol, the boom and the chart. Record the largest error.
5. Select **Proportional**. Reduce the gain to its lowest value. Record the largest error after 10 seconds.
6. Increase the gain to its highest value. Observe the boom and the chart.
7. Find the highest gain at which the boom is still steady. Then increase the travel speed in steps, and find the speed at which the boom leaves the tolerance.

## Why the height matters

Each nozzle produces a flat fan of spray with a fixed angle. The fans of adjacent nozzles must overlap, so that every part of the crop receives the same quantity. With the nozzle angle \( \theta \) and the height \( h \) of the nozzle above the target, the width of one fan at the target is

\[
w = 2 \times h \times \tan \left( \frac{\theta}{2} \right)
\]

The width is proportional to the height.

- A boom that is too low gives narrow fans that do not overlap. The field receives stripes with too much and stripes with none.
- A boom that is too high gives more overlap than planned, and the fine drops have a longer path through the wind. They drift to places where they do damage.
- A boom that touches the ground breaks nozzles and can break the boom.

A modern boom is 60 ft to 130 ft (18 m to 40 m) wide. A small roll of the sprayer moves the end of such a boom by a large distance. The height control therefore has several functions: the lift of the whole boom at the center frame, and the tilt of each wing. This lesson treats the lift. The tilt of a wing is controlled in the same way, with its own sensor, valve and cylinder.

## Open loop and closed loop

In all earlier chapters, an operator moved a lever, observed the machine and corrected the lever. The valve received a command, and nothing in the circuit reported the result. This is **open-loop control**. The operator is the sensor and the controller.

In **closed-loop control**, the circuit itself measures the result and corrects it.

<figure markdown>
![Two block diagrams. Open loop: a command goes to the valve, the valve moves the cylinder, and the cylinder moves the load. Nothing reports the result. Closed loop: a target and the signal of a sensor go to a controller. The controller compares them and sends a command to the valve. The valve moves the cylinder and the load, and the sensor measures the result and reports it to the controller.](assets/control-loop.svg)
<figcaption>Figure 17.1-1. Open-loop control and closed-loop control. Simplified.</figcaption>
</figure>

A closed loop has four elements. On the sprayer, they are:

<p class="table-caption">Table 17.1-1. The four elements of the height control of a boom.</p>

| Element | On the sprayer | Function |
| --- | --- | --- |
| Sensor | An ultrasonic or a radar height sensor on the boom | Measures the distance to the ground or to the crop |
| Controller | An electronic unit | Compares the measured height with the target, and calculates a command |
| Valve | A DCV with solenoids | Converts the electrical command into a flow rate to the cylinder |
| Actuator | The lift cylinder | Moves the boom |

The controller calculates the **error**, which is the difference between the target and the measured value:

\[
e = h_\text{target} - h_\text{measured}
\]

A positive error means that the boom is too low, and the cylinder must raise it. A negative error means that the boom is too high.

## An on/off valve: full speed or none

The simplest valve for this loop is the solenoid DCV of Lesson 9.4. Each solenoid is either on or off, so the valve has three states: raise at the full flow rate, lower at the full flow rate, or closed. The controller switches a solenoid on when the error leaves a tolerance, and off when the error returns into it.

The result is the motion of step 4. The boom moves at its full velocity or not at all. The signal of the sensor is late by a fraction of a second, so the valve closes late, and the boom passes the target. Each start and each stop is a pressure peak in the lines and a shock for the boom. A wide tolerance reduces the number of corrections and increases the error. A narrow tolerance makes the valve switch continuously.

## A proportional valve: a flow rate for each error

A **proportional valve** opens by an amount that depends on the electrical current in its solenoid. A small current gives a small opening and a small flow rate, and a large current gives a large one. The valve has every position between closed and fully open. In the symbol, two lines along the valve show this, and an arrow crosses each solenoid. In the animation, the valve symbol moves by an amount that follows the command. Lesson 17.2 shows the valve in section.

With this valve, the controller can make a small, slow correction. The simplest rule is a command in proportion to the error:

\[
u = K \times e
\]

The command \( u \) is stated in percent of the full opening, and it is limited to 100%. The factor \( K \) is the **gain** of the controller, in percent for each inch or each centimeter of error. This rule is named **proportional control**.

The velocity of the cylinder follows the command, and the flow rate follows from the piston area (Lesson 10.2):

\[
v = \frac{u}{100\%} \times v_\text{max} \qquad Q = v \times A
\]

A large error gives a fast correction. While the boom approaches the target, the error decreases, the valve closes gradually, and the cylinder comes to rest without a shock. An on/off valve cannot produce this approach.

The pump of the sprayer is a pressure-compensated pump. It delivers only the flow rate that the valve passes, so a small correction requires a small flow rate.

## The gain: too low, correct, too high

<p class="table-caption">Table 17.1-2. The effect of the gain of a proportional controller.</p>

| Gain | Observation | Reason |
| --- | --- | --- |
| Too low | The boom corrects slowly. On a slope, a large error remains | A given error opens the valve only a little |
| Correct | The boom follows the ground with a small error | The valve opens enough, and the boom approaches the target at a decreasing velocity |
| Too high | The boom passes the target and returns, again and again | A small error that is already out of date opens the valve fully |

The repeated motion around the target is named **hunting**. Its cause is delay. The sensor, the controller, the valve and the oil column all require time. The controller therefore acts on an error that is slightly old. With a low gain, this has little effect. With a high gain, the correction for the old error is so large that the boom is on the other side of the target before the controller receives the new value.

Every closed loop has a largest usable gain, which depends on its delay. A loop with less delay accepts a higher gain and holds a smaller error. On many machines, the gain has another name in the cab: sensitivity, response or rate.

The travel speed is the second limit. On a slope, the boom must move at a certain velocity only to keep its height. If this velocity is above the largest velocity of the lift cylinder, no gain holds the height.

!!! warning "A machine under automatic control can move at any time"
    A controller moves the machine without a hand on a lever. Switch the automatic function off, and follow the lockout procedure of the operator's manual, before a person goes near the boom, the header or the hitch.

## Closed loops on other machines

<p class="table-caption">Table 17.1-3. Closed-loop control on agricultural machines. Machines differ; these are common examples.</p>

| Machine | Controlled quantity | Sensor | Actuator |
| --- | --- | --- | --- |
| Tractor | Position or draft of the three-point hitch | Position sensor and draft sensor | Hitch cylinders |
| Tractor or sprayer | Steering on a guidance line | Satellite receiver and wheel angle sensor | Steering cylinder |
| Sprayer | Height and tilt of the boom | Ultrasonic or radar height sensors | Lift and tilt cylinders |
| Combine | Height and tilt of the header | Height sensors under the header | Header lift and tilt cylinders |
| Planter | Downforce on each row unit | Load sensor at the gauge wheels | Downforce cylinders |
| Planter and air cart | Speed of a fan or of a seed drive | Speed sensor | Hydraulic motor |

## Worked example: the spray pattern and one correction

=== "US customary"

    Given: the nozzles have an angle of 110 degrees. The target height is 20 in. The gain of the controller is 40% for each inch. The lift cylinder has a piston area of 3.14 in² and a largest velocity of 8 in/s. The sensor measures 18.5 in.

    Find: (a) the width of one fan at 20 in and at 12 in, and (b) the error, the command, the velocity of the cylinder and the flow rate.

    Step 1: Width of one fan.

    \[
    w = 2 \times 20\ \text{in} \times \tan 55^\circ = 57\ \text{in} \qquad w = 2 \times 12\ \text{in} \times \tan 55^\circ = 34\ \text{in}
    \]

    Step 2: Error.

    \[
    e = 20\ \text{in} - 18.5\ \text{in} = +1.5\ \text{in}
    \]

    The boom is too low.

    Step 3: Command of the valve.

    \[
    u = 40\ \frac{\%}{\text{in}} \times 1.5\ \text{in} = 60\%\ \text{in the direction "raise"}
    \]

    Step 4: Velocity of the cylinder and flow rate.

    \[
    v = 0.60 \times 8\ \frac{\text{in}}{\text{s}} = 4.8\ \frac{\text{in}}{\text{s}} \qquad Q = 4.8\ \frac{\text{in}}{\text{s}} \times 3.14\ \text{in}^2 = 15.1\ \frac{\text{in}^3}{\text{s}}
    \]

    \[
    Q = 15.1\ \frac{\text{in}^3}{\text{s}} \times \frac{60\ \text{s}}{1\ \text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 3.9\ \text{gpm}
    \]

    At 20 in, each fan is 57 in wide. At 12 in, it is only 34 in wide. For an error of 1.5 in, the valve opens to 60%, and the cylinder raises the boom at 4.8 in/s with 3.9 gpm.

=== "SI (metric)"

    Given: the nozzles have an angle of 110 degrees. The target height is 50 cm. The gain of the controller is 16% for each centimeter. The lift cylinder has a piston area of 20 cm² and a largest velocity of 20 cm/s. The sensor measures 46 cm.

    Find: (a) the width of one fan at 50 cm and at 30 cm, and (b) the error, the command, the velocity of the cylinder and the flow rate.

    Step 1: Width of one fan.

    \[
    w = 2 \times 50\ \text{cm} \times \tan 55^\circ = 143\ \text{cm} \qquad w = 2 \times 30\ \text{cm} \times \tan 55^\circ = 86\ \text{cm}
    \]

    Step 2: Error.

    \[
    e = 50\ \text{cm} - 46\ \text{cm} = +4\ \text{cm}
    \]

    The boom is too low.

    Step 3: Command of the valve.

    \[
    u = 16\ \frac{\%}{\text{cm}} \times 4\ \text{cm} = 64\%\ \text{in the direction "raise"}
    \]

    Step 4: Velocity of the cylinder and flow rate.

    \[
    v = 0.64 \times 20\ \frac{\text{cm}}{\text{s}} = 12.8\ \frac{\text{cm}}{\text{s}} \qquad Q = 12.8\ \frac{\text{cm}}{\text{s}} \times 20\ \text{cm}^2 = 256\ \frac{\text{cm}^3}{\text{s}}
    \]

    \[
    Q = 256\ \frac{\text{cm}^3}{\text{s}} \times \frac{60\ \text{s}}{1\ \text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 15.4\ \frac{\text{L}}{\text{min}}
    \]

    At 50 cm, each fan is 143 cm wide. At 30 cm, it is only 86 cm wide. For an error of 4 cm, the valve opens to 64%, and the cylinder raises the boom at 12.8 cm/s with 15.4 L/min.

These are the values at one moment. While the boom rises, the error decreases, and the command, the velocity and the flow rate decrease with it. The example values are those of the animation, not the data of a specific sprayer.

## Back to the sprayer boom

The question was how a hydraulic circuit holds a boom at a set height above ground that changes, without an operator at the lever.

The circuit is a closed loop. A sensor measures the height, a controller compares it with the target, a valve converts the command of the controller into a flow rate, and the lift cylinder moves the boom. The loop corrects every error that the sensor measures, whatever its cause.

The valve determines the quality of the motion. A solenoid DCV that is only open or closed moves the boom at full velocity or not at all, so the boom moves in steps and passes the target. A proportional valve gives a flow rate for each error. The boom approaches the target at a decreasing velocity and comes to rest without a shock. The gain of the controller must be high enough for a small error and low enough to prevent hunting.

## Check your understanding

Check your understanding 1: Open or closed
{ .q-title }

An operator raises a loader with a lever and stops when the bucket is at the height of a truck. Is this open-loop control or closed-loop control of the hydraulic circuit?

??? question answer "Answer"
    For the hydraulic circuit, it is open-loop control: nothing in the circuit measures the height or corrects the valve. The operator closes the loop with the eyes and the hand. The operator is the sensor and the controller.

Check your understanding 2: The sign of the error
{ .q-title }

The target is 20 in (50 cm), and the sensor measures 22 in (55 cm). State the sign of the error and the direction of the correction.

??? question answer "Answer"
    The error is the target minus the measured value: -2 in (-5 cm). It is negative, so the boom is too high, and the cylinder must lower it.

Check your understanding 3: The setting in the cab
{ .q-title }

The boom of a sprayer moves up and down continuously on level ground. The display has a setting named "sensitivity". State the correction, and the reason.

??? question answer "Answer"
    Reduce the sensitivity. It is the gain of the controller. With a gain that is too high, each small error gives a large correction that passes the target, because the signal is delayed.

Check your understanding 4: Cold oil
{ .q-title }

A height control is steady in the afternoon and hunts on a cold morning with the same settings. Give a probable reason.

??? question answer "Answer"
    Cold oil has a high viscosity (Lesson 2.2). The valve and the cylinder respond later, so the delay of the loop is longer. A gain that is correct with warm oil can then be too high.

## What to remember

- The width of a spray fan is \( w = 2 \times h \times \tan(\theta / 2) \). The height of the boom determines the overlap and the drift.
- In open-loop control, nothing reports the result. In closed-loop control, a sensor measures the result, and a controller corrects the error.
- A closed loop has a sensor, a controller, a valve and an actuator.
- The error is the target minus the measured value.
- A solenoid DCV that is only open or closed gives the full velocity or none. The motion is in steps, with overshoot.
- A proportional valve gives a flow rate that follows its command. With \( u = K \times e \), the cylinder slows down as it approaches the target.
- A gain that is too low is slow. A gain that is too high causes hunting, because every loop has a delay.
- A machine under automatic control can move at any time.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. The height of a boom is reduced to one half. What happens to the width of each spray fan at the target?**

- It doubles
- It remains the same
- It is one half

The width is proportional to the height.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. Which element makes a control loop a closed loop?**

- A proportional valve
- A sensor that reports the result to the controller
- A pressure-compensated pump

Without a measurement of the result, nothing corrects an error.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The target is 20 in (50 cm), and the measured height is 19 in (48 cm). What is the error?**

- +1 in (+2 cm)
- -1 in (-2 cm)
- 19 in (48 cm)

The error is the target minus the measured value.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Why does a boom with an on/off valve move in steps?**

- The pump delivers too little flow
- The valve gives the full flow rate or none
- The sensor has no signal

The cylinder moves at its full velocity until the valve closes.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The gain is 40% for each inch (16% for each centimeter). The error is 0.5 in (1.25 cm). What is the command of the valve?**

- 40% (16%)
- 80% (32%)
- 20% (20%)

The command is the gain multiplied by the error.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. A boom hunts. What is the first correction?**

- Reduce the gain
- Increase the gain
- Increase the travel speed

A lower gain makes smaller corrections for an error that is already out of date.
{: .why }
</div>

## Practice questions

Practice 1: The width of a fan
{ .q-title }

=== "US customary"

    A nozzle has an angle of 80 degrees. Calculate the width of its fan at a height of 30 in.

    ??? question answer "Answer"
        \( w = 2 \times 30 \times \tan 40^\circ = 50 \) in.

=== "SI (metric)"

    A nozzle has an angle of 80 degrees. Calculate the width of its fan at a height of 75 cm.

    ??? question answer "Answer"
        \( w = 2 \times 75 \times \tan 40^\circ = 126 \) cm.

Practice 2: A command
{ .q-title }

=== "US customary"

    The gain is 60% for each inch. The target is 20 in, and the sensor measures 20.8 in. Calculate the error and the command.

    ??? question answer "Answer"
        \( e = 20 - 20.8 = -0.8 \) in. \( u = 60 \times 0.8 = 48\% \) in the direction "lower".

=== "SI (metric)"

    The gain is 24% for each centimeter. The target is 50 cm, and the sensor measures 52 cm. Calculate the error and the command.

    ??? question answer "Answer"
        \( e = 50 - 52 = -2 \) cm. \( u = 24 \times 2 = 48\% \) in the direction "lower".

Practice 3: The flow rate of a correction
{ .q-title }

=== "US customary"

    For the command of Practice 2, calculate the velocity of the cylinder and the flow rate. The largest velocity is 8 in/s, and the piston area is 3.14 in².

    ??? question answer "Answer"
        \( v = 0.48 \times 8 = 3.84 \) in/s. \( Q = 3.84 \times 3.14 = 12.1 \) in³/s, which is \( 12.1 \times 60 / 231 = 3.1 \) gpm.

=== "SI (metric)"

    For the command of Practice 2, calculate the velocity of the cylinder and the flow rate. The largest velocity is 20 cm/s, and the piston area is 20 cm².

    ??? question answer "Answer"
        \( v = 0.48 \times 20 = 9.6 \) cm/s. \( Q = 9.6 \times 20 = 192 \) cm³/s, which is 11.5 L/min.

Practice 4: The error for the full command
{ .q-title }

=== "US customary"

    The gain is 40% for each inch. Calculate the error at which the command reaches 100%. Repeat for a gain of 200% for each inch.

    ??? question answer "Answer"
        \( 100 / 40 = 2.5 \) in. With 200% for each inch: 0.5 in.

=== "SI (metric)"

    The gain is 16% for each centimeter. Calculate the error at which the command reaches 100%. Repeat for a gain of 80% for each centimeter.

    ??? question answer "Answer"
        \( 100 / 16 = 6.25 \) cm. With 80% for each centimeter: 1.25 cm.

Practice 5: The rated flow rate of the valve
{ .q-title }

=== "US customary"

    The lift cylinder has a piston area of 3.14 in² and must move at 8 in/s. Calculate the flow rate that the valve must pass at its full opening.

    ??? question answer "Answer"
        \( Q = 8 \times 3.14 = 25.1 \) in³/s, which is \( 25.1 \times 60 / 231 = 6.5 \) gpm.

=== "SI (metric)"

    The lift cylinder has a piston area of 20 cm² and must move at 20 cm/s. Calculate the flow rate that the valve must pass at its full opening.

    ??? question answer "Answer"
        \( Q = 20 \times 20 = 400 \) cm³/s, which is 24 L/min.

Practice 6: A narrow tolerance
{ .q-title }

A technician reduces the tolerance of an on/off height control to one quarter, in order to reduce the error. Predict the result.

??? question answer "Answer"
    The valve switches much more often, because the boom leaves the narrow tolerance after every correction. The boom passes the target each time, because the valve closes late and the cylinder moves at full velocity. The boom moves continuously in small steps, and the solenoids, the lines and the boom receive many more shocks. The error does not decrease as intended.

## Challenge problem

A sprayer travels at 10 mph (16 km/h) toward a slope of the ground that rises 6 in over 10 ft (15 cm over 3 m). The boom must keep its height. The lift cylinder has a piston area of 3.14 in² (20 cm²) and a largest velocity of 8 in/s (20 cm/s). The gain is 40% for each inch (16% for each centimeter). Calculate the velocity at which the boom must rise on the slope, the command and the flow rate for this velocity, and the error that the proportional controller requires to produce this command. State whether the error is inside a tolerance of 1 in (2.5 cm). Then state the largest travel speed at which the cylinder can follow this slope at all.

??? question "What a good answer includes"
    - The travel speed: \( 10 \times 17.6 = 176 \) in/s (\( 16 / 3.6 = 4.44 \) m/s).
    - The slope: \( 6 / 120 = 0.05 \) (\( 15 / 300 = 0.05 \)).
    - The velocity that the boom requires: \( 176 \times 0.05 = 8.8 \) in/s (\( 444 \times 0.05 = 22.2 \) cm/s).
    - This is above the largest velocity of the cylinder, 8 in/s (20 cm/s). The valve is fully open, the flow rate is 6.5 gpm (24 L/min), and the boom still loses height on the slope.
    - The largest travel speed for this slope: \( 8 / 0.05 = 160 \) in/s, which is 9.1 mph (\( 20 / 0.05 = 400 \) cm/s, which is 14.4 km/h).
    - At a lower speed, for example 5 mph (8 km/h): the boom requires 4.4 in/s (11.1 cm/s), the command is 55% (56%), and the error that produces it is \( 55 / 40 = 1.4 \) in (\( 56 / 16 = 3.5 \) cm). This is outside the tolerance.
    - A statement that a proportional controller requires an error to produce a command, that a higher gain reduces this error until the loop hunts, and that the designer of the machine has other means, such as a sensor that measures the ground ahead of the boom.


*[gpm]: gallons per minute
*[DCV]: directional control valve
