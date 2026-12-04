# Lesson 4.4 Flow, Pressure and Power

<p class="lesson-path">Chapter 4. The Log Splitter: Direction, Force and Speed | Lesson 4.4 of 4</p>

**A practical question.** Two tractors have the same relief valve setting, so their loaders can lift the same load. One of them raises the loader in half the time. What is different about it? And how much engine power does a hydraulic function use?

## What you will be able to do

After this lesson, you will be able to:

- Explain flow as the volume of oil that passes in each unit of time, and use its common units.
- Explain why flow sets speed and pressure sets force.
- Use the continuity equation to compare the oil speed in two sections of a line.
- Calculate the speed of the oil in a hose from the flow and the hose size.
- Calculate hydraulic power from pressure and flow, and the engine power that the pump needs.
- Explain where the power goes when a relief valve is open.

## Before you start

This lesson uses these ideas:

- The pump makes flow. The load sets the pressure. The relief valve limits the pressure (Lesson 3.1).
- \( p = F / A \) and \( F = p \times A \) (Lesson 2.1).
- Work is force multiplied by distance (Lesson 2.2).

One new term is needed. **Power** is how fast work is done: the work in each second. Lifting a load in 2 seconds takes twice the power of lifting the same load in 4 seconds.

## Flow: volume in each unit of time

**Flow** (also called flow rate) is the volume of oil that passes a point in each unit of time. Its symbol is \( Q \).

=== "US customary"

    Pump and valve data give flow in gallons per minute (gpm). Calculations with inches and seconds need cubic inches per second (in³/s). One gallon is 231 in³ and one minute is 60 s, so

    \[
    10\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 38.5\ \frac{\text{in}^3}{\text{s}}
    \]

=== "SI (metric)"

    Pump and valve data give flow in liters per minute (L/min). Calculations with newtons and meters need cubic meters per second (m³/s). One cubic meter is 1,000 L and one minute is 60 s, so

    \[
    40\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000667\ \frac{\text{m}^3}{\text{s}}
    \]

    For speeds in millimeters, use cubic millimeters per second. One liter is 1,000,000 mm³, so 40 L/min is 666,667 mm³/s.

## Flow sets speed

Oil compresses very little. Each volume of oil that enters a cylinder moves the piston by a fixed distance. So the speed of the piston depends on how fast the oil arrives:

\[
v = \frac{Q}{A}
\]

where \( v \) is the speed, \( Q \) is the flow and \( A \) is the area that the oil fills. More flow gives more speed. A larger area gives less speed, because the same oil must fill more space.

This answers the first part of the practical question. The faster tractor has a pump that gives more flow. Its relief valve setting, and so its largest force, is the same.

The same equation gives the speed of the oil inside a hose. Here \( A \) is the area of the inside of the hose. The same flow moves slowly in a large hose and fast in a small one.

<figure markdown>
![A large hose joined to a small hose. Short arrows in the large hose show slow oil. Long arrows in the small hose show fast oil. The flow is the same in both.](assets/flow-and-speed.svg)
<figcaption>Figure 4.4-1. The same flow moves faster where the area is smaller. Simplified drawing.</figcaption>
</figure>

Oil speed matters. Fast oil rubs harder on the hose wall. It loses more pressure and makes more heat. Chapter 6 shows how to choose a hose size.

### The continuity equation

Follow the oil through a line that changes size. Oil compresses very little, and none of it leaves the line. So the volume that passes one point in each second must also pass every other point in that second. The flow is the same in every section of the line:

\[
Q = A_1 \times v_1 = A_2 \times v_2
\]

Here \( A_1 \) and \( v_1 \) are the area and the speed in the first section, and \( A_2 \) and \( v_2 \) are the area and the speed in the second section. This is the **continuity equation**.

**Why the oil speeds up.** Think of the oil that passes a point in one second as a block. Its volume is the same in both sections. The volume of a block is its area multiplied by its length. In the narrow section the area is smaller, so the block must be longer. A longer block that passes in the same second moves faster.

**The area depends on the diameter squared.** The inside of a hose is a circle:

