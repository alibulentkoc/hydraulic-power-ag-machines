# Lesson 17.2 The Proportional Valve and the Sensors

<p class="lesson-path">Chapter 17. The Sprayer Boom: Proportional Valves and Sensors | Lesson 17.2 of 3</p>

In Lesson 17.1, the controller of the boom sent a command in percent to a valve, and the valve passed a flow rate that followed the command. The controller received a height from a sensor. A technician who services this sprayer finds that the valve looks like the solenoid DCV of a truck liftgate: a body, a spool and two coils. The technician also finds that a command of 10% moves nothing, and that the display reports the signal of a sensor as "2.9 V".

The question for this lesson: how does a valve with two solenoids give a flow rate for each command, and how does an electrical signal become a height or a pressure?

After this lesson, you will be able to:

- Explain how the current of a solenoid and a spring determine the position of the spool of a proportional valve.
- Explain the overlap of the spool and the deadband of the valve.
- Calculate the flow rate of a proportional valve from its command and from the pressure difference across it.
- Explain how a controller produces a current by pulse width modulation.
- Name the common sensors of hydraulic machines, and convert an electrical signal into the measured value.
- Calculate the resolution of a digital sensor signal.

The lesson builds on earlier lessons: the force \( F = p \times A \) (Lesson 3.1); the spool, the lands and the positions of a DCV (Lesson 9.2); the solenoid, its coil and its current (Lesson 9.4); the flow rate through an orifice depends on its opening and on the square root of the pressure difference (Lesson 11.2); and the closed loop of the boom height control (Lesson 17.1).

## Operate the valve

The animation shows a section through a proportional DCV. Its symbol and its flow curve are beside the section, and the trace above the section shows the voltage at the solenoid in use.

<iframe class="interactive" src="interactive/proportional-valve.html" title="The proportional directional control valve: sliders for the command, from minus 100 percent for solenoid b to plus 100 percent for solenoid a, and for the pressure difference across the valve. Left: a section through the valve with a spool, two centering springs, two solenoids and the ports A, B, P and T, and a trace of the voltage pulses at the solenoid. Right: the symbol and a chart of the flow rate against the command. A table states the command, the solenoid in use, the mean current, the opening, the flow rate and the path of the oil"></iframe>

