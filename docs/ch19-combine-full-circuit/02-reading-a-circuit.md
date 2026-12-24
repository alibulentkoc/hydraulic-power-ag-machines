# Lesson 19.2 Reading a Circuit: States and Paths

<p class="lesson-path">Chapter 19. The Combine: Reading a Full Circuit | Lesson 19.2 of 3</p>

Lesson 19.1 divided the diagram of a combine into circuits and functions. A technician now has one function on the table: the reel lift. The operator reports that the reel descends more slowly than before, and that it is lower in the morning than it was in the evening. The detail diagram of this function shows eight components. Each of them does something different in each position of the lever.

The question for this lesson: for one function, what does each component do in each position of the valve, and which paths does the oil take?

After this lesson, you will be able to:

- State the rules by which a circuit diagram is drawn.
- Distinguish working lines, pilot lines and drain lines.
- Write the pressure path and the return path for each position of a DCV.
- State the condition of each component of a function in each state: raise, hold and lower.
- Calculate the flow rate in the return line from the two areas of a cylinder.
- Use the paths and one pressure reading to limit the search for a fault.

The lesson builds on earlier lessons: the check valve (Lesson 3.3); the relief valve (Lesson 8.2); the counterbalance valve and the overrunning load (Lesson 8.3); the positions and the centers of a DCV (Lessons 9.2 and 9.3); the force and the velocity of a cylinder (Lesson 10.2); the pilot ratio (Lesson 10.4); the counterbalance valve on a cylinder (Lesson 18.3); and the circuits and the functions of the combine (Lesson 19.1).

## Operate the reel lift

The animation shows the reel of the combine and the detail diagram of the reel lift. The two parts move together. The words in the drawing state the paths for the selected position.

<iframe class="interactive" src="interactive/reel-lift.html" title="The reel lift, one function in three states: a reel lever with Raise, Hold and Lower and a slider for the load of the reel on the cylinder. Left: the front of a combine from the side, with the reel and its lift cylinder. Right: the circuit of the reel lift with pump 1, relief valve 2, the header valve 3 in its center position, the reel lift valve 7 with a tandem center, counterbalance valve 14 with check valve 15 in parallel, cylinder 8, a pilot line and return filter 9. A list in the drawing states the pressure path and the return path in words. Tiles state the pressure at the pump, the pressure of the load in the cap end, the flow rate in the return line and the velocity of the piston"></iframe>

