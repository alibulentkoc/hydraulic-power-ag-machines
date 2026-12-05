# Lesson 25.1 CAN Bus, ISOBUS and PID Control

<p class="lesson-path">Chapter 25. Electronic Control on the Tractor and the Combine | Lesson 25.1 of 1</p>

**A practical question.** A new sprayer is connected to a tractor of another brand with one round plug. The screen in the tractor cab now shows the controls of the sprayer. The boom sections switch off by themselves at the headland, and the boom holds its height. No extra switch box and no extra hydraulic lever were fitted. How do the two machines work together through one plug?

## What you will be able to do

After this lesson, you will be able to:

- Explain what a CAN bus is, and why machines use it.
- Describe the two wires and the terminators of a CAN bus, and make one simple check with an ohmmeter.
- Explain what ISOBUS adds to a CAN bus, and name its main functions.
- Describe how a command travels from a terminal to a hydraulic valve.
- Explain what the P, I and D parts of a PID controller do.

## Before you start

This lesson uses these ideas:

- Solenoid valves and proportional valves (Lessons 11.3 and 21.1).
- Sensors, the closed loop and the gain (Lesson 21.1).
- Wiring, connectors and resistance (Lesson 13.1).

## From many wires to one bus

In Lesson 13.1, each valve had its own wire from a switch. A machine with 40 valves and 20 sensors would need a harness as thick as an arm.

Modern machines use small computers, called **controllers** or ECUs (electronic control units), close to the valves and the sensors. The controllers talk to each other over one shared pair of wires. This shared line is a **bus**. The type that almost all tractors and implements use is the **CAN bus** (controller area network).

![A long pair of twisted wires, CAN high and CAN low, runs from the tractor to the implement. A terminator of 120 ohms is at each end. Five controllers are connected to the pair by short branches: the engine controller, the tractor controller, the terminal in the cab, the valve controller and the implement controller. The implement connector joins the tractor part and the implement part of the bus.](assets/can-bus.svg)
<figcaption>Figure 25.1-1. A CAN bus on a tractor and an implement. Simplified.</figcaption>

### How a CAN bus works

- **Two wires.** They are called CAN high and CAN low, and they are twisted together. A bit is sent as a voltage difference between the two wires. Electrical noise reaches both wires in the same way, so the difference stays clean.
- **Two terminators.** A resistor of 120 ohms joins the two wires at each end of the bus. Without them, the signals reflect at the ends and the messages are damaged.
- **Messages, not addresses of wires.** A controller sends a short message to the whole bus. Each message starts with an identifier that says what it contains, for example "ground speed" or "command for valve 3". Each controller reads the messages that it needs.
- **Priority.** If two controllers start to send at the same moment, the message with the higher priority goes first, and the other one waits. No message is lost.
- **Speed.** On agricultural machines the bus sends 250,000 bits each second. One message takes about half a millisecond.

<p class="table-caption">Table 25.1-1. Facts about the CAN bus on agricultural machines. Typical values.</p>

| Item | Value |
| --- | --- |
| Wires | A twisted pair: CAN high and CAN low |
| Terminators | 120 ohms at each end of the bus |
| Resistance between the two wires, power off | About 60 ohms |
| Voltage of each wire against ground, at rest | About 2.5 V |
| Data rate | 250,000 bits each second |
| Data in one message | Up to 8 bytes |

### From the terminal to the valve

Follow one command on a sprayer:

1. The operator touches "boom up" on the terminal in the cab.
2. The terminal sends a message on the bus.
3. The controller of the sprayer reads the message.
4. This controller sends current to the coil of the boom valve (Lesson 13.1).
5. The valve sends oil to the boom cylinder (Lesson 11.3).
6. A sensor reports the new height, and the controller sends it back to the terminal as another message.

The wire from the controller to the coil is short. Only the bus and the power supply run the length of the machine.

## ISOBUS: one language for all brands

A CAN bus is only a way to carry messages. It does not say what the messages mean. In the past, each manufacturer used its own messages, so a terminal of one brand could not operate an implement of another brand.

**ISOBUS** is the common name for the standard ISO 11783. It defines the connector between the tractor and the implement, the messages, and the way a terminal shows the controls of any implement. The industry group AEF tests products and lists what each one can do. These abilities are called **functionalities**.

