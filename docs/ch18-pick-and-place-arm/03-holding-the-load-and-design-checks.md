# Lesson 18.3 Holding the Load, and the Checks of a Design

<p class="lesson-path">Chapter 18. The Pick-and-Place Arm: A Design Project | Lesson 18.3 of 3</p>

The arm of Lesson 18.2 has the correct cylinders, pump and lines. It raises the crate, and it completes its cycle. It is not yet a machine that may operate near a person. A hose can burst while the crate is above the platform. The drive can stop in the middle of a cycle. The operator can release the lever with the boom extended and leave for an hour. In each case, the boom must remain where it is. A design is complete only when the designer has asked for each component what happens if it fails.

The question for this lesson: what must the circuit do when a part of it fails, and how does a designer check a design before the machine is built?

After this lesson, you will be able to:

- State the three demands on the lift function of an arm: hold, lower under control, and remain safe after a failure.
- Explain why a valve that holds a load is mounted on the cylinder.
- Select the setting of a counterbalance valve, and calculate the pilot pressure that opens it.
- List the failures of a circuit with their effects and the measures against them.
- Calculate the mean power that a cycle converts into heat.
- Check a design against a list, and name the documents that describe it.

The lesson builds on earlier lessons: the test points and the gauges of a system (Lesson 7.1); the relief valve setting (Lesson 8.2); the overrunning load and the counterbalance valve (Lesson 8.3); a spool leaks, and a valve with a seat does not (Lesson 10.4); the pressure rating of a hose (Lesson 12.3); and the revised design of the arm (Lesson 18.2).

## Operate the arm with a load

The animation shows the arm with the boom extended and a crate at its tip, and the circuit of the revised design. The line to the cap end of the lift cylinder now contains a counterbalance valve with a check valve in parallel.

<iframe class="interactive" src="interactive/arm-circuit.html" title="The arm with a load, hold, lower and failures: a lift lever with Raise, Hold and Lower, a selection between an installed and a removed counterbalance valve, and two failures, a burst hose and a stopped pump. Left: the arm from the side with the boom extended and a crate at its tip. Right: the circuit with a pressure-compensated pump, a relief valve, a pressure gauge, three directional control valves and the lift cylinder with a counterbalance valve and a check valve. A table states the motion of the boom, the pressure at the cap end, the condition of the counterbalance valve, the pilot pressure, the condition of the hose and the condition of the pump"></iframe>

