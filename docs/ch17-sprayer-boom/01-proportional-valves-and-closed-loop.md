# Lesson 17.2 Proportional Valves, Sensors and Closed-Loop Control

<p class="lesson-path">Chapter 17. The Sprayer Boom: Proportional Valves and Sensors | Lesson 17.2 of 3</p>

**A practical question.** A sprayer boom must stay about 20 in (50 cm) above the crop. The field is rolling, and the sprayer travels fast. No operator can correct the height of both boom wings all day. A sensor and a controller do it. But with the first setup the boom jerks up and down in steps. With another setup it follows the ground smoothly. What is the difference?

## What you will be able to do

After this lesson, you will be able to:

- Explain how a proportional valve differs from an on/off valve.
- Calculate the flow of a proportional valve from its command.
- Name the common sensors on a hydraulic machine, and calculate the resolution of a sensor.
- Explain the difference between open-loop and closed-loop control.
- Explain what the gain of a controller does, and what happens when it is too low or too high.

## Before you start

This lesson uses these ideas:

- The solenoid valve and its overshoot (Lesson 9.4).
- Flow sets speed: \( v = Q / A \) (Lesson 10.2).
- Force from pressure and area: \( F = p \times A \) (Lesson 3.1).

## The proportional valve

In an on/off valve, the solenoid pushes the spool all the way. In a **proportional valve**, the solenoid pushes against a spring with a force that depends on the current. A small current moves the spool a little, and a large current moves it far. So the opening of the valve, and the flow, follow the current.

![Two charts of flow against the electrical command. On/off valve: the flow is zero with no current and jumps to the full flow when the current is on. Proportional valve: the flow is zero in a small deadband at low command, and then it rises in a straight line to the full flow at 100 percent command.](assets/valve-curves.svg)
<figcaption>Figure 17.2-1. Flow against command for an on/off valve and for a proportional valve. Simplified.</figcaption>

Three terms describe a proportional valve:

- The **command** is the signal from the controller, from 0 to 100%.
- The **deadband** is the first part of the command, in which the spool still covers the ports and no oil flows. It is often 10 to 20%.
- Above the deadband, the flow rises with the command, up to the rated flow of the valve.

A simple model for the flow is:

\[
Q = Q_\text{max} \times \frac{u - u_\text{dead}}{100\% - u_\text{dead}}
\]

Here \( u \) is the command and \( u_\text{dead} \) is the deadband, both in percent. For a command below the deadband, the flow is zero.

**How the controller makes a current.** A controller cannot easily make a smooth, variable voltage. It switches the full voltage on and off many times each second and changes the share of the on time. This is **pulse width modulation** (PWM). The coil smooths the pulses, and the average current sets the force.

**Size matters.** A proportional valve controls well in the upper part of its range. A valve that is much too large works in the first few percent above the deadband, and the motion is rough. Choose a valve with a rated flow near the largest flow that the actuator needs.

## Sensors: what the controller knows

A controller can only correct what it can measure.

<p class="table-caption">Table 17.2-1. Common sensors on hydraulic machines.</p>

| Sensor | What it measures | Example on a machine |
| --- | --- | --- |
| Position sensor in or on a cylinder | How far the rod is out | Hitch position, steering angle |
| Angle sensor | The angle of an arm or a wheel | Loader arm, front wheels for automatic steering |
| Height sensor (ultrasonic or radar) | Distance to the ground or the crop | Boom height, header height |
| Pressure sensor | Pressure in a line | Load on a cylinder, downforce on a row unit |
| Speed sensor | Shaft speed | Fan, seed drive, reel |
| Temperature sensor | Oil temperature | Warning in the cab |

A pressure sensor on the cap end line of a cylinder is also a scale. The load is \( F = p \times A \).

### Resolution

A digital sensor divides its range into steps. A sensor with \( N \) bits has \( 2^N \) steps.

\[
\text{resolution} = \frac{\text{range}}{2^N}
\]

A common rule: the resolution must be about 10 times finer than the accuracy that you want to hold.

## Open loop and closed loop

![Two block diagrams. Open loop: an operator command goes to the valve, the valve moves the cylinder, and the cylinder moves the load. Nothing reports back. Closed loop: a target and a sensor signal go to a controller. The controller compares them and sends a command to the valve. The valve moves the cylinder and the load, and the sensor measures the result and reports it back to the controller.](assets/control-loop.svg)
<figcaption>Figure 17.2-2. Open-loop and closed-loop control. Simplified.</figcaption>