[Open the animation in a new tab](interactive/proportional-valve.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the command at zero, find the two control lands of the spool and the ports A and B. Compare the width of a land with the width of its port.
3. Increase the command in steps of 5% to 30%. Observe the spool and the edges of the lands. Record the command at which the oil begins to flow.
4. Increase the command to 100% in steps of 10%. Record the mean current, the opening and the flow rate. Observe the voltage trace.
5. Set the command to -60%. State what has changed in the section, in the symbol and in the path of the oil.
6. With the command at 60%, change the pressure difference across the valve from its lowest value to its highest value. Record the flow rate, and observe the chart.

## A solenoid against a spring

The solenoid of Lesson 9.4 is either on or off. With the current on, its force is larger than the force of the spring, and the spool travels to its end position.

The solenoid of a **proportional valve** is built so that its force is nearly independent of the position of its armature and proportional to the current in its coil. It is named a proportional solenoid. The spool rests between two centering springs. When one solenoid pushes the spool, the spring on the other side is compressed, and its force increases with the travel of the spool. The spool comes to rest where the two forces are equal:

\[
F_\text{solenoid} = k \times x \qquad \text{so} \qquad x = \frac{F_\text{solenoid}}{k}
\]

where \( k \) is the spring rate and \( x \) is the travel of the spool. A larger current gives a larger force, and the spool rests at a larger travel. The travel of the spool is therefore proportional to the current. Each current has its own position of the spool, and the valve has every position between the center and the end.

The valve of the animation has two solenoids. Solenoid a moves the spool to one side and connects P to B and A to T. Solenoid b moves the spool to the other side and connects P to A and B to T. Only one solenoid carries current at a time.

The symbol of a proportional DCV differs from the symbol of a solenoid DCV in two details. Two lines along the valve state that it has every position between its end positions. An arrow across each solenoid states that the solenoid is adjustable.

## The overlap and the deadband

In the center position, each control land of the spool covers one port. The land is slightly wider than the port, so that it closes the port tightly. This additional width is the **overlap**.

The spool must travel the length of the overlap before an edge of the land opens the port. In this first part of the travel, the valve passes no oil. The corresponding range of the command is the **deadband**. It is often 10% to 25% of the full command.

A deadband is useful and troublesome. It reduces the leakage in the center position, so that a cylinder holds its position. In a closed loop, it means that a small command produces no motion. Most controllers therefore add the deadband to every command that is not zero: the command begins at the edge of the deadband.

## The flow rate of the valve

Above the deadband, the edge of the land opens the port by an amount that increases with the travel. The open port is an orifice with an adjustable opening. In a simple model, the opening increases in a straight line with the command \( u \):

\[
\text{opening} = \frac{u - u_\text{dead}}{100\% - u_\text{dead}}
\]

The flow rate through an orifice depends on its opening and on the square root of the pressure difference across it (Lesson 11.2). A manufacturer states the **rated flow rate** \( Q_\text{rated} \) of a proportional valve at the full opening and at a rated pressure difference \( \Delta p_\text{rated} \). For another command and another pressure difference \( \Delta p \), the flow rate is

\[
Q = Q_\text{rated} \times \frac{u - u_\text{dead}}{100\% - u_\text{dead}} \times \sqrt{\frac{\Delta p}{\Delta p_\text{rated}}}
\]

Two conclusions follow.

- A proportional DCV alone controls an opening and not a flow rate. If the load of the cylinder increases, the pressure difference across the valve decreases, and the flow rate decreases at the same command. Many proportional valves therefore have a pressure compensator, which holds the pressure difference across the spool constant (Lesson 11.2). In a closed loop, the controller also corrects this effect, because it measures the result.
- The size of the valve must suit the actuator. A valve that is much too large operates only in the first part of its travel above the deadband. A small change of the command then gives a large change of the flow rate, and the motion is rough. The rated flow rate is selected near the largest flow rate that the actuator requires.

<figure markdown>
![Two charts of the flow rate against the electrical command. On/off valve: the flow rate is zero without current and has its full value with current. Proportional valve: the flow rate is zero in a small deadband at a low command, and then it increases in a straight line to its full value at a command of 100 percent.](assets/valve-curves.svg)
<figcaption>Figure 17.2-1. The flow rate against the command for an on/off valve and for a proportional valve. Simplified.</figcaption>
</figure>

## How the controller produces a current

A controller cannot easily produce a variable voltage with a large current. It has transistors, which switch the full supply voltage on and off. The controller switches the voltage on and off at a fixed frequency, usually 100 to 400 times in each second, and changes the part of each period in which the voltage is on. This method is **pulse width modulation** (PWM). The part of the period with the voltage on is the **duty cycle**.

The coil of the solenoid opposes fast changes of its current. It therefore carries a nearly constant current, whose mean value is proportional to the duty cycle. With a duty cycle of 60%, the mean current is 60% of the current that the coil carries at the full voltage.

Two details improve the control.

- The current is not completely constant. Its small ripple moves the spool continuously by a very small amount. This motion is named **dither**. It prevents the spool from sticking, so that the spool responds to a small change of the command.
- The resistance of a coil increases when the coil becomes warm, and the current decreases at the same duty cycle. A good controller measures the current and corrects the duty cycle.

The spool of a proportional valve moves by very small amounts, and its clearance is small. Particles in the oil make it stick. A proportional valve requires cleaner oil than a solenoid DCV (Lesson 6.1).

## Sensors: what the controller knows

A controller can correct only a quantity that it measures.

<p class="table-caption">Table 17.2-1. Common sensors on hydraulic machines.</p>

| Sensor | Measured quantity | Example on a machine |
| --- | --- | --- |
| Position sensor in or on a cylinder | The travel of the rod | Hitch position, steering cylinder |
| Angle sensor | The angle of an arm or of a wheel | Loader arm, front wheels for automatic steering |
| Height sensor (ultrasonic or radar) | The distance to the ground or to the crop | Boom height, header height |
| Pressure sensor | The pressure in a line | Load on a cylinder, downforce on a row unit |
| Speed sensor | The speed of a shaft | Fan, seed drive, reel |
| Temperature sensor | The temperature of the oil | Warning in the cab, control of a cooler fan |

A pressure sensor in the line to the cap end of a cylinder is also a scale. The force on the piston is \( F = p \times A \) (Lesson 3.1). The pressure includes the friction of the cylinder, so the result is an estimate of the load.

## From the signal to the value

Most sensors on machines send an **analog signal**: a voltage or a current that changes in a straight line with the measured quantity. Two ranges are common: a voltage from 0.5 V to 4.5 V, and a current from 4 mA to 20 mA. With the signal \( s \) between \( s_\text{min} \) and \( s_\text{max} \), and the measured quantity between \( y_\text{min} \) and \( y_\text{max} \), the value is

\[
y = y_\text{min} + \frac{s - s_\text{min}}{s_\text{max} - s_\text{min}} \times (y_\text{max} - y_\text{min})
\]

The signal range does not begin at zero for a reason. A signal of 0 V or 0 mA then cannot be a measured value. It indicates a broken wire or a failed sensor, and the controller can switch the function off and warn the operator.

The controller converts the analog signal into a number. A converter with \( N \) bits divides the range into \( 2^N \) steps. The **resolution** is the smallest change that the controller can distinguish:

\[
\text{resolution} = \frac{\text{range}}{2^N}
\]

As a guide, the resolution is approximately ten times finer than the tolerance that the control must hold. Resolution is not accuracy. A sensor with a fine resolution can still report a wrong value, for example a height sensor with a dirty face.

## Worked example: a valve and two sensors

=== "US customary"

    Given: a proportional valve has a rated flow rate of 6.5 gpm at a pressure difference of 150 psi and a deadband of 15%. A pressure sensor has a signal of 0.5 V to 4.5 V for 0 psi to 3,000 psi. A height sensor has a range of 60 in, and its signal is converted with 10 bits.

    Find: (a) the flow rate at a command of 60% with 150 psi, and with 300 psi across the valve, (b) the pressure for a signal of 2.9 V, and the force on a piston of 3.14 in², and (c) the resolution of the height signal.

    Step 1: Flow rate at 150 psi.

    \[
    Q = 6.5\ \text{gpm} \times \frac{60 - 15}{100 - 15} = 6.5\ \text{gpm} \times 0.529 = 3.4\ \text{gpm}
    \]

    Step 2: Flow rate at 300 psi.

    \[
    Q = 3.4\ \text{gpm} \times \sqrt{\frac{300\ \text{psi}}{150\ \text{psi}}} = 3.4\ \text{gpm} \times 1.41 = 4.9\ \text{gpm}
    \]

    Step 3: Pressure from the signal.

    \[
    p = 0 + \frac{2.9\ \text{V} - 0.5\ \text{V}}{4.5\ \text{V} - 0.5\ \text{V}} \times 3{,}000\ \text{psi} = 0.60 \times 3{,}000\ \text{psi} = 1{,}800\ \text{psi}
    \]

    Step 4: Force on the piston.

    \[
    F = 1{,}800\ \frac{\text{lb}}{\text{in}^2} \times 3.14\ \text{in}^2 = 5{,}650\ \text{lb}
    \]

    Step 5: Resolution of the height signal.

    \[
    \text{resolution} = \frac{60\ \text{in}}{2^{10}} = \frac{60\ \text{in}}{1{,}024} = 0.06\ \text{in}
    \]

    The valve passes 3.4 gpm at a command of 60% and the rated pressure difference, and 4.9 gpm at twice this pressure difference. A signal of 2.9 V is a pressure of 1,800 psi, which is a force of approximately 5,650 lb on the piston. The controller distinguishes steps of 0.06 in of the height, which is sufficient for a tolerance of 1 in.

=== "SI (metric)"

    Given: a proportional valve has a rated flow rate of 24 L/min at a pressure difference of 1.0 MPa and a deadband of 15%. A pressure sensor has a signal of 0.5 V to 4.5 V for 0 MPa to 25 MPa. A height sensor has a range of 150 cm, and its signal is converted with 10 bits.

    Find: (a) the flow rate at a command of 60% with 1.0 MPa, and with 2.0 MPa across the valve, (b) the pressure for a signal of 2.9 V, and the force on a piston of 20 cm², and (c) the resolution of the height signal.

    Step 1: Flow rate at 1.0 MPa.

    \[
    Q = 24\ \frac{\text{L}}{\text{min}} \times \frac{60 - 15}{100 - 15} = 24\ \frac{\text{L}}{\text{min}} \times 0.529 = 12.7\ \frac{\text{L}}{\text{min}}
    \]

    Step 2: Flow rate at 2.0 MPa.

    \[
    Q = 12.7\ \frac{\text{L}}{\text{min}} \times \sqrt{\frac{2.0\ \text{MPa}}{1.0\ \text{MPa}}} = 12.7\ \frac{\text{L}}{\text{min}} \times 1.41 = 18.0\ \frac{\text{L}}{\text{min}}
    \]

    Step 3: Pressure from the signal.

    \[
    p = 0 + \frac{2.9\ \text{V} - 0.5\ \text{V}}{4.5\ \text{V} - 0.5\ \text{V}} \times 25\ \text{MPa} = 0.60 \times 25\ \text{MPa} = 15\ \text{MPa}
    \]

    Step 4: Force on the piston.

    \[
    A = 20\ \text{cm}^2 \times \frac{1\ \text{m}^2}{10{,}000\ \text{cm}^2} = 0.002\ \text{m}^2 \qquad F = 15{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.002\ \text{m}^2 = 30{,}000\ \text{N}
    \]

    Step 5: Resolution of the height signal.

    \[
    \text{resolution} = \frac{150\ \text{cm}}{2^{10}} = \frac{150\ \text{cm}}{1{,}024} = 0.15\ \text{cm}
    \]

    The valve passes 12.7 L/min at a command of 60% and the rated pressure difference, and 18.0 L/min at twice this pressure difference. A signal of 2.9 V is a pressure of 15 MPa, which is a force of approximately 30,000 N on the piston. The controller distinguishes steps of 0.15 cm of the height, which is sufficient for a tolerance of 2.5 cm.

The flow rates are those of a simple model with a straight line above the deadband. The data sheet of a real valve gives a curve. The force includes the friction of the cylinder.

## Back to the sprayer

The question was how a valve with two solenoids gives a flow rate for each command, and how an electrical signal becomes a height or a pressure.

The force of a proportional solenoid follows its current, and a spring opposes it with a force that follows the travel. The spool therefore rests at a position that follows the current. The controller produces the current by pulse width modulation. The edge of a land opens a port by an amount that follows the travel, after the spool has passed its overlap. The command of 10% that moved nothing was inside the deadband.

A sensor sends a signal that changes in a straight line with the measured quantity. The controller converts the signal into the value with the two ends of the signal range and of the measuring range. The 2.9 V on the display was a pressure of 1,800 psi (15 MPa).

## Check your understanding

Check your understanding 1: Which valve
{ .q-title }

Select a solenoid DCV or a proportional DCV for each function: (a) the fold of a planter frame for the road, and (b) the steering of a tractor on a guidance line.

??? question answer "Answer"
    (a) A solenoid DCV. The fold has two end positions and requires no fine control. (b) A proportional DCV. Steering requires small, smooth corrections continuously.

Check your understanding 2: Inside the deadband
{ .q-title }

A proportional valve has a deadband of 15%. The controller calculates a command of 8% from the error and sends it without a correction. State the result, and what a controller does to prevent it.

??? question answer "Answer"
    The spool moves by less than its overlap, and no oil flows. The error remains. A controller adds the deadband to each command that is not zero, so that a small command begins at the edge of the deadband.

Check your understanding 3: A heavier load
{ .q-title }

A proportional DCV without a pressure compensator raises a boom at a constant command. The boom becomes heavier, because the tank of the sprayer is refilled. Predict the velocity of the cylinder.

??? question answer "Answer"
    The pressure at the cylinder increases, so the pressure difference across the valve decreases. The flow rate through the same opening decreases, and the cylinder is slower. In a closed loop, the controller then increases the command.

Check your understanding 4: A signal of zero
{ .q-title }

A pressure sensor has a signal range of 4 mA to 20 mA. The controller measures 0 mA. State the meaning.

??? question answer "Answer"
    It is not a pressure of zero, which would be 4 mA. The wire is broken, a connector is open, or the sensor has failed. The controller must not use the value. It switches the function to a safe state and reports a fault.

## What to remember

- The force of a proportional solenoid follows its current. A spring opposes it, so the travel of the spool follows the current.
- The lands of the spool overlap the ports in the center position. The deadband is the range of the command in which the valve passes no oil.
- \( Q = Q_\text{rated} \times \) \( (u - u_\text{dead}) / (100\% - u_\text{dead}) \) \( \times \sqrt{\Delta p / \Delta p_\text{rated}} \). A proportional DCV controls an opening, and the flow rate also depends on the pressure difference.
- The rated flow rate of the valve is selected near the largest flow rate of the actuator.
- A controller produces the current by pulse width modulation. The mean current follows the duty cycle.
- A sensor signal is converted in a straight line into the measured value. A signal below the range indicates a fault.
- Resolution = range / \( 2^N \). Resolution is not accuracy.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What determines the position of the spool of a proportional valve?**

- The pressure of the pump
- The balance between the force of the solenoid and the force of a spring
- The time for which the solenoid is on

The force of the solenoid follows the current, and the spring force follows the travel.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. What is the cause of the deadband?**

- The overlap of the lands and the ports
- The friction in the cylinder
- The delay of the sensor

The spool must travel the length of the overlap before a port opens.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. A valve has a deadband of 20%. What is its opening at a command of 60%?**

- 60%
- 40%
- 50%

\( (60 - 20) / (100 - 20) = 0.5 \).
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The pressure difference across a proportional DCV increases by the factor four, at the same command. What happens to the flow rate?**

- It remains the same
- It doubles
- It increases by the factor four

The flow rate is proportional to the square root of the pressure difference.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. How does a controller change the mean current of a solenoid with pulse width modulation?**

- It changes the part of each period in which the voltage is on
- It changes the supply voltage
- It changes the resistance of the coil

The mean current follows the duty cycle.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. A sensor has a range of 0.5 V to 4.5 V. What does a signal of 2.5 V indicate?**

- The lower end of the measuring range
- A fault
- The middle of the measuring range

\( (2.5 - 0.5) / (4.5 - 0.5) = 0.5 \).
{: .why }
</div>

## Practice questions

Practice 1: A flow rate
{ .q-title }

=== "US customary"

    A proportional valve has a rated flow rate of 8 gpm and a deadband of 20%. Calculate the flow rate at a command of 60% and the rated pressure difference.

    ??? question answer "Answer"
        \( (60 - 20) / (100 - 20) = 0.5 \). \( Q = 8 \times 0.5 = 4 \) gpm.

=== "SI (metric)"

    A proportional valve has a rated flow rate of 30 L/min and a deadband of 20%. Calculate the flow rate at a command of 60% and the rated pressure difference.

    ??? question answer "Answer"
        \( (60 - 20) / (100 - 20) = 0.5 \). \( Q = 30 \times 0.5 = 15 \) L/min.

Practice 2: The command for a flow rate
{ .q-title }

=== "US customary"

    A valve has a rated flow rate of 6.5 gpm and a deadband of 15%. Calculate the command for 2 gpm at the rated pressure difference.

    ??? question answer "Answer"
        The opening is \( 2 / 6.5 = 0.308 \). \( u = 15 + 0.308 \times 85 = 41\% \).

=== "SI (metric)"

    A valve has a rated flow rate of 24 L/min and a deadband of 15%. Calculate the command for 8 L/min at the rated pressure difference.

    ??? question answer "Answer"
        The opening is \( 8 / 24 = 0.333 \). \( u = 15 + 0.333 \times 85 = 43\% \).

Practice 3: A lower pressure difference
{ .q-title }

=== "US customary"

    A valve passes 5 gpm at a pressure difference of 150 psi. The load increases, and the pressure difference decreases to 75 psi at the same command. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = 5 \times \sqrt{75 / 150} = 5 \times 0.707 = 3.5 \) gpm.

=== "SI (metric)"

    A valve passes 20 L/min at a pressure difference of 1.0 MPa. The load increases, and the pressure difference decreases to 0.5 MPa at the same command. Calculate the flow rate.

    ??? question answer "Answer"
        \( Q = 20 \times \sqrt{0.5 / 1.0} = 20 \times 0.707 = 14.1 \) L/min.

Practice 4: A mean current
{ .q-title }

A coil carries 1.5 A at the full voltage. Calculate the mean current at a duty cycle of 40%, and the duty cycle for 0.9 A.

??? question answer "Answer"
    \( 0.40 \times 1.5 = 0.60 \) A. \( 0.9 / 1.5 = 0.60 \), so 60%.

Practice 5: A current signal
{ .q-title }

=== "US customary"

    A pressure sensor has a signal of 4 mA to 20 mA for 0 psi to 5,000 psi. Calculate the pressure for a signal of 10 mA.

    ??? question answer "Answer"
        \( (10 - 4) / (20 - 4) = 0.375 \). \( p = 0.375 \times 5{,}000 = 1{,}875 \) psi.

=== "SI (metric)"

    A pressure sensor has a signal of 4 mA to 20 mA for 0 MPa to 40 MPa. Calculate the pressure for a signal of 10 mA.

    ??? question answer "Answer"
        \( (10 - 4) / (20 - 4) = 0.375 \). \( p = 0.375 \times 40 = 15 \) MPa.

Practice 6: A resolution
{ .q-title }

An angle sensor measures 90 degrees, and its signal is converted with 12 bits. Calculate the resolution.

??? question answer "Answer"
    \( 2^{12} = 4{,}096 \). \( 90 / 4{,}096 = 0.022 \) degrees.

## Challenge problem

A grower requests an automatic depth control for a tillage implement. A cylinder with a piston area of 4.9 in² (32 cm²) determines the depth, and it must move at up to 4 in/s (10 cm/s). A position sensor on the cylinder has a stroke of 16 in (400 mm) and a signal of 0.5 V to 4.5 V, converted with 10 bits. Two proportional valves are available, with rated flow rates of 6 gpm and 16 gpm (24 L/min and 60 L/min), each with a deadband of 15%. Select a valve. Calculate the command for one half of the largest velocity. Calculate the resolution of the position, and the position for a signal of 1.5 V. Name the four elements of the loop, and state one event in which the control must go to a safe state.

??? question "What a good answer includes"
    - The largest flow rate: \( 4 \times 4.9 = 19.6 \) in³/s, which is 5.1 gpm (\( 10 \times 32 = 320 \) cm³/s, which is 19.2 L/min).
    - The selection of the valve with 6 gpm (24 L/min), because its rated flow rate is near the largest flow rate. The larger valve would operate only in the first third of its range.
    - The command for one half of the velocity: the flow rate is 2.55 gpm (9.6 L/min), the opening is \( 2.55 / 6 = 0.425 \) (\( 9.6 / 24 = 0.40 \)), and \( u = 15 + 0.425 \times 85 = 51\% \) (\( 15 + 0.40 \times 85 = 49\% \)).
    - The resolution: \( 16 / 1{,}024 = 0.016 \) in (\( 400 / 1{,}024 = 0.39 \) mm).
    - The position for 1.5 V: \( (1.5 - 0.5) / 4 = 0.25 \), so 4 in (100 mm) from the start of the stroke.
    - The four elements: the position sensor, the controller, the proportional valve and the depth cylinder.
    - A safe state: with a signal below 0.5 V, or with a loss of the supply, the controller switches both solenoids off. The springs center the spool, the cylinder holds its position, and the operator receives a warning.
    - A statement that the flow rates assume the rated pressure difference across the valve.


*[PWM]: pulse width modulation
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[DCV]: directional control valve
