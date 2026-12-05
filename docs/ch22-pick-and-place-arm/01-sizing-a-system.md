# Lesson 22.1 Sizing a System from the Load

<p class="lesson-path">Chapter 22. The Pick-and-Place Arm: A Design Project | Lesson 22.1 of 1</p>

**A practical question.** A log splitter must push with 15 tons, and its ram must not be slow. A cylinder and a pump that do both need an engine of more than 20 hp (15 kW). But the splitters in the store have engines of 6.5 hp (5 kW), and they work. How?

## What you will be able to do

After this lesson, you will be able to:

- Size a simple system in order: from the load to the cylinder, the pump, the engine and the lines.
- Choose a working pressure and a relief valve setting with a margin.
- Calculate the flow in each line, and use it to choose line sizes.
- Add up the pressures that the pump must overcome: a pressure budget.
- Explain how a two-stage pump with an unloading valve saves engine power.

## Before you start

This lesson uses the equations of the earlier chapters. All of them are on the [equation card](../appendices/equation-card.md).

- Force and speed of a cylinder: \( F = p \times A \), \( v = Q / A \) (Lesson 10.1).
- Hydraulic power: \( P = p \times Q \) (Lesson 10.2).
- Line size from flow and oil speed (Lesson 16.2).
- Pump power and efficiency (Lesson 5.3).
- Return flow and the area ratio (Lesson 23.1).

## Start from the load

A design starts at the end: with the work that the machine must do. Each step uses the result of the step before it.

<p class="table-caption">Table 22.1-1. The order of the design steps.</p>

| Step | Question | Equation or rule |
| --- | --- | --- |
| 1. Load | What force, over what distance, in what time? | From the task |
| 2. Pressure | What working pressure do the parts allow? | Below the rating of the weakest part |
| 3. Cylinder | What piston area gives the force at this pressure? | \( A = F / p \) |
| 4. Flow | What flow gives the speed? | \( Q = v \times A \) |
| 5. Power | What power does the pump need? | \( P = p \times Q \), divided by the efficiency |
| 6. Lines | What flows are in each line, and what sizes follow? | Area ratio, then the speed limits of Lesson 16.2 |
| 7. Relief valve | What setting protects the system and still lets it work? | Above the working pressure plus the losses |
| 8. Heat | Where does power become heat, and is it too much? | Lesson 24.1 |

After Step 3, choose a standard cylinder with the next larger bore. Then calculate the pressure again with the real area. Do the same for the pump.

## The pressure budget

The pump must overcome more than the load. Each part on the pressure path and on the return path takes some pressure.

\[
p_\text{pump} = p_\text{load} + \text{losses in the valves} + \text{losses in the lines and the filter}
\]

List these pressures like a budget. The total must be below the relief valve setting, with a margin. A relief valve starts to open below its setting (Lesson 6.1), so a common margin is 10 to 20%.

<p class="table-caption">Table 22.1-2. A pressure budget for the lift circuit of Lesson 23.1. Example values.</p>

| Item | US customary | SI |
| --- | --- | --- |
| Load on the cylinder | 1,220 psi | 8.7 MPa |
| Directional control valve | 60 psi | 0.4 MPa |
| Lines and filter | 30 psi | 0.2 MPa |
| **Pump pressure to raise the load** | **1,310 psi** | **9.3 MPa** |
| Relief valve setting | 2,000 psi | 14 MPa |
| Margin | 690 psi | 4.7 MPa |

This budget has a large margin, so the same system can lift a heavier load. If the margin is small, the relief valve opens during normal work, and the machine is slow and hot.

## The flow budget

Do the same for flow. Write down the flow in each line for each state, and size each line for its largest flow.

- The **pressure line** carries the pump flow.
- The **cylinder lines** carry the pump flow in one direction and the return flow in the other.
- The **return line and the filter** carry the largest return flow. For a cylinder that retracts, this is the pump flow times the area ratio.
- The **suction line** carries the pump flow at a low oil speed (Lesson 16.2).

