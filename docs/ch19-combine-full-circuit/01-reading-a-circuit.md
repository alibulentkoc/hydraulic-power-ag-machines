# Lesson 19.2 Reading a Circuit: States and Paths

<p class="lesson-path">Chapter 19. The Combine: Reading a Full Circuit | Lesson 19.2 of 3</p>

**A practical question.** The service manual of a bale lift shows its whole hydraulic system on half a page: a few circles, boxes, lines and dashes. The lift raises a load well, but it lowers very slowly. Which parts does the oil pass when the load comes down? You can answer from the diagram alone, if you can read it.

## What you will be able to do

After this lesson, you will be able to:

- State the rules for reading a circuit diagram with ISO symbols.
- Tell working lines, pilot lines and drain lines apart.
- Trace the pressure path and the return path for each position of a directional control valve.
- Describe what each part does in each operating state: raise, hold and lower.
- Calculate the flow in the return line from the two areas of a cylinder.

## Before you start

This lesson puts earlier lessons together:

- The parts of a system and the basic symbols (Lesson 4.1).
- Force, pressure and speed of a cylinder (Lesson 10.2).
- The directional control valve and its center types (Lessons 9.2 and 9.3).
- Check valves (Lesson 3.3), the relief valve (Lesson 8.2) and the counterbalance valve (Lesson 8.3).
- Filters (Lesson 6.2).

## Five rules for reading a diagram

1. **A symbol shows what a part does.** It does not show the shape, the size or the place of the part on the machine.
2. **Every part is drawn at rest.** No lever is moved, and there is no pressure. A relief valve is drawn closed. A directional control valve is drawn with its center box at the lines.
3. **To shift a valve, slide its boxes.** The lines stay where they are. Move the next box to the lines in your mind, and read the paths in that box.
4. **The line type has a meaning.** A solid line carries the main flow. A dashed line carries a signal or leakage.
5. **Every reservoir symbol is the same reservoir.** The diagram repeats the symbol to keep the lines short.

![Six conventions for lines. A solid line is a working line. A line of long dashes is a pilot line. A line of short dashes is a drain line. Two lines that join have a dot at the junction. Two lines that cross with no dot are not connected. A chain line around several symbols shows that they are in one housing.](assets/line-types.svg)
<figcaption>Figure 19.2-1. Lines in a circuit diagram. Simplified.</figcaption>

<p class="table-caption">Table 19.2-1. The symbols of this book, and the lesson that explains each one.</p>

| Symbol | What to look for | Lesson |
| --- | --- | --- |
| Reservoir | An open box | 1.2, 11.2 |
| Pump | A circle with a solid triangle that points out | 5.1 |
| Motor | A circle with a solid triangle that points in | 7.1 |
| Cylinder | A long box with a piston and a rod | 6.1 |
| Directional control valve | Two or three square boxes in a row, with arrows | 8.1 |
| Check valve | A ball in a V-shaped seat | 8.3 |
| Flow control valve | Two curved lines, and an arrow if it is adjustable | 9.1 |
| Relief valve and other pressure valves | A square with one arrow, a spring and a dashed pilot line | 10.1, 10.2 |
| Filter | A diamond with a dashed line across the flow | 11.1 |
| Cooler | A diamond with two filled triangles inside that point out | 11.2 |

## A method to trace a circuit

Use the same steps each time.

1. **Find the power source.** Find the pump, its drive and the reservoir.
2. **Find the protection.** Find the relief valve. It is on a branch from the pump line to the reservoir.
3. **Find the control.** Find the directional control valve. Read its center box: where does the pump flow go at rest?
4. **Find the work.** Find the actuators and the valves between them and the directional control valve.
5. **For each lever position,** slide the boxes and trace two paths. The **pressure path** goes from the pump to the actuator. The **return path** goes from the actuator to the reservoir.
6. **Follow each pilot line.** Find the valve that it opens, and the line that it senses.
7. **Ask what holds the load** when the lever is in the center.

## One circuit, three states

The circuit in the animation below lifts a load with one cylinder. It has a pump, a relief valve, a directional control valve with a tandem center, a counterbalance valve with a check valve, and a return filter.

<p class="table-caption">Table 19.2-2. The three operating states of the lift circuit.</p>

