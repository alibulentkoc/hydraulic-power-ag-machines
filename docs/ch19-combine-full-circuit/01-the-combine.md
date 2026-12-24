# Lesson 19.1 The Combine: Many Functions in One Diagram

<p class="lesson-path">Chapter 19. The Combine: Reading a Full Circuit | Lesson 19.1 of 3</p>

A combine has more hydraulic functions than any machine of the earlier chapters. During the harvest, the operator raises and lowers the header, moves the reel, changes the speed of the reel, swings the unloading auger and steers, often several at the same time. The hydraulic diagram in the service manual of a combine fills several pages. A technician who is called to the field with the complaint "the header lowers too slowly" has no time to study all of it. The technician must find, in a few minutes, the part of the diagram that belongs to one function.

The question for this lesson: how is a large circuit divided into parts that can be read one at a time?

After this lesson, you will be able to:

- Name the hydraulic functions of a combine and their actuators.
- Divide a circuit diagram into circuits by their pumps, and each circuit into functions.
- Identify each component of a diagram by its symbol and its number.
- State in words the path of the oil for one function, from the pump to the actuator and to the reservoir.
- Explain the behavior of two valves in series, and of a cylinder that lowers by the weight of its load.
- Name the components that can cause a fault of one function, from the diagram alone.

The lesson builds on earlier lessons: the check valve (Lesson 3.3); the filter (Lesson 6.2); the relief valve (Lesson 8.2); the positions and the center of a DCV (Lessons 9.2 and 9.3); the flow control valve (Lesson 11.2); the motor (Lesson 13.1); the accumulator (Lesson 14.1); and the flow control valve with three ports and its excess flow (Lesson 16.2).

## Operate the combine

The animation shows the front of a combine from the side and an example circuit. The numbers in the circuit are those of Table 19.1-2. The two parts move together.

<iframe class="interactive" src="interactive/combine.html" title="The combine, header, reel and their circuit: a header lever and a reel lever, each with Raise, Hold and Lower, and a slider for the reel speed setting. Left: the front of a combine from the side with the header, the header lift cylinder, the reel and its lift cylinder. Right: an example circuit with thirteen numbered components in two circuits. Circuit 1 has a pump, a relief valve, the header valve, a one-way flow control valve, an accumulator, the header lift cylinder, the reel lift valve, the reel lift cylinder and a return filter. Circuit 2 has a pump, a relief valve, a flow control valve with three ports and the reel motor. A table states the condition of the header and of the reel lift, the pressure at each pump, the speed of the reel and the flow rates of circuit 2"></iframe>