<p class="table-caption">Table 25.1-2. The main ISOBUS functionalities, as named by the AEF.</p>

| Short name | Full name | What it does |
| --- | --- | --- |
| UT | Universal Terminal | One terminal in the cab operates any implement, and shows its own screens |
| AUX-N | Auxiliary Control | Buttons on a joystick can be assigned to functions of the implement |
| TECU | Tractor ECU | The tractor reports data to the implement, such as ground speed and PTO speed |
| TC-BAS | Task Controller, basic | Records totals of the work, such as area and amount applied |
| TC-GEO | Task Controller, geo-based | Uses the position in the field, for example for an application map |
| TC-SC | Task Controller, Section Control | Switches sections on and off automatically from the position and the overlap setting |
| TIM | Tractor Implement Management | The implement can command certain tractor functions, for example a remote valve |
| ISB | ISOBUS Shortcut Button | One button in the cab switches off functions of the implement that were started from the terminal |

A function works only when both machines have it. A tractor with UT and a sprayer with UT and TC-SC give a working screen, but automatic section control also needs TC-SC in the tractor terminal.

This answers the practical question. The round plug carries the power supply and the CAN bus. The sprayer sends its screens to the tractor terminal (UT). The terminal switches the boom sections from the position in the field (TC-SC). The controller on the sprayer drives the valves and holds the boom height with its own closed loop.

!!! warning "The ISOBUS shortcut button is not an emergency stop"
    The shortcut button switches off functions that the terminal started. It does not stop the engine, the PTO or a load that is already moving by gravity. Know where the real stop controls of the machine are.

## PID control

In Lesson 21.1 the controller had one part: the command was in proportion to the error. This is the **P** part. Most controllers on machines have up to three parts. Together they are called a **PID controller**.

\[
u = K_P \times e + K_I \times (\text{sum of } e \text{ over time}) + K_D \times (\text{rate of change of } e)
\]

Here \( u \) is the command to the valve and \( e \) is the error: the target minus the measured value.

<p class="table-caption">Table 25.1-3. The three parts of a PID controller.</p>

| Part | What it looks at | What it does | Too much of it |
| --- | --- | --- | --- |
| P, proportional | The error now | A large error gives a large command. It does most of the work | The machine hunts |
| I, integral | The error added up over time | A small error that stays makes the command grow, until the error is gone | Overshoot, and slow swings |
| D, derivative | How fast the error changes | It brakes the motion as the target comes near | The command gets rough, because sensor noise is amplified |

**Why P alone is not enough.** A proportional valve has a deadband. Near the target, the error is small, so the P command is small. When the command falls below the deadband, the oil stops, and the cylinder stays a short distance from the target:

\[
\text{error that stays} = \frac{\text{deadband}}{K_P}
\]

The I part removes this error. It keeps adding the small error until the command is above the deadband again.

**A simple way to tune.**

1. Set I and D to zero. Raise P until the machine starts to hunt. Then lower P to about half.
2. Raise I in small steps until the error that stays is gone in a reasonable time.
3. If the machine overshoots, add a little D, or lower I.

Change one setting at a time, with warm oil and with a normal load.

## See it work

A controller moves a cylinder to a target with a proportional valve. Predict first, then try each step.

<iframe class="interactive" src="interactive/pid-position.html" title="Position control of a cylinder: sliders for the proportional, integral and derivative gains, a button that moves the target, a drawing of the cylinder with its target and its valve command, a chart of the target and the position over the last 12 seconds, and tiles that state the error, the overshoot, the valve command and the state"></iframe>