In **open-loop control**, the command goes to the valve, and nothing reports the result. A joystick that sets the speed of a loader is open loop. The operator watches the bucket and corrects by hand. The operator is the sensor and the controller.

In **closed-loop control**, a sensor measures the result. The controller compares it with the target. The difference is the **error**:

\[
\text{error} = \text{target} - \text{measured value}
\]

The simplest controller makes a command in proportion to the error:

\[
u = K \times \text{error}
\]

The factor \( K \) is the **gain**. A large error gives a large command and a fast correction. As the error gets smaller, the command gets smaller, and the cylinder slows down before it reaches the target. This is the slow approach that an on/off valve cannot give.

<p class="table-caption">Table 17.2-2. What the gain does.</p>

| Gain | What you see |
| --- | --- |
| Too low | The machine corrects slowly. On changing ground, the error stays large. |
| Good | The machine follows the target smoothly, with a small error. |
| Too high | The machine passes the target and comes back, again and again. This is called hunting. |

Hunting comes from delay. The sensor, the controller and the valve all need time. With a high gain, a small error that is already out of date still gives a large command.

!!! warning "A machine under automatic control can move at any time"
    A controller moves the machine without a hand on a lever. Switch the automatic function off, and follow the lock-out steps of the manual, before anyone goes near the boom, the header or the hitch.

## A complete machine: boom height control

A sprayer travels over rolling ground. A height sensor on the boom, a controller, a valve and a lift cylinder form a closed loop. Predict first, then try each step.

<iframe class="interactive" src="interactive/boom-height.html" title="Sprayer boom height control: buttons for an on/off valve or a proportional valve, sliders for the controller gain and the travel speed, a drawing of the boom over rolling ground with its height sensor and lift cylinder, the control loop as four boxes with live values, a chart of the height error over the last 10 seconds, and tiles that state the measured height, the error, the valve command and the largest error"></iframe>

