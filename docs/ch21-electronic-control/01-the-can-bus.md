# Lesson 21.1 One Plug Between a Tractor and a Sprayer: The CAN Bus

<p class="lesson-path">Chapter 21. Electronic Control on the Tractor and the Combine | Lesson 21.1 of 3</p>

A new sprayer is connected to a tractor of another make. Two hydraulic hoses supply the oil. One round electrical plug does the remainder. The terminal in the tractor cab now shows the controls of the sprayer, and the operator raises the boom with a touch on the screen. No switch box was mounted in the cab, and no additional lever. One morning the screen of the sprayer does not appear, and the boom does not respond. The hoses are connected, and the pump of the tractor delivers oil.

The question for this lesson: how does a command travel from a screen in the cab to a hydraulic valve on the implement, and how is a fault on this path found?

After this lesson, you will be able to:

- Explain why machines use a bus in place of one wire for each function.
- Describe the two wires, the terminators and the controllers of a CAN bus.
- State in order the steps of a command from the terminal to a valve, and of a measured value back to the terminal.
- Explain how controllers share one pair of wires.
- Measure the resistance of a bus with an ohmmeter, and interpret 60 ohms, 120 ohms and 0 ohms.
- Distinguish a fault of the bus from a fault of the hydraulic circuit.

The lesson builds on earlier lessons: the solenoid of a DCV (Lesson 9.4); wiring, connectors, resistance and the use of a multimeter (Lesson 9.5); the couplers between a tractor and an implement (Lesson 12.1); and the controller, the sensor and the valve of a boom (Lessons 17.1 and 17.2).

## Operate the boom from the terminal

The animation shows a tractor with a sprayer, the bus with its controllers below the machine, and the circuit of the boom lift at the right. The three parts move together.

<iframe class="interactive" src="interactive/can-bus.html" title="Messages on a CAN bus: buttons Up, Stop and Down for the boom at the terminal, and a selection of a fault of the bus: none, a missing terminator, a wire that is open at the implement connector, or wires that are shorted. Left: a tractor with a trailed sprayer from the side, with the engine controller, the terminal, the tractor controller and the sprayer controller. Below it, the CAN bus as a pair of wires with a terminator at each end and the implement connector, and messages that move along it. Right: the circuit of the boom lift with the sprayer controller, a solenoid valve, the lift cylinder and the height sensor, and a list of the last messages. Tiles state the motion of the boom, the resistance of the bus and the number of messages received and lost"></iframe>

