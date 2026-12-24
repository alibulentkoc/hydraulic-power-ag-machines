# Lesson 21.3 The Header That Holds Its Height: PID Control

<p class="lesson-path">Chapter 21. Electronic Control on the Tractor and the Combine | Lesson 21.3 of 3</p>

The header of a combine cuts the crop at a height that the operator selects. A controller holds this height: it reads a height sensor and sends a command to the proportional valve of the header lift cylinder. Two operators complain about the same model of combine. On the first machine, the header stops a short distance above the selected height and remains there. On the second machine, after a change of a setting, the header moves up and down continuously around the selected height.

The question for this lesson: how does a controller calculate the command for a valve from the error, and how are its settings selected?

After this lesson, you will be able to:

- Write the command of a PID controller as the sum of three parts, and state what each part uses.
- Explain why a proportional controller with a valve that has a deadband leaves an error, and calculate this error.
- Explain how the integral part removes the remaining error, and why it is limited.
- Explain the effect of the derivative part and its disadvantage.
- Adjust the three gains of a loop in a fixed order.
- Relate the two complaints to the gains of the controller.

The lesson builds on earlier lessons: the closed loop, the error, the gain, the delay and hunting (Lesson 17.1); the proportional valve and its deadband (Lesson 17.2); the header lift cylinder (Lesson 19.1); and the controller that sends current to a coil (Lesson 21.1).

## Adjust the header height control

The animation shows the combine, the control loop with the valve and the lift cylinder, and a chart of the height. The three parts move together. The target changes by itself every 7 seconds, so that each setting can be observed several times.

<iframe class="interactive" src="interactive/header-height.html" title="Header height control: sliders for the proportional gain, the integral gain and the derivative gain, and a button that changes the target height. Left: a combine from the side with a header that moves to a target height, shown as a dashed line. Middle: the control loop with the height sensor, the controller with three bars for the P, I and D parts and their sum, a proportional directional control valve and the header lift cylinder. Right: a chart of the target height and the measured height over the last 12 seconds. Tiles state the error, the overshoot, the command to the valve and the state"></iframe>

