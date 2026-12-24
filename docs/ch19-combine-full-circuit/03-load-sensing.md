# Lesson 19.3 Load Sensing: A Pump That Follows the Load

<p class="lesson-path">Chapter 19. The Combine: Reading a Full Circuit | Lesson 19.3 of 3</p>

During the harvest, the header of a combine follows the ground. Its lift cylinder receives small corrections all day: a little oil, often, at a pressure that changes with the position of the header. In the circuit of Lesson 19.1, a fixed displacement pump delivers its whole flow rate during each of these corrections. Most of this oil returns to the reservoir without work, and its power becomes heat. The engine supplies this power, and the cooler must remove it.

The question for this lesson: how can a pump deliver only the flow rate and only the pressure that the function requires at this moment?

After this lesson, you will be able to:

- Calculate the power of the pump, the power to the load and the heat for a valve that is partly open.
- Describe the standby condition of a fixed displacement pump, a pressure-compensated pump and a load-sensing pump.
- Explain the function of the load-sensing line and of the margin.
- Compare the three supplies by pressure, flow rate and heat, for a slow and a fast motion.
- Explain how one load-sensing pump supplies several functions with different loads.
- Name the faults that follow from a fault of the load-sensing line.

The lesson builds on earlier lessons: the variable displacement pump and the pressure-compensated pump (Lesson 5.3); hydraulic power, \( P = p \times Q \) (Lesson 5.4); the open, tandem and closed centers (Lesson 9.3); the compensator, which holds a pressure difference constant (Lesson 11.2); the pilot line (Lesson 19.2); and the circuits of the combine (Lesson 19.1).

## Raise the header with three supplies

The animation shows the combine and the header lift with one of three supplies. The bar divides the power of the pump into the power to the header and the heat. The machine and the circuit move together.

<iframe class="interactive" src="interactive/load-sensing.html" title="Three supplies for the header lift: a selection of a fixed displacement pump with an open-center valve, a pressure-compensated pump or a load-sensing pump, each with a closed-center valve; a header lever with Raise, Hold and Lower; a slider for the opening of the valve and a slider for the pressure of the load. Left: a combine from the side with a header that rises and lowers. Middle: the circuit with pump 1, the relief valve, the header valve, the header lift cylinder and, for the load-sensing pump, a dashed load-sensing line from the valve to the control of the pump. Right: a bar that divides the power of the pump into the power to the header and the heat. Tiles state the pressure and the flow rate of the pump and the two powers"></iframe>