[Open the animation in a new tab](interactive/combine.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With all levers at **Hold**, follow the oil of pump 1 from the pump to the reservoir. Write the numbers of the components that it passes.
3. Select **Raise** at the header lever. Write the path of the oil in numbers. Read the pressure at pump 1.
4. Hold the header lever at **Raise** until the header is at the top. Read the message, and return the lever to **Hold**.
5. Select **Lower** at the header lever. Write the path of the oil that leaves the header lift cylinder, to the reservoir. State what pump 1 does during this time.
6. With the header lever at **Hold**, raise and lower the reel. Then select **Raise** at both levers.
7. Change the reel speed setting to 0%, 50% and 100%. For each, record the flow rate to the motor and the flow rate that valve 12 returns to the reservoir. State whether the levers of circuit 1 change the speed of the reel.

## The hydraulic functions of a combine

<p class="table-caption">Table 19.1-1. Common hydraulic functions of a combine. Machines differ; this is an example list.</p>

| Function | Actuator | Operation |
| --- | --- | --- |
| Header lift | Two cylinders under the feeder house | Often, during the whole harvest. Automatic height control on most machines |
| Header tilt to the left and the right | Cylinder | Often, on slopes |
| Reel lift | Cylinders at the reel arms | Often |
| Reel position, forward and back | Cylinders | Sometimes |
| Reel drive | Motor | Continuous, with a speed that the operator sets |
| Unloading auger, swing out and in | Cylinder | At each unloading |
| Steering | Cylinder at the rear axle | Continuous. It has priority |
| Travel drive | Hydrostatic drive with its own closed circuit | Continuous |
| Other drives, for example the reverser of the feeder | Motors | Sometimes |

These functions have very different demands. Some move a load a few times in each minute, some turn all day, and one must never fail. A designer therefore does not connect all of them to one pump and one valve. A combine has several pumps on one drive, and each pump supplies one circuit.

This gives the first rule for a large diagram: find the pumps. Each pump, with everything that its oil can reach, is one **circuit**. A diagram is read one circuit at a time.

## The example circuit and its components

The example of this lesson has two circuits and three functions. It is far smaller than the diagram of a real combine, and it contains the same kinds of components.

<p class="table-caption">Table 19.1-2. The components of the example circuit.</p>

| Number | Component | Function in this circuit | Lesson |
| --- | --- | --- | --- |
| 1 | Pump 1, fixed displacement | Supplies circuit 1 | 5.2 |
| 2 | Relief valve | Limits the pressure of circuit 1 | 8.2 |
| 3 | Header valve, three positions and three ports | Raise, hold and lower the header | 9.2 |
| 4 | One-way flow control valve: an adjustable orifice with a check valve in parallel | Free flow to the cylinder, restricted flow from the cylinder | 11.2 |
| 5 | Accumulator | A gas spring for the header | 14.1 |
| 6 | Header lift cylinder, single-acting | Raises the header. The weight lowers it | 10.1 |
| 7 | Reel lift valve, three positions and four ports | Raise, hold and lower the reel | 9.3 |
| 8 | Reel lift cylinder, double-acting | Moves the reel arms | 10.1 |
| 9 | Return filter | Cleans the oil of circuit 1 before the reservoir | 6.2 |
| 10 | Pump 2, fixed displacement | Supplies circuit 2 | 5.2 |
| 11 | Relief valve | Limits the pressure of circuit 2 | 8.2 |
| 12 | Flow control valve with three ports | Sends a set flow rate to the motor and the excess flow to the reservoir | 16.2 |
| 13 | Reel motor | Turns the reel | 13.1 |

A service manual gives such a list with every diagram. The numbers connect three documents: the diagram, the list of components and the drawing that shows where each component is on the machine. A symbol shows the function of a component. It does not show its shape or its location.

## One function at a time: the header

Within a circuit, the second rule is: read one **function** at a time, and for each function one position of its valve.

The header lift cylinder is **single-acting**. It has one port. Oil under pressure raises the header, and the weight of the header pushes the oil out again. The header valve therefore has three ports: P from the pump, T to the next component, and A to the cylinder.

<p class="table-caption">Table 19.1-3. The three positions of the header valve.</p>

| Position | Path of the pump oil | Path of the cylinder oil | Pressure at pump 1 |
| --- | --- | --- | --- |
| Raise | Pump 1, valve 3 from P to A, the check valve of valve 4, cylinder 6 | | The pressure of the load |
| Hold | Pump 1, valve 3 from P to T, valve 7, filter 9, reservoir | Enclosed between valve 3, accumulator 5 and cylinder 6 | Low |
| Lower | Pump 1, valve 3 from P to T, valve 7, filter 9, reservoir | Cylinder 6, the orifice of valve 4, valve 3 from A to T, valve 7, filter 9, reservoir | Low |

Three details of this function are typical for machines that carry a heavy tool.

- The pump is not required for the descent. The weight does the work, and the orifice of valve 4 converts its energy into heat and determines the velocity. The check valve in parallel lets the oil pass freely during the rise.
- The accumulator is connected to the cylinder at all times. In the field, the header rests partly on the ground and partly on the gas of the accumulator. When the ground rises, the header rises with a small force. This is the float of the header.
- When the header is at the end of its stroke and the lever remains at Raise, the pump oil has no path. The relief valve opens, and the whole power of pump 1 becomes heat.

## Two valves in series

Valve 3 and valve 7 are connected in **series**: the oil that leaves valve 3 at its port T is the supply of valve 7. With both valves in their center positions, the oil of the pump passes through both and returns to the reservoir at a low pressure. A circuit of this kind is an **open-center** circuit. It is common with a fixed displacement pump, because the pump is unloaded when no function is in use.

The order of the valves has consequences.

- The first valve has priority. While valve 3 sends the pump oil to the header cylinder, nothing leaves at its port T, and valve 7 receives no oil.
- The oil that returns through valve 3 passes valve 7 also. During the descent of the header, the oil of the cylinder joins the oil of the pump at port T of valve 3, and both pass through valve 7 and filter 9.

The second point matters for fault finding. The path of the function "header, lower" includes the reel lift valve and the return filter, although neither belongs to the header.

In the arm of Chapter 18, each valve was connected to the pump line, and a pump with a pressure setting supplied all of them in parallel. The two arrangements appear in the same way on the machine: a block of valves with levers or solenoids. Only the diagram shows which one is present.

## A separate circuit for a continuous function

The reel turns during the whole harvest, and its speed must not change when the operator raises the header. The example circuit therefore gives the reel drive its own pump. Pump 2 delivers a constant flow rate. Valve 12 is a flow control valve with three ports (Lesson 16.2). It sends the set flow rate to the motor, and the excess flow returns to the reservoir. The levers of circuit 1 have no effect on it.

The two circuits share only the reservoir and the drive of the pumps. In a diagram, every reservoir symbol is the same reservoir. The symbol is repeated so that the lines remain short.

## From a complaint to a list of components

A diagram converts a complaint into a short list. The technician writes the path of the oil for the function with the fault, and every component on the path is a candidate.

<p class="table-caption">Table 19.1-4. Complaints and the components on the path, for the example circuit.</p>

| Complaint | Function and path | Candidates |
| --- | --- | --- |
| The header lowers too slowly | Header, lower: 6, 4, 3, 7, 9 | The orifice of valve 4, a spool that does not shift fully, a blocked filter 9 |
| The header and the reel lift are both slow, and the reel turns at its speed | Both functions of circuit 1 | Pump 1, relief valve 2 |
| The header rises, and the reel does not rise at the same time | Valves in series | No fault. Valve 3 has priority |
| The reel turns too slowly, and circuit 1 is normal | Circuit 2: 10, 11, 12, 13 | The setting of valve 12, relief valve 11, pump 2, motor 13 |
| The header drifts down with the lever at Hold | The enclosed oil: 3, 4, 5, 6 and the lines between them | The spool of valve 3, the seal of cylinder 6, an external leak |

The diagram does not find the fault. It limits the search, and it shows where a pressure gauge gives the next information (Lesson 7.1).

## Worked example: a time, a force and two losses

=== "US customary"

    Given: pump 1 delivers 12 gpm. The header has two lift cylinders, each with a bore of 3 in and a stroke of 13 in. The pressure in the cylinders is 1,300 psi with the header at rest. The relief valve setting is 2,500 psi. In circuit 2, pump 2 delivers 8 gpm at 720 psi, and valve 12 sends 4.8 gpm to the motor.

    Find: (a) the time to raise the header over the full stroke, (b) the force of the two cylinders, (c) the power that becomes heat when the lever is held at Raise at the end of the stroke, and (d) the power of the excess flow of valve 12.

    Step 1: Volume of the two cylinders.

    \[
    A = \frac{\pi \times (3\ \text{in})^2}{4} = 7.07\ \text{in}^2 \qquad V = 2 \times 7.07\ \text{in}^2 \times 13\ \text{in} = 183.8\ \text{in}^3
    \]

    Step 2: Time.

    \[
    Q = 12\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 46.2\ \frac{\text{in}^3}{\text{s}} \qquad t = \frac{183.8\ \text{in}^3}{46.2\ \text{in}^3/\text{s}} = 4.0\ \text{s}
    \]

    Step 3: Force of the two cylinders.

    \[
    F = 1{,}300\ \frac{\text{lb}}{\text{in}^2} \times 2 \times 7.07\ \text{in}^2 = 18{,}400\ \text{lb}
    \]

    Step 4: Heat at the relief valve. The whole flow rate of pump 1 passes the relief valve at its setting.

    \[
    P = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 46.2\ \frac{\text{in}^3}{\text{s}} = 115{,}500\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 17.5\ \text{hp}
    \]

    Step 5: Power of the excess flow of valve 12. The excess flow is \( 8 - 4.8 = 3.2 \) gpm, which is 12.3 in³/s.

    \[
    P = 720\ \frac{\text{lb}}{\text{in}^2} \times 12.3\ \frac{\text{in}^3}{\text{s}} = 8{,}870\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 1.3\ \text{hp}
    \]

    The header rises in 4.0 s, and its cylinders supply 18,400 lb. A lever that is held at the end of the stroke converts 17.5 hp into heat. The excess flow of the reel circuit converts 1.3 hp into heat during the whole harvest.

=== "SI (metric)"

    Given: pump 1 delivers 45 L/min. The header has two lift cylinders, each with a bore of 80 mm and a stroke of 30 cm. The pressure in the cylinders is 9 MPa with the header at rest. The relief valve setting is 17 MPa. In circuit 2, pump 2 delivers 30 L/min at 4.8 MPa, and valve 12 sends 18 L/min to the motor.

    Find: (a) the time to raise the header over the full stroke, (b) the force of the two cylinders, (c) the power that becomes heat when the lever is held at Raise at the end of the stroke, and (d) the power of the excess flow of valve 12.

    Step 1: Volume of the two cylinders.

    \[
    A = \frac{\pi \times (8\ \text{cm})^2}{4} = 50.3\ \text{cm}^2 \qquad V = 2 \times 50.3\ \text{cm}^2 \times 30\ \text{cm} = 3{,}020\ \text{cm}^3
    \]

    Step 2: Time.

    \[
    Q = 45\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 750\ \frac{\text{cm}^3}{\text{s}} \qquad t = \frac{3{,}020\ \text{cm}^3}{750\ \text{cm}^3/\text{s}} = 4.0\ \text{s}
    \]

    Step 3: Force of the two cylinders.

    \[
    F = 9{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 2 \times 0.00503\ \text{m}^2 = 90{,}500\ \text{N}
    \]

    Step 4: Heat at the relief valve. The whole flow rate of pump 1, which is 0.00075 m³/s, passes the relief valve at its setting.

    \[
    P = 17{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.00075\ \frac{\text{m}^3}{\text{s}} = 12{,}750\ \text{W} = 12.8\ \text{kW}
    \]

    Step 5: Power of the excess flow of valve 12. The excess flow is \( 30 - 18 = 12 \) L/min, which is 0.0002 m³/s.

    \[
    P = 4{,}800{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.0002\ \frac{\text{m}^3}{\text{s}} = 960\ \text{W}
    \]

    The header rises in 4.0 s, and its cylinders supply 90,500 N. A lever that is held at the end of the stroke converts 12.8 kW into heat. The excess flow of the reel circuit converts 960 W into heat during the whole harvest.

The values are those of the example circuit. The force of the cylinders is not the weight of the header, because the cylinders act on a lever (Lesson 10.2).

## Back to the combine

The question was how a large circuit is divided into parts that can be read one at a time.

The first division is by the pumps: each pump with everything that its oil can reach is one circuit. The second division is by the functions of a circuit, and for each function by the positions of its valve. For one position, the reader writes the path of the oil in component numbers, from the pump to the actuator and from the actuator to the reservoir.

For the complaint "the header lowers too slowly", the path is cylinder 6, valve 4, valve 3, valve 7, filter 9 and the reservoir. The technician examines five components and not the whole machine.

## Check your understanding

Check your understanding 1: How many circuits
{ .q-title }

A diagram shows three pumps on one drive shaft, one reservoir symbol at each pump and at each return line, and fourteen valves. State the number of circuits, and explain.

??? question answer "Answer"
    Three, if the oil of each pump reaches its own group of valves and actuators. A circuit is one pump with everything that its oil can reach. All the reservoir symbols are the same reservoir.

Check your understanding 2: The pump during the descent
{ .q-title }

During the descent of the header, pump 1 runs at a low pressure. A student concludes that a fault of pump 1 cannot change the velocity of the descent. Is this correct?

??? question answer "Answer"
    Yes, for this circuit. The weight of the header pushes the oil out of the cylinder, and the orifice of valve 4 determines the velocity. The pump oil only passes through valve 3 from P to T. A pump that delivers less changes the rise and not the descent.

Check your understanding 3: A blocked filter
{ .q-title }

The return filter 9 is blocked, and its bypass valve does not open. Name the functions that are affected.

??? question answer "Answer"
    All functions of circuit 1, because all its return oil passes filter 9: the rise and the descent of the reel, the descent of the header, and the pump oil in the Hold positions. The back pressure at the filter slows the descent of the header and adds to the pressure of pump 1 in every position. Circuit 2 is not affected.

Check your understanding 4: The order of the valves
{ .q-title }

A designer exchanges the positions of valve 3 and valve 7 in the series. State the change for the operator.

??? question answer "Answer"
    The reel lift now has priority. While the reel lever is at Raise or Lower, valve 7 sends the pump oil to the reel lift cylinder, and the return oil of that cylinder is the only supply of valve 3. The header rises slowly or not at all during this time.

## What to remember

- A large diagram is read one circuit at a time. A circuit is one pump with everything that its oil can reach.
- Within a circuit, read one function at a time, and one position of its valve.
- A symbol shows the function of a component, not its shape or its location. The numbers connect the diagram, the list of components and the machine.
- A single-acting cylinder is raised by oil and lowered by the weight of its load, through a restriction.
- Two valves in series form an open-center circuit. The first valve has priority, and the return oil of the first valve passes through the second.
- A continuous function, such as a reel drive, has its own circuit, so that the other functions do not change its speed.
- The path of the oil for a function is the list of the components that can cause its fault.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What is the first step in reading a large circuit diagram?**

- Find the pumps, and divide the diagram into circuits
- Find the actuator with the largest force
- Count the valves

Each pump with everything that its oil can reach is one circuit.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. What lowers the header in the example circuit?**

- The oil of pump 1
- The accumulator
- The weight of the header

The cylinder is single-acting, and the orifice of valve 4 controls the descent.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Which component determines the velocity of the descent of the header?**

- Pump 1
- The orifice of valve 4
- Relief valve 2

The oil from the cylinder must pass the orifice.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. Valve 3 is at Raise, and valve 7 is at Raise. Why does the reel wait?**

- Valve 7 receives no oil, because nothing leaves valve 3 at its port T
- The pressure is too low for the reel
- The relief valve has opened

In a series, the second valve is supplied by the outlet of the first.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The operator raises the header. What happens to the speed of the reel?**

- It decreases
- It increases
- It does not change

The reel drive has its own pump and its own circuit.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**6. Which components are candidates when the reel turns too slowly and circuit 1 is normal?**

- 1, 2, 3 and 7
- 10, 11, 12 and 13
- 4, 5, 6 and 9

These are the components of circuit 2.
{: .why }
</div>

## Practice questions

Practice 1: A path in numbers
{ .q-title }

Write the path of the oil in component numbers for "reel lift, raise", from the pump to the cylinder and from the cylinder to the reservoir.

??? question answer "Answer"
    Supply: 1, 3 (P to T), 7 (P to A), 8. Return: 8, 7 (B to T), 9, reservoir.

Practice 2: The time of the reel lift
{ .q-title }

=== "US customary"

    The reel lift cylinder has a bore of 1.5 in and a stroke of 10 in. Pump 1 delivers 12 gpm. Calculate the time of the stroke without a restriction, and state the conclusion.

    ??? question answer "Answer"
        \( V = 1.77 \times 10 = 17.7 \) in³. \( t = 17.7 / 46.2 = 0.4 \) s. This is too fast for a reel. A real circuit has an orifice in the line of this cylinder.

=== "SI (metric)"

    The reel lift cylinder has a bore of 40 mm and a stroke of 25 cm. Pump 1 delivers 45 L/min. Calculate the time of the stroke without a restriction, and state the conclusion.

    ??? question answer "Answer"
        \( V = 12.57 \times 25 = 314 \) cm³. \( t = 314 / 750 = 0.4 \) s. This is too fast for a reel. A real circuit has an orifice in the line of this cylinder.

Practice 3: The heat of a held lever
{ .q-title }

=== "US customary"

    An operator holds a lever at the end of a stroke for 10 s. The pump delivers 12 gpm, and the relief valve setting is 2,500 psi. Calculate the energy that becomes heat.

    ??? question answer "Answer"
        The power is 115,500 in lb/s. The energy is \( 115{,}500 \times 10 = 1{,}155{,}000 \) in lb, which is 96,250 ft lb.

=== "SI (metric)"

    An operator holds a lever at the end of a stroke for 10 s. The pump delivers 45 L/min, and the relief valve setting is 17 MPa. Calculate the energy that becomes heat.

    ??? question answer "Answer"
        The power is 12,750 W. The energy is \( 12{,}750 \times 10 = 127{,}500 \) J.

Practice 4: The reel speed
{ .q-title }

=== "US customary"

    Valve 12 sends 6 gpm to the reel motor, which has 12 in³/rev. Calculate the speed of the motor and the excess flow, with a pump of 8 gpm.

    ??? question answer "Answer"
        \( 6 \times 231 = 1{,}386 \) in³/min. \( N = 1{,}386 / 12 = 115.5 \) rpm. The excess flow is 2 gpm.

=== "SI (metric)"

    Valve 12 sends 24 L/min to the reel motor, which has 200 cm³/rev. Calculate the speed of the motor and the excess flow, with a pump of 30 L/min.

    ??? question answer "Answer"
        \( N = 24{,}000 / 200 = 120 \) rpm. The excess flow is 6 L/min.

Practice 5: A complaint
{ .q-title }

The complaint is: "The reel lifts normally, and the header does not rise. The header lowers normally." Write the path of "header, raise", and name the candidates that the other observations do not exclude.

??? question answer "Answer"
    The path is 1, 3 (P to A), the check valve of 4, 6. Pump 1 and relief valve 2 supply the reel lift normally, so they are excluded. The candidates are valve 3 in its position Raise, for example a spool that does not travel fully, the check valve of valve 4, and a header that is blocked mechanically.

Practice 6: Series or parallel
{ .q-title }

A machine has a block of four valves. State one observation on the machine, without a diagram, that distinguishes valves in series from valves in parallel on a pump with a pressure setting.

??? question answer "Answer"
    With valves in series, the pressure at the pump is low when no lever is moved, and a function that is later in the series stops while an earlier one is at work. With valves in parallel on a pump with a pressure setting, the pressure at the pump is at the setting at all times, and two functions can move together.

## Challenge problem

A manufacturer adds a fourth function to circuit 1 of the example: a cylinder that swings the unloading auger out and in. It is a double-acting cylinder with a valve of the same type as valve 7. Decide the position of the new valve in the series, before valve 3, between valve 3 and valve 7, or after valve 7, and give the reasons. Write the paths of the oil for "auger, swing out" in component numbers, with the new valve as number 14 and the new cylinder as number 15. State which existing functions are stopped while the auger swings, and which complaint of Table 19.1-4 has a longer list of candidates after the change. State one reason for giving the auger a separate circuit, and one reason against it.

??? question "What a good answer includes"
    - A position after valve 7, with the reason that the header lift is used most often and must keep its priority, and that the auger is used only at unloading.
    - The paths for this position. Supply: 1, 3 (P to T), 7 (P to T), 14 (P to A), 15. Return: 15, 14 (B to T), 9, reservoir.
    - The functions that stop: none, because valve 14 is the last valve. The auger itself stops while valve 3 is at Raise or while valve 7 is shifted.
    - The complaint with a longer list: "the header lowers too slowly", because the return oil of the header now passes valve 14 also: 6, 4, 3, 7, 14, 9. The same applies to the return of the reel lift.
    - A statement that each valve in the series adds a pressure loss in the Hold positions, which is a loss at pump 1 during the whole harvest.
    - A reason for a separate circuit: the operator often unloads while the combine cuts, so the auger must swing while the header is adjusted. A reason against it: an additional pump with its relief valve and lines, for a function that is used for a few seconds at a time.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