| | Raise | Hold | Lower |
| --- | --- | --- | --- |
| Pressure path | Pump, P to A, check valve, cap end | Pump, P to T, filter, reservoir | Pump, P to B, rod end |
| Return path | Rod end, B to T, filter, reservoir | None from the cylinder | Cap end, counterbalance valve, A to T, filter, reservoir |
| Pump pressure | Load pressure plus the losses | Low: only the losses | Low: enough to open the counterbalance valve |
| Counterbalance valve | Closed. The oil goes around it through the check valve | Closed. It holds the load | Open, by the pilot line from the rod end line |
| Relief valve | Closed, until the cylinder reaches its end | Closed | Closed, until the cylinder reaches its end |

The table already answers the practical question. When the load comes down, the oil from the cap end passes the counterbalance valve, the directional control valve and the return filter. A slow descent points to one of these three parts, or to their lines.

## Flow in the return line

In a line with no branch, the flow is the same at every point. At a cylinder this is not so. The two sides of the piston have different areas, so the flow that leaves is not the flow that enters.

The piston speed is the same for both sides:

\[
v = \frac{Q_\text{in}}{A_\text{in}} \qquad Q_\text{out} = v \times A_\text{out} = Q_\text{in} \times \frac{A_\text{out}}{A_\text{in}}
\]

- **Raise:** the pump fills the cap end. The rod end has the smaller area, so less oil returns than the pump delivers.
- **Lower:** the pump fills the rod end. The cap end has the larger area, so **more** oil returns than the pump delivers.

The return line, the filter and the valve must be large enough for the largest of these flows.

## See it work

Move the lever, and follow the oil. Predict first, then try each step.

<iframe class="interactive" src="interactive/circuit-states.html" title="Trace a circuit: a lever with Raise, Hold and Lower, a slider for the load, a circuit diagram with ISO symbols for the pump, relief valve, directional control valve with tandem center, counterbalance valve with check valve, cylinder with load and return filter, a list that names the pressure path and the return path in words, and tiles that state the pump pressure, the load pressure, the flow in the return line and the cylinder speed"></iframe>