[Open the animation in a new tab](interactive/load-sensing.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Fixed** and leave the lever at **Hold**. Record the pressure, the flow rate and the power of the pump. Repeat for **Pressure-compensated** and **Load-sensing**.
3. Select **Fixed**, set the valve opening to 25% and select **Raise**. Record the power to the header and the heat. Select **Lower** when the header is at the top.
4. Repeat step 3 for the other two pumps. For each, state where the heat is produced.
5. Set the valve opening to 100% and repeat steps 3 and 4. State which supply now has the least heat.
6. Select **Load-sensing** and **Raise**. Change the pressure of the load, and observe the pressure at the pump.
7. For each pump, hold the lever at **Raise** until the header is at the top. Record the power that becomes heat.

## The cost of a flow rate that is not required

Hydraulic power is pressure multiplied by flow rate. In a chart of pressure against flow rate, a power is therefore the area of a rectangle.

A fixed displacement pump delivers its whole flow rate at all times. When a valve sends only a part of it to the cylinder, the pump still operates at the pressure of the load, because the oil has one supply line. The remainder of the flow rate returns to the reservoir through the valve. It leaves the pump at the pressure of the load and arrives at the reservoir with no pressure, and it has moved nothing. Its power is heat.

![Three charts of pressure against flow rate for a valve that is one quarter open. A green rectangle shows the power to the load. A red area shows the heat. With the fixed pump and the open center, the red area is three times the green area. With the pressure-compensated pump, the red area lies above the green area, up to the pressure setting. With the load-sensing pump, the red area is a thin band above the green area.](assets/power-areas.svg)
<figcaption>Figure 19.3-1. The power of the pump as an area, for a valve that is one quarter open. Green: power to the load. Red: heat. Simplified.</figcaption>

The first chart of Figure 19.3-1 shows the result for a valve that is one quarter open. The cylinder uses one quarter of the area. Three quarters are heat.

With the lever at Hold, the open center unloads the pump (Lesson 9.3). The pump delivers its whole flow rate at a low pressure, and the heat is small. With the valve fully open, the cylinder receives the whole flow rate, and the heat is small also. The fixed displacement pump is wasteful between these two conditions: during slow motions and fine corrections. A header that follows the ground operates in this range for the whole day.

## The pressure-compensated pump: the flow rate follows

A pressure-compensated pump holds its pressure setting and delivers only the flow rate that the circuit accepts (Lesson 5.3). Its valves have closed centers. With all valves closed, the pump reduces its displacement to almost zero and holds its setting. This is its **standby** condition: a high pressure and almost no flow rate.

When a valve opens one quarter, the pump delivers one quarter of its largest flow rate. No oil returns to the reservoir without work. The second chart of Figure 19.3-1 shows what remains. The pump holds its setting, which is above the largest load of the machine. The present load requires less. The valve reduces the pressure of the pump to the pressure of the load, and this difference, multiplied by the flow rate, is heat.

The pressure-compensated pump removes the loss of the flow rate. It keeps a loss of pressure, and this loss is large when the load is light.

## The load-sensing pump: the pressure follows also

A **load-sensing pump** is a variable displacement pump with a control that receives a second pressure: the pressure of the load. A pilot line, the **load-sensing line**, carries this pressure from the valve to the control of the pump.

![A functional sketch of a load-sensing control. A small spool lies in a housing. The pump pressure acts on its left end. The load-sensing pressure and a spring act on its right end. At balance, the pump pressure equals the load-sensing pressure plus the margin of the spring.](assets/ls-control.svg)
<figcaption>Figure 19.3-2. The balance at the spool of a load-sensing control. Functional sketch, simplified.</figcaption>

The control contains a small spool (Figure 19.3-2). The pressure of the pump acts on one end. The pressure of the load-sensing line and a spring act on the other end. The spool is at rest when

\[
p_\text{pump} = p_\text{LS} + p_\text{margin}
\]

The **margin** is the pressure that corresponds to the spring. It is set at the pump. A common value is approximately 200 to 400 psi (1.5 to 3 MPa). If the pump pressure is above this balance, the spool reduces the displacement of the pump. If it is below, the spool increases the displacement.

The margin is the pressure difference across the opening of the valve. A constant pressure difference across an opening gives a constant flow rate (Lesson 11.2). The pump therefore delivers the flow rate that corresponds to the opening of the valve, at the pressure of the load plus the margin. The third chart of Figure 19.3-1 shows the result: the heat is a thin band with the height of the margin.

The valve of a load-sensing circuit has a closed center and an additional port for the load-sensing line. When its spool is shifted, the valve connects this port to the line of the actuator. In the center position, it connects the port to the reservoir. The pump then holds only the margin, with almost no flow rate. The standby condition of a load-sensing pump is a low pressure and almost no flow rate.

The control has a second function. If the pressure reaches a set limit, the pump reduces its displacement as a pressure-compensated pump does. A cylinder at the end of its stroke therefore does not open the relief valve. The relief valve remains in the circuit as a protection against pressure peaks.

<p class="table-caption">Table 19.3-1. Three supplies for the same valve and cylinder.</p>

| | Fixed pump, open center | Pressure-compensated pump | Load-sensing pump |
| --- | --- | --- | --- |
| Center of the valve | Open or tandem | Closed | Closed, with a load-sensing port |
| Flow rate of the pump | Always the full flow rate | The required flow rate | The required flow rate |
| Pressure of the pump during a motion | The pressure of the load | The pressure setting | The pressure of the load plus the margin |
| Standby | Full flow rate at a low pressure | Almost no flow rate at the setting | Almost no flow rate at the margin |
| Source of the heat | The flow rate that the actuator does not receive | The pressure above the load | The margin |
| Cylinder at the end of its stroke | The relief valve opens | The pump holds its setting | The pump holds its limit |
| Cost and complexity | Lowest | Higher | Highest |

## Several functions on one pump

A combine has many valves on one load-sensing pump. Each valve section has a load-sensing port. The pump has one control. A chain of small **shuttle valves** connects the two. A shuttle valve has two inlets and one outlet, and a ball between two seats. The higher of the two inlet pressures moves the ball and reaches the outlet. The chain therefore sends the highest load pressure of all active functions to the pump.

The pump then operates at the highest load plus the margin. This is correct for the function with the highest load. A function with a lower load receives a pressure that is too high. A compensator in its valve section reduces it (Lesson 11.2), so that the flow rate of this function still corresponds to its lever. The pressure that the compensator removes is heat.

Two consequences follow for the operator and for the technician.

- The functions do not disturb each other. In the series circuit of Lesson 19.1, the header valve had priority, and the reel waited. With a load-sensing pump and compensators, each function receives the flow rate of its lever, as long as the sum does not exceed the largest flow rate of the pump.
- A light function that operates together with a heavy function is inefficient. When the reel lift at 600 psi (4 MPa) operates together with the header lift at 1,400 psi (9.5 MPa), the pump supplies 1,700 psi (11.5 MPa) to both, and the reel lift uses approximately one third of it.

## Worked example: a slow rise with three supplies

=== "US customary"

    Given: the header lift requires 1,400 psi. The operator opens the valve so that 3 gpm flows to the cylinder. The largest flow rate of the pump is 12 gpm. Fixed pump: the loss across the valve is 100 psi. Pressure-compensated pump: a setting of 2,300 psi. Load-sensing pump: a margin of 300 psi.

    Find: the power to the header, and the power of the pump and the heat for each supply.

    Step 1: Flow rates.

    \[
    3\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 11.55\ \frac{\text{in}^3}{\text{s}} \qquad 12\ \frac{\text{gal}}{\text{min}} = 46.2\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 2: Power to the header.

    \[
    P = 1{,}400\ \frac{\text{lb}}{\text{in}^2} \times 11.55\ \frac{\text{in}^3}{\text{s}} = 16{,}170\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 2.45\ \text{hp}
    \]

    Step 3: Fixed pump. The pump delivers 46.2 in³/s at \( 1{,}400 + 100 = 1{,}500 \) psi.

    \[
    P = 1{,}500\ \frac{\text{lb}}{\text{in}^2} \times 46.2\ \frac{\text{in}^3}{\text{s}} = 69{,}300\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 10.50\ \text{hp} \qquad \text{heat} = 10.50 - 2.45 = 8.05\ \text{hp}
    \]

    Step 4: Pressure-compensated pump. The pump delivers 11.55 in³/s at 2,300 psi.

    \[
    P = 2{,}300\ \frac{\text{lb}}{\text{in}^2} \times 11.55\ \frac{\text{in}^3}{\text{s}} = 26{,}565\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 4.03\ \text{hp} \qquad \text{heat} = 4.03 - 2.45 = 1.58\ \text{hp}
    \]

    Step 5: Load-sensing pump. The pump delivers 11.55 in³/s at \( 1{,}400 + 300 = 1{,}700 \) psi.

    \[
    P = 1{,}700\ \frac{\text{lb}}{\text{in}^2} \times 11.55\ \frac{\text{in}^3}{\text{s}} = 19{,}635\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 2.98\ \text{hp} \qquad \text{heat} = 2.98 - 2.45 = 0.53\ \text{hp}
    \]

    The header receives 2.45 hp in each case. The fixed pump requires 10.50 hp for it, the pressure-compensated pump 4.03 hp and the load-sensing pump 2.98 hp. The parts of the pump power that reach the header are 23%, 61% and 82%.

=== "SI (metric)"

    Given: the header lift requires 9.5 MPa. The operator opens the valve so that 11.25 L/min flows to the cylinder. The largest flow rate of the pump is 45 L/min. Fixed pump: the loss across the valve is 0.7 MPa. Pressure-compensated pump: a setting of 16 MPa. Load-sensing pump: a margin of 2 MPa.

    Find: the power to the header, and the power of the pump and the heat for each supply.

    Step 1: Flow rates.

    \[
    11.25\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.0001875\ \frac{\text{m}^3}{\text{s}} \qquad 45\ \frac{\text{L}}{\text{min}} = 0.00075\ \frac{\text{m}^3}{\text{s}}
    \]

    Step 2: Power to the header.

    \[
    P = 9{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.0001875\ \frac{\text{m}^3}{\text{s}} = 1{,}781\ \text{W}
    \]

    Step 3: Fixed pump. The pump delivers 0.00075 m³/s at \( 9.5 + 0.7 = 10.2 \) MPa.

    \[
    P = 10{,}200{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.00075\ \frac{\text{m}^3}{\text{s}} = 7{,}650\ \text{W} \qquad \text{heat} = 7{,}650 - 1{,}781 = 5{,}869\ \text{W}
    \]

    Step 4: Pressure-compensated pump. The pump delivers 0.0001875 m³/s at 16 MPa.

    \[
    P = 16{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.0001875\ \frac{\text{m}^3}{\text{s}} = 3{,}000\ \text{W} \qquad \text{heat} = 3{,}000 - 1{,}781 = 1{,}219\ \text{W}
    \]

    Step 5: Load-sensing pump. The pump delivers 0.0001875 m³/s at \( 9.5 + 2 = 11.5 \) MPa.

    \[
    P = 11{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.0001875\ \frac{\text{m}^3}{\text{s}} = 2{,}156\ \text{W} \qquad \text{heat} = 2{,}156 - 1{,}781 = 375\ \text{W}
    \]

    The header receives 1.78 kW in each case. The fixed pump requires 7.65 kW for it, the pressure-compensated pump 3.00 kW and the load-sensing pump 2.16 kW. The parts of the pump power that reach the header are 23%, 59% and 83%.

The result depends on the opening of the valve. Table 19.3-2 gives the heat for three conditions, with the values of the animation.

<p class="table-caption">Table 19.3-2. Heat of the three supplies in three conditions of the example.</p>

| Condition | Fixed pump, open center | Pressure-compensated pump | Load-sensing pump |
| --- | --- | --- | --- |
| Lever at Hold | 0.4 hp (0.3 kW) | Almost zero, at a high pressure | Almost zero, at a low pressure |
| Valve one quarter open | 8.1 hp (5.9 kW) | 1.6 hp (1.2 kW) | 0.5 hp (0.4 kW) |
| Valve fully open | 0.7 hp (0.5 kW) | 6.3 hp (4.9 kW) | 2.1 hp (1.5 kW) |

The example uses ideal pumps. A real variable displacement pump has leakage in its standby condition, and this leakage increases with the pressure. A pressure-compensated pump in standby therefore produces more heat than a load-sensing pump in standby.

With the valve fully open, the fixed pump has the least heat. A machine whose actuators use the whole flow rate of the pump during most of the time, such as the log splitter of Chapter 5, has no use for a load-sensing pump. A machine with many functions that operate with small and changing flow rates has.

## Back to the combine

The question was how a pump can deliver only the flow rate and only the pressure that the function requires at this moment.

A load-sensing pump receives the pressure of the load through a pilot line. Its control holds the pump pressure at the pressure of the load plus a margin. The margin is the pressure difference across the opening of the valve, so the flow rate corresponds to the opening. With all valves closed, the pump holds only the margin, with almost no flow rate. For the header that follows the ground, the heat of a correction decreases from approximately three quarters of the pump power to less than one fifth.

The load-sensing line is a new item for the technician. It is a pilot line, so it is drawn with dashes, and its fault affects every function of the pump.

<p class="table-caption">Table 19.3-3. Faults of a load-sensing circuit, and their causes.</p>

| Observation | Probable cause |
| --- | --- |
| All functions are slow and weak. The pump pressure remains near the margin | The load-sensing line is blocked or leaks, or a shuttle valve does not close. The pump does not receive the pressure of the load |
| All functions are slow, also with a light load | The margin is set too low |
| The pump pressure is high with all levers at Hold, and the oil is hot | The load-sensing line is not relieved to the reservoir in the center position. The pump receives a pressure and remains at a high pressure |
| One function is slow. The others are normal | A fault of that valve section or of its actuator. Use the method of Lesson 19.2 |

A pressure gauge at the pump and a second gauge at the load-sensing line show the margin directly. The difference between the two readings during a motion is the margin (Lesson 7.2).

## Check your understanding

Check your understanding 1: Two standby conditions
{ .q-title }

A pressure-compensated pump and a load-sensing pump are both in standby. State the pressure and the flow rate of each.

??? question answer "Answer"
    Both deliver almost no flow rate. The pressure-compensated pump holds its pressure setting, which is high. The load-sensing pump holds only its margin, which is low, because its load-sensing line is connected to the reservoir.

Check your understanding 2: Where is the heat
{ .q-title }

A valve is one quarter open. For each of the three supplies, state the location at which most of the heat is produced.

??? question answer "Answer"
    Fixed pump with an open center: in the center passage of the valve, where three quarters of the flow rate return to the reservoir. Pressure-compensated pump: at the opening of the valve, which reduces the pressure setting to the pressure of the load. Load-sensing pump: at the opening of the valve also, and the pressure difference there is only the margin.

Check your understanding 3: A lighter header
{ .q-title }

A lighter header is mounted, and the pressure of the load decreases. State the change of the pump pressure for each supply during a slow rise.

??? question answer "Answer"
    Fixed pump: it decreases, because the pump operates at the pressure of the load. Pressure-compensated pump: no change. The pump holds its setting, and the heat at the valve increases. Load-sensing pump: it decreases by the same amount as the load, and the heat remains the same.

Check your understanding 4: Two functions
{ .q-title }

The header lift requires 1,400 psi (9.5 MPa), and the reel lift requires 600 psi (4 MPa). Both operate together on a load-sensing pump with a margin of 300 psi (2 MPa). State the pressure of the pump, and the pressure that the compensator of the reel lift section removes.

??? question answer "Answer"
    The shuttle valves send the higher pressure to the pump. The pump operates at 1,700 psi (11.5 MPa). The reel lift requires 600 psi (4 MPa) plus the margin across its spool, which is 900 psi (6 MPa). Its compensator removes the remaining 800 psi (5.5 MPa).

## What to remember

- Hydraulic power is pressure multiplied by flow rate. Power that the actuator does not use is heat.
- A fixed displacement pump with an open-center valve is efficient at Hold and with a fully open valve. It is wasteful with a partly open valve.
- A pressure-compensated pump delivers only the required flow rate, at its pressure setting. Its heat is the pressure above the load.
- A load-sensing pump delivers the required flow rate at the pressure of the load plus the margin. Its heat is the margin.
- The load-sensing line is a pilot line from the valve to the control of the pump. In the center position, the valve connects it to the reservoir.
- In standby, a pressure-compensated pump holds a high pressure, and a load-sensing pump holds only the margin.
- With several functions, shuttle valves send the highest load pressure to the pump, and a compensator in each valve section holds the flow rate of its function.
- A fault of the load-sensing line affects every function of the pump.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. A fixed displacement pump supplies a valve that is one quarter open. What happens to the other three quarters of the flow rate?**

- The pump does not deliver them
- They are stored in the cylinder
- They return to the reservoir, and their power becomes heat
- They pass through the load-sensing line

A fixed displacement pump always delivers its whole flow rate.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. What does the load-sensing line carry?**

- The flow rate to the actuator
- The pressure of the load, to the control of the pump
- The leakage of the pump
- The return oil of the valve

It is a pilot line. It carries a pressure, with almost no flow.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. At what pressure does a load-sensing pump operate during a motion?**

- The pressure of the load plus the margin
- The relief valve setting
- The pressure setting of the pump
- The margin only

The control holds the pump pressure above the load-sensing pressure by the margin.
{: .why }
</div>

<div class="kq" data-ok="4" markdown>
**4. What is the standby condition of a load-sensing pump?**

- Full flow rate at a low pressure
- Full flow rate at the relief valve setting
- Almost no flow rate at a high pressure
- Almost no flow rate at the margin

With the valves in their center positions, the load-sensing line is connected to the reservoir.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Two functions with different loads operate together on one load-sensing pump. Which load determines the pump pressure?**

- The lower load
- The higher load
- The mean of the two
- The function that was started first

The shuttle valves send the highest load pressure to the control of the pump.
{: .why }
</div>

## Practice questions

Practice 1: Heat of a slow motion
{ .q-title }

A fixed displacement pump delivers 10 gpm (40 L/min). A valve sends 2 gpm (8 L/min) to a cylinder at 1,200 psi (8 MPa). Ignore the loss across the valve. Calculate the heat.

??? question answer "Answer"
    US customary: 8 gpm returns at 1,200 psi. 8 gpm is 30.8 in³/s. The power is 1,200 psi multiplied by 30.8 in³/s, which is 36,960 in lb/s or 5.6 hp.

    SI: 32 L/min returns at 8 MPa. 32 L/min is 0.000533 m³/s. The power is 8,000,000 N/m² multiplied by 0.000533 m³/s, which is approximately 4,270 W.

Practice 2: The same motion with load sensing
{ .q-title }

The same motion is supplied by a load-sensing pump with a margin of 250 psi (1.7 MPa). Calculate the heat.

??? question answer "Answer"
    US customary: 2 gpm is 7.7 in³/s. The heat is 250 psi multiplied by 7.7 in³/s, which is 1,925 in lb/s or 0.29 hp.

    SI: 8 L/min is 0.000133 m³/s. The heat is 1,700,000 N/m² multiplied by 0.000133 m³/s, which is approximately 227 W.

Practice 3: A wrong valve
{ .q-title }

A mechanic replaces a valve section of a load-sensing circuit with an open-center valve of the same size. State the result.

??? question answer "Answer"
    The open center connects the pump line to the reservoir. The pump cannot build its margin, so its control increases the displacement to the maximum. The pump delivers its whole flow rate through the open center. The other functions receive little pressure and are slow or do not move. The center of a valve must agree with the pump (Lesson 9.3).

Practice 4: A leak in the load-sensing line
{ .q-title }

The load-sensing line has a leak to the reservoir. The operator selects Raise at the header lever. State the observation and the reason.

??? question answer "Answer"
    The header rises slowly or not at all, and the pump pressure remains low. The control of the pump receives a pressure that is lower than the pressure of the load. It holds the pump pressure at this low value plus the margin, which is not sufficient for the load.

Practice 5: Which supply
{ .q-title }

Select a supply for each machine, and give a reason: (a) a log splitter whose cylinder uses the whole flow rate of the pump, (b) a combine with ten functions that receive small corrections all day.

??? question answer "Answer"
    (a) A fixed displacement pump with an open-center or tandem-center valve. The cylinder uses the whole flow rate, so little power is lost, and the pump has a low cost. (b) A load-sensing pump with closed-center valves and compensators. The functions use small and changing flow rates at different pressures, and the pump follows them.

## Challenge problem

A sprayer has a fixed displacement pump of 15 gpm (57 L/min) with open-center valves. During spraying, the boom height control uses on average 1.5 gpm (5.7 L/min) at 1,500 psi (10.3 MPa) during 30% of the time. During the other 70% of the time, all valves are in their center positions, and the pump operates at 80 psi (0.55 MPa). The owner considers a load-sensing pump with a margin of 300 psi (2.1 MPa). Estimate the mean heat of the two supplies over a day of spraying, and state what else the owner must replace and consider.

??? question "What a good answer includes"
    - The heat of the fixed pump during a correction: 13.5 gpm (51.3 L/min) at 1,500 psi (10.3 MPa), which is approximately 11.8 hp (8.8 kW). At Hold: 15 gpm (57 L/min) at 80 psi (0.55 MPa), which is approximately 0.7 hp (0.5 kW).
    - The mean heat of the fixed pump: 0.3 multiplied by 11.8 hp plus 0.7 multiplied by 0.7 hp, which is approximately 4.0 hp (3.0 kW).
    - The heat of the load-sensing pump during a correction: 1.5 gpm (5.7 L/min) at 300 psi (2.1 MPa), which is approximately 0.26 hp (0.2 kW). At Hold it is almost zero for an ideal pump. The mean is approximately 0.08 hp (0.06 kW), plus the leakage of a real pump.
    - The valves must be replaced by closed-center valves with load-sensing ports, and a load-sensing line and shuttle valves are required.
    - The answer compares the saving of fuel and of cooling with the cost of the pump and the valves, and it states that the estimate uses ideal pumps.

*[DCV]: directional control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