\[
A = \frac{\pi \times d^2}{4}
\]

Solve the continuity equation for the second speed and put in the two areas:

\[
v_2 = v_1 \times \frac{A_1}{A_2} = v_1 \times \left( \frac{d_1}{d_2} \right)^2
\]

Half the diameter gives one quarter of the area and four times the speed. One third of the diameter gives nine times the speed.

=== "US customary"

    A flow of 10 gpm (38.5 in³/s) passes from a hose of 1 in into a hose of 1/2 in.

    \[
    A_1 = \frac{\pi \times (1\ \text{in})^2}{4} = 0.785\ \text{in}^2 \qquad v_1 = \frac{38.5\ \text{in}^3/\text{s}}{0.785\ \text{in}^2} = 49\ \frac{\text{in}}{\text{s}} = 4.1\ \frac{\text{ft}}{\text{s}}
    \]

    \[
    A_2 = \frac{\pi \times (0.5\ \text{in})^2}{4} = 0.196\ \text{in}^2 \qquad v_2 = \frac{38.5\ \text{in}^3/\text{s}}{0.196\ \text{in}^2} = 196\ \frac{\text{in}}{\text{s}} = 16.3\ \frac{\text{ft}}{\text{s}}
    \]

    The second hose has one quarter of the area, and the oil moves four times as fast. Check: \( 0.785 \times 49 = 38.5 \) in³/s and \( 0.196 \times 196 = 38.5 \) in³/s. The flow is the same.

=== "SI (metric)"

    A flow of 40 L/min (666,667 mm³/s) passes from a hose of 25 mm into a hose of 12.5 mm.

    \[
    A_1 = \frac{\pi \times (25\ \text{mm})^2}{4} = 490.9\ \text{mm}^2 \qquad v_1 = \frac{666{,}667\ \text{mm}^3/\text{s}}{490.9\ \text{mm}^2} = 1{,}358\ \frac{\text{mm}}{\text{s}} = 1.36\ \frac{\text{m}}{\text{s}}
    \]

    \[
    A_2 = \frac{\pi \times (12.5\ \text{mm})^2}{4} = 122.7\ \text{mm}^2 \qquad v_2 = \frac{666{,}667\ \text{mm}^3/\text{s}}{122.7\ \text{mm}^2} = 5{,}433\ \frac{\text{mm}}{\text{s}} = 5.43\ \frac{\text{m}}{\text{s}}
    \]

    The second hose has one quarter of the area, and the oil moves four times as fast. Check: \( 490.9 \times 1{,}358 \) and \( 122.7 \times 5{,}433 \) both give about 666,700 mm³/s. The flow is the same.

**Try it.** Change the diameter of each section and the flow. The striped blocks hold equal volumes of oil. The area and the speed of each section are calculated under the drawing.

<iframe class="interactive" src="interactive/continuity.html" title="The same flow in two pipe sizes: sliders for the left diameter, the right diameter and the flow, a drawing of a line with two sections and moving blocks of oil, the area and speed calculation for each section, and tiles that state the two areas and the two speeds"></iframe>