[Open the animation in a new tab](interactive/header-height.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Observe two motions with the starting values: P only. Read the error after the header is at rest, and the command to the valve at that moment.
3. Increase P in steps. For each value, record the remaining error and the overshoot. Find the value at which the header begins to hunt.
4. Set P to approximately one half of that value. Increase I in steps. Observe the bar of the I part while the header is at rest near the target, and read the remaining error.
5. Set I to its largest value. Describe the motion.
6. Return I to a value with a small overshoot. Add D in small steps, and compare the overshoot. Observe the bar of the D part during the approach.
7. Record a set of three gains with which the header reaches the target fast, with an overshoot below 0.2 in (0.5 cm) and with no remaining error.

## The command as a sum of three parts

In Lesson 17.1, the command to the valve was proportional to the error. A controller of this kind has one setting, the gain. Most controllers on machines calculate the command from three parts. The controller is named a **PID controller** after them.

\[
u = K_P \times e + K_I \times \int e\ \mathrm{d}t + K_D \times \frac{\mathrm{d}e}{\mathrm{d}t}
\]

In this equation, \( u \) is the command to the valve in percent, and \( e \) is the error: the target minus the measured value. The integral is the sum of the error over time. The derivative is the rate of change of the error. \( K_P \), \( K_I \) and \( K_D \) are the three gains.

<p class="table-caption">Table 21.3-1. The three parts of a PID controller.</p>

| Part | Quantity that it uses | Effect | Result of a gain that is too high |
| --- | --- | --- | --- |
| P, proportional | The present error | A large error gives a large command. It supplies most of the command during a motion | Hunting |
| I, integral | The error, added over time | An error that remains increases the command until the error is removed | Overshoot and slow oscillation |
| D, derivative | The rate of change of the error | It opposes a fast approach to the target | An irregular command, because the noise of the sensor is amplified |

A controller calculates the three parts many times in each second. For the integral, it adds the present error, multiplied by the time step, to a stored sum. For the derivative, it divides the change of the error since the last step by the time step.

## Why the P part alone leaves an error

A proportional valve passes no oil while the command is inside its deadband (Lesson 17.2). Near the target, the error is small, so the P part is small. At the moment at which the command enters the deadband, the oil stops, and the header remains where it is. The error at this moment is

\[
e_\text{remaining} = \frac{u_\text{deadband}}{K_P}
\]

A higher \( K_P \) reduces this error. It cannot remove it, and a \( K_P \) that is too high for the delay of the loop causes hunting (Lesson 17.1). This is the first complaint: the header remains a short distance from the selected height, on the side from which it approached.

Other effects leave an error with a P controller also. A leak that lets the header drift, or a load that requires a constant command, is balanced only when an error exists that produces this command.

## The I part removes the remaining error

The integral part adds the error over time. While an error remains, the sum increases, and the I part of the command increases with it. After some time the command leaves the deadband, the valve opens, and the header moves toward the target. When the error is zero, the sum no longer changes. The I part then holds the command that the loop requires at rest.

The I part acts slowly, and it has two disadvantages.

- It continues to increase the command while the header is on its way. The header then arrives with a command that is too large and passes the target. A high \( K_I \) causes overshoot and a slow oscillation.
- During a long motion at the largest velocity, the sum would become very large. The controller of a machine therefore stops the integration while the command is at its limit of 100%. Without this limit, the header would pass the target by a large distance.

## The D part opposes a fast approach

The derivative part uses the rate of change of the error. While the header approaches the target, the error decreases, so its rate of change has the opposite sign of the error. The D part therefore reduces the command during the approach. It has the effect of a brake that acts before the target is reached. With a D part, a higher \( K_P \) is possible without overshoot.

The D part has no effect on an error that is constant. It also amplifies fast, small changes of the sensor signal. On a combine, the height sensor follows stubble, stones and vibration, and a high \( K_D \) produces a command that changes irregularly. Many height controls of machines therefore use a small D part or none.

## Adjusting the gains

A loop is adjusted on the machine, in a fixed order.

1. Set \( K_I \) and \( K_D \) to zero. Increase \( K_P \) until the loop begins to hunt. Then set \( K_P \) to approximately one half of that value.
2. Increase \( K_I \) in small steps until the remaining error disappears within an acceptable time, with a small overshoot.
3. If the overshoot is too large, add a small \( K_D \), or decrease \( K_I \).
4. Test the result with the conditions of the work: warm oil, the usual load and the usual ground speed.

One gain is changed at a time, and each change is observed over several motions. The conditions matter, because the loop changes with them. Cold oil makes the valve and the cylinder slower. A heavier header moves more slowly upward and faster downward.

On the terminal of a machine, the gains seldom appear with these names. A setting named "sensitivity" or "response" usually changes the proportional gain, sometimes together with the others. The operator's manual states the effect of each setting.

!!! warning "A loop that is being adjusted can move without warning"
    A header, a boom or a hitch under automatic control moves when a setting is changed or when a sensor is touched. Keep all persons away from the machine during the adjustment, and switch off the automatic function before any work near the header.

## Worked example: the three parts of a command

=== "US customary"

    Given: the valve has a deadband of 10%. The controller has \( K_P = 20\% \) for each inch.

    Find: (a) the remaining error, (b) the remaining error with \( K_P = 50\% \) for each inch, (c) the time after which the valve opens again if the header is at rest with an error of 0.15 in, with \( K_P = 50\% \) for each inch and \( K_I = 30\% \) for each inch and second, and (d) the D part with \( K_D = 2\% \) for each inch per second, while the header approaches the target at 4 in/s.

    Step 1: Remaining error with the first gain.

    \[
    e_\text{remaining} = \frac{10\%}{20\ \%/\text{in}} = 0.5\ \text{in}
    \]

    Step 2: Remaining error with the higher gain.

    \[
    e_\text{remaining} = \frac{10\%}{50\ \%/\text{in}} = 0.2\ \text{in}
    \]

    Step 3: The I part. With an error of 0.15 in, the P part is \( 50 \times 0.15 = 7.5\% \). The command must exceed 10%, so the I part must supply 2.5%. It increases at the rate

    \[
    30\ \frac{\%}{\text{in} \cdot \text{s}} \times 0.15\ \text{in} = 4.5\ \frac{\%}{\text{s}} \qquad t = \frac{2.5\%}{4.5\ \%/\text{s}} = 0.56\ \text{s}
    \]

    Step 4: The D part. The header rises toward the target, so the error decreases at 4 in/s.

    \[
    u_D = 2\ \frac{\%}{\text{in/s}} \times \left(-4\ \frac{\text{in}}{\text{s}}\right) = -8\%
    \]

    With the first gain, the header remains 0.5 in from the target. A higher gain reduces this to 0.2 in. With the I part, the valve opens again after 0.56 s and removes the error. During the approach, the D part reduces the command by 8%.

=== "SI (metric)"

    Given: the valve has a deadband of 10%. The controller has \( K_P = 8\% \) for each centimeter.

    Find: (a) the remaining error, (b) the remaining error with \( K_P = 20\% \) for each centimeter, (c) the time after which the valve opens again if the header is at rest with an error of 0.4 cm, with \( K_P = 20\% \) for each centimeter and \( K_I = 12\% \) for each centimeter and second, and (d) the D part with \( K_D = 0.8\% \) for each centimeter per second, while the header approaches the target at 10 cm/s.

    Step 1: Remaining error with the first gain.

    \[
    e_\text{remaining} = \frac{10\%}{8\ \%/\text{cm}} = 1.25\ \text{cm}
    \]

    Step 2: Remaining error with the higher gain.

    \[
    e_\text{remaining} = \frac{10\%}{20\ \%/\text{cm}} = 0.5\ \text{cm}
    \]

    Step 3: The I part. With an error of 0.4 cm, the P part is \( 20 \times 0.4 = 8\% \). The command must exceed 10%, so the I part must supply 2%. It increases at the rate

    \[
    12\ \frac{\%}{\text{cm} \cdot \text{s}} \times 0.4\ \text{cm} = 4.8\ \frac{\%}{\text{s}} \qquad t = \frac{2\%}{4.8\ \%/\text{s}} = 0.42\ \text{s}
    \]

    Step 4: The D part. The header rises toward the target, so the error decreases at 10 cm/s.

    \[
    u_D = 0.8\ \frac{\%}{\text{cm/s}} \times \left(-10\ \frac{\text{cm}}{\text{s}}\right) = -8\%
    \]

    With the first gain, the header remains 1.25 cm from the target. A higher gain reduces this to 0.5 cm. With the I part, the valve opens again after 0.42 s and removes the error. During the approach, the D part reduces the command by 8%.

The example uses the valve model of Lesson 17.2: no oil inside the deadband, and a velocity that is proportional to the command above it. The gains are example values for the animation, not for a specific machine.

## Back to the two combines

The question was how a controller calculates the command for a valve from the error, and how its settings are selected.

The command is the sum of three parts. The P part is proportional to the present error, the I part to the error added over time, and the D part to the rate of change of the error. The gains are adjusted in a fixed order on the machine, one at a time, with the conditions of the work.

On the first combine, the header remains a short distance from the selected height. This is the remaining error of a loop whose I part is absent or too small for the deadband of the valve. A higher integral gain removes it. On the second combine, the header moves up and down continuously. A gain was set too high for the delay of the loop. The proportional gain is decreased until the hunting stops, and the other gains are then adjusted again.

Both complaints have a second group of causes, which a technician excludes before a setting is changed. A valve whose spool sticks has a larger deadband than before (Lesson 6.1). A height sensor with a loose linkage reports late and with play. Cold oil increases the delay. A loop that operated correctly last season and does not now has usually changed in its components, not in its gains.

## Check your understanding

Check your understanding 1: Three quantities
{ .q-title }

State the quantity that each of the three parts of a PID controller uses.

??? question answer "Answer"
    The P part uses the present error. The I part uses the sum of the error over time. The D part uses the rate of change of the error.

Check your understanding 2: The remaining error
{ .q-title }

A valve has a deadband of 15%. The proportional gain is 30% for each inch (12% for each centimeter). Calculate the remaining error of a P controller.

??? question answer "Answer"
    US customary: 15 / 30 = 0.5 in. SI: 15 / 12 = 1.25 cm.

Check your understanding 3: The I part at rest
{ .q-title }

The header is at rest exactly at the target, and the command is 6%. The P part and the D part are zero. Explain where the command comes from, and whether it moves the header.

??? question answer "Answer"
    It is the I part: the stored sum of the earlier errors, multiplied by the integral gain. A command of 6% is inside the deadband of 10%, so no oil flows, and the header remains at rest.

Check your understanding 4: The D part and noise
{ .q-title }

A height sensor reports a signal that jumps by small amounts many times in each second. State the effect on the D part, and one remedy.

??? question answer "Answer"
    Each small jump is a fast change of the error, so the D part produces large, short commands, and the valve moves irregularly. The remedies are a lower derivative gain, a controller that smooths the signal before it calculates the derivative, or no D part.

## What to remember

- A PID controller calculates the command as the sum of a proportional, an integral and a derivative part.
- The P part is proportional to the present error. With a valve that has a deadband, it leaves an error of the deadband divided by the proportional gain.
- The I part adds the error over time and removes the remaining error. A gain that is too high causes overshoot. The integration is stopped while the command is at its limit.
- The D part opposes a fast approach to the target. It amplifies the noise of the sensor.
- Adjust P first, with I and D at zero, to one half of the value at which the loop hunts. Then add I, and D only if it is required.
- Change one gain at a time, with warm oil and the usual load.
- A loop that has changed its behavior has usually changed in its components: the valve, the sensor or the oil.
- Keep all persons away from a machine whose automatic functions are being adjusted.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which part of a PID controller removes a small error that remains?**

- The P part
- The I part
- The D part
- The deadband

The integral part increases the command as long as an error remains.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A valve has a deadband of 10%, and the proportional gain is 40% for each inch. What is the remaining error of a P controller?**

- 4 in
- 0.4 in
- 0.25 in
- Zero

The remaining error is the deadband divided by the proportional gain.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. What is the usual result of an integral gain that is too high?**

- Overshoot and a slow oscillation
- A larger remaining error
- A larger deadband
- No motion

The I part continues to increase the command while the header is on its way.
{: .why }
</div>

<div class="kq" data-ok="4" markdown>
**4. Which quantity does the D part use?**

- The present error
- The sum of the error over time
- The pressure at the valve
- The rate of change of the error

The derivative is the change of the error in each second.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Which gain is adjusted first?**

- The integral gain
- The proportional gain, with the other two at zero
- The derivative gain
- All three together

The proportional gain is set to one half of the value at which the loop hunts.
{: .why }
</div>

## Practice questions

Practice 1: The command
{ .q-title }

A controller has \( K_P = 40\% \) for each inch (16% for each centimeter). The stored sum of the error gives an I part of 12%. The D part is -5%. The error is 0.6 in (1.5 cm). Calculate the command.

??? question answer "Answer"
    The P part is 40 × 0.6 = 24% (16 × 1.5 = 24%). The command is 24 + 12 - 5 = 31%.

Practice 2: The time of the I part
{ .q-title }

A header is at rest with an error of 0.1 in (0.25 cm). The P part is 4%, and the deadband is 10%. The integral gain is 20% for each inch and second (8% for each centimeter and second). Calculate the time after which the valve opens.

??? question answer "Answer"
    The I part must supply 6%. It increases by 20 × 0.1 = 2% in each second (8 × 0.25 = 2% in each second). The valve opens after 3 s.

Practice 3: A larger deadband
{ .q-title }

The spool of a proportional valve sticks, and its deadband increases from 10% to 25%. The gains are unchanged. State two effects on the header height control.

??? question answer "Answer"
    With a small I part, the remaining error becomes 2.5 times larger. With a larger I part, the header remains at rest for a longer time before each correction, and then moves in a step, so it approaches the target in several steps or passes it.

Practice 4: Cold oil
{ .q-title }

A loop was adjusted with warm oil. On a cold morning, the header hunts. Explain.

??? question answer "Answer"
    Cold oil has a higher viscosity. The valve and the cylinder respond later, so the delay of the loop is larger. A gain that was acceptable for the short delay is too high for the long delay (Lesson 17.1). The loop becomes steady again when the oil is warm.

Practice 5: Which gain
{ .q-title }

State the gain that you change first for each observation: (a) the header reaches the target slowly and without overshoot; (b) the header remains 0.3 in (0.8 cm) above the target; (c) the header passes the target once and returns slowly; (d) the header oscillates fast around the target.

??? question answer "Answer"
    (a) Increase the proportional gain. (b) Increase the integral gain. (c) Decrease the integral gain, or add a small derivative gain. (d) Decrease the proportional gain.

## Challenge problem

A sprayer boom height control (Lesson 17.1) has a proportional controller with a gain of 25% for each inch (10% for each centimeter) and a valve with a deadband of 12%. The manufacturer wants a remaining error below 0.1 in (0.25 cm) and no hunting. The loop hunts above a gain of 60% for each inch (24% for each centimeter). Show that a proportional controller cannot satisfy both demands. Propose a controller, state the order in which you adjust its gains, and name two changes of the hardware that reduce the problem at its source.

??? question "What a good answer includes"
    - The remaining error with the present gain: 12 / 25 = 0.48 in (12 / 10 = 1.2 cm).
    - The gain that the demand requires: 12 / 0.1 = 120% for each inch (12 / 0.25 = 48% for each centimeter), which is twice the value at which the loop hunts.
    - A controller with a P part at approximately one half of the hunting value and an I part, adjusted in this order, and a D part only if the overshoot requires it.
    - A statement that the integration must stop at the limit of the command.
    - Two changes of the hardware, for example a valve with a smaller deadband, a compensation of the deadband in the controller, a sensor with less delay, or a shorter line between the valve and the cylinder.

*[PID]: proportional, integral and derivative
*[CAN]: controller area network
