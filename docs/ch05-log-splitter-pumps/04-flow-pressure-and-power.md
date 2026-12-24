# Lesson 5.4 Flow Rate, Oil Velocity and Power

<p class="lesson-path">Chapter 5. The Log Splitter: Pumps | Lesson 5.4 of 5</p>

The owner of the log splitter in Lesson 5.1 installs a pump with twice the flow rate, to obtain one half of the cycle time. The cylinder, the valve and the hoses stay the same. The splitter is faster, but the hoses now become too hot to hold, the engine labors, and the cycle is not as short as the calculation predicted.

The question for this lesson: what happens to the oil in a hose when the flow rate doubles, and where does the power of the engine go?

After this lesson, you will be able to:

- Convert a flow rate between the units of data sheets and the units of calculations.
- Calculate the velocity of the oil in a line from the flow rate and the inside diameter.
- Apply the continuity equation to a line that changes in diameter.
- Derive the relation between hydraulic power, pressure and flow rate.
- Calculate the power that the engine must supply to a pump with a given efficiency.
- State what becomes of the power that does not reach the load.

The lesson builds on earlier lessons: the pump delivers a flow rate, \( Q = V_d \times N \) (Lesson 5.2); the speed of a cylinder is the flow rate divided by the cross-sectional area of the piston, and the hydraulic power is the pressure multiplied by the flow rate (Lesson 5.1).

## Follow the power of the pump

The animation shows a pump that supplies an actuator through a hose and a control valve. The bars show where the power of the engine goes. The same information is in the table.

<iframe class="interactive" src="interactive/power.html" title="Flow rate, pressure and power: sliders for the pump flow rate and the pressure, a choice of hose size, a checkbox for an actuator that has stopped, a drawing of the system with four power bars, and a table that states the power and the oil velocity"></iframe>