[Open the animation in a new tab](interactive/circuit-states.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Leave the lever at **Hold**. Use the seven steps above on the diagram. Find where the pump flow goes.
3. Select **Raise**. Name each part on the pressure path before you read the list at the left. Then check.
4. Read the flow in the return line and compare it with the pump flow.
5. Select **Lower**. Find the pilot line and the valve that it opens. Read the flow in the return line again.
6. Change the load. Find which pressures change in each state.
7. Leave the lever at **Raise** until the cylinder reaches its end. Read what the relief valve does.

The table and the tiles state the same results as text.

!!! example "Full simulation"
    The [hydraulic circuit designer](https://alibulentkoc.github.io/hydraulic-circuit-designer/){target="_blank" rel="noopener"} starts from a task, sizes a complete system, and lets you explore how the design behaves.

## Worked example: pressures and flows in three states

=== "US customary"

    **Given:** a cylinder with a bore of 2.5 in and a rod of 1.25 in carries a load of 6,000 lb. The pump gives 8 gpm. The losses in the valve and the lines are 90 psi. The counterbalance valve is set at 2,100 psi and has a pilot ratio of 3:1.

    **Find:** the pump pressure and the flow in the return line for raise and for lower.

    **Step 1. Areas.**

    \[
    A_\text{cap} = \frac{\pi}{4} \times (2.5\ \text{in})^2 = 4.91\ \text{in}^2 \qquad A_\text{rod end} = 4.91 - \frac{\pi}{4} \times (1.25\ \text{in})^2 = 3.68\ \text{in}^2
    \]

    **Step 2. Load pressure.**

    \[
    p_\text{load} = \frac{6{,}000\ \text{lb}}{4.91\ \text{in}^2} = 1{,}220\ \text{psi}
    \]

    **Step 3. Raise.** The pump pressure is the load pressure plus the losses. The return flow comes from the rod end.

    \[
    p_\text{pump} = 1{,}220 + 90 = 1{,}310\ \text{psi} \qquad Q_\text{return} = 8\ \text{gpm} \times \frac{3.68}{4.91} = 6.0\ \text{gpm}
    \]

    **Step 4. Lower.** The return flow comes from the cap end.

    \[
    Q_\text{return} = 8\ \text{gpm} \times \frac{4.91}{3.68} = 10.7\ \text{gpm}
    \]

    The load already makes 1,220 psi at the counterbalance valve. The valve needs 2,100 psi to open, so 880 psi is missing. The pilot pressure acts on an area that is 3 times larger, so it must supply one third of that. The pump also overcomes the losses.

    \[
    p_\text{pilot} = \frac{2{,}100 - 1{,}220}{3} = 293\ \text{psi} \qquad p_\text{pump} = 293 + 90 = 383\ \text{psi}
    \]

=== "SI (metric)"

    **Given:** a cylinder with a bore of 63 mm and a rod of 32 mm carries a load of 27 kN. The pump gives 30 L/min. The losses in the valve and the lines are 0.6 MPa. The counterbalance valve is set at 15 MPa and has a pilot ratio of 3:1.

    **Find:** the pump pressure and the flow in the return line for raise and for lower.

    **Step 1. Areas.**

    \[
    A_\text{cap} = \frac{\pi}{4} \times (63\ \text{mm})^2 = 3{,}117\ \text{mm}^2 \qquad A_\text{rod end} = 3{,}117 - \frac{\pi}{4} \times (32\ \text{mm})^2 = 2{,}313\ \text{mm}^2
    \]

    **Step 2. Load pressure.** Use newtons and square millimetres. The result is in MPa.

    \[
    p_\text{load} = \frac{27{,}000\ \text{N}}{3{,}117\ \text{mm}^2} = 8.7\ \text{MPa}
    \]

    **Step 3. Raise.** The pump pressure is the load pressure plus the losses. The return flow comes from the rod end.

    \[
    p_\text{pump} = 8.7 + 0.6 = 9.3\ \text{MPa} \qquad Q_\text{return} = 30\ \text{L/min} \times \frac{2{,}313}{3{,}117} = 22.3\ \text{L/min}
    \]

    **Step 4. Lower.** The return flow comes from the cap end.

    \[
    Q_\text{return} = 30\ \text{L/min} \times \frac{3{,}117}{2{,}313} = 40.4\ \text{L/min}
    \]

    The load already makes 8.7 MPa at the counterbalance valve. The valve needs 15 MPa to open, so 6.3 MPa is missing. The pilot pressure acts on an area that is 3 times larger, so it must supply one third of that. The pump also overcomes the losses.

    \[
    p_\text{pilot} = \frac{15 - 8.7}{3} = 2.1\ \text{MPa} \qquad p_\text{pump} = 2.1 + 0.6 = 2.7\ \text{MPa}
    \]

**What the answer means:** to lower the load, the pump needs less than one third of the pressure for the lift. But the return line carries one third more oil than the pump delivers. A return filter that is chosen for the pump flow alone is too small.

**Assumptions:** fixed losses, no friction in the cylinder, and a simple model of the counterbalance valve. The pressure of the pump on the rod end also pushes the piston down and raises the pressure in the cap end a little. This example ignores that.

## Check your understanding

??? question "Check your understanding 1: At rest"
    In a diagram, the relief valve is drawn closed and the directional control valve has its center box at the lines. Does this mean that the machine was off when the diagram was drawn?

    **Answer:** no. It is a rule: every symbol is drawn at rest.

    **Why:** the diagram must show all the states at once. The reader slides the boxes to see the other states.

??? question "Check your understanding 2: Hold"
    In the lift circuit, the lever is in the center. The pump runs. Where does its flow go, and at what pressure?

    **Answer:** through the tandem center from P to T, through the filter, to the reservoir. The pressure is low.

    **Why:** the center box connects P to T. The pump meets only the losses of the valve, the filter and the lines, so it makes little heat (Lesson 9.3).

??? question "Check your understanding 3: Two flows"
    A cylinder has a cap-end area that is 1.5 times its rod-end area. The pump gives 10 gpm (40 L/min). What is the largest flow in the return line?

    **Answer:** 15 gpm (60 L/min), when the cylinder retracts.

    **Why:** the pump fills the rod end, and the cap end pushes out 1.5 times as much oil.

## On the farm

**The answer to the practical question.** When the lift lowers, the oil from the cap end passes the counterbalance valve, the directional control valve and the return filter. Check them in the order of least work. Read the clogging indicator of the filter with warm oil. Then check the hoses and couplers on the return side for a wrong size or a kink. A counterbalance valve that does not open fully is the last suspect, and it is a job for a trained technician.

**Where to find the diagram.** The operator's manual of a tractor or an implement often has a simple circuit diagram. The service manual has the full one, with the pressures and the test points. Read the diagram before you connect a gauge.

**A tractor is the power unit of the implement.** The diagram of an implement usually ends at two couplers. The pump, the relief valve, the tractor DCV (SCV), the filter and the reservoir are on the tractor. To trace the whole circuit, put the two diagrams side by side.

**Mark the paths.** Technicians copy the diagram and mark the pressure path in red and the return path in blue for the state that has the fault. The animation above does the same.

## Common mistakes

- **Reading a symbol as a picture of the part.** A symbol shows the function. Two valves with the same symbol can look very different on the machine.
- **Forgetting that the diagram shows the rest state.** Slide the boxes of the valve in your mind before you trace a path.
- **Treating a crossing as a junction.** Lines are joined only where there is a dot.
- **Tracing only the pressure path.** Many faults are on the return path: a clogged filter, a small hose, a valve that does not open.
- **Sizing the return line for the pump flow.** When a cylinder retracts, the return flow is larger than the pump flow.

## Key points

- A circuit diagram shows what each part does and how the parts are connected. It does not show size or position.
- Every symbol is drawn at rest. To read another state, slide the boxes of the valve to the lines.
- Solid lines are working lines. Dashed lines are pilot lines and drain lines. A dot means that lines are joined.
- For each lever position, trace the pressure path from the pump to the actuator and the return path from the actuator to the reservoir.
- Ask what holds the load when the lever is in the center.
- The flow that leaves a cylinder is the flow that enters, times the ratio of the two areas. The return flow is largest when the cylinder retracts.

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

<div class="kq" data-ok="2" markdown>
**2. What does a line of long dashes show?**

- A working line
- A pilot line
- A hose
- A blocked line

A pilot line carries a pressure signal to a valve.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Two lines cross with no dot. Are they connected?**

- Yes
- No
- Only at high pressure
- Only in the center position

A dot marks a junction. Lines that cross with no dot pass over each other.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. In the lift circuit, what holds the load when the lever is in the center?**

- The pump
- The relief valve
- The counterbalance valve
- The filter

The counterbalance valve is closed, and the check valve beside it is closed in this direction.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A cylinder retracts. How large is the flow from the cap end, compared with the pump flow?**

- Equal
- Larger
- Smaller
- Zero

The cap end has the larger area, so it pushes out more oil than the pump sends to the rod end.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Line types"
    A dashed line goes from the rod end line to the side of a counterbalance valve. What kind of line is it, and what does it do?

    **Answer:** a pilot line. It carries the pressure of the rod end line to the valve and opens it.

    **Why:** dashed lines carry signals or leakage, not the main flow. This one ends at the control side of a valve, so it is a pilot line.

??? question "Practice 2: Pressure path"
    In the lift circuit, name the parts on the pressure path for Raise, in order.

    **Answer:** pump, directional control valve (P to A), check valve, cap end of the cylinder.

    **Why:** the counterbalance valve is closed in this direction. The oil lifts the ball of the check valve beside it.

??? question "Practice 3: Return flow"
    A cylinder has a bore of 3 in (80 mm) and a rod of 1.5 in (40 mm). The pump gives 12 gpm (45 L/min). Find the flow in the return line when the cylinder retracts.

    **Answer:** 16 gpm (60 L/min).

    **Why:** the rod has half the diameter of the bore, so it takes one quarter of the area. The rod-end area is three quarters of the cap-end area. The return flow is 12 / 0.75 = 16 gpm, or 45 / 0.75 = 60 L/min.

??? question "Practice 4: Which part?"
    A lift raises its load at normal speed, but the load drifts down slowly when the lever is in the center. Use Table 19.2-2 to name the parts that can be the cause.

    **Answer:** the counterbalance valve, the check valve beside it, or the piston seal of the cylinder.

    **Why:** in Hold, these parts trap the oil in the cap end. The directional control valve is not the cause here, because the counterbalance valve is between it and the cylinder.

??? question "Practice 5: Center box"
    The same lift gets a directional control valve with a closed center, and the pump is a fixed pump. What changes in Hold?

    **Answer:** the pump flow has no path to the reservoir except the relief valve. The pump works at the relief valve pressure, and all its power becomes heat.

    **Why:** a closed center blocks P. A fixed pump always delivers its flow, so the pressure rises until the relief valve opens (Lesson 9.3).

## Challenge problem

Get the hydraulic circuit diagram of a real machine from an operator's manual or a service manual: a loader, a log splitter, a baler or a sprayer. Use the seven steps of this lesson. Write down the pressure path and the return path for one working state, and say what holds the load, or stops the motor, when the control is released.

??? question "What a good answer includes"
    - The pump, its drive, the reservoir and the relief valve are named.
    - The center box of the directional control valve is read correctly: where the pump flow goes at rest.
    - The two paths list every part in order, and they use the line types correctly.
    - Each pilot line is followed to the valve that it opens.
    - The answer says what holds the load at rest, and what happens if a hose fails.


*[DCV]: directional control valve
*[SCV]: selective control valve
*[ISO]: International Organization for Standardization
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[kN]: kilonewtons