## Power: the reason for two pumps

A machine such as a log splitter needs a high flow for a fast stroke, and a high pressure for a tough log. But it never needs both at the same time. The ram moves fast when nothing resists it, and it pushes hard only for a short part of the stroke.

A **two-stage pump** uses this. It has two pumps on one shaft:

- A **large pump** gives a high flow. It works only at low pressure.
- A **small pump** gives a low flow. It can work up to the relief valve pressure.

An **unloading valve** watches the pressure after the pumps through a pilot line. Below its setting, both pumps feed the cylinder. Above its setting, it opens and sends the flow of the large pump to the reservoir at almost no pressure. A check valve keeps the high pressure away from the large pump.

The engine never has to supply high pressure and high flow together. This answers the practical question.

An unloading valve looks like a relief valve, but its pilot line comes from another line, not from its own inlet. So the pump that it unloads works at almost no pressure and makes almost no heat. A relief valve that passes the same flow makes a lot of heat.

## A complete machine: the log splitter

The drawing shows a log splitter from the side and its circuit with ISO symbols. Both move together.

<iframe class="interactive" src="interactive/log-splitter.html" title="Log splitter with a two-stage pump: a lever with Split, Hold and Return, sliders for the force that the log needs and the setting of the unloading valve, a side view of the cylinder, the log and the wedge, the circuit with an engine, a large pump and a small pump, a check valve, an unloading valve, a relief valve, a directional control valve and the cylinder, and tiles that state the pressure, the flow, the ram speed and the engine power"></iframe>