[Open the animation in a new tab](interactive/continuity.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the two areas and the two speeds. Multiply each area by its speed.
3. Make the right diameter equal to the left diameter. Compare the speeds.
4. Make the right diameter half of the left diameter, then one third.
5. Double the flow. Find what happens to both speeds.
6. Make the right section larger than the left section. Read what happens to the oil.

<p class="table-caption">Table 4.4-1. What flow and pressure do.</p>

| Quantity | What sets it | What it controls at the actuator |
| --- | --- | --- |
| Flow | The pump: its size and its speed | Speed |
| Pressure | The load, up to the relief valve setting | Force |
| Flow and pressure together | | Power |

## Hydraulic power

A cylinder pushes a load with a force \( F \) at a speed \( v \). The power it gives is the force multiplied by the speed. Use \( F = p \times A \) and \( v = Q / A \):

\[
P = F \times v = (p \times A) \times \frac{Q}{A} = p \times Q
\]

The area cancels. **Hydraulic power is pressure multiplied by flow.** This is true at any point in the system: at the pump outlet, in a hose or at an actuator.

Use consistent units in this equation, and then change the result to horsepower or kilowatts.

=== "US customary"

    With \( p \) in psi (lb/in²) and \( Q \) in in³/s, the power is in inch-pounds per second (in-lb/s). One horsepower (hp) is 550 ft-lb/s, which is 6,600 in-lb/s.

=== "SI (metric)"

    With \( p \) in pascals (N/m²) and \( Q \) in m³/s, the power is in watts (W). One kilowatt (kW) is 1,000 W. One megapascal is 1,000,000 Pa.

### Power in and power out

No machine passes on all the power it receives. The **efficiency** is the power out divided by the power in. A pump with an efficiency of 85% gives 85% of the engine's power to the oil. The other 15% becomes heat.

\[
P_\text{engine} = \frac{P_\text{hydraulic}}{\text{efficiency}}
\]

Write the efficiency as a decimal in this equation: 85% is 0.85. Efficiency depends on the pump type, its condition, the pressure and the speed. Chapter 3 covers it.

### When the relief valve is open

Oil that passes through an open relief valve goes from high pressure to low pressure and does no useful work. Its power, \( p \times Q \), becomes heat in the oil. With the full pump flow at the relief valve pressure, this is the largest hydraulic power in the system, and all of it is wasted. This is the reason for the advice in Lesson 3.1: do not hold a lever after the cylinder has stopped.

## See it work

A pump sends oil through a hose to a control valve and an actuator. The bars show where the power goes. Predict first, then try each step.

<iframe class="interactive" src="interactive/power.html" title="Flow, pressure and power: sliders for the pump flow and the pressure, a choice of hose size, a checkbox for an actuator that has stopped, a drawing of the system with four power bars, and a table that states the power and the oil speed"></iframe>

[Open the animation in a new tab](interactive/power.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Read the four power bars. Find how much of the engine power becomes heat.
3. Double the flow. Read the hydraulic power again.
4. Return the flow to its first value and double the pressure. Compare.
5. Set the pressure to zero. Read the hydraulic power.
6. Choose the smallest hose and increase the flow until the message changes. Then choose a larger hose.
7. Select **Stopped at the end of its stroke**. Read the bars.

The table beside the drawing states the same results as text.

## Worked example: power for a hydraulic function

A pump supplies an implement through a hose.

=== "US customary"

    **Given:** the flow is 10 gpm. The pressure at the pump is 2,500 psi. The pump efficiency is 85%. The hose has an inside diameter of 1/2 in.

    **Find:** (a) the hydraulic power, (b) the engine power that the pump needs, and (c) the speed of the oil in the hose.

    **Step 1. Flow in consistent units.**

    \[
    Q = 10\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 38.5\ \frac{\text{in}^3}{\text{s}}
    \]

    **Step 2. Hydraulic power.**

    \[
    P = p \times Q = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 38.5\ \frac{\text{in}^3}{\text{s}} = 96{,}250\ \frac{\text{in} \cdot \text{lb}}{\text{s}}
    \]

    **Step 3. Change to horsepower.**

    \[
    P = 96{,}250\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 14.6\ \text{hp}
    \]

    **Step 4. Engine power.**

    \[
    P_\text{engine} = \frac{14.6\ \text{hp}}{0.85} = 17.2\ \text{hp}
    \]

    **Step 5. Oil speed in the hose.** The inside area of the hose is

    \[
    A = \frac{\pi \times (0.5\ \text{in})^2}{4} = 0.1963\ \text{in}^2
    \]

    \[
    v = \frac{Q}{A} = \frac{38.5\ \text{in}^3/\text{s}}{0.1963\ \text{in}^2} = 196\ \frac{\text{in}}{\text{s}} = 16.3\ \frac{\text{ft}}{\text{s}}
    \]

    **What the answer means:** this function uses about 17 hp of engine power while it works at this pressure. About 2.6 hp of that becomes heat in the pump. The oil moves through the hose at about 16 ft/s, which is about 11 miles per hour.

=== "SI (metric)"

    **Given:** the flow is 40 L/min. The pressure at the pump is 17.5 MPa (175 bar). The pump efficiency is 85%. The hose has an inside diameter of 12.5 mm.

    **Find:** (a) the hydraulic power, (b) the engine power that the pump needs, and (c) the speed of the oil in the hose.

    **Step 1. Flow and pressure in consistent units.**

    \[
    Q = 40\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000667\ \frac{\text{m}^3}{\text{s}}
    \]

    \[
    p = 17.5\ \text{MPa} = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2}
    \]

    **Step 2. Hydraulic power.**

    \[
    P = p \times Q = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 11{,}670\ \frac{\text{N} \cdot \text{m}}{\text{s}} = 11{,}670\ \text{W}
    \]

    **Step 3. Change to kilowatts.**

    \[
    P = 11{,}670\ \text{W} \times \frac{1\ \text{kW}}{1{,}000\ \text{W}} = 11.7\ \text{kW}
    \]

    **Step 4. Engine power.**

    \[
    P_\text{engine} = \frac{11.7\ \text{kW}}{0.85} = 13.7\ \text{kW}
    \]

    **Step 5. Oil speed in the hose.** The inside area of the hose is

    \[
    A = \frac{\pi \times (12.5\ \text{mm})^2}{4} = 122.7\ \text{mm}^2
    \]

    The flow is 666,667 mm³/s.

    \[
    v = \frac{Q}{A} = \frac{666{,}667\ \text{mm}^3/\text{s}}{122.7\ \text{mm}^2} = 5{,}430\ \frac{\text{mm}}{\text{s}} = 5.43\ \frac{\text{m}}{\text{s}}
    \]

    **What the answer means:** this function uses about 13.7 kW of engine power while it works at this pressure. About 2 kW of that becomes heat in the pump. The oil moves through the hose at about 5.4 m/s, which is about 20 km/h.

**Assumptions:** the pressure and the flow are steady, and pressure losses in the hose are ignored. The pump efficiency of 85% is an example value. The power is needed only while the function works against this pressure. At a lower pressure the same flow uses less power.

## Check your understanding

??? question "Check your understanding 1: A slow loader"
    A loader lifts its rated load but is slower than it was last year. Is the problem more likely in the flow or in the pressure?

    **Answer:** the flow.

    **Why:** the loader still lifts the load, so the pressure is high enough. Speed depends on flow. Less oil reaches the cylinders each second. Possible causes are a worn pump, a blocked filter or an internal leak.

??? question "Check your understanding 2: Flow with no load"
    A pump sends its full flow through an open valve back to the reservoir at almost zero pressure. How much hydraulic power does it give?

    **Answer:** almost none.

    **Why:** \( P = p \times Q \). With the pressure near zero, the power is near zero, even at full flow. A pump that only moves oil around uses little engine power.

??? question "Check your understanding 3: A smaller hose"
    A hose is replaced by one with half the inside diameter. The flow is the same. How does the oil speed change?

    **Answer:** it is four times as fast.

    **Why:** half the diameter gives one quarter of the area, and \( v = Q / A \).

    **A common wrong answer** is "twice as fast." The area depends on the diameter squared.

## On the farm

**Reading a tractor's hydraulic data.** A tractor's specifications list the flow at the remote couplers and the system pressure. Their product is the largest hydraulic power that the tractor can give to an implement. An implement with hydraulic motors, such as a planter with a vacuum fan or an air seeder with a fan, lists the flow and pressure that it needs. Compare the two before you connect them. If the implement needs more flow than the tractor gives, its motors turn too slowly.

**Engine speed.** On many tractors the pump flow rises and falls with the engine speed. An operator who lowers the engine speed makes every hydraulic function slower, but the largest force does not change. The loader animation in Lesson 4.3 shows this.

**Heat.** Every part of the hydraulic power that does not reach the load becomes heat in the oil. An open relief valve, a hose that is too small and a partly closed valve all make heat. Hot oil gets thin, protects the pump less and shortens the life of seals and hoses. Chapter 14 covers temperature control.

## Common mistakes

- **Expecting more pressure to give more speed.** Flow sets the speed. Pressure sets the force.
- **Using gpm or L/min directly with an area.** Change the flow to in³/s or mm³/s first.
- **Saying that half the hose diameter gives twice the speed.** It gives four times the speed, because the area is one quarter.
- **Thinking that a pump at no load uses its full power.** With almost no pressure there is almost no power.
- **Holding a lever against the relief valve.** All the power becomes heat.

## Key points

- Flow is the volume of oil in each unit of time. It comes from the pump.
- Flow sets speed: \( v = Q / A \). Pressure sets force: \( F = p \times A \).
- Continuity: the flow is the same in every section of a line, \( A_1 \times v_1 = A_2 \times v_2 \). The same flow moves faster in a smaller hose.
- The area depends on the diameter squared. Half the diameter gives four times the speed.
- Hydraulic power is pressure multiplied by flow: \( P = p \times Q \). Use consistent units, then change to hp or kW.
- The engine must supply the hydraulic power divided by the pump efficiency.
- Power that does not reach the load becomes heat. An open relief valve changes all of its power into heat.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What sets the speed of an actuator?**

- The pressure
- The flow
- The relief valve setting

The speed of a cylinder rod is the flow rate into the cylinder divided by the cross-sectional area of the piston.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. How do you calculate hydraulic power?**

- Pressure multiplied by flow
- Pressure divided by flow
- Flow divided by area

P = p x Q, in consistent units.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A hose is replaced by one with half the inside diameter. The flow is the same. What happens to the oil speed?**

- Twice as fast
- Four times as fast
- The same

Half the diameter gives one quarter of the area.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. A pump sends its full flow to the reservoir at almost zero pressure. How much hydraulic power does it give?**

- Its full power
- Half of its power
- Almost none

Power is pressure multiplied by flow, and the pressure is almost zero.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. All the pump flow passes through the open relief valve. Where does the power go?**

- To the load
- It becomes heat
- It is stored in the oil

The oil falls from high pressure to low pressure and does no work.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Flow or pressure?"
    For each change, state if it mainly changes the flow or the pressure: (a) a heavier load on the loader, (b) a higher engine speed, (c) a larger pump, (d) a higher relief valve setting.

    **Answer:** (a) pressure, (b) flow, (c) flow, (d) the largest pressure that is possible. The pressure in use still depends on the load.

??? question "Practice 2: Hydraulic power"
    === "US customary"

        A tractor supplies 16 gpm at 2,200 psi to an implement. (a) What is the hydraulic power? (b) What engine power does the pump need at an efficiency of 80%?

        **Answer:** (a) \( Q = 16 \times 231 / 60 = 61.6 \) in³/s. \( P = 2{,}200 \times 61.6 = 135{,}520 \) in-lb/s. \( 135{,}520 / 6{,}600 = 20.5 \) hp. (b) \( 20.5 / 0.80 = 25.7 \) hp.

    === "SI (metric)"

        A tractor supplies 60 L/min at 16 MPa to an implement. (a) What is the hydraulic power? (b) What engine power does the pump need at an efficiency of 80%?

        **Answer:** (a) \( Q = 60 / 60{,}000 = 0.001 \) m³/s. \( P = 16{,}000{,}000 \times 0.001 = 16{,}000 \) W = 16 kW. (b) \( 16 / 0.80 = 20 \) kW.

??? question "Practice 3: Oil speed"
    === "US customary"

        A flow of 10 gpm passes through a hose with an inside diameter of 3/4 in. What is the oil speed in ft/s?

        **Answer:** \( Q = 38.5 \) in³/s. \( A = \pi \times 0.75^2 / 4 = 0.442 \) in². \( v = 38.5 / 0.442 = 87.1 \) in/s = 7.3 ft/s.

    === "SI (metric)"

        A flow of 40 L/min passes through a hose with an inside diameter of 19 mm. What is the oil speed in m/s?

        **Answer:** \( Q = 666{,}667 \) mm³/s. \( A = \pi \times 19^2 / 4 = 283.5 \) mm². \( v = 666{,}667 / 283.5 = 2{,}350 \) mm/s = 2.35 m/s.

??? question "Practice 4: Heat at the relief valve"
    === "US customary"

        An operator holds a lever after the cylinder has stopped. The pump flow of 6 gpm passes through the relief valve at 2,500 psi. How much power becomes heat?

        **Answer:** \( Q = 6 \times 231 / 60 = 23.1 \) in³/s. \( P = 2{,}500 \times 23.1 = 57{,}750 \) in-lb/s = 8.75 hp. All of it becomes heat.

    === "SI (metric)"

        An operator holds a lever after the cylinder has stopped. The pump flow of 25 L/min passes through the relief valve at 17.5 MPa. How much power becomes heat?

        **Answer:** \( Q = 25 / 60{,}000 = 0.000417 \) m³/s. \( P = 17{,}500{,}000 \times 0.000417 = 7{,}290 \) W = 7.3 kW. All of it becomes heat.

??? question "Practice 5: Twice the speed"
    A cylinder must lift the same load in half the time. The cylinder is not changed. (a) What must change, the flow or the pressure? (b) How does the hydraulic power change?

    **Answer:** (a) the flow must double. The pressure stays the same, because the load and the area are the same. (b) The power doubles, because \( P = p \times Q \).

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** both tractors have the same relief valve setting, so their cylinders give the same largest force. The faster tractor has more pump flow, and speed is flow divided by area. It also uses more engine power during the lift, because power is pressure multiplied by flow.

??? question "Practice 7: Continuity"
    === "US customary"

        Oil moves at 5 ft/s in a hose with an inside diameter of 3/4 in. The hose is joined to a fitting with an inside diameter of 3/8 in. (a) How fast is the oil in the fitting? (b) What is the flow in gpm?

        **Answer:** (a) the diameter ratio is 2, so the speed is \( 5 \times 2^2 = 20 \) ft/s. (b) \( A_1 = \pi \times 0.75^2 / 4 = 0.442 \) in². \( Q = 0.442 \times 60 = 26.5 \) in³/s, with 5 ft/s = 60 in/s. \( 26.5 \times 60 / 231 = 6.9 \) gpm.

    === "SI (metric)"

        Oil moves at 1.5 m/s in a hose with an inside diameter of 20 mm. The hose is joined to a fitting with an inside diameter of 10 mm. (a) How fast is the oil in the fitting? (b) What is the flow in L/min?

        **Answer:** (a) the diameter ratio is 2, so the speed is \( 1.5 \times 2^2 = 6 \) m/s. (b) \( A_1 = \pi \times 20^2 / 4 = 314.2 \) mm². \( Q = 314.2 \times 1{,}500 = 471{,}200 \) mm³/s. \( 471{,}200 \times 60 / 1{,}000{,}000 = 28.3 \) L/min.

## Challenge problem

A tractor can supply 20 gpm at 2,900 psi (75 L/min at 20 MPa) at its remote couplers. An implement needs 12 gpm at 2,000 psi (45 L/min at 14 MPa). Find the largest hydraulic power of the tractor and the hydraulic power that the implement uses. State if the tractor can run the implement. Then find the engine power that the implement takes, with a pump efficiency of 85%.

??? question "What a good answer includes"
    - US customary: tractor 20 x 231 / 60 = 77 in³/s, and 2,900 x 77 / 6,600 = 33.8 hp. Implement: 46.2 in³/s, and 2,000 x 46.2 / 6,600 = 14.0 hp. Engine power: 14.0 / 0.85 = 16.5 hp.
    - SI: tractor 20,000,000 x 75 / 60,000 = 25,000 W = 25 kW. Implement: 14,000,000 x 45 / 60,000 = 10,500 W = 10.5 kW. Engine power: 10.5 / 0.85 = 12.4 kW.
    - The tractor can run the implement: it has more flow and more pressure than the implement needs.
    - The flow must be set to the value that the implement needs, or its motors turn too fast.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
