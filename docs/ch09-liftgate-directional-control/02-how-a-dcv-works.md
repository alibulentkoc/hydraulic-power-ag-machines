# Lesson 9.2 How a Directional Control Valve Works

<p class="lesson-path">Chapter 9. The Liftgate: Directional Control Valves | Lesson 9.2 of 5</p>

A larger liftgate has a platform that folds up against the rear of the truck body for the road. A double-acting cylinder tilts the platform in both directions, with power in both. The driver has a lever with three positions: one opens the platform, one closes it, and when the lever is released the platform stops where it is. The lowering valve of Lesson 9.1 cannot do this. It opens and closes one path. The parts catalog describes the new valve as "4/3, lever operated, spring centered".

The question for this lesson: how does one valve send oil to either end of a cylinder, return the oil from the other end and stop the cylinder between, and how is all of this read from its name and its symbol?

After this lesson, you will be able to:

- State what a directional control valve does, and what it does not do.
- Name the four ports P, T, A and B.
- Describe how a spool connects and blocks the ports.
- Read a name such as 4/3, and state the number of ports and positions.
- Read the symbol of a directional control valve, with its actuation.
- Explain the functions of centering springs and of a detent.

The lesson builds on earlier lessons: the lowering valve with two ports and two positions, and the reading of its symbol (Lesson 9.1); the three positions of the DCV of the shop press, and the cap end and the rod end of a cylinder (Lesson 4.1); the spool and its clearance (Lesson 6.1); and a valve with a seat seals almost completely, and a spool does not (Lesson 9.1).

## Move the spool

The animation shows a directional control valve as a section view, with the cylinder that it controls. Its ISO symbol is at the right, and the box of the present position is marked.

<iframe class="interactive" src="interactive/spool-valve.html" title="Inside a spool valve: a lever with Extend, Center and Retract, a section view of a spool valve with its five grooves and a cylinder, the oil colored by pressure, the ISO symbol with the active box marked, and tiles that state which ports are connected"></iframe>