[Open the boom height control in a new tab](interactive/boom-height.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Start with the values after **Reset**. Follow one trip around the loop: sensor, controller, valve, cylinder, boom.
3. Watch the chart for 10 seconds. Read the largest error.
4. Select **On/off**. Watch the chart and the valve command. Compare the largest error.
5. Select **Proportional**. Lower the gain to its lowest value. Find what happens on a slope.
6. Raise the gain to its highest value. Watch the boom hunt.
7. Find the highest gain at which the boom is still steady. Then raise the travel speed.

The table and the tiles state the same results as text.

## Worked example: command, flow and resolution

=== "US customary"

    **Part A. Flow from a command.** A proportional valve has a rated flow of 10 gpm and a deadband of 10%. The command is 40%.

    \[
    Q = 10\ \text{gpm} \times \frac{40 - 10}{100 - 10} = 3.3\ \text{gpm}
    \]

    **Part B. Command from an error.** The boom is 2 in too low. The gain is 40% for each inch of error.

    \[
    u = 40\ \frac{\%}{\text{in}} \times 2\ \text{in} = 80\%
    \]

    When the error is down to 0.5 in, the command is 20%. The boom slows down as it comes near the target.

    **Part C. Resolution.** A position sensor measures a stroke of 24 in with 10 bits.

    \[
    \text{resolution} = \frac{24\ \text{in}}{2^{10}} = \frac{24\ \text{in}}{1{,}024} = 0.023\ \text{in}
    \]

    This is fine enough to hold a position within about 0.25 in.

    **Part D. A pressure sensor as a scale.** The sensor on the cap end line reads 1,500 psi. The piston area is 4.91 in².

    \[
    F = 1{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.91\ \text{in}^2 = 7{,}400\ \text{lb}
    \]

=== "SI (metric)"

    **Part A. Flow from a command.** A proportional valve has a rated flow of 40 L/min and a deadband of 10%. The command is 40%.

    \[
    Q = 40\ \text{L/min} \times \frac{40 - 10}{100 - 10} = 13.3\ \text{L/min}
    \]

    **Part B. Command from an error.** The boom is 5 cm too low. The gain is 16% for each centimetre of error.

    \[
    u = 16\ \frac{\%}{\text{cm}} \times 5\ \text{cm} = 80\%
    \]

    When the error is down to 1 cm, the command is 16%. The boom slows down as it comes near the target.

    **Part C. Resolution.** A position sensor measures a stroke of 600 mm with 10 bits.

    \[
    \text{resolution} = \frac{600\ \text{mm}}{2^{10}} = \frac{600\ \text{mm}}{1{,}024} = 0.59\ \text{mm}
    \]

    This is fine enough to hold a position within about 6 mm.

    **Part D. A pressure sensor as a scale.** The sensor on the cap end line reads 10 MPa. The piston area is 3,117 mm².

    \[
    F = 10\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 31{,}170\ \text{N} = 31.2\ \text{kN}
    \]

**What the answer means:** the controller needs only simple arithmetic. It measures, subtracts, multiplies by the gain and sends the result to the valve, many times each second.

**Assumptions:** the flow of the valve rises in a straight line above the deadband, and the pressure drop across the valve is constant. A real valve has a curve in its data sheet. The pressure reading includes friction, so the load from Part D is an estimate.

## Check your understanding

??? question "Check your understanding 1: Which valve?"
    Name the better valve for each job: (a) fold a planter frame for transport, (b) steer a tractor along a line.

    **Answer:** (a) an on/off valve. (b) a proportional valve.

    **Why:** folding has two end positions and needs no fine control. Steering needs small, smooth corrections all the time.

??? question "Check your understanding 2: Deadband"
    A proportional valve has a deadband of 15%. The controller sends a command of 10%. What is the flow?

    **Answer:** zero.

    **Why:** below the deadband, the spool still covers the ports. Controllers add the deadband to small commands for this reason.

??? question "Check your understanding 3: Hunting"
    A header height control moves the header up and down all the time on level ground. Which setting do you change, and in which direction?

    **Answer:** lower the gain. On many machines this setting is called sensitivity.

    **Why:** with too much gain, each small error gives a large correction that passes the target. A lower gain makes smaller corrections.

## On the farm

**The answer to the practical question.** The first setup uses an on/off valve. The boom moves at full speed or not at all, so it moves in steps and overshoots. The second setup uses a proportional valve and a gain that fits the machine. The valve opens a little for a small error, and the boom follows the ground smoothly.

<p class="table-caption">Table 17.2-3. Closed-loop control on farm machines. Machines differ; these are common examples.</p>

| Machine | What is controlled | Sensor | Actuator |
| --- | --- | --- | --- |
| Tractor | Depth or position of the three-point hitch | Position sensor and draft sensor | Hitch cylinders through a proportional valve |
| Tractor or sprayer | Automatic steering | Position from satellites, wheel angle sensor | Steering cylinder through a proportional valve |
| Sprayer | Boom height | Ultrasonic or radar height sensors | Boom lift and tilt cylinders |
| Combine | Header height and tilt | Height sensors under the header | Header lift cylinders |
| Planter | Downforce on each row unit | Load sensor on the gauge wheels | Downforce cylinders through a pressure valve |
| Planter and air cart | Speed of a fan or a seed drive | Speed sensor | Hydraulic motor through a proportional valve |

**The settings in the cab.** Many machines let the operator set a sensitivity, a response or a rate. These are gains under other names. If a function hunts, lower the setting. If it is too slow, raise it.

**Warm oil first.** Cold, thick oil makes every valve slow. The delay is longer, and a gain that is good with warm oil can hunt with cold oil. Warm the machine up before you judge the control.

**Clean oil counts more.** The spool of a proportional valve moves by very small amounts, and its clearance is small. Dirt makes it stick, and the control gets rough (Lesson 6.1).

## Common mistakes

- **Using a proportional valve that is much too large.** It works only in the first few percent above its deadband, and the motion is rough. Choose a rated flow near the largest flow that is needed.
- **Forgetting the deadband.** A small command gives no flow at all. The controller must add the deadband.
- **Raising the gain to cure every problem.** A higher gain makes the machine faster, until it starts to hunt. Every loop has a delay.
- **Tuning with cold oil.** Cold oil makes the valve slow. A setting that is good cold can be too slow warm, and the reverse.
- **Trusting the sensor without a check.** A dirty or loose sensor gives a wrong height or position, and the controller follows it exactly. Clean and check the sensors.

## Key points

- A proportional valve opens in proportion to its current. It gives any flow between zero and its rated flow.
- A proportional valve has a deadband, and it controls best in the upper part of its range.
- Sensors tell the controller the position, the height, the pressure or the speed. Resolution = range / \( 2^N \).
- Open loop: nothing reports the result. Closed loop: a sensor reports it, and the controller corrects the error.
- Proportional control: command = gain × error. The machine slows down as it comes near the target.
- A gain that is too low is slow. A gain that is too high hunts, because every loop has a delay.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What sets the flow of a proportional valve?**

- Only the pump
- The current in its solenoid
- The temperature of the coil
- The relief valve

The current sets the force on the spool, and the force sets how far the valve opens.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. What is the deadband of a proportional valve?**

- The command range at the start in which no oil flows
- The largest flow
- The time to shift
- A broken coil

The spool must move a short distance before it uncovers the ports.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What does a closed loop have that an open loop does not have?**

- A pump
- A sensor that reports the result to the controller
- A lever
- A relief valve

The controller compares the measured value with the target and corrects the error.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A boom height control hunts up and down. What do you change?**

- Raise the gain
- Lower the gain
- Raise the relief valve setting
- Drive faster

With too much gain, each correction passes the target. A lower gain makes smaller corrections.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A sensor has 10 bits and a range of 1,024 mm. What is its resolution?**

- 0.1 mm
- 1 mm
- 10 mm
- 100 mm

10 bits give 1,024 steps. 1,024 mm / 1,024 = 1 mm.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Flow"
    A proportional valve has a rated flow of 8 gpm (30 L/min) and a deadband of 20%. Find the flow at a command of 60%.

    **Answer:** 4 gpm (15 L/min).

    **Why:** (60 - 20) / (100 - 20) = 0.5. Half of the rated flow.

??? question "Practice 2: Resolution"
    An angle sensor measures 90 degrees with 12 bits. What is its resolution?

    **Answer:** about 0.02 degrees.

    **Why:** 2 to the power 12 is 4,096. 90 / 4,096 = 0.022 degrees.

??? question "Practice 3: Command"
    A header is 1.5 in (4 cm) above its target. The gain is 30% for each inch (12% for each centimetre). What is the command, and in which direction?

    **Answer:** about 45% (48%), down.

    **Why:** command = gain × error. US: 30 × 1.5 = 45%. SI: 12 × 4 = 48%. The header is too high, so the correction is down.

??? question "Practice 4: Open or closed?"
    A tractor remote valve has a flow setting in the cab. The operator sets 50% for a hydraulic motor on a planter fan. Nothing measures the fan speed. Is this open-loop or closed-loop control?

    **Answer:** open loop.

    **Why:** no sensor reports the fan speed to a controller. If the oil gets warmer and the speed changes, nothing corrects it. With a speed sensor and a controller, it becomes a closed loop.

??? question "Practice 5: Load from pressure"
    A pressure sensor on the cap end line of a bale lift reads 1,200 psi (8.3 MPa). The piston area is 3.14 in² (2,027 mm²). Estimate the load on the cylinder.

    **Answer:** about 3,770 lb (16.8 kN).

    **Why:** F = p × A. 1,200 × 3.14 = 3,768 lb. 8.3 N/mm² × 2,027 mm² = 16,820 N.

## Challenge problem

A grower wants automatic depth control on a tillage tool. A cylinder sets the depth, and the tractor has an electrohydraulic remote valve. Sketch the control loop in words: name the target, the sensor, the controller, the valve and the actuator. Say which valve type you choose and why. Then describe what the operator sees with a gain that is too low and with a gain that is too high, and name one event in which the system must go to a safe state.

??? question "What a good answer includes"
    - Target: the depth that the operator sets. Sensor: a position sensor on the cylinder or a height sensor on the frame.
    - Controller: compares the target with the measured depth and sends a command in proportion to the error.
    - Valve: a proportional valve, because the depth needs small, smooth corrections.
    - Actuator: the depth cylinder.
    - Gain too low: the depth changes on uneven ground and corrects slowly. Gain too high: the tool moves up and down all the time.
    - Safe state: with a lost sensor signal or lost power, the valve goes to its center position and the depth stays, and the operator gets a warning.


*[PWM]: pulse width modulation
*[ISO]: International Organization for Standardization
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[kN]: kilonewtons