[Open the animation in a new tab](interactive/arm-circuit.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the counterbalance valve installed, select **Raise**, **Hold** and **Lower**. For each, record the motion of the boom, the condition of the valve and the pressure in the hose between the DCV and the cylinder.
3. During **Lower**, read the pilot pressure that opens the valve. Compare it with the pressure at the cap end.
4. Select **Hold**, and then **Burst the hose**. Observe the boom. Then select **Lower**.
5. Select **Reset**, and then **Stop the pump**. Select **Lower**, and read the message.
6. Select **Reset**, and select **Removed** for the counterbalance valve. Select **Hold** and observe the boom for some seconds. Then select **Lower**.
7. Raise the boom again. Select **Hold**, and then **Burst the hose**.

## Three demands on the lift function

The lift cylinder carries a load that acts in the direction of the descent at every moment. Three demands follow.

- Hold: with the lever released, the boom must not drift. The spool of a DCV has a clearance and leaks, so it cannot hold a load for a long time (Lesson 10.4). A valve with a seat is required.
- Lower under control: during the descent, the load is overrunning. Without a resistance at the outlet of the cylinder, the boom descends faster than the pump supplies oil (Lesson 8.3).
- Remain safe after a failure: if a hose bursts or the pump stops, the boom must remain where it is.

One component satisfies all three: a **counterbalance valve** with a check valve in parallel, in the line to the cap end (Lesson 8.3).

- Raise: the oil passes through the check valve to the cylinder.
- Hold: both valves are closed on their seats and enclose the oil under the piston.
- Lower: the pressure at the rod end, through a pilot line, opens the counterbalance valve. The oil leaves the cap end against a resistance, and the descent follows the flow rate of the pump.

## The valve is mounted on the cylinder

Step 7 of the animation shows the reason for the location of the valve. A DCV is at the other end of a hose. If the hose bursts, the oil under the piston has an open path to the outside, and no position of the DCV can hold the load.

The counterbalance valve is therefore mounted directly on the port of the cylinder, or it is built into the cylinder. No hose is between the valve and the piston. The enclosed oil is in steel only. After a failure of the hose, the load remains, and with pilot pressure it can still be lowered to the ground.

The same rule applies to every valve that holds a load over a person: the valve is at the actuator, not at the control valve.

## The setting and the pilot pressure

The setting of a counterbalance valve is above the largest pressure that the load produces, with the guide of Lesson 8.3:

\[
p_\text{setting} \approx 1.3 \times p_\text{load}
\]

For the arm, the largest load pressure at the cap end is 765 psi (5.5 MPa), so the setting is approximately 1,000 psi (7.2 MPa).

The pilot pressure acts on a larger area than the load pressure. The ratio of the two areas is the **pilot ratio** \( R \) of the valve. A usual value is 3 to 1. The valve opens when the load pressure and the pilot pressure together overcome the spring:

\[
p_\text{load} + R \times p_\text{pilot} = p_\text{setting} \qquad \text{so} \qquad p_\text{pilot} = \frac{p_\text{setting} - p_\text{load}}{R}
\]

With a heavy load, a small pilot pressure opens the valve. With no load, the pump must supply the whole setting divided by the pilot ratio. The pump setting must be above this value. A valve with a high pilot ratio requires little pressure and wastes little power, and it is more likely to make the descent unsteady. A valve with a low pilot ratio gives a steady descent and requires more pressure.

The counterbalance valve is also a relief valve for the enclosed oil. If an outside force on the boom increases the pressure under the piston above the setting, the valve opens and limits it.

## The other two actuators

The same three questions are asked for each actuator.

- The extension cylinder: with the boom raised, a part of the weight pushes the inner tube back. A pilot-operated check valve at the cap end of this cylinder holds it (Lesson 10.4). When the boom points down, the load pulls the tube out, and the load is overrunning during the extension. A designer who expects this position selects a counterbalance valve.
- The rotator motor: its load does not act in one direction, and a small drift of the gripper is not dangerous. The DCV with a closed center is sufficient. A crate that swings can increase the pressure at the motor, so the motor lines often receive small relief valves.

## What happens if: the failures of the circuit

A designer lists each component, asks how it can fail, and states the effect and the measure. For a simple machine, a table is sufficient.

<p class="table-caption">Table 18.3-1. Failures of the arm circuit, their effects and the measures of the design.</p>

| Failure | Effect without a measure | Measure |
| --- | --- | --- |
| A hose to the lift cylinder bursts | The boom falls | A counterbalance valve on the cylinder |
| The drive or the pump stops | The boom drifts or falls | A counterbalance valve. A procedure to lower the load without the pump |
| The supply to the solenoids is lost | A valve remains in its last position | DCVs with spring centering and a closed center |
| The operator releases the lever | The motion continues | Levers and DCVs that return to the center position |
| The control of the pump fails | The pressure increases without a limit | A relief valve above the pump setting |
| The crate is heavier than specified | The boom cannot be raised, or the structure is overloaded | The pump setting limits the force. A label states the largest load |
| The oil level is low | The pump takes air and is damaged | A level indicator, and a check before each shift |
| The oil is cold | Slow motion, and cavitation at the pump inlet | A warm-up procedure, and an inlet line of the correct size |
| The filter is blocked | The bypass valve opens, and particles reach the valves | A filter indicator, and a service interval |
| A person is in the range of the arm | An injury | Guards, a marked area and an emergency stop |

Not every measure is hydraulic. A label, a procedure and a guard are parts of the design.

## The heat of the cycle

Lesson 18.2 showed that the actuators use a small part of the energy from the pump. The remainder becomes heat in the oil. The mean power of this heat is the energy that is lost in one cycle, divided by the cycle time:

\[
P_\text{heat, mean} = \frac{E_\text{pump} - E_\text{actuators}}{t_\text{cycle}}
\]

For the revised design, the pump delivers 180,200 in lb (19,860 J) in one cycle, and the actuators use 26,900 in lb (3,030 J). The mean power of the heat is approximately 0.9 hp (650 W) during continuous operation. The losses inside the pump add to it.

This heat must leave the system at the same rate, or the temperature of the oil increases until it does. A small reservoir releases little heat through its walls. The designer compares the heat of the cycle with the heat that the reservoir can release at an acceptable oil temperature, and adds a cooler if the reservoir is not sufficient.

## The checks of a design

Before the parts are ordered, the designer checks the design against a list.

<p class="table-caption">Table 18.3-2. A check list for a hydraulic design.</p>

| Check | Question |
| --- | --- |
| Pressure rating | Is the rated pressure of every component, hose and fitting at or above the relief valve setting? |
| Flow rating | Can every valve, filter and coupling pass the largest flow rate of its line, also the larger return flow of a cylinder? |
| Forces | Does each actuator supply its largest force with the factor, at the pressure that is available at its port? |
| Rods | Is each rod safe against buckling at the largest pushing force and the full stroke (Lesson 10.3)? |
| Velocities | Are the velocities in the pressure lines, the return lines and the inlet line within the guidelines (Lesson 12.3)? |
| Holding | Is each load that can fall held by a valve with a seat at the actuator? |
| Protection | Is every volume that can be enclosed protected against a pressure above its rating? |
| Heat | Can the system release the mean heat of the cycle at an acceptable oil temperature? |
| Cleanliness | Does the filter give the cleanliness that the most sensitive component requires (Lesson 6.2)? |
| Service | Are there test points for a pressure gauge at the pump and at each actuator (Lesson 7.1)? Can a component be replaced without draining the reservoir? |
| Failures | Has each failure of Table 18.3-1 a measure? |

The result of a design is a set of documents: the circuit diagram with standard symbols, a list of the components with their sizes and ratings, a list of the settings of all adjustable valves, and the procedures for operation and service. A technician who has never seen the machine must be able to test it with these documents.

<p class="table-caption">Table 18.3-3. The list of settings of the arm.</p>

| Component | Setting, US customary | Setting, SI |
| --- | --- | --- |
| Pump, pressure setting | 1,200 psi | 8.5 MPa |
| Relief valve | 1,380 psi | 9.8 MPa |
| Counterbalance valve at the lift cylinder | 1,000 psi, pilot ratio 3 to 1 | 7.2 MPa, pilot ratio 3 to 1 |
| DCV of the lift cylinder, largest flow rate | 2.3 gpm | 8.4 L/min |
| DCV of the extension cylinder, largest flow rate | 2.4 gpm | 8.7 L/min |
| DCV of the rotator motor, largest flow rate | 0.3 gpm | 1.2 L/min |

!!! warning "Safety: enclosed oil remains under pressure"
    The oil between a counterbalance valve and its cylinder is at the pressure of the load, also when the drive is stopped and the gauge at the pump reads zero. Lower the load to the ground, or support it mechanically, before a fitting at the cylinder is opened. Do not reduce the setting of a counterbalance valve to lower a load faster.

## Worked example: the counterbalance valve and the heat

=== "US customary"

    Given: the largest pressure at the cap end of the lift cylinder is 765 psi. With the empty boom retracted and raised, it is 155 psi. The counterbalance valve has a pilot ratio of 3 to 1. In one cycle of 26 s, the pump delivers 180,200 in lb, and the actuators use 26,900 in lb.

    Find: (a) the setting of the counterbalance valve, (b) the pilot pressure to lower the largest load and the empty boom, and (c) the mean power of the heat.

    Step 1: Setting.

    \[
    p_\text{setting} = 1.3 \times 765\ \text{psi} = 995\ \text{psi}
    \]

    A setting of 1,000 psi is selected.

    Step 2: Pilot pressure with the largest load.

    \[
    p_\text{pilot} = \frac{1{,}000\ \text{psi} - 765\ \text{psi}}{3} = 78\ \text{psi}
    \]

    Step 3: Pilot pressure with the empty boom.

    \[
    p_\text{pilot} = \frac{1{,}000\ \text{psi} - 155\ \text{psi}}{3} = 282\ \text{psi}
    \]

    Step 4: Mean power of the heat.

    \[
    P_\text{heat, mean} = \frac{180{,}200\ \text{in} \cdot \text{lb} - 26{,}900\ \text{in} \cdot \text{lb}}{26\ \text{s}} = 5{,}900\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 0.9\ \text{hp}
    \]

    The counterbalance valve is set to 1,000 psi. The pump must supply 78 psi at the rod end to lower the largest load and 282 psi to lower the empty boom. Both values are far below the pump setting of 1,200 psi. The cycle converts 0.9 hp into heat on average.

=== "SI (metric)"

    Given: the largest pressure at the cap end of the lift cylinder is 5.5 MPa. With the empty boom retracted and raised, it is 1.1 MPa. The counterbalance valve has a pilot ratio of 3 to 1. In one cycle of 26 s, the pump delivers 19,860 J, and the actuators use 3,030 J.

    Find: (a) the setting of the counterbalance valve, (b) the pilot pressure to lower the largest load and the empty boom, and (c) the mean power of the heat.

    Step 1: Setting.

    \[
    p_\text{setting} = 1.3 \times 5.5\ \text{MPa} = 7.15\ \text{MPa}
    \]

    A setting of 7.2 MPa is selected.

    Step 2: Pilot pressure with the largest load.

    \[
    p_\text{pilot} = \frac{7.2\ \text{MPa} - 5.5\ \text{MPa}}{3} = 0.57\ \text{MPa}
    \]

    Step 3: Pilot pressure with the empty boom.

    \[
    p_\text{pilot} = \frac{7.2\ \text{MPa} - 1.1\ \text{MPa}}{3} = 2.03\ \text{MPa}
    \]

    Step 4: Mean power of the heat.

    \[
    P_\text{heat, mean} = \frac{19{,}860\ \text{J} - 3{,}030\ \text{J}}{26\ \text{s}} = 647\ \text{W}
    \]

    The counterbalance valve is set to 7.2 MPa. The pump must supply 0.57 MPa at the rod end to lower the largest load and 2.03 MPa to lower the empty boom. Both values are far below the pump setting of 8.5 MPa. The cycle converts approximately 650 W into heat on average.

The pilot pressures are for the moment at which the valve begins to open. During the descent, the valve requires somewhat more, and the rod end acts on the smaller rod-end area, so the real pressures differ. The data sheet of the valve gives the exact behavior.

## Back to the arm

The question was what the circuit must do when a part of it fails, and how a designer checks a design before the machine is built.

The circuit must hold every load that can fall, with a valve that has a seat and is mounted on the actuator. For the lift cylinder, a counterbalance valve holds the boom without drift, lowers it at the flow rate of the pump, and holds it after a burst hose or a stopped pump. The designer asks the same question for each component, lists the failures with their measures, and compares the heat of the cycle with the heat that the system can release.

The designer then checks the design against a list: ratings, forces, rods, velocities, holding, protection, heat, cleanliness, service and failures. The design is complete when the circuit diagram, the list of components, the list of settings and the procedures describe a machine that another person can build, test and service.

## Check your understanding

Check your understanding 1: A closed center
{ .q-title }

A student states that a DCV with a closed center holds the boom, so a counterbalance valve is not required. Give two reasons against this statement.

??? question answer "Answer"
    The spool of a DCV has a clearance and leaks, so the boom drifts. The DCV is at the other end of a hose: if the hose bursts, the DCV cannot hold the load. In addition, the DCV does not control the descent of an overrunning load.

Check your understanding 2: The location
{ .q-title }

A mechanic moves a counterbalance valve from the cylinder to the valve block near the pump, because it is easier to reach there. State the consequence.

??? question answer "Answer"
    The hose between the valve and the cylinder now contains the enclosed oil under the load. If this hose bursts, the load falls. The valve still holds against drift and controls the descent, but it no longer protects against the failure of the hose.

Check your understanding 3: A stopped pump
{ .q-title }

The pump stops with the crate above the platform. The boom has a counterbalance valve. State whether the boom falls and whether the operator can lower it with the lever.

??? question answer "Answer"
    The boom does not fall, because the valve encloses the oil without pressure from the pump. The operator cannot lower it with the lever, because the rod end has no pressure and the pilot line cannot open the valve. The manual of the machine describes a procedure for this case.

Check your understanding 4: A pressure rating
{ .q-title }

A design has a pump setting of 1,200 psi (8.5 MPa) and a relief valve setting of 1,380 psi (9.8 MPa). A hose with a working pressure of 1,250 psi (8.7 MPa) is available. State whether it is acceptable.

??? question answer "Answer"
    No. Every component must be rated at or above the relief valve setting, because the pressure can reach this value when the control of the pump fails. The working pressure of the hose is below it.

## What to remember

- A lift function has three demands: hold without drift, lower under control, and remain safe after a failure.
- A counterbalance valve with a check valve in parallel satisfies all three. It is mounted on the cylinder, with no hose between the valve and the piston.
- The setting is approximately 1.3 times the largest load pressure. The pilot pressure that opens the valve is \( (p_\text{setting} - p_\text{load}) / R \).
- With a stopped pump, a counterbalance valve holds the load, and the lever cannot lower it.
- A designer lists each failure with its effect and a measure. Not every measure is hydraulic.
- The mean heat of a cycle is the lost energy of one cycle divided by the cycle time.
- Every component is rated at or above the relief valve setting.
- A design is complete with its documents: the circuit diagram, the list of components, the list of settings and the procedures.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Why is a counterbalance valve mounted directly on the cylinder?**

- It is easier to adjust there
- A burst hose then cannot release the load
- The oil is cooler at the cylinder

No hose is between the valve and the piston.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. Which part of the counterbalance valve passes the oil while the boom rises?**

- The check valve in parallel
- The pilot line
- The spring

The check valve gives a free path toward the cylinder.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. The largest load pressure is 1,000 psi (7 MPa). Which setting of the counterbalance valve follows from the guide?**

- 700 psi (4.9 MPa)
- 1,000 psi (7 MPa)
- 1,300 psi (9.1 MPa)

The guide is 1.3 times the largest load pressure.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A counterbalance valve is set to 1,500 psi (10.5 MPa) and has a pilot ratio of 3 to 1. The load pressure is 900 psi (6 MPa). Which pilot pressure opens it?**

- 600 psi (4.5 MPa)
- 200 psi (1.5 MPa)
- 500 psi (3.5 MPa)

The difference between the setting and the load pressure is divided by the pilot ratio.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. To which pressure must every hose and component be rated?**

- The relief valve setting, or above
- The largest pressure of the load
- The pressure setting of the pump

The pressure can reach the relief valve setting when the control of the pump fails.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**6. A cycle of 20 s loses 60,000 in lb (8,000 J) as heat. What is the mean power of the heat?**

- 60,000 in lb/s (8,000 W)
- 1,200,000 in lb/s (160,000 W)
- 3,000 in lb/s (400 W)

The lost energy is divided by the cycle time.
{: .why }
</div>

## Practice questions

Practice 1: A setting and two pilot pressures
{ .q-title }

=== "US customary"

    The load pressure at a lift cylinder is between 300 psi and 1,200 psi. The counterbalance valve has a pilot ratio of 4 to 1. Calculate the setting from the guide, and the pilot pressure for the largest and for the smallest load.

    ??? question answer "Answer"
        \( p_\text{setting} = 1.3 \times 1{,}200 = 1{,}560 \) psi. With the largest load: \( (1{,}560 - 1{,}200) / 4 = 90 \) psi. With the smallest load: \( (1{,}560 - 300) / 4 = 315 \) psi.

=== "SI (metric)"

    The load pressure at a lift cylinder is between 2 MPa and 8 MPa. The counterbalance valve has a pilot ratio of 4 to 1. Calculate the setting from the guide, and the pilot pressure for the largest and for the smallest load.

    ??? question answer "Answer"
        \( p_\text{setting} = 1.3 \times 8 = 10.4 \) MPa. With the largest load: \( (10.4 - 8) / 4 = 0.6 \) MPa. With the smallest load: \( (10.4 - 2) / 4 = 2.1 \) MPa.

Practice 2: The mean heat
{ .q-title }

=== "US customary"

    In a cycle of 40 s, a pump delivers 400,000 in lb, and the actuators use 120,000 in lb. Calculate the mean power of the heat.

    ??? question answer "Answer"
        \( (400{,}000 - 120{,}000) / 40 = 7{,}000 \) in lb/s, which is \( 7{,}000 / 6{,}600 = 1.1 \) hp.

=== "SI (metric)"

    In a cycle of 40 s, a pump delivers 45,000 J, and the actuators use 13,000 J. Calculate the mean power of the heat.

    ??? question answer "Answer"
        \( (45{,}000 - 13{,}000) / 40 = 800 \) W.

Practice 3: The ratings
{ .q-title }

=== "US customary"

    A design has a pump setting of 2,000 psi and a relief valve setting 15% above it. Three hoses are available, with working pressures of 2,000 psi, 2,250 psi and 3,000 psi. State which are acceptable.

    ??? question answer "Answer"
        The relief valve setting is \( 1.15 \times 2{,}000 = 2{,}300 \) psi. Only the hose with 3,000 psi is acceptable.

=== "SI (metric)"

    A design has a pump setting of 14 MPa and a relief valve setting 15% above it. Three hoses are available, with working pressures of 14 MPa, 16 MPa and 21 MPa. State which are acceptable.

    ??? question answer "Answer"
        The relief valve setting is \( 1.15 \times 14 = 16.1 \) MPa. Only the hose with 21 MPa is acceptable.

Practice 4: The empty boom
{ .q-title }

A counterbalance valve is set for the largest load. An operator observes that the empty boom descends in small jerks. Explain with the equation for the pilot pressure.

??? question answer "Answer"
    With a small load pressure, the pilot pressure that opens the valve is large. The valve opens, the boom moves, the pressure at the rod end falls, and the valve closes again. A valve with a lower pilot ratio, or a restriction in the line, gives a steadier descent. The setting must not be reduced below 1.3 times the largest load pressure.

Practice 5: One failure
{ .q-title }

Select one failure of Table 18.3-1 that has a measure which is not hydraulic. Explain why a hydraulic measure alone is not sufficient.

??? question answer "Answer"
    One example is the crate that is heavier than specified. The pump setting limits the force of the lift cylinder, but the structure of the arm, the column and its base can be overloaded by a crate that the cylinder can still raise with the boom retracted. A label with the largest load, and the training of the operator, are required.

Practice 6: The documents
{ .q-title }

A technician receives a machine with a correct circuit diagram and no list of settings. State what the technician cannot do.

??? question answer "Answer"
    The technician cannot check or restore the settings of the pump, the relief valve and the counterbalance valve. After the replacement of a valve, the new valve cannot be set. A wrong setting of the counterbalance valve can release the load.

## Challenge problem

A manufacturer adds a second function to the arm: the column can tilt forward by 15 degrees, with a tilt cylinder at its base. In the tilted position, the weight of the whole arm pulls on this cylinder, and the load pressure at its rod end is up to 1,800 psi (12.5 MPa). The pump setting is 1,200 psi (8.5 MPa), and the relief valve setting is 1,380 psi (9.8 MPa). Prepare the design decisions for this cylinder: the three demands and the valve that satisfies them, its location, its setting and its pilot pressure with a pilot ratio of 3 to 1. State the problem with the present pump setting and the present ratings, and two ways to solve it. Add the rows for this cylinder to the table of failures.

??? question "What a good answer includes"
    - The load pulls the cylinder in one direction, so the three demands apply: hold, extend or retract under control against an overrunning load, and remain safe after a failure. A counterbalance valve with a check valve in parallel, at the rod end port, mounted on the cylinder.
    - The setting: \( 1.3 \times 1{,}800 = 2{,}340 \) psi (\( 1.3 \times 12.5 = 16.3 \) MPa).
    - The pilot pressure with the largest load: \( (2{,}340 - 1{,}800) / 3 = 180 \) psi (\( (16.3 - 12.5) / 3 = 1.3 \) MPa). With no load: \( 2{,}340 / 3 = 780 \) psi (5.4 MPa), which the pump can supply.
    - The problem: the load pressure of 1,800 psi (12.5 MPa) and the valve setting are above the pump setting and above the relief valve setting. The pump cannot return the column from the tilted position against this load, and the cylinder, the valve and the fittings between them must be rated for at least the setting of the counterbalance valve, not for the relief valve setting of the system.
    - Two ways: a tilt cylinder with a larger area, or attached at a longer distance from the pivot, so that the load pressure is below approximately 800 psi (5.5 MPa); or a higher pump setting and relief valve setting, with a new check of every rating and a larger loss in the other functions.
    - Rows for the table: a hose to the tilt cylinder bursts (the column tilts forward and falls; counterbalance valve on the cylinder); the drive stops in the tilted position (the column remains; a procedure to return it); the column tilts with the boom extended (the machine can turn over; a limit for the reach in the tilted position, by a label or by a sensor).


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[DCV]: directional control valve