[Open the log splitter in a new tab](interactive/log-splitter.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Select **Split**. Watch the ram speed before and after it meets the log. In the circuit, find where the flow of the large pump goes.
3. Read the engine power that is needed, and the power that both pumps would need at this pressure.
4. Select **Return**. Compare the return speed with the speed of the fast travel.
5. Select **Reset**. Raise the setting of the unloading valve to its highest value, and split a log that needs a medium force. Read what happens to the engine.
6. Raise the force that the log needs until the ram stalls. Read the pressure and the state of the relief valve.

The table and the tiles state the same results as text.

!!! example "Full simulation"
    The [hydraulic circuit designer](https://alibulentkoc.github.io/hydraulic-circuit-designer/){target="_blank" rel="noopener"} starts from a task, sizes a complete system, and lets you explore how the design behaves. The [pressure control valves site](https://alibulentkoc.github.io/hydraulic-pressure-valves/){target="_blank" rel="noopener"} has a moving cross section of the unloading valve.

## Worked example: size a log splitter

=== "US customary"

    **Given:** the ram must push with 30,000 lb (15 tons). The fast travel must be about 5 in/s. The parts are rated for 3,000 psi. Plan for a working pressure of about 2,500 psi.

    **Step 1. Cylinder.**

    \[
    A = \frac{F}{p} = \frac{30{,}000\ \text{lb}}{2{,}500\ \text{psi}} = 12.0\ \text{in}^2
    \]

    A cylinder with a bore of 4 in has an area of 12.57 in². With this cylinder, the pressure for the full force is:

    \[
    p = \frac{30{,}000\ \text{lb}}{12.57\ \text{in}^2} = 2{,}390\ \text{psi}
    \]

    **Step 2. Flow for the fast travel.**

    \[
    Q = v \times A = 5\ \frac{\text{in}}{\text{s}} \times 12.57\ \text{in}^2 = 62.8\ \frac{\text{in}^3}{\text{s}} \qquad 62.8 \times \frac{60}{231} = 16.3\ \text{gpm}
    \]

    Choose 16 gpm.

    **Step 3. Power with one pump.** A pump of 16 gpm at 2,390 psi needs this hydraulic power. The flow is \( 16 \times 231 / 60 = 61.6 \) in³/s.

    \[
    P = 2{,}390\ \frac{\text{lb}}{\text{in}^2} \times 61.6\ \frac{\text{in}^3}{\text{s}} = 147{,}200\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 22.3\ \text{hp}
    \]

    This is far more than a small engine gives.

    **Step 4. Power with a two-stage pump.** Use a large pump of 13 gpm and a small pump of 3 gpm. The unloading valve is set at 650 psi.

    - Just below 650 psi, both pumps work: 16 gpm at 650 psi. The same calculation gives 6.1 hp.
    - At 2,390 psi, only the small pump works: 3 gpm at 2,390 psi gives 4.2 hp.

    The larger value is 6.1 hp. An engine of 6.5 hp is enough.

    **Step 5. Speeds.** In the fast travel the ram moves at \( 61.6 / 12.57 = 4.9 \) in/s. With only the small pump, the flow is \( 3 \times 231 / 60 = 11.6 \) in³/s, and the ram moves at \( 11.6 / 12.57 = 0.9 \) in/s.

    **Step 6. Return flow.** The rod is 2 in, so the rod-end area is \( 12.57 - 3.14 = 9.43 \) in². When the ram returns, the cap end pushes out:

    \[
    Q_\text{return} = 16\ \text{gpm} \times \frac{12.57}{9.43} = 21.3\ \text{gpm}
    \]

    **Step 7. Lines.** Use 20 ft/s for the pressure line and 10 ft/s for the return line (Lesson 16.2).

    \[
    A_\text{pressure} = \frac{61.6\ \text{in}^3/\text{s}}{240\ \text{in/s}} = 0.257\ \text{in}^2 \quad \Rightarrow \quad d = 0.57\ \text{in: choose } 5/8\ \text{in}
    \]

    \[
    A_\text{return} = \frac{82.0\ \text{in}^3/\text{s}}{120\ \text{in/s}} = 0.683\ \text{in}^2 \quad \Rightarrow \quad d = 0.93\ \text{in: choose } 1\ \text{in}
    \]

    **Step 8. Relief valve setting.** The full force needs 2,390 psi. With about 150 psi of losses, the pump sees 2,540 psi. A relief valve setting of 3,000 psi leaves a margin of 15%, and it is the rating of the parts.

=== "SI (metric)"

    **Given:** the ram must push with 135 kN. The fast travel must be about 125 mm/s. The parts are rated for 21 MPa. Plan for a working pressure of about 17 MPa.

    **Step 1. Cylinder.**

    \[
    A = \frac{F}{p} = \frac{135{,}000\ \text{N}}{17\ \text{N/mm}^2} = 7{,}940\ \text{mm}^2
    \]

    A cylinder with a bore of 100 mm has an area of 7,854 mm². With this cylinder, the pressure for the full force is:

    \[
    p = \frac{135{,}000\ \text{N}}{7{,}854\ \text{mm}^2} = 17.2\ \text{MPa}
    \]

    **Step 2. Flow for the fast travel.**

    \[
    Q = v \times A = 125\ \frac{\text{mm}}{\text{s}} \times 7{,}854\ \text{mm}^2 = 981{,}750\ \frac{\text{mm}^3}{\text{s}} \qquad 981{,}750 \times \frac{60}{1{,}000{,}000} = 58.9\ \text{L/min}
    \]

    Choose 60 L/min.

    **Step 3. Power with one pump.** A pump of 60 L/min at 17.2 MPa needs this hydraulic power. The flow is \( 60 / 60{,}000 = 0.001 \) m³/s.

    \[
    P = 17{,}200{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.001\ \frac{\text{m}^3}{\text{s}} = 17{,}200\ \text{W} = 17.2\ \text{kW}
    \]

    This is far more than a small engine gives.

    **Step 4. Power with a two-stage pump.** Use a large pump of 50 L/min and a small pump of 10 L/min. The unloading valve is set at 4.5 MPa.

    - Just below 4.5 MPa, both pumps work: 60 L/min at 4.5 MPa. The same calculation gives 4.5 kW.
    - At 17.2 MPa, only the small pump works: 10 L/min at 17.2 MPa gives 2.9 kW.

    The larger value is 4.5 kW. An engine of 5 kW is enough.

    **Step 5. Speeds.** In the fast travel the ram moves at \( 1{,}000{,}000 / 7{,}854 = 127 \) mm/s. With only the small pump, the flow is 166,700 mm³/s, and the ram moves at \( 166{,}700 / 7{,}854 = 21 \) mm/s.

    **Step 6. Return flow.** The rod is 50 mm, so the rod-end area is \( 7{,}854 - 1{,}963 = 5{,}891 \) mm². When the ram returns, the cap end pushes out:

    \[
    Q_\text{return} = 60\ \text{L/min} \times \frac{7{,}854}{5{,}891} = 80\ \text{L/min}
    \]

    **Step 7. Lines.** Use 6 m/s for the pressure line and 3 m/s for the return line (Lesson 16.2).

    \[
    A_\text{pressure} = \frac{1{,}000{,}000\ \text{mm}^3/\text{s}}{6{,}000\ \text{mm/s}} = 167\ \text{mm}^2 \quad \Rightarrow \quad d = 14.6\ \text{mm: choose } 16\ \text{mm}
    \]

    \[
    A_\text{return} = \frac{1{,}333{,}000\ \text{mm}^3/\text{s}}{3{,}000\ \text{mm/s}} = 444\ \text{mm}^2 \quad \Rightarrow \quad d = 23.8\ \text{mm: choose } 25\ \text{mm}
    \]

    **Step 8. Relief valve setting.** The full force needs 17.2 MPa. With about 1 MPa of losses, the pump sees 18.2 MPa. A relief valve setting of 21 MPa leaves a margin of 13%, and it is the rating of the parts.

**What the answer means:** the two-stage pump gives the fast travel of a large pump and the force of a high pressure with an engine of less than one third of the power. The price is a slow ram while the log splits.

**Assumptions:** the efficiency of the pumps is ignored, so a real engine needs a little more power. The losses are example values. The line diameter comes from \( d = \sqrt{4A/\pi} \).

## Check your understanding

??? question "Check your understanding 1: The order"
    A student starts a design with the pump that is on the shelf. Why is this the wrong end?

    **Answer:** the pump does not say what the machine must do. The load does.

    **Why:** the load gives the force and the speed. These give the cylinder and the flow, and only then the pump. A design that starts with the pump often ends with a machine that is too slow or too weak.

??? question "Check your understanding 2: The budget"
    A load needs 2,300 psi (16 MPa). The losses are 150 psi (1 MPa). The relief valve is set at 2,500 psi (17.5 MPa). Is this a good design?

    **Answer:** no. The margin is too small.

    **Why:** the pump sees 2,450 psi (17 MPa). A direct-acting relief valve with this setting starts to open at about 2,000 psi (14 MPa), so it passes oil during normal work. Use a larger cylinder to lower the load pressure.

??? question "Check your understanding 3: Unloading or relief?"
    In the log splitter, the large pump could also be limited by its own relief valve set at the same pressure. Why is the unloading valve better?

    **Answer:** the unloaded pump works at almost no pressure. A pump on a relief valve works at the relief valve pressure.

    **Why:** with a relief valve, the large pump would still deliver its full flow at 650 psi (4.5 MPa), and all of that power would become heat and load the engine. The unloading valve is opened by the pressure of another line, so the large pump sees almost no pressure.

## On the farm

**The answer to the practical question.** The small engine drives two pumps. For the fast travel both pumps work at low pressure. When the ram meets the log, the unloading valve takes the large pump off the load, and the small pump alone builds the high pressure. The splitter is fast or strong, but never both at once.

**Where unloading valves work.** These are real uses on farm and forestry machines.

<p class="table-caption">Table 22.1-3. Unloading valves on farm machines. Typical values. Use the service manual for a real machine.</p>

| Machine | Where the valve is | What it does | Typical value |
| --- | --- | --- | --- |
| Log splitters and wood processors | Two-stage pump | When the pressure rises, the large pump is unloaded to the reservoir. The engine makes a high pressure with less power, and the ram still moves fast with no load. | Setting: often about 500 to 750 psi (3.5 to 5 MPa) |
| Tractors and harvesters | Charging circuit of an accumulator | The pump charges the accumulator for the brakes or the suspension and is then unloaded. A check valve keeps the charge. | Two pressures: unload and reload |
| PTO hydraulic power packs | Power unit with a fixed pump | The pump is unloaded between work strokes. This reduces heat and fuel use. | Unloaded pressure: about 50 to 150 psi (0.3 to 1 MPa) |

**A tractor already does part of the design.** For an implement, Steps 5 and 7 are fixed by the tractor: its pump flow, its relief valve setting and its couplers. The designer of the implement starts from the load and must end inside what the tractor gives. Check the flow and the pressure of the tractor remote valves before you buy a cylinder or a motor.

**The return line.** Many home-built machines have a return line of the same size as the pressure line. The worked example shows why the return line is larger: it carries more flow, at a lower oil speed.

## Common mistakes

- **Starting with a pump or a cylinder that is at hand.** Start with the load. The parts follow from it.
- **Using the calculated size and not the standard size.** Choose the next larger standard bore, then calculate the pressure and the flow again.
- **Setting the relief valve at the load pressure.** Add the losses, and keep a margin of 10 to 20%. A relief valve starts to open below its setting.
- **Making the return line the same size as the pressure line.** The return line carries more flow, and its oil speed must be lower.
- **Setting the unloading valve too high.** Both pumps then work at a pressure that needs more power than the engine has, and the engine stalls.

## Key points

- Design from the load backward: load, pressure, cylinder, flow, power, lines, relief valve, heat.
- Choose standard parts, then calculate again with their real sizes.
- The pump pressure is the load pressure plus all the losses. Keep a margin of 10 to 20% below the relief valve setting.
- Size each line for its largest flow. The return flow of a cylinder that retracts is larger than the pump flow.
- Power is pressure times flow. A machine that needs high flow and high pressure at different times can use a two-stage pump.
- An unloading valve sends the flow of a pump to the reservoir at almost no pressure. It is opened by the pressure of another line.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. Where does the design of a hydraulic system start?**

- At the pump
- At the engine
- At the load
- At the reservoir

The load gives the force and the speed. All other parts follow from these.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. What does the pump pressure have to cover?**

- Only the load
- The load and all the losses on the path
- Only the relief valve setting
- Only the losses

The pump pressure is the load pressure plus the losses in the valves, the lines and the filter.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Which line of a cylinder circuit usually carries the largest flow?**

- The pressure line
- The return line, when the cylinder retracts
- The pilot line
- The drain line

The cap end pushes out more oil than the pump sends into the rod end.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What does an unloading valve do in a two-stage pump?**

- It stops the engine
- It sends the flow of the large pump to the reservoir at almost no pressure
- It raises the relief valve setting
- It filters the oil

Above its setting, only the small pump feeds the cylinder.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. Why can a small engine drive a strong and fast log splitter?**

- It never needs high flow and high pressure at the same time
- The oil is thinner
- The cylinder is small
- The relief valve is removed

Power is pressure times flow. The two-stage pump gives high flow at low pressure, or low flow at high pressure.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Cylinder"
    A lift must push with 8,000 lb (36 kN) at a working pressure of about 2,000 psi (14 MPa). What piston area is needed? Which bore do you choose from 2, 2.5 and 3 in (50, 63 and 80 mm)?

    **Answer:** 4.0 in² (2,570 mm²). Choose 2.5 in (63 mm).

    **Why:** A = F / p. A bore of 2.5 in has 4.91 in², and a bore of 63 mm has 3,117 mm². The next smaller bore has too little area.

??? question "Practice 2: Flow"
    The cylinder of Practice 1 (2.5 in or 63 mm bore) must extend at 4 in/s (100 mm/s). What flow is needed?

    **Answer:** 5.1 gpm (18.7 L/min).

    **Why:** Q = v × A. US: 4 × 4.91 = 19.6 in³/s, and 19.6 × 60 / 231 = 5.1 gpm. SI: 100 × 3,117 = 311,700 mm³/s, and 311,700 × 60 / 1,000,000 = 18.7 L/min.

??? question "Practice 3: Power"
    A pump gives 10 gpm (40 L/min) at 2,000 psi (14 MPa). What hydraulic power is this?

    **Answer:** 11.7 hp (9.3 kW).

    **Why:** US: 10 × 231 / 60 = 38.5 in³/s. 2,000 × 38.5 = 77,000 in-lb/s, and 77,000 / 6,600 = 11.7 hp. SI: 14,000,000 N/m² × 0.000667 m³/s = 9,300 W.

??? question "Practice 4: Two-stage pump"
    A two-stage pump has a large pump of 9 gpm (35 L/min) and a small pump of 2 gpm (8 L/min). The unloading valve is set at 600 psi (4 MPa), and the relief valve at 2,500 psi (17.5 MPa). Which state needs more power: both pumps at 600 psi (4 MPa), or the small pump at 2,500 psi (17.5 MPa)?

    **Answer:** both pumps at the unloading setting: 3.9 hp (2.9 kW), against 2.9 hp (2.3 kW).

    **Why:** US: 11 gpm at 600 psi is 42.4 in³/s × 600 = 25,400 in-lb/s = 3.9 hp. 2 gpm at 2,500 psi is 7.7 × 2,500 = 19,250 in-lb/s = 2.9 hp. SI: 43 L/min at 4 MPa is 2.9 kW. 8 L/min at 17.5 MPa is 2.3 kW.

??? question "Practice 5: Budget"
    A load makes 1,500 psi (10 MPa). The directional control valve takes 80 psi (0.5 MPa), a flow control valve takes 200 psi (1.5 MPa), and the lines and the filter take 70 psi (0.5 MPa). Find the pump pressure. Is a relief valve setting of 2,200 psi (15 MPa) enough for a margin of 15%?

    **Answer:** 1,850 psi (12.5 MPa). Yes.

    **Why:** the sum is 1,850 psi (12.5 MPa). The margin is 350 psi (2.5 MPa), which is 16% of the setting in US units and 17% in SI units.

## Challenge problem

A bale lift on a three-point hitch must raise 2,500 lb (11 kN) through 20 in (500 mm) in 5 s. The tractor gives up to 12 gpm (45 L/min) at a relief valve setting of 2,500 psi (17.5 MPa). Size the cylinder and find the flow that it needs. Write a pressure budget with losses of 150 psi (1 MPa). Then say which other valves the circuit needs to hold and lower the load safely.

??? question "What a good answer includes"
    - Speed: 4 in/s (100 mm/s). A working pressure well below the relief valve setting is chosen, and the area follows from A = F / p.
    - A standard bore is chosen, and the pressure is calculated again with its real area.
    - Flow: Q = v × A, and it is below the flow that the tractor gives.
    - The budget lists the load pressure and the losses, and shows the margin below the relief valve setting.
    - A counterbalance valve or a pilot-operated check valve on the cylinder holds the load. A flow control or the counterbalance valve controls the descent.
    - The return flow is found with the area ratio.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
*[kN]: kilonewtons
*[PTO]: power take-off
*[ISO]: International Organization for Standardization