[Open the animation in a new tab](interactive/pid-position.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Start with the values after **Reset**: P only. Watch two moves. Read the error after the cylinder stops.
3. Raise P in steps. Find the value at which the cylinder starts to hunt.
4. Set P to about half of that value. Raise I in steps. Watch the error go to zero, and read the overshoot.
5. Add a little D. Compare the overshoot.
6. Set a very high I. Describe the motion.

The table and the tiles state the same results as text.

## Worked example: a bus check and a P controller

**Part A. Check the terminators.** With the power off, an ohmmeter is connected between CAN high and CAN low. Two resistors of 120 ohms are in parallel:

\[
R = \frac{120 \times 120}{120 + 120} = 60\ \text{ohms}
\]

A reading of about 60 ohms shows two good terminators. A reading of about 120 ohms shows that one terminator is missing, or that the bus is open between the two ends. A reading near zero shows a short circuit between the two wires.

**Part B. How busy is the bus?** One message is about 130 bits long. At 250,000 bits each second it takes:

\[
t = \frac{130\ \text{bits}}{250{,}000\ \text{bits/s}} = 0.00052\ \text{s} = 0.52\ \text{ms}
\]

A valve controller that sends one command every 20 ms uses \( 0.52 / 20 = 2.6\% \) of the time on the bus.

**Part C. The error that stays with P only.**

=== "US customary"

    **Given:** the valve has a deadband of 10%. The P gain is 20% for each inch of error.

    \[
    \text{error that stays} = \frac{10\%}{20\ \%/\text{in}} = 0.5\ \text{in}
    \]

    With a P gain of 50% for each inch, the error is 0.2 in. With an I gain of 30% for each inch and second, an error of 0.5 in adds 15% to the command each second, so the valve opens again within a second.

=== "SI (metric)"

    **Given:** the valve has a deadband of 10%. The P gain is 0.8% for each millimetre of error.

    \[
    \text{error that stays} = \frac{10\%}{0.8\ \%/\text{mm}} = 12.5\ \text{mm}
    \]

    With a P gain of 2% for each millimetre, the error is 5 mm. With an I gain of 1.2% for each millimetre and second, an error of 12.5 mm adds 15% to the command each second, so the valve opens again within a second.

**What the answer means:** the ohmmeter check takes one minute and finds the most common bus faults. And a higher P gain makes the error smaller but never zero. The I part is what brings the cylinder onto the target.

**Assumptions:** the length of a message depends on its content. The valve model is the simple one of Lesson 21.1.

## Check your understanding

??? question "Check your understanding 1: Why a bus?"
    Name two advantages of a CAN bus over one wire for each switch and each valve.

    **Answer:** a much smaller harness, and every controller can use the data of every other controller.

    **Why:** two wires carry all the messages. The ground speed, for example, is measured once and used by the terminal, the sprayer and the planter.

??? question "Check your understanding 2: 120 ohms"
    An ohmmeter between CAN high and CAN low reads 120 ohms with the power off. The implement is connected. What do you check?

    **Answer:** one terminator is missing or not connected. Check the terminator at the end of the implement bus and the implement connector.

    **Why:** two terminators in parallel give 60 ohms. One alone gives 120 ohms.

??? question "Check your understanding 3: Which part?"
    A header reaches its target height slowly and stops 1 in (25 mm) above it every time. Which part of the controller removes this error?

    **Answer:** the I part.

    **Why:** the P command for a small error is below the deadband of the valve. The I part adds the error up over time until the valve opens again.

## On the farm

**The answer to the practical question.** One plug joins the two CAN buses and gives the implement its power. Both machines speak ISOBUS, so the tractor terminal can show and operate the sprayer. The sprayer's own controller drives its hydraulic valves.

**Check what both machines can do.** Before you buy or borrow an implement, compare the lists of ISOBUS functionalities of the tractor terminal and of the implement. The AEF keeps a public database for this. Only the functions that both have will work.

**Bus faults look like hydraulic faults.** If a valve gets no message, a function does not move, just as with a broken hose. The terminal usually shows a fault code. Check the implement connector first: bent pins, dirt and water are the usual causes. Then make the 60 ohm check.

**Hydraulics still do the work.** The bus, the terminal and the controller only decide when and how far a valve opens. The force and the speed still come from pressure, area and flow, as in every chapter before this one.

## Common mistakes

- **Thinking that ISOBUS makes every function work with every tractor.** A function works only when the terminal and the implement both have it.
- **Treating the shortcut button as an emergency stop.** It switches off functions that the terminal started. It does not stop the engine or the PTO.
- **Leaving a terminator out, or adding a third one.** The bus needs exactly two, one at each end. Check for about 60 ohms with the power off.
- **Raising P to remove the last error.** The error gets smaller, but the machine starts to hunt before the error is zero. Use the I part.
- **Changing several settings at once.** Change one setting, test, and note the result. Tune with warm oil and a normal load.

## Key points

- A CAN bus is one twisted pair of wires that carries short messages between all the controllers of a machine.
- The bus has a terminator of 120 ohms at each end. With the power off, an ohmmeter reads about 60 ohms between the two wires.
- ISOBUS (ISO 11783) is the common language for tractors and implements of all brands. A function works only if both machines have it.
- Main functionalities: UT, AUX-N, TECU, TC-BAS, TC-GEO, TC-SC, TIM and ISB.
- A command travels from the terminal over the bus to a controller on the implement. The controller sends current to the coil of a valve.
- PID control: P works on the error now, I on the error added up over time, and D on how fast the error changes.
- P alone leaves an error of the deadband divided by the P gain. The I part removes it.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. How many wires carry the messages of a CAN bus?**

- One
- Two
- Eight
- One for each controller

A twisted pair: CAN high and CAN low.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. What does an ohmmeter read between the two wires of a healthy bus with the power off?**

- About 0 ohms
- About 60 ohms
- About 120 ohms
- About 1,000 ohms

Two terminators of 120 ohms in parallel give 60 ohms.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. Which ISOBUS functionality lets one terminal operate any implement?**

- UT
- TC-SC
- TECU
- ISB

UT is the Universal Terminal.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Which part of a PID controller removes a small error that stays?**

- P
- I
- D
- None

The I part adds the error up over time until the command is large enough.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What happens with too much P gain?**

- The machine is slow
- The machine hunts
- The error grows steadily
- Nothing

Each correction is too large for the delay in the loop, so the machine passes the target again and again.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Terminators"
    A bus has three terminators of 120 ohms by mistake. What does an ohmmeter read between the two wires with the power off?

    **Answer:** 40 ohms.

    **Why:** three equal resistors in parallel give one third of one: 120 / 3 = 40 ohms. A reading well below 60 ohms points to an extra terminator.

??? question "Practice 2: Message time"
    How many messages of 130 bits can a bus with 250,000 bits each second carry in one second, if it is full?

    **Answer:** about 1,900.

    **Why:** 250,000 / 130 = 1,923.

??? question "Practice 3: Functionalities"
    A tractor terminal has UT and TC-BAS. A spreader has UT, TC-BAS and TC-SC. Which functions can the operator use?

    **Answer:** UT and TC-BAS. Automatic section control does not work.

    **Why:** a functionality works only when both machines have it. The terminal has no TC-SC.

??? question "Practice 4: Error that stays"
    A valve has a deadband of 15%. The P gain is 30% for each inch (1.2% for each millimetre). With P only, how far from the target does the cylinder stop?

    **Answer:** 0.5 in (12.5 mm).

    **Why:** error = deadband / P gain. 15 / 30 = 0.5 in. 15 / 1.2 = 12.5 mm.

??? question "Practice 5: Tuning"
    After a change of settings, a boom reaches its target but swings past it two or three times first. Which two changes can help?

    **Answer:** lower the I gain, or add a little D.

    **Why:** too much I adds up a large command during the move, and the boom passes the target. D brakes the motion near the target.

## Challenge problem

A round baler with ISOBUS is connected to a tractor. With TIM, the baler can stop the tractor when the bale is full, open the gate with a tractor remote valve, and close it again. Trace one of these actions from the sensor on the baler to the cylinder that moves. Name each step: sensor, controller, bus, tractor, valve, cylinder. Then name two things that must be true before the operator may use this function, and one way to stop it.

??? question "What a good answer includes"
    - A sensor on the baler reports that the bale has its full size. The controller of the baler decides to open the gate.
    - The baler controller sends a request on the CAN bus through the implement connector.
    - The tractor accepts the request and sends current to the coil of its remote valve.
    - The remote valve sends oil through the couplers to the gate cylinders of the baler.
    - Both the tractor and the baler must have TIM, and the operator must switch the function on.
    - To stop: the controls of the tractor always have priority, and the operator can switch the function off. The shortcut button is not an emergency stop.


*[CAN]: controller area network
*[ECU]: electronic control unit
*[ECUs]: electronic control units
*[ISO]: International Organization for Standardization
*[AEF]: Agricultural Industry Electronics Foundation
*[PID]: proportional, integral, derivative
*[PTO]: power take-off