[Open the animation in a new tab](interactive/can-bus.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With no fault, observe the bus for some seconds. Name the controllers that send messages, and read the messages in the list.
3. Select **Up**. Follow the message of the terminal to the sprayer controller. State what the sprayer controller does after it has received the message, and what the valve does.
4. Find the message with which the sprayer controller reports the height of the boom. State its path.
5. Select **Terminator missing**. Read the ohmmeter, and observe the messages and the boom.
6. Select **Wire open at the connector**. State which controllers still exchange messages, and what the terminal shows.
7. Select **Wires shorted**. Read the ohmmeter, and state which part of the bus still operates.

## From one wire for each function to a bus

In Lesson 9.5, each coil of a valve had its own wire from a switch. A sprayer with section valves, a boom with several cylinders, a pump drive and twenty sensors would require a cable harness of more than a hundred wires between the cab and the implement, and a plug with as many pins.

Machines therefore place small computers near the valves and the sensors. Such a computer is a **controller**, also named an electronic control unit (ECU). The wires from a controller to its coils and its sensors are short. The controllers exchange information over one shared pair of wires along the machine. A shared line of this kind is a **bus**. The bus of nearly all tractors, combines and implements is the **CAN bus** (controller area network).

![A long pair of twisted wires, CAN high and CAN low, runs from the tractor to the implement. A terminator of 120 ohms is at each end. Five controllers are connected to the pair by short branches: the engine controller, the tractor controller, the terminal in the cab, the valve controller and the implement controller. The implement connector joins the tractor part and the implement part of the bus.](assets/can-bus.svg)
<figcaption>Figure 21.1-1. A CAN bus on a tractor and an implement. Simplified.</figcaption>

## The wires and the terminators

The bus consists of two wires, **CAN high** and **CAN low**, which are twisted around each other. A bit is sent as a voltage difference between the two wires. At rest, both wires are at approximately 2.5 V, and the difference is zero. For the other value of a bit, a controller moves CAN high to approximately 3.5 V and CAN low to approximately 1.5 V. Electrical noise from the alternator or from a solenoid reaches both wires equally, because they are twisted. The difference remains clean, and each controller reads only the difference.

A resistor of 120 ohms connects the two wires at each end of the bus. These resistors are the **terminators**. Without a terminator, a signal reflects at the open end of the wires, returns and distorts the bits that follow.

The two terminators are connected in parallel between the two wires. This gives the most useful measurement on a bus. With the power off, an ohmmeter between CAN high and CAN low reads

\[
R = \frac{120\ \Omega \times 120\ \Omega}{120\ \Omega + 120\ \Omega} = 60\ \Omega
\]

On a tractor with an implement, one terminator is usually at the front of the tractor bus, and the other is at the last controller of the implement or in the implement connector. A tractor without an implement closes its bus with a terminator at the rear connector.

<p class="table-caption">Table 21.1-1. The CAN bus on agricultural machines. Typical values.</p>

| Item | Value |
| --- | --- |
| Wires | A twisted pair: CAN high and CAN low |
| Terminators | 120 ohms at each end of the bus |
| Resistance between the two wires, power off | Approximately 60 ohms |
| Voltage of each wire against ground, at rest | Approximately 2.5 V |
| Data rate | 250,000 bits in each second |
| Data in one message | At most 8 bytes |
| Duration of one message | Approximately 0.5 ms |

## Messages

A controller does not send its information to one other controller. It sends a short **message** to the whole bus. Each message begins with an **identifier**, which states the content of the message and its sender: for example "ground speed, from the tractor controller". The data follow: at most 8 bytes, which is sufficient for several measured values. Every controller receives every message and uses those that it requires.

All controllers share one pair of wires, so only one of them can send at a time. A controller waits until the bus is silent. If two controllers begin at the same moment, the identifiers decide: the message with the higher priority continues, and the other controller stops and sends again afterwards. No message is destroyed by this process. A command for a brake or a valve has a higher priority than a value for a display.

Each message ends with a check value that the sender calculates from its bits. A receiver that calculates a different value reports an error, and the sender repeats the message. A controller that produces errors continuously removes itself from the bus, so that the other controllers can continue.

One message takes approximately half a millisecond. Many values are repeated ten or more times in each second. For the operator, the result is immediate.

## From the terminal to the valve

The command "boom up" takes this path on the sprayer of the animation.

1. The operator touches "Up" on the terminal in the cab.
2. The terminal sends a message with this command on the bus.
3. The message passes the implement connector. The sprayer controller receives it.
4. The sprayer controller sends current to the coil of the boom valve (Lesson 9.4). This wire is short.
5. The valve shifts and sends oil from the tractor to the lift cylinder. The boom rises.
6. The height sensor sends its signal to the sprayer controller (Lesson 17.2).
7. The sprayer controller sends the height as a message. The terminal receives it and shows the value.

The terminal repeats the command while the operator holds it. If the sprayer controller receives no command for a set time, it removes the current from the coil. A bus that fails therefore stops the motion. It does not continue it.

The path has an electrical part and a hydraulic part, and each has its own faults. Steps 1 to 4 and steps 6 and 7 are electrical. Step 5 is hydraulic.

## Faults of the bus

<p class="table-caption">Table 21.1-2. Faults of a CAN bus, the reading of the ohmmeter and the observation. The ohmmeter is connected between CAN high and CAN low, with the power off.</p>

| Fault | Ohmmeter | Observation |
| --- | --- | --- |
| None | Approximately 60 ohms | All functions operate |
| One terminator missing | Approximately 120 ohms | Functions respond late or fail from time to time, often only in some conditions |
| One wire open between two parts of the bus | Approximately 120 ohms, measured on one part | The controllers of each part operate among themselves. Nothing passes between the parts. The terminal does not show the implement |
| CAN high and CAN low shorted to each other | Approximately 0 ohms | No controller can send. All functions of the bus stop |
| One wire shorted to ground or to the supply voltage | Approximately 60 ohms between the wires. A low resistance between one wire and ground | The bus fails or produces many errors |
| A third terminator added | Approximately 40 ohms | The signals are weak. Errors are possible |

The implement connector is the most frequent location of such faults. It is connected and disconnected often, and it is exposed to water, dust and fertilizer. Bent pins, corrosion and a plug that is not locked interrupt one wire of the bus or the supply of the implement controller.

!!! warning "Measure resistance only with the power off"
    An ohmmeter sends its own small current through the circuit. Switch off the key and wait until the controllers have stopped before the resistance of a bus is measured. Never connect a test lamp to a wire of the bus: its current can damage a controller.

## A bus fault or a hydraulic fault

A function that does not respond can have its cause on either part of the path. Three observations separate them before any tool is used.

- The terminal does not show the implement, or it shows a communication error: the cause is electrical. Examine the connector, the supply of the implement and the bus.
- The terminal shows the implement, the command appears on the screen, and no function moves: examine the hydraulic supply first. The hoses, the couplers (Lesson 12.1) and the tractor DCV (SCV) that supplies the implement are the candidates.
- One function fails, and the others operate: the bus is in order. The cause is in that function: its coil, its wire from the controller, its valve or its actuator. Many valves have a manual override, which moves the spool without current (Lesson 9.4). If the function moves with the override, its hydraulic part is in order.

## Worked example: resistance, time and travel

=== "US customary"

    Given: a bus has two terminators of 120 ohms and a data rate of 250,000 bits in each second. A message has approximately 130 bits. The terminal repeats the command "boom up" every 100 ms. The sprayer controller removes the current from the coil if it receives no command for 300 ms. The boom rises at 8 in/s.

    Find: (a) the resistance between the two wires with both terminators, with one terminator and with three terminators, (b) the duration of one message and the largest number of messages in each second, and (c) the travel of the boom after the bus fails during a rise.

    Step 1: Resistances. Equal resistors in parallel have the resistance of one, divided by their number.

    \[
    R_2 = \frac{120\ \Omega}{2} = 60\ \Omega \qquad R_1 = 120\ \Omega \qquad R_3 = \frac{120\ \Omega}{3} = 40\ \Omega
    \]

    Step 2: Duration of a message, and the number in each second.

    \[
    t = \frac{130\ \text{bits}}{250{,}000\ \text{bits/s}} = 0.00052\ \text{s} = 0.52\ \text{ms} \qquad \frac{1\ \text{s}}{0.00052\ \text{s}} = 1{,}900\ \text{messages}
    \]

    Step 3: Travel after the failure. The controller holds the coil for at most 300 ms after the last command.

    \[
    s = 8\ \frac{\text{in}}{\text{s}} \times 0.3\ \text{s} = 2.4\ \text{in}
    \]

    The ohmmeter reads 60, 120 or 40 ohms. One message takes 0.52 ms, and the bus can carry approximately 1,900 messages in each second. After a failure of the bus, the boom rises at most 2.4 in further.

=== "SI (metric)"

    Given: a bus has two terminators of 120 ohms and a data rate of 250,000 bits in each second. A message has approximately 130 bits. The terminal repeats the command "boom up" every 100 ms. The sprayer controller removes the current from the coil if it receives no command for 300 ms. The boom rises at 20 cm/s.

    Find: (a) the resistance between the two wires with both terminators, with one terminator and with three terminators, (b) the duration of one message and the largest number of messages in each second, and (c) the travel of the boom after the bus fails during a rise.

    Step 1: Resistances. Equal resistors in parallel have the resistance of one, divided by their number.

    \[
    R_2 = \frac{120\ \Omega}{2} = 60\ \Omega \qquad R_1 = 120\ \Omega \qquad R_3 = \frac{120\ \Omega}{3} = 40\ \Omega
    \]

    Step 2: Duration of a message, and the number in each second.

    \[
    t = \frac{130\ \text{bits}}{250{,}000\ \text{bits/s}} = 0.00052\ \text{s} = 0.52\ \text{ms} \qquad \frac{1\ \text{s}}{0.00052\ \text{s}} = 1{,}900\ \text{messages}
    \]

    Step 3: Travel after the failure. The controller holds the coil for at most 300 ms after the last command.

    \[
    s = 20\ \frac{\text{cm}}{\text{s}} \times 0.3\ \text{s} = 6\ \text{cm}
    \]

    The ohmmeter reads 60, 120 or 40 ohms. One message takes 0.52 ms, and the bus can carry approximately 1,900 messages in each second. After a failure of the bus, the boom rises at most 6 cm further.

The number of bits of a message and the two times are example values. The time after which a controller stops a function is set by its manufacturer.

## Back to the tractor and the sprayer

The question was how a command travels from a screen in the cab to a hydraulic valve on the implement, and how a fault on this path is found.

The terminal sends the command as a message on a pair of wires that all controllers share. The sprayer controller receives it and sends current to the coil of the valve, and the valve sends oil to the cylinder. The measured height returns by the same bus. The round plug carries the supply voltage and the two wires of the bus.

On the morning of the fault, the terminal did not show the sprayer. This observation alone places the cause in the electrical part, before the implement controller or at its supply. The technician switches off the key, examines the pins of the implement connector, and measures the resistance between CAN high and CAN low at the tractor. A reading of 120 ohms shows that only one terminator is connected: the bus is interrupted between the tractor and the implement. A reading of 60 ohms shows a complete bus, and the search continues at the supply of the implement controller.

## Check your understanding

Check your understanding 1: Why a bus
{ .q-title }

State two reasons for which machines use controllers and a bus in place of one wire from the cab for each coil and each sensor.

??? question answer "Answer"
    The harness along the machine has few wires in place of a hundred or more, and the connector between a tractor and an implement has few pins. Every controller can use every value on the bus, for example the ground speed, without an additional wire.

Check your understanding 2: 60 ohms
{ .q-title }

Explain why an ohmmeter reads 60 ohms on a bus whose terminators have 120 ohms each.

??? question answer "Answer"
    The two terminators are connected in parallel between the same two wires. Two equal resistors in parallel have one half of the resistance of one.

Check your understanding 3: Two controllers at the same moment
{ .q-title }

Two controllers begin to send at the same moment. State what happens.

??? question answer "Answer"
    The identifiers decide. The message with the higher priority continues without damage. The other controller stops, waits until the bus is silent and sends its message again.

Check your understanding 4: Electrical or hydraulic
{ .q-title }

The terminal shows the sprayer, and the height value on the screen is present. The operator selects "boom up", and the boom does not move. The section valves of the sprayer operate. State the part of the path that is in order, and the next candidates.

??? question answer "Answer"
    The bus is in order, because the terminal receives messages from the sprayer controller and other functions respond. The candidates are in this function: the coil of the boom valve and its wire, the valve, the oil supply to this valve, and the cylinder. A test with the manual override of the valve separates the coil from the hydraulic part.

## What to remember

- A controller near the valves and the sensors has short wires to them. The controllers exchange messages over one shared pair of wires, the bus.
- A CAN bus has two twisted wires, CAN high and CAN low, and a terminator of 120 ohms at each end.
- A bit is a voltage difference between the two wires, so noise that reaches both wires has no effect.
- A message has an identifier and at most 8 bytes of data. Every controller receives it. With two messages at the same moment, the higher priority continues.
- A command travels from the terminal as a message to the controller of the implement, which sends current to the coil of the valve.
- With the power off, a complete bus has approximately 60 ohms between its two wires. A reading of 120 ohms shows a missing terminator or an interrupted bus. A reading near 0 ohms shows a short circuit.
- A terminal that does not show the implement indicates an electrical fault. A single function that fails indicates a fault in that function.
- A controller removes the current from a coil when its commands stop.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. What carries a bit on a CAN bus?**

- The current in CAN high
- The voltage of CAN low against ground
- The voltage difference between CAN high and CAN low
- The resistance of the terminators

Each controller reads the difference between the two wires.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. What is the function of the terminators?**

- They supply the controllers with power
- They prevent reflections of the signals at the ends of the bus
- They protect the bus against a short circuit
- They set the priority of the messages

Without a terminator, a signal reflects at the open end and distorts the bits that follow.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. With the power off, an ohmmeter between the two wires of a bus reads 120 ohms. What does this show?**

- Only one terminator is connected
- The bus is in order
- The two wires are shorted
- A controller sends continuously

A complete bus has two terminators in parallel, which gives 60 ohms.
{: .why }
</div>

<div class="kq" data-ok="4" markdown>
**4. Which component sends the current to the coil of the boom valve?**

- The terminal in the cab
- The engine controller
- The implement connector
- The controller on the sprayer

The terminal sends a message. The controller near the valve sends the current.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. The terminal shows the sprayer, and all functions except one operate. Where is the cause?**

- In the bus
- In the function that fails
- In the terminators
- In the engine controller

A bus that carries the other functions is in order.
{: .why }
</div>

## Practice questions

Practice 1: A tractor alone
{ .q-title }

A tractor without an implement has 60 ohms between the two wires at its rear connector. With an implement connected, the reading is 40 ohms. State the probable cause.

??? question answer "Answer"
    Three terminators are connected. The tractor closes its own bus with a terminator at the rear, and the implement has one more. One of them must be removed or switched off. Some tractors do this automatically when an implement is connected.

Practice 2: The voltage at rest
{ .q-title }

With the key on and the bus at rest, a voltmeter reads 2.5 V between CAN high and ground and 0 V between CAN low and ground. State the probable fault.

??? question answer "Answer"
    CAN low is shorted to ground, or it is interrupted between the point of measurement and the controllers. Both wires of a bus in order are at approximately 2.5 V.

Practice 3: The number of messages
{ .q-title }

A bus carries 600 messages in each second, each of approximately 130 bits, at 250,000 bits in each second. Calculate the part of the time during which the bus is in use.

??? question answer "Answer"
    600 × 130 = 78,000 bits in each second. 78,000 / 250,000 = 0.31, so the bus is in use during approximately 31% of the time.

Practice 4: The travel after a failure
{ .q-title }

A cylinder moves a folding wing at 5 in/s (12 cm/s). Its controller stops the valve 250 ms after the last command. Calculate the travel after the bus fails.

??? question answer "Answer"
    US customary: 5 in/s × 0.25 s = 1.25 in.

    SI: 12 cm/s × 0.25 s = 3 cm.

Practice 5: Three complaints
{ .q-title }

For each complaint, state whether the first search is electrical or hydraulic, and give the reason: (a) the terminal shows "no implement"; (b) all functions of the implement are slow, and the screen is normal; (c) one section valve does not open.

??? question answer "Answer"
    (a) Electrical: no messages arrive from the implement. Examine the connector, the supply of the implement controller and the bus. (b) Hydraulic: the commands arrive, and all functions share the oil supply. Examine the couplers, the hoses and the flow rate setting of the tractor DCV (SCV). (c) In that function: its coil and wire, then its valve.

## Challenge problem

A planter with hydraulic drives is connected to a tractor. In the yard, all functions operate. In the field, after some minutes, the terminal shows a communication error from time to time, and the drives stop and start again. Write a test plan of at most seven steps. State for each step the observation or the measurement, the tool, and the result that you expect for each of these causes: a missing terminator, a pin of the implement connector with corrosion, a wire of the bus that is worn through at a pivot of the frame, and a low supply voltage at the implement controller.

??? question "What a good answer includes"
    - The plan begins with the observations: the exact message of the terminal, and whether the tractor functions on the bus fail also.
    - It examines the implement connector and the harness at the pivots by eye, with the key off.
    - It measures the resistance between CAN high and CAN low with the power off, and it interprets 60, 120 and 0 ohms.
    - It repeats this measurement while the harness is moved at the pivot, because a worn wire often has contact at rest.
    - It measures the resistance between each wire of the bus and ground.
    - It measures the supply voltage at the implement controller with the functions in operation (Lesson 9.5).
    - It explains why the fault appears in the field and not in the yard: motion of the frame, vibration, the current of the drives.

*[CAN]: controller area network
*[ECU]: electronic control unit
*[DCV]: directional control valve
*[SCV]: selective control valve