[Open the animation in a new tab](interactive/power.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the four power bars. Find the part of the engine power that is converted into heat.
3. Double the flow rate, as the owner of the log splitter did. Read the hydraulic power and the oil velocity in the hose.
4. Select the smallest hose and increase the flow rate until the message changes. Then select a larger hose.
5. Return the flow rate to its first value and double the pressure. Compare the hydraulic power with step 3.
6. Set the pressure to zero, and read the hydraulic power.
7. Select **Stopped at the end of its stroke**, and read the bars.

## Flow rate in the units of a calculation

The **flow rate** \( Q \) is the volume of oil that passes a point in a unit of time.

=== "US customary"

    Data sheets state the flow rate in gallons per minute (gpm). A calculation with inches and seconds requires cubic inches per second (in³/s). One gallon is 231 in³, and one minute is 60 s:

    \[
    11\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 42.4\ \frac{\text{in}^3}{\text{s}}
    \]

=== "SI (metric)"

    Data sheets state the flow rate in liters per minute (L/min). A calculation with newtons and meters requires cubic meters per second (m³/s). One cubic meter is 1,000 L, and one minute is 60 s:

    \[
    40\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000667\ \frac{\text{m}^3}{\text{s}}
    \]

    For velocities in millimeters per second, use cubic millimeters per second. One liter is 1,000,000 mm³, so 40 L/min is 666,667 mm³/s.

## The velocity of the oil in a line

Oil is nearly incompressible. The volume that enters a line in one second must move along it, so the velocity of the oil in a line is the flow rate divided by the cross-sectional area of the inside of the line:

\[
v = \frac{Q}{A} \qquad A = \frac{\pi \times d^2}{4}
\]

where \( d \) is the inside diameter. This is the same relation as for the speed of a piston. The same flow rate moves slowly in a large line and rapidly in a small one.

<figure markdown>
![A large hose joined to a small hose. Short arrows in the large hose show oil at low velocity. Long arrows in the small hose show oil at high velocity. The flow rate is the same in both.](assets/flow-and-speed.svg)
<figcaption>Figure 5.4-1. The same flow rate has a higher velocity where the cross-sectional area is smaller. Simplified drawing.</figcaption>
</figure>

The velocity matters because the oil rubs on the wall of the line. The pressure that this friction uses increases rapidly with the velocity, and the power that it removes from the oil is converted into heat. Designers therefore limit the velocity: a common guide is approximately 20 ft/s (6 m/s) in a pressure line, 10 ft/s (3 m/s) in a return line and 4 ft/s (1.2 m/s) in a suction line. Chapter 12 covers the sizing of lines.

## The continuity equation

Consider a line that changes in diameter. The oil is nearly incompressible, and none of it leaves the line, so the volume that passes one section in each second also passes every other section in that second. The flow rate is the same in every section:

\[
Q = A_1 \times v_1 = A_2 \times v_2
\]

where \( A_1 \) and \( v_1 \) are the area and the velocity in the first section, and \( A_2 \) and \( v_2 \) are those in the second. This is the **continuity equation**. Solved for the second velocity, with the areas of two circles:

\[
v_2 = v_1 \times \frac{A_1}{A_2} = v_1 \times \left( \frac{d_1}{d_2} \right)^2
\]

The velocity depends on the square of the ratio of the diameters. One half of the diameter gives one quarter of the area and four times the velocity.

<iframe class="interactive" src="interactive/continuity.html" title="The same flow rate in two pipe sizes: sliders for the left diameter, the right diameter and the flow rate, a drawing of a line with two sections and moving blocks of oil, the area and velocity calculation for each section, and tiles that state the two areas and the two velocities"></iframe>

[Open the animation in a new tab](interactive/continuity.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the two areas and the two velocities. Multiply each area by its velocity, and compare the two products.
3. Make the right diameter one half of the left diameter, and then one third.
4. Double the flow rate. Determine what happens to both velocities.

## Hydraulic power

Lesson 5.1 stated that the hydraulic power is the pressure multiplied by the flow rate. The relation follows from mechanics. A cylinder moves a load with the force \( F \) at the speed \( v \), and mechanical power is force multiplied by speed. The force is \( F = p \times A \), and the speed is \( v = Q / A \):

\[
P = F \times v = (p \times A) \times \frac{Q}{A} = p \times Q
\]

The area cancels. The hydraulic power is the pressure multiplied by the flow rate at any point of the system: at the pump outlet, in a hose or at an actuator.

<p class="table-caption">Table 5.4-1. Flow rate, pressure and power.</p>

| Quantity | Determined by | What it determines at the actuator |
| --- | --- | --- |
| Flow rate | The pump: its displacement and its shaft speed | Speed |
| Pressure | The load, up to the relief valve setting | Force |
| Flow rate and pressure together | | Power |

No machine transmits all of the power that it receives. The **efficiency** of a pump is the hydraulic power at its outlet divided by the mechanical power at its shaft. The engine must supply the hydraulic power divided by the efficiency, written as a decimal:

\[
P_\text{engine} = \frac{P_\text{hydraulic}}{\eta}
\]

Lesson 5.5 examines the efficiency of a pump.

The power that the engine supplies has only three destinations. Part of it reaches the load as useful work. Part of it is lost in the pump. And part of it is lost between the pump and the load, as a pressure loss in the lines and the valves multiplied by the flow rate. Every part that does not reach the load is converted into heat in the oil. When the relief valve is open, the oil passes from high pressure to low pressure without doing work, so all of the hydraulic power is converted into heat.

## Worked example: the faster log splitter

=== "US customary"

    Given: the log splitter has pressure hoses with an inside diameter of 1/2 in. The original pump delivers 11 gpm, and the new pump delivers 22 gpm. In a hard log the pressure at the pump is 2,000 psi. The efficiency of the pump is 85%.

    Find: (a) the velocity of the oil in the hose with each pump, (b) the hydraulic power and the engine power with the new pump at 2,000 psi, and (c) the smallest hose for the new pump at a velocity of 20 ft/s.

    Step 1: Flow rates. The original pump delivers \( 11 \times 231 / 60 = 42.4 \) in³/s, and the new pump delivers 84.7 in³/s.

    Step 2: Cross-sectional area of the hose.

    \[
    A = \frac{\pi \times (0.5\ \text{in})^2}{4} = 0.196\ \text{in}^2
    \]

    Step 3: Velocities. The velocity of the oil is the flow rate divided by the cross-sectional area of the hose.

    \[
    v = \frac{42.4\ \text{in}^3/\text{s}}{0.196\ \text{in}^2} = 216\ \frac{\text{in}}{\text{s}} = 18\ \frac{\text{ft}}{\text{s}} \qquad v = \frac{84.7\ \text{in}^3/\text{s}}{0.196\ \text{in}^2} = 432\ \frac{\text{in}}{\text{s}} = 36\ \frac{\text{ft}}{\text{s}}
    \]

    Step 4: Hydraulic power with the new pump.

    \[
    P = p \times Q = 2{,}000\ \frac{\text{lb}}{\text{in}^2} \times 84.7\ \frac{\text{in}^3}{\text{s}} = 169{,}400\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{169{,}400}{6{,}600} = 25.7\ \text{hp}
    \]

    Step 5: Engine power.

    \[
    P_\text{engine} = \frac{25.7\ \text{hp}}{0.85} = 30.2\ \text{hp}
    \]

    Step 6: Hose for 20 ft/s, which is 240 in/s.

    \[
    A = \frac{Q}{v} = \frac{84.7\ \text{in}^3/\text{s}}{240\ \text{in/s}} = 0.353\ \text{in}^2 \qquad d = \sqrt{\frac{4 \times 0.353}{\pi}} = 0.67\ \text{in}
    \]

    The next standard hose has an inside diameter of 3/4 in.

    With the original pump the velocity was 18 ft/s, within the guide. With the new pump it is 36 ft/s, almost twice the guide, and the hard log requires an engine of 30 hp.

=== "SI (metric)"

    Given: the log splitter has pressure hoses with an inside diameter of 12.5 mm. The original pump delivers 40 L/min, and the new pump delivers 80 L/min. In a hard log the pressure at the pump is 14 MPa. The efficiency of the pump is 85%.

    Find: (a) the velocity of the oil in the hose with each pump, (b) the hydraulic power and the engine power with the new pump at 14 MPa, and (c) the smallest hose for the new pump at a velocity of 6 m/s.

    Step 1: Flow rates. The original pump delivers 666,667 mm³/s, and the new pump delivers 1,333,333 mm³/s, which is 0.001333 m³/s.

    Step 2: Cross-sectional area of the hose.

    \[
    A = \frac{\pi \times (12.5\ \text{mm})^2}{4} = 122.7\ \text{mm}^2
    \]

    Step 3: Velocities. The velocity of the oil is the flow rate divided by the cross-sectional area of the hose.

    \[
    v = \frac{666{,}667\ \text{mm}^3/\text{s}}{122.7\ \text{mm}^2} = 5{,}430\ \frac{\text{mm}}{\text{s}} = 5.4\ \frac{\text{m}}{\text{s}} \qquad v = \frac{1{,}333{,}333}{122.7} = 10{,}870\ \frac{\text{mm}}{\text{s}} = 10.9\ \frac{\text{m}}{\text{s}}
    \]

    Step 4: Hydraulic power with the new pump.

    \[
    P = p \times Q = 14{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.001333\ \frac{\text{m}^3}{\text{s}} = 18{,}670\ \text{W} = 18.7\ \text{kW}
    \]

    Step 5: Engine power.

    \[
    P_\text{engine} = \frac{18.7\ \text{kW}}{0.85} = 22.0\ \text{kW}
    \]

    Step 6: Hose for 6 m/s, which is 6,000 mm/s.

    \[
    A = \frac{Q}{v} = \frac{1{,}333{,}333\ \text{mm}^3/\text{s}}{6{,}000\ \text{mm/s}} = 222\ \text{mm}^2 \qquad d = \sqrt{\frac{4 \times 222}{\pi}} = 16.8\ \text{mm}
    \]

    The next standard hose has an inside diameter of 19 mm.

    With the original pump the velocity was 5.4 m/s, within the guide. With the new pump it is 10.9 m/s, almost twice the guide, and the hard log requires an engine of 22 kW.

The pressure and the flow rate are assumed constant, and the efficiency of 85% is an example. The pressure losses in the hoses themselves are not calculated here.

## Back to the faster log splitter

The question was what happens to the oil in a hose when the flow rate doubles, and where the power of the engine goes.

In the same hose, twice the flow rate has twice the velocity. The friction of the oil on the wall increases much more than the velocity, so the hoses use a larger part of the pressure, and this power heats the oil and the hoses. The pressure that the hoses use is added to the pressure that the log requires, so the pump reaches its second stage, or the relief valve setting, sooner, and the cycle is longer than the calculation predicted. At the same pressure the engine must also supply twice the hydraulic power.

A faster machine is therefore not obtained from the pump alone. The lines, the valve and the engine must suit the new flow rate.

## Check your understanding

Check your understanding 1: Flow rate without load
{ .q-title }

A pump delivers its full flow rate through the DCV to the reservoir at a pressure of approximately zero. How much hydraulic power does it transmit?

??? question answer "Answer"
    Almost none. The hydraulic power is the pressure multiplied by the flow rate, and the pressure is approximately zero. A pump that only circulates oil requires little power from the engine.

Check your understanding 2: A smaller hose
{ .q-title }

A hose is replaced by one with one half of the inside diameter. The flow rate is the same. How does the velocity of the oil change?

??? question answer "Answer"
    It is four times as high. One half of the diameter gives one quarter of the cross-sectional area. A frequent incorrect answer is "twice", which forgets that the area depends on the square of the diameter.

Check your understanding 3: A slow loader
{ .q-title }

A loader lifts its rated load, but more slowly than one year ago. Is the fault more probably in the flow rate or in the pressure?

??? question answer "Answer"
    In the flow rate. The loader still lifts the load, so the pressure is sufficient. The speed depends on the flow rate that reaches the cylinders. Possible causes are a worn pump, a blocked filter or an internal leak.

## What to remember

- The flow rate is the volume of oil in a unit of time. Calculations require in³/s, or m³/s and mm³/s.
- The velocity of the oil in a line is the flow rate divided by the cross-sectional area of the line, \( v = Q / A \).
- Continuity: the flow rate is the same in every section of a line, \( A_1 \times v_1 = A_2 \times v_2 \). One half of the diameter gives four times the velocity.
- The hydraulic power is the pressure multiplied by the flow rate, \( P = p \times Q \), because \( F = p \times A \) and \( v = Q / A \).
- The engine supplies the hydraulic power divided by the efficiency of the pump.
- Power that does not reach the load is converted into heat. An open relief valve converts all of the hydraulic power into heat.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. The flow rate in a hose doubles. What happens to the velocity of the oil?**

- It stays the same
- It increases by approximately 40%
- It doubles

The velocity is the flow rate divided by the cross-sectional area of the hose.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. Oil passes from a line of 1 in (25 mm) into a line of 1/2 in (12.5 mm). How does its velocity change?**

- It is four times as high
- It is twice as high
- It is one half

The smaller line has one quarter of the cross-sectional area, and the flow rate is the same.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A pump delivers 10 gpm (40 L/min). In which case does it transmit the most hydraulic power?**

- The oil returns through the DCV to the reservoir
- The oil passes through the open relief valve
- The cylinder extends without load

The power is the pressure multiplied by the flow rate, and the pressure is highest at the relief valve setting. None of this power does useful work.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A pump transmits 10 hp (7.5 kW) of hydraulic power with an efficiency of 80%. What power must the engine supply?**

- 8 hp (6 kW)
- 12.5 hp (9.4 kW)
- 18 hp (13.5 kW)

The engine power is the hydraulic power divided by the efficiency: 10 / 0.80 = 12.5 hp (7.5 / 0.80 = 9.4 kW).
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. What becomes of the power that the engine supplies and that does not reach the load?**

- It is converted into heat in the oil
- It returns to the engine
- It is stored in the reservoir as pressure

Losses in the pump, the lines, the valves and an open relief valve all heat the oil.
{: .why }
</div>

## Practice questions

Practice 1: Convert the flow rate
{ .q-title }

=== "US customary"

    Convert 16 gpm to in³/s.

    ??? question answer "Answer"
        \( 16 \times 231 / 60 = 61.6 \) in³/s.

=== "SI (metric)"

    Convert 60 L/min to m³/s and to mm³/s.

    ??? question answer "Answer"
        \( 60 / 60{,}000 = 0.001 \) m³/s, which is 1,000,000 mm³/s.

Practice 2: Velocity in a hose
{ .q-title }

=== "US customary"

    A flow rate of 16 gpm passes through a hose with an inside diameter of 3/4 in. Calculate the velocity of the oil, and compare it with the guide of 20 ft/s for a pressure line.

    ??? question answer "Answer"
        \( A = \pi \times 0.75^2 / 4 = 0.442 \) in². \( v = 61.6 / 0.442 = 139 \) in/s, which is 11.6 ft/s. This is within the guide.

=== "SI (metric)"

    A flow rate of 60 L/min passes through a hose with an inside diameter of 19 mm. Calculate the velocity of the oil, and compare it with the guide of 6 m/s for a pressure line.

    ??? question answer "Answer"
        \( A = \pi \times 19^2 / 4 = 283.5 \) mm². \( v = 1{,}000{,}000 / 283.5 = 3{,}527 \) mm/s, which is 3.5 m/s. This is within the guide.

Practice 3: Continuity
{ .q-title }

=== "US customary"

    Oil has a velocity of 6 ft/s in a line with an inside diameter of 1 in. The line narrows to 5/8 in. Calculate the velocity in the narrow section.

    ??? question answer "Answer"
        \( v_2 = 6 \times (1 / 0.625)^2 = 6 \times 2.56 = 15.4 \) ft/s.

=== "SI (metric)"

    Oil has a velocity of 2 m/s in a line with an inside diameter of 25 mm. The line narrows to 16 mm. Calculate the velocity in the narrow section.

    ??? question answer "Answer"
        \( v_2 = 2 \times (25 / 16)^2 = 2 \times 2.44 = 4.9 \) m/s.

Practice 4: Power of a pump
{ .q-title }

=== "US customary"

    A pump delivers 16 gpm at 2,200 psi with an efficiency of 88%. Calculate (a) the hydraulic power and (b) the engine power.

    ??? question answer "Answer"
        (a) \( 2{,}200 \times 61.6 = 135{,}500\ \text{in} \cdot \text{lb/s} \), which is \( 135{,}500 / 6{,}600 = 20.5 \) hp. (b) \( 20.5 / 0.88 = 23.3 \) hp.

=== "SI (metric)"

    A pump delivers 60 L/min at 15 MPa with an efficiency of 88%. Calculate (a) the hydraulic power and (b) the engine power.

    ??? question answer "Answer"
        (a) \( 15{,}000{,}000 \times 0.001 = 15{,}000 \) W, which is 15 kW. (b) \( 15 / 0.88 = 17.0 \) kW.

Practice 5: Heat at the relief valve
{ .q-title }

=== "US customary"

    An operator holds the lever after the cylinder has reached the end of its stroke. The pump delivers 11 gpm, and the relief valve setting is 2,500 psi. Calculate the power that is converted into heat.

    ??? question answer "Answer"
        \( 2{,}500 \times 42.4 = 106{,}000\ \text{in} \cdot \text{lb/s} \), which is 16 hp. All of it heats the oil.

=== "SI (metric)"

    An operator holds the lever after the cylinder has reached the end of its stroke. The pump delivers 40 L/min, and the relief valve setting is 17.5 MPa. Calculate the power that is converted into heat.

    ??? question answer "Answer"
        \( 17{,}500{,}000 \times 0.000667 = 11{,}700 \) W, which is 11.7 kW. All of it heats the oil.

Practice 6: A tractor and an implement
{ .q-title }

The specifications of a tractor state 20 gpm (75 L/min) at the remote couplers and a system pressure of 2,900 psi (20 MPa). An implement with a hydraulic fan motor requires 12 gpm (45 L/min) at 2,300 psi (16 MPa). (a) Calculate the largest hydraulic power that the tractor can supply. (b) Calculate the power that the implement requires. (c) Is the tractor suitable for this requirement?

??? question answer "Answer"
    (a) US customary: \( 2{,}900 \times 77.0 / 6{,}600 = 33.8 \) hp. SI: \( 20{,}000{,}000 \times 0.00125 = 25{,}000 \) W, which is 25 kW. (b) US customary: \( 2{,}300 \times 46.2 / 6{,}600 = 16.1 \) hp. SI: \( 16{,}000{,}000 \times 0.00075 = 12{,}000 \) W, which is 12 kW. (c) Yes. The flow rate and the pressure that the implement requires are both below the values of the tractor.

## Challenge problem

A custom-built log splitter has a pump of 16 gpm (60 L/min), pressure hoses with an inside diameter of 1/2 in (12.5 mm) and an engine that supplies 13 hp (9.7 kW) to the pump. The efficiency of the pump is 85%. (a) Calculate the velocity of the oil in the pressure hoses, and compare it with the guide for a pressure line. (b) Calculate the highest pressure at which the engine can drive this single-stage pump at its full flow rate. (c) The relief valve setting is 2,500 psi (17.5 MPa). State what happens in a log that requires this pressure. (d) Propose two changes to the machine, and give the reason for each.

??? question "What a good answer includes"
    - US customary: (a) 16 gpm is 61.6 in³/s, and the hose area is 0.196 in², so the velocity is 314 in/s, which is 26 ft/s. This exceeds the guide of 20 ft/s. (b) The hydraulic power that is available is 13 × 0.85 = 11.05 hp, which is \( 72{,}900\ \text{in} \cdot \text{lb/s} \). The pressure is 72,900 / 61.6 = 1,180 psi.
    - SI: (a) 60 L/min is 1,000,000 mm³/s, and the hose area is 122.7 mm², so the velocity is 8,150 mm/s, which is 8.2 m/s. This exceeds the guide of 6 m/s. (b) The hydraulic power that is available is 9.7 × 0.85 = 8.25 kW. The pressure is 8,250 / 0.001 = 8,250,000 Pa, which is 8.25 MPa.
    - (c) The engine cannot supply the power for the full flow rate above approximately 1,180 psi (8.25 MPa). It slows down and stalls before the relief valve opens.
    - (d) A two-stage pump, so that the flow rate is reduced at high pressure and the engine can supply the power. Pressure hoses with an inside diameter of 5/8 in or 3/4 in (16 mm or 19 mm), so that the velocity and the heat in the hoses decrease.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[DCV]: directional control valve