[Open the animation in a new tab](interactive/spool-valve.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the lever in **Center**, find the three wide sections of the spool. Find the grooves that they cover.
3. Select **Extend**. Follow the oil from port P to the cylinder, and follow the oil from the other end of the cylinder to port T.
4. Find the marked box of the ISO symbol, and compare its arrows with the paths of the oil.
5. Select **Center** before the cylinder reaches its end. Read what holds the cylinder.
6. Select **Retract**. State what has changed in the valve and in the symbol.

## What a directional control valve does

A **directional control valve (DCV)** selects the path of the oil. For an actuator it does three things: it starts the motion, it stops the motion, and it selects the direction of the motion.

It does not determine the force. The load determines the pressure, and the pressure on the piston area gives the force. In its simple form it does not determine the speed either: the flow rate of the pump does.

## The four ports

A DCV for a double-acting cylinder has four ports.

<p class="table-caption">Table 9.2-1. The ports of a directional control valve.</p>

| Port | Name | Connected to |
| --- | --- | --- |
| P | Pressure port | The pump |
| T | Tank port | The reservoir |
| A | Work port A | One port of the actuator |
| B | Work port B | The other port of the actuator |

A double-acting cylinder receives oil at one end and returns oil from the other end at the same time. The valve therefore makes two connections in each working position: the pump to one work port, and the other work port to the reservoir.

## The spool

The valve body has a round bore, and grooves in the wall of the bore lead to the ports. A **spool** slides in the bore. Its wide sections are the **lands**, which fit the bore closely. Narrow sections are between them.

- A land that covers a groove blocks the port of this groove.
- A narrow section connects the grooves that it spans.

A short movement of the spool changes all connections at the same time. In the animation, the valve has five grooves for four ports: the pump groove in the center, a work groove at each side of it, and a reservoir groove at each end. A passage inside the body joins the two reservoir grooves to the one port T.

The lands have no seals. They fit the bore with a clearance of a few micrometers, as Lesson 6.1 described. Two consequences follow. A small quantity of oil always leaks past the lands, so a spool valve alone does not hold a load for a long time. And fine particles in the clearance make the spool stick.

## Ports and positions in the name

Two numbers name a DCV.

- The first is the number of main ports. In North America these are often called **ways**: a valve with P, T, A and B is a 4-way valve.
- The second is the number of **positions** in which the spool can stay.

A **4/3 valve** has four ports and three positions. The lowering valve of Lesson 9.1 is a 2/2 valve.

<p class="table-caption">Table 9.2-2. Common directional control valves.</p>

| Name | Ports and positions | Typical use |
| --- | --- | --- |
| 2/2 | Two ports, two positions | Opens and closes one line: the lowering valve of a liftgate |
| 3/2 | Three ports (P, T and one work port), two positions | A single-acting cylinder: pressure or return |
| 4/2 | Four ports, two positions | A double-acting cylinder that is always at one end or the other: a clamp |
| 4/3 | Four ports, three positions | A double-acting cylinder or a hydraulic motor that must also stop: the platform cylinder, a loader |

## Reading the symbol

<figure markdown>
![The symbol of a directional control valve with four ports and three positions. Three boxes are in a row. The left box has two straight arrows, the center box has four blocked ports, and the right box has two crossed arrows. The port letters A and B are above the center box, and P and T are below it. A lever is drawn at the left end and a spring at each end.](assets/dcv-symbol.svg)
<figcaption>Figure 9.2-1. The symbol of a 4/3 directional control valve. Simplified.</figcaption>
</figure>

The rules are those of Lesson 9.1, applied to more ports and more positions.

1. The symbol has one box for each position. Three boxes show three positions.
2. The lines to the ports are drawn at one box only. This box is the normal position, in which the valve stays when no command acts. For a valve with three positions it is usually the center box.
3. Inside a box, an arrow shows a connection in this position. A short line with a crossbar shows a blocked port.
4. For another position, slide the row of boxes in your mind until that box is at the port lines.
5. The two ends of the row show the actuation: the devices that move the spool. A zigzag line is a spring.

In Figure 9.2-1, the box with straight arrows connects P to A and B to T. The box with crossed arrows connects P to B and A to T, which reverses the actuator. The center box blocks all four ports. Lesson 9.3 treats other center positions.

## Six valves in section view

The page [Directional control valves in section view](interactive/dcv-sections.html){target="_blank" rel="noopener"} shows six valves with a cylinder, a pump, a relief valve and a reservoir. The symbol beside the drawing moves with the spool. The page also has a calculator and a quiz for each valve.

1. Select the [3/2 valve](interactive/dcv-sections.html#v32){target="_blank" rel="noopener"}. Select **Actuated**, and then **Normal**. State what extends the single-acting cylinder and what retracts it. In the normal position, read where the flow of the pump goes.
2. Select the [4/2 valve](interactive/dcv-sections.html#v42){target="_blank" rel="noopener"}. Wait until the rod reaches the end of its stroke. Read the pressure at the pump and the state of the relief valve. State why this valve is not suitable for a cylinder that stays at the end of its stroke for a long time with a pump that runs continuously.
3. Select the [4/3 closed center valve](interactive/dcv-sections.html#closed){target="_blank" rel="noopener"}. Select position a, the center position and position b. In each position, compare the lands and the grooves in the section view with the box of the symbol that is at the port lines.
4. Find the two springs that center the spool and the push pin of each solenoid. State which solenoid is energized in position a.
5. Answer the four questions of the quiz for each of the three valves.

## The pressure drop of the valve

The paths through a DCV are narrow, so the oil loses pressure in each path. The catalog of a valve states this pressure drop for a flow rate, and it increases approximately with the square of the flow rate. Two paths are in use during a motion: from P to the cylinder, and from the cylinder to T. The pump therefore delivers a higher pressure than the load alone requires, and the difference becomes heat.

=== "US customary"

    Given: a cylinder with a cap-end area of 4.91 in² and a rod-end area of 3.14 in². The load is 6,000 lb, and the flow rate is 10 gpm. The pressure drop of each path of the valve is 45 psi at 10 gpm.

    Find: the pressure at the pump during the extension.

    Step 1: Return flow rate. The piston displaces less oil at the rod end than enters the cap end.

    \[
    Q_{return} = 10\ \text{gpm} \times \frac{3.14\ \text{in}^2}{4.91\ \text{in}^2} = 6.4\ \text{gpm}
    \]

    Step 2: Pressure drop of the return path, in proportion to the square of the flow rate.

    \[
    \Delta p_{return} = 45\ \text{psi} \times \left( \frac{6.4\ \text{gpm}}{10\ \text{gpm}} \right)^2 = 18\ \text{psi}
    \]

    Step 3: Pressure at the cap end. This pressure moves the load and also pushes the oil of the rod end through the return path.

    \[
    p_{cap} = \frac{6{,}000\ \text{lb} + 18\ \text{psi} \times 3.14\ \text{in}^2}{4.91\ \text{in}^2} = 1{,}234\ \text{psi}
    \]

    Step 4: Pressure at the pump.

    \[
    p_{pump} = 1{,}234\ \text{psi} + 45\ \text{psi} = 1{,}279\ \text{psi}
    \]

    The load alone requires 1,222 psi. The valve adds 57 psi, which is approximately 5%.

=== "SI (metric)"

    Given: a cylinder with a cap-end area of 3,117 mm² and a rod-end area of 2,099 mm². The load is 27 kN, and the flow rate is 40 L/min. The pressure drop of each path of the valve is 0.3 MPa at 40 L/min.

    Find: the pressure at the pump during the extension.

    Step 1: Return flow rate. The piston displaces less oil at the rod end than enters the cap end.

    \[
    Q_{return} = 40\ \text{L/min} \times \frac{2{,}099\ \text{mm}^2}{3{,}117\ \text{mm}^2} = 26.9\ \text{L/min}
    \]

    Step 2: Pressure drop of the return path, in proportion to the square of the flow rate.

    \[
    \Delta p_{return} = 0.3\ \text{MPa} \times \left( \frac{26.9\ \text{L/min}}{40\ \text{L/min}} \right)^2 = 0.14\ \text{MPa}
    \]

    Step 3: Pressure at the cap end. This pressure moves the load and also pushes the oil of the rod end through the return path.

    \[
    p_{cap} = \frac{27{,}000\ \text{N} + 0.14\ \text{N/mm}^2 \times 2{,}099\ \text{mm}^2}{3{,}117\ \text{mm}^2} = 8.75\ \text{MPa}
    \]

    Step 4: Pressure at the pump.

    \[
    p_{pump} = 8.75\ \text{MPa} + 0.3\ \text{MPa} = 9.05\ \text{MPa}
    \]

    The load alone requires 8.66 MPa. The valve adds 0.39 MPa, which is approximately 5%.

The calculator of the page uses these starting values. Change the pressure drop of the valve, and read the pressure at the pump and the power loss in the valve. A valve that is too small for the flow rate has a large pressure drop, so it wastes power and heats the oil.

## Actuation: what moves the spool

<p class="table-caption">Table 9.2-3. Devices that move a spool or hold it.</p>

| Device | Function | Typical use |
| --- | --- | --- |
| Lever | The operator moves the spool by hand | Loader valves, older tractor DCVs (SCVs) |
| Solenoid | An energized coil moves the spool | Valves that a switch, a joystick or a controller operates (Lesson 9.4) |
| Pilot pressure | A low oil pressure on the end of the spool moves it | Large valves, joystick controls |
| Centering springs | Return the spool to the center position when the command stops | Most loader and implement valves |
| Detent | A catch that holds the spool in a position until the operator moves it back | Tractor DCVs (SCVs) that supply a hydraulic motor |

With **spring centering**, the motion stops when the operator releases the lever. For a loader or the platform of a liftgate, this is a safety property. With a **detent**, the valve stays in the position that the operator selected, so the operator does not hold the lever while a hydraulic motor runs for hours. Many tractor valves release the detent automatically when the pressure increases at the end of a cylinder stroke.

## Directional control valves on machines

Each pair of couplers at the rear of a tractor is connected to the ports A and B of one tractor DCV (SCV). A lever or a switch in the cab moves its spool. Many of these valves have a fourth position, float, which Lesson 9.3 explains.

A loader valve usually has two spools in one body, one for the lift cylinders and one for the bucket cylinders. Larger machines have several valve sections side by side, with one P connection and one T connection for the whole assembly.

A lever that does not return to its center position, or returns slowly, is the sign of a spool that sticks. Particles, deposits from overheated oil and a bent linkage are possible causes. A spool that stays in a working position keeps the actuator in motion, so the machine is repaired before further use (Lesson 6.1).

## Worked example: read a name and a symbol

The valve of the folding platform is described as "4/3, lever operated, spring centered". The center box of its symbol shows four short lines with crossbars.

Step 1: Ports. The first number is 4. The valve has the four ports P, T, A and B.

Step 2: Positions. The second number is 3. The spool has three positions, and the symbol has three boxes.

Step 3: Normal position. "Spring centered" states that springs hold the spool in the center position when nobody moves the lever. The port lines are drawn at the center box.

Step 4: The center box. Four lines with crossbars show that all four ports are blocked. The oil in both ends of the cylinder is trapped, and the platform stops. The pump port is blocked as well, which has a consequence for the pump that Lesson 9.3 treats.

Step 5: The outer boxes. One box has straight arrows: P to A and B to T. The other has crossed arrows: P to B and A to T. They move the cylinder in opposite directions.

Step 6: Actuation. A lever is drawn at one end and a spring at each end. The driver moves the spool by hand, and the springs return it.

This valve opens, stops and closes the platform, and the platform stops when the driver releases the lever.

## Back to the folding platform

The question was how one valve sends oil to either end of a cylinder, returns the oil from the other end and stops the cylinder between, and how this is read from its name and its symbol.

A spool with three lands slides in a bore with five grooves. In one outer position, a narrow section of the spool connects the pump groove with work port A, and another connects work port B with a reservoir groove. In the other outer position, the connections are exchanged. In the center position, the lands cover the pump groove and both reservoir grooves, so all ports are blocked and the cylinder stops.

The name 4/3 states four ports and three positions. The symbol shows each position as a box, with arrows for the connections and crossbars for blocked ports, and with the lever and the springs at its ends. The spool leaks slightly, so the platform is held by this valve for the minutes of loading, and by a mechanical latch for the road.

## Check your understanding

Check your understanding 1: Force and the DCV
{ .q-title }

An operator wants a loader to lift a heavier load. Can another position of the lever of the DCV give more force?

??? question answer "Answer"
    No. The DCV only selects the path of the oil. The force is the pressure multiplied by the area of the piston, and the relief valve limits the pressure.

Check your understanding 2: A 4/2 valve
{ .q-title }

A valve is named 4/2. How many boxes does its symbol have, and what can this valve not do?

??? question answer "Answer"
    Two boxes. It cannot stop the actuator between the ends of its travel, because it has no center position. In each position it connects the pump to one of the work ports.

Check your understanding 3: Crossed arrows
{ .q-title }

One box of a symbol shows two crossed arrows. State the connections of this box.

??? question answer "Answer"
    P to B, and A to T. It reverses the connections of the box with straight arrows, so the actuator moves in the opposite direction.

## What to remember

- A directional control valve starts, stops and reverses an actuator. It does not determine the force.
- The ports are P (pump), T (reservoir), and A and B (actuator).
- A spool with lands slides in a bore. A land blocks a groove, and a narrow section connects grooves.
- The name states ports/positions. A 4/3 valve has four ports and three positions. Ports are also called ways.
- In the symbol, each box is one position. The port lines are drawn at the normal position. An arrow is a connection, and a crossbar is a blocked port.
- The ends of the symbol show the actuation: lever, solenoid, pilot pressure, spring or detent.
- Centering springs return the spool when the command stops. A detent holds it.
- A spool has no seals. It leaks slightly, and it requires clean oil.
- Each path through a DCV has a pressure drop that increases approximately with the square of the flow rate. The pump delivers the pressure of the load plus the pressure drops.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What does a directional control valve do?**

- It limits the pressure
- It starts, stops and reverses an actuator
- It produces the flow rate

It selects the path of the oil. The relief valve limits the pressure, and the pump produces the flow rate.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. To which component is port T connected?**

- The pump
- The reservoir
- The cylinder

T stands for tank, which is another word for the reservoir.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A valve is named 4/3. What does the name state?**

- Four positions and three ports
- Four ports and three positions
- Four levers and three springs

The first number is the number of ports, and the second is the number of positions.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. In the symbol of a valve, what does a short line with a crossbar show?**

- A blocked port
- A spring
- A connection to the reservoir

An arrow shows a connection, and a crossbar shows a blocked port.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What is the function of centering springs?**

- They hold the spool in a working position
- They return the spool to the center position when the lever is released
- They determine the pressure

With spring centering, the motion stops when the operator releases the lever.
{: .why }
</div>

## Practice questions

Practice 1: Ports and positions
{ .q-title }

State the number of ports and the number of positions of each valve: (a) 4/3, (b) 4/2, (c) 3/2, (d) 2/2.

??? question answer "Answer"
    (a) Four ports and three positions. (b) Four ports and two positions. (c) Three ports and two positions. (d) Two ports and two positions.

Practice 2: Select a valve
{ .q-title }

Select a valve from Table 9.2-2 for each use: (a) a double-acting cylinder that must stop at any point of its stroke, (b) a single-acting cylinder that is raised by the pump and lowered by its load, (c) a clamp that is always completely open or completely closed.

??? question answer "Answer"
    (a) A 4/3 valve. (b) A 3/2 valve, or a valve with three ports and three positions if the cylinder must also hold. (c) A 4/2 valve.

Practice 3: Spring or detent
{ .q-title }

Select the suitable device for each use: (a) the lift valve of a loader, (b) a valve that supplies the hydraulic motor of a planter fan for hours.

??? question answer "Answer"
    (a) Centering springs, so that the loader stops when the operator releases the lever. (b) A detent, so that the operator does not hold the lever.

Practice 4: The lands
{ .q-title }

In the center position of the valve in the animation, which grooves do the three lands cover, and why are ports A and B blocked?

??? question answer "Answer"
    The lands cover the pump groove and the two reservoir grooves. Ports A and B open into the closed spaces between the lands, which have no connection to another groove.

Practice 5: A platform that creeps
{ .q-title }

The folding platform of this lesson is left half open with the lever released. After one hour it has moved slightly. Explain, with reference to the construction of the valve.

??? question answer "Answer"
    The spool has a small clearance in its bore and no seals. The weight of the platform pressurizes the oil in one end of the cylinder, and a small quantity leaks past the lands. A valve with a seat, or a mechanical latch, is required to hold a load for a long time.

## Challenge problem

Draw the symbol of a 4/3 valve with a lever, centering springs and a center position that blocks all four ports. Label the ports. Then describe in words what each box does to a double-acting cylinder, and state which box is at the port lines when nobody moves the lever. Finally, state how the symbol changes if a solenoid at each end replaces the lever.

??? question "What a good answer includes"
    - Three boxes in a row, with the port lines at the center box: A and B above, P and T below.
    - One outer box with two straight arrows (P to A, B to T), and the other with crossed arrows (P to B, A to T).
    - A center box with four blocked ports: short lines with crossbars.
    - A lever at one end and a spring at each end.
    - The center box is at the port lines without a command and holds the cylinder. The outer boxes extend and retract it.
    - With solenoids, a small rectangle with an oblique line is drawn at each end in place of the lever, and the springs stay.


*[DCV]: directional control valve
*[SCV]: selective control valve