[Open the animation in a new tab](interactive/reel-lift.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Leave the lever at **Hold**. Follow the oil of pump 1 to the reservoir. State the two components that enclose the oil in the cap end.
3. Select **Raise**. Write the pressure path and the return path before you read them in the drawing. Then compare.
4. Read the flow rate in the return line, and compare it with the flow rate of the pump.
5. Select **Lower**. Find the pilot line, the line that it senses and the valve that it opens. Read the flow rate in the return line again.
6. Change the load. For each position, state which pressures change.
7. Leave the lever at **Raise** until the cylinder is at the end of its stroke. Read the message, and return the lever to **Hold**.

## The rules of a circuit diagram

A diagram is drawn by a small number of rules. A reader who knows them can read a diagram that he or she has never seen.

1. A symbol shows the function of a component. It does not show its shape, its size or its location on the machine.
2. Every component is drawn at rest: no lever is moved, and no pressure is present. A relief valve is drawn closed. A DCV with three positions is drawn with its center position at the lines.
3. The lines do not move. To read another position of a DCV, the reader moves the next box of the symbol to the lines and reads the paths in that box.
4. The type of a line has a meaning. A solid line is a working line. A dashed line carries a signal or leakage.
5. Every reservoir symbol is the same reservoir. The symbol is repeated so that the lines remain short.

![Six rules for lines. A solid line is a working line. A line of long dashes is a pilot line. A line of short dashes is a drain line. Two lines that are joined have a dot at the junction. Two lines that cross with no dot are not connected. A chain line around several symbols shows that they are in one housing.](assets/line-types.svg)
<figcaption>Figure 19.2-1. Lines in a circuit diagram, in the style of ISO 1219. Simplified.</figcaption>

A **working line** carries the flow that moves the actuator. A **pilot line** carries a pressure to a valve, with almost no flow. A **drain line** carries leakage to the reservoir (Lesson 4.2). Some diagrams draw pilot lines and drain lines with the same dashes. The reader then identifies a line by its ends: a pilot line ends at the control side of a valve, and a drain line ends at the reservoir.

<p class="table-caption">Table 19.2-1. The symbols of the earlier chapters, and the lesson that explains each.</p>

| Component | Form of the symbol | Lesson |
| --- | --- | --- |
| Reservoir | A rectangle that is open at the top | 4.2 |
| Pump | A circle with a solid triangle that points out | 5.2 |
| Filter | A diamond with a dashed line across the flow | 6.2 |
| Relief valve and other pressure valves | A square with one arrow, a spring and a dashed pilot line | 8.2, 8.3 |
| DCV | Two or three boxes in a row, with arrows | 9.2 |
| Cylinder | A long rectangle with a piston and a rod | 10.1 |
| Check valve | A ball in a V-shaped seat | 3.3 |
| Flow control valve | Two curved lines, with an arrow across them if it is adjustable | 11.2 |
| Motor | A circle with a solid triangle that points in | 13.2 |
| Accumulator | A rounded container with a line that divides gas and oil | 14.2 |

## The detail diagram of the reel lift

The diagram of Lesson 19.1 was simplified. The detail diagram of the reel lift shows two more components at the cylinder, with the numbers 14 and 15.

<p class="table-caption">Table 19.2-2. The components of the reel lift in the detail diagram.</p>

| Number | Component | Function |
| --- | --- | --- |
| 1 | Pump 1, fixed displacement | Supplies circuit 1 |
| 2 | Relief valve | Limits the pressure of circuit 1 |
| 3 | Header valve | In its center position, it passes the oil of the pump to valve 7 |
| 7 | Reel lift valve, three positions and four ports, tandem center | Raise, hold and lower the reel |
| 14 | Counterbalance valve, with a pilot line from the rod end line | Holds the reel, and controls the descent |
| 15 | Check valve, in parallel with valve 14 | Free flow to the cap end during the rise |
| 8 | Reel lift cylinder, double-acting | Moves the reel arms |
| 9 | Return filter | Cleans the oil before the reservoir |

The reel is a load that can fall. During the descent it is an overrunning load: its weight acts in the direction of the motion and can move the piston faster than the pump fills the rod end (Lesson 8.3). The counterbalance valve prevents this. It is mounted on the cylinder, so that the reel remains in its position if a hose fails (Lesson 18.3).

The dashed line from the rod end line to valve 14 is a pilot line. It ends at the control side of the valve. No oil for the cylinder passes through it.

## One function, three states

A **state** of a function is one position of its valve together with the condition of every component. The reel lift has three states. For each state, the reader writes two paths. The **pressure path** leads from the pump to the actuator. The **return path** leads from the actuator to the reservoir.

<p class="table-caption">Table 19.2-3. The three states of the reel lift.</p>

| | Raise | Hold | Lower |
| --- | --- | --- | --- |
| Pressure path | 1, 3, 7 from P to A, check valve 15, cap end of 8 | 1, 3, 7 from P to T, 9, reservoir | 1, 3, 7 from P to B, rod end of 8 |
| Return path | Rod end of 8, 7 from B to T, 9, reservoir | None from the cylinder | Cap end of 8, valve 14, 7 from A to T, 9, reservoir |
| Pressure at the pump | The pressure of the load plus the losses | Low: the losses only | Low: sufficient to open valve 14 |
| Valve 14 | Closed. The oil passes check valve 15 | Closed. It holds the reel | Open, by the pilot line |
| Check valve 15 | Open | Closed | Closed |
| Relief valve 2 | Closed, until the cylinder is at the end of its stroke | Closed | Closed, until the cylinder is at the end of its stroke |

Three observations follow from the table.

- In Hold, the pump is unloaded through the tandem center of valve 7, and the cylinder is not connected to the pump. The oil in the cap end is enclosed by two seats: valve 14 and check valve 15.
- In Lower, the pump does not carry the load. It fills the rod end and supplies the pilot pressure. The pressure at the pump is therefore lower than in Raise.
- The return filter is on the path of every state. The counterbalance valve is on the path of one state only.

## A method for one function

The same steps apply to any function of any diagram.

1. Find the source: the pump, its drive and the reservoir.
2. Find the protection: the relief valve, on a branch from the pump line to the reservoir.
3. Find the control: the DCV of the function. Read its center position, and state where the oil of the pump goes at rest.
4. Find the actuator, and every valve between the DCV and the actuator.
5. For each position of the DCV, move the box to the lines, and write the pressure path and the return path.
6. Follow each pilot line. State the line that it senses and the valve that it opens.
7. State what holds the load when the lever is at Hold, and what remains if a hose fails.

## The flow rate in the return line

In a line without a branch, the flow rate is the same at every point. A cylinder with one rod is different. The two sides of the piston have different areas, and both sides move at one velocity. The flow rate that leaves the cylinder is therefore not the flow rate that enters.

\[
v = \frac{Q_\text{in}}{A_\text{in}} \qquad Q_\text{out} = v \times A_\text{out} = Q_\text{in} \times \frac{A_\text{out}}{A_\text{in}}
\]

- Raise: the pump fills the cap end. The rod end has the smaller area, so the flow rate in the return line is smaller than the flow rate of the pump.
- Lower: the pump fills the rod end. The cap end has the larger area, so the flow rate in the return line is larger than the flow rate of the pump.

Every component on the return path must be selected for the largest of these flow rates: the counterbalance valve, the DCV, the return line and the return filter.

## Worked example: the pressures and the flow rates of two states

=== "US customary"

    Given: cylinder 8 has a bore of 2 in and a rod of 1 in. The load of the reel on the cylinder is 1,700 lb. Pump 1 delivers 12 gpm. The losses in the valves and the lines are 60 psi. Valve 14 has a setting of 1,000 psi and a pilot ratio of 3 to 1.

    Find: the pressure at the pump and the flow rate in the return line, for Raise and for Lower.

    Step 1: Areas.

    \[
    A_\text{cap} = \frac{\pi \times (2\ \text{in})^2}{4} = 3.142\ \text{in}^2 \qquad A_\text{rod end} = 3.142\ \text{in}^2 - \frac{\pi \times (1\ \text{in})^2}{4} = 2.356\ \text{in}^2
    \]

    Step 2: Pressure of the load in the cap end.

    \[
    p_\text{load} = \frac{1{,}700\ \text{lb}}{3.142\ \text{in}^2} = 541\ \text{psi}
    \]

    Step 3: Raise. The pump supplies the pressure of the load and the losses. The return oil leaves the rod end.

    \[
    p_\text{pump} = 541\ \text{psi} + 60\ \text{psi} = 601\ \text{psi} \qquad Q_\text{return} = 12\ \text{gpm} \times \frac{2.356\ \text{in}^2}{3.142\ \text{in}^2} = 9.0\ \text{gpm}
    \]

    Step 4: Lower, the flow rate. The return oil leaves the cap end.

    \[
    Q_\text{return} = 12\ \text{gpm} \times \frac{3.142\ \text{in}^2}{2.356\ \text{in}^2} = 16.0\ \text{gpm}
    \]

    Step 5: Lower, the pressure. The load already produces 541 psi at valve 14. The setting is 1,000 psi, so 459 psi is absent. The pilot pressure acts on an area that is 3 times larger, so one third of this value is sufficient. The pump also supplies the losses.

    \[
    p_\text{pilot} = \frac{1{,}000\ \text{psi} - 541\ \text{psi}}{3} = 153\ \text{psi} \qquad p_\text{pump} = 153\ \text{psi} + 60\ \text{psi} = 213\ \text{psi}
    \]

    The pump operates at 601 psi during the rise and at 213 psi during the descent. The return line carries 9.0 gpm during the rise and 16.0 gpm during the descent.

=== "SI (metric)"

    Given: cylinder 8 has a bore of 50 mm and a rod of 25 mm. The load of the reel on the cylinder is 7 kN. Pump 1 delivers 45 L/min. The losses in the valves and the lines are 0.4 MPa. Valve 14 has a setting of 7 MPa and a pilot ratio of 3 to 1.

    Find: the pressure at the pump and the flow rate in the return line, for Raise and for Lower.

    Step 1: Areas.

    \[
    A_\text{cap} = \frac{\pi \times (50\ \text{mm})^2}{4} = 1{,}963\ \text{mm}^2 \qquad A_\text{rod end} = 1{,}963\ \text{mm}^2 - \frac{\pi \times (25\ \text{mm})^2}{4} = 1{,}473\ \text{mm}^2
    \]

    Step 2: Pressure of the load in the cap end. One newton on one square millimeter is one megapascal.

    \[
    p_\text{load} = \frac{7{,}000\ \text{N}}{1{,}963\ \text{mm}^2} = 3.57\ \frac{\text{N}}{\text{mm}^2} = 3.57\ \text{MPa}
    \]

    Step 3: Raise. The pump supplies the pressure of the load and the losses. The return oil leaves the rod end.

    \[
    p_\text{pump} = 3.57\ \text{MPa} + 0.4\ \text{MPa} = 3.97\ \text{MPa} \qquad Q_\text{return} = 45\ \frac{\text{L}}{\text{min}} \times \frac{1{,}473\ \text{mm}^2}{1{,}963\ \text{mm}^2} = 33.8\ \frac{\text{L}}{\text{min}}
    \]

    Step 4: Lower, the flow rate. The return oil leaves the cap end.

    \[
    Q_\text{return} = 45\ \frac{\text{L}}{\text{min}} \times \frac{1{,}963\ \text{mm}^2}{1{,}473\ \text{mm}^2} = 60.0\ \frac{\text{L}}{\text{min}}
    \]

    Step 5: Lower, the pressure. The load already produces 3.57 MPa at valve 14. The setting is 7 MPa, so 3.43 MPa is absent. The pilot pressure acts on an area that is 3 times larger, so one third of this value is sufficient. The pump also supplies the losses.

    \[
    p_\text{pilot} = \frac{7\ \text{MPa} - 3.57\ \text{MPa}}{3} = 1.14\ \text{MPa} \qquad p_\text{pump} = 1.14\ \text{MPa} + 0.4\ \text{MPa} = 1.54\ \text{MPa}
    \]

    The pump operates at 3.97 MPa during the rise and at 1.54 MPa during the descent. The return line carries 33.8 L/min during the rise and 60.0 L/min during the descent.

The descent requires less than one half of the pressure of the rise, and the return line carries one third more oil than the pump delivers. A return filter that is selected for the flow rate of the pump alone is too small for this function.

The example assumes constant losses, a cylinder without friction and a simple model of the counterbalance valve. The pressure of the pump on the rod end also pushes the piston down and increases the pressure in the cap end. The example does not include this. The whole flow rate of pump 1 moves a small cylinder at a high velocity in this example. A real circuit limits the flow rate to such a function with a flow control valve (Lesson 11.2). The animation rounds the pressures.

## Back to the combine

The question was what each component of a function does in each position of the valve, and which paths the oil takes.

The answer is a table of states, such as Table 19.2-3. For each position of the DCV it gives the pressure path, the return path, and the condition of every valve. The technician derives it from the diagram alone, by the rules of the diagram and the seven steps.

The two complaints of the operator belong to two different states.

<p class="table-caption">Table 19.2-4. The two complaints, their states and the components on the paths.</p>

| Complaint | State and path | Candidates |
| --- | --- | --- |
| The reel is lower in the morning | Hold. The enclosed oil: valve 14, check valve 15, the cap end of cylinder 8 | The seat of valve 14, the seat of check valve 15, the piston seal of cylinder 8, an external leak |
| The reel descends slowly | Lower. Pressure path: 1, 3, 7, rod end. Pilot line. Return path: cap end, 14, 7, 9 | Valve 14 does not open fully, a blocked filter 9, a spool of valve 7 that does not shift fully, a pilot line that is restricted |

Valve 7 is not on the list for the first complaint, because valve 14 is between it and the cylinder. Valve 14 is on both lists, so it is examined first.

One pressure reading divides the second list. The expected pressure at the pump during the descent is low, 213 psi (1.54 MPa) in the example. A reading near the relief valve setting during a slow descent shows that the pump oil does not enter the rod end freely: the return path is restricted, and a part of the flow rate passes relief valve 2. A low reading during a slow descent points to the supply. In that case the rise is slow also.

## Check your understanding

Check your understanding 1: Drawn at rest
{ .q-title }

In a diagram, the relief valve is drawn closed, and the DCV is drawn with its center position at the lines. A student concludes that the diagram shows the machine with the engine stopped. Is this correct?

??? question answer "Answer"
    No. It is a rule of the diagram: every component is drawn at rest. One drawing must serve for all states. The reader moves the boxes of the DCV to the lines to read the other states.

Check your understanding 2: The state Hold
{ .q-title }

The reel lever is at Hold, and the engine runs. State the path of the oil of pump 1 and the pressure at the pump.

??? question answer "Answer"
    The oil passes valve 3 and valve 7 from P to T, then filter 9, to the reservoir. The pressure is low, because the pump supplies only the losses of the valves, the filter and the lines. The tandem center unloads the pump (Lesson 9.3).

Check your understanding 3: Two flow rates
{ .q-title }

A cylinder has a cap end area that is 1.5 times the area of its rod end. The pump delivers 10 gpm (40 L/min). State the largest flow rate in the return line and the state in which it occurs.

??? question answer "Answer"
    15 gpm (60 L/min), when the cylinder retracts. The pump fills the rod end, and the cap end pushes out 1.5 times this flow rate.

Check your understanding 4: A heavier reel
{ .q-title }

A heavier reel is mounted. The setting of valve 14 remains the same. State the change of the pressure at the pump in Raise and in Lower.

??? question answer "Answer"
    In Raise it increases, because the pump carries the load. In Lower it decreases, because the load already supplies a larger part of the setting of valve 14, and the pilot pressure supplies the remainder. If the pressure of the load exceeds the setting, valve 14 opens without the pump, and the reel is no longer held. The setting must be above the largest pressure of the load (Lesson 18.3).

## What to remember

- A circuit diagram shows the function of each component and the connections. It does not show size or location.
- Every symbol is drawn at rest. To read another position of a DCV, move the next box to the lines.
- A solid line is a working line. Dashed lines are pilot lines and drain lines. A dot shows that lines are joined.
- A state is one position of the valve with the condition of every component. For each state, write the pressure path and the return path.
- State what holds the load at Hold. In the reel lift, valve 14 and check valve 15 enclose the oil in the cap end.
- The flow rate that leaves a cylinder is the flow rate that enters, multiplied by the ratio of the two areas. It is largest when the cylinder retracts.
- A fault belongs to a state. The components on the paths of that state are the candidates.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. How is a relief valve drawn in a circuit diagram?**

- Open
- Closed, at rest
- Half open
- It is not drawn

Every symbol is drawn at rest, with no pressure in the system.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A dashed line ends at the control side of a valve. What is it?**

- A working line
- A drain line
- A pilot line
- A line in one housing

A pilot line carries a pressure to a valve. A drain line ends at the reservoir.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Two lines cross with no dot. Are they connected?**

- Yes
- No
- Only at a high pressure
- Only in the center position

A dot shows a junction. Lines that cross with no dot are not connected.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. What holds the reel when the lever is at Hold?**

- Pump 1
- Relief valve 2
- Valve 14 and check valve 15
- Filter 9

Both are closed and enclose the oil in the cap end. The pump is unloaded through the tandem center.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A cylinder retracts. How large is the flow rate from the cap end, compared with the flow rate of the pump?**

- Equal
- Larger
- Smaller
- Zero

The cap end has the larger area, and both sides of the piston move at one velocity.
{: .why }
</div>

## Practice questions

Practice 1: The pressure path
{ .q-title }

Write the pressure path of the reel lift for Raise, and explain why the oil does not pass through valve 14.

??? question answer "Answer"
    Pump 1, valve 3, valve 7 from P to A, check valve 15, the cap end of cylinder 8. Valve 14 is closed in this state, because no pressure is in the rod end line and the pilot line. The oil lifts the ball of check valve 15, which is in parallel.

Practice 2: The flow rate in the return line
{ .q-title }

A cylinder has a bore of 3 in (80 mm) and a rod of 1.5 in (40 mm). The pump delivers 12 gpm (45 L/min). Calculate the flow rate in the return line when the cylinder retracts.

??? question answer "Answer"
    16 gpm (60 L/min). The rod has one half of the diameter of the bore and therefore one quarter of its area. The rod end area is three quarters of the cap end area. The flow rate is 12 gpm divided by 0.75, or 45 L/min divided by 0.75.

Practice 3: The pilot pressure
{ .q-title }

In the example, the load of the reel is 2,200 lb (9 kN). Calculate the pressure at the pump in Lower.

??? question answer "Answer"
    US customary: the pressure of the load is 2,200 lb divided by 3.142 in², which is 700 psi. The pilot pressure is (1,000 psi - 700 psi) / 3 = 100 psi. With the losses, the pump operates at 160 psi.

    SI: the pressure of the load is 9,000 N divided by 1,963 mm², which is 4.58 MPa. The pilot pressure is (7 MPa - 4.58 MPa) / 3 = 0.81 MPa. With the losses, the pump operates at 1.21 MPa.

Practice 4: A different center
{ .q-title }

A designer replaces valve 7 with a valve that has a closed center. Pump 1 remains a fixed displacement pump. State the change in the state Hold.

??? question answer "Answer"
    The oil of the pump has no path to the reservoir except relief valve 2. The pump operates at the relief valve setting, and its whole power becomes heat (Lesson 9.3). In the series circuit of Lesson 19.1, a closed center at the last valve also removes the unloading path of the whole circuit.

Practice 5: A burst hose
{ .q-title }

The hose between port A of valve 7 and valve 14 bursts with the lever at Hold. State what happens to the reel, and what happens when the operator selects Lower.

??? question answer "Answer"
    The reel remains in its position, because valve 14 and check valve 15 are on the cylinder and enclose the oil. At Lower, the pump fills the rod end, the pilot line opens valve 14, and the reel descends. The oil of the cap end leaves through the burst hose and is lost. The operator can lower the reel to its supports, but not raise it.

## Challenge problem

Obtain the hydraulic circuit diagram of a real machine from an operator's manual or a service manual, for example of a loader, a log splitter, a baler or a sprayer. Select one function. Prepare a table of states for it, in the form of Table 19.2-3, by the seven steps of this lesson. Then select one possible complaint of an operator, and list the candidates.

??? question "What a good answer includes"
    - The pump, its drive, the reservoir and the relief valve are identified.
    - The center position of the DCV is read correctly, with the path of the pump oil at rest.
    - For each position, the pressure path and the return path list every component in order.
    - Each pilot line is followed to the valve that it opens and to the line that it senses.
    - The answer states what holds the load at Hold and what remains after a hose fails.
    - The complaint is assigned to one state, and the candidates are the components on the paths of that state.

*[DCV]: directional control valve
*[ISO]: International Organization for Standardization
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[kN]: kilonewtons
