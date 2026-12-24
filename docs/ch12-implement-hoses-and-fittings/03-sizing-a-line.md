# Lesson 12.3 The Size of a Line: Velocity and Pressure Rating

<p class="lesson-path">Chapter 12. Connecting an Implement: Hoses, Tubes and Fittings | Lesson 12.3 of 3</p>

A planter receives 10 gpm (40 L/min) from the tractor through a pressure hose with an inside diameter of 1/2 in (12.5 mm) and a length of 10 ft (3 m). The hose is worn and must be replaced. The parts store has a hose of 3/8 in (10 mm) with the same fittings and a higher working pressure. It costs less, and it bends more easily.

The question for this lesson: is a smaller hose with a higher pressure rating a suitable replacement, and how is the size of a line selected?

After this lesson, you will be able to:

- Explain why the velocity of the oil determines the inside diameter of a line.
- Apply the velocity guidelines for pressure lines, return lines and pump inlet lines.
- Calculate the minimum inside diameter for a flow rate, and select a standard size.
- Read a nomogram for the size of a line.
- Distinguish the working pressure from the burst pressure, and select a hose by its working pressure.

The lesson builds on earlier lessons: the velocity of the oil in a line is the flow rate divided by the inside area, \( v = Q / A \), and power that is lost in a line becomes heat (Lesson 5.4); only the pressure of the atmosphere fills a pump, so the inlet line can lose very little pressure (Lesson 2.3); and the sizes and laylines of hoses (Lesson 12.2).

## Replace the hose by a smaller one

The animation shows one line between a pump and a valve. At the start, it has the values of the planter hose.

<iframe class="interactive" src="interactive/line-sizing.html" title="The size of a line: buttons for a pressure line, a return line or a pump inlet line, sliders for the flow rate and the length, a list of inside diameters, a drawing with bars for the velocity of the oil and the pressure loss, and a table that states the velocity, the guideline, the minimum diameter, the pressure loss and the power lost as heat"></iframe>

[Open the animation in a new tab](interactive/line-sizing.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the velocity of the oil and the pressure loss for the pressure line at the start values.
3. Select the next smaller inside diameter. Compare the velocity, the pressure loss and the power lost as heat.
4. Select the smallest diameter in the list. Read the message.
5. Select **Reset**, and then **Return**. Find the smallest diameter that meets the guideline.
6. Select **Pump inlet**. Find the smallest diameter that meets the guideline. Compare the three sizes.
7. For one line, double the length. Observe the change of the pressure loss.

## The size of a line determines the velocity of the oil

The pump determines the flow rate. The line does not change it: the same volume passes each second through a large line or a small one. The size of the line determines the velocity of the oil.

\[
v = \frac{Q}{A} \qquad A = \frac{\pi d^2}{4}
\]

The area depends on the square of the diameter. For the same flow rate, a line with half the inside diameter has four times the velocity.

Oil that moves along a wall loses pressure by friction. The pressure that is lost does no work at the actuator. Its power becomes heat (Lesson 5.4).

The loss increases strongly as the line becomes smaller. For the same flow rate, a line with half the inside diameter loses approximately 16 times the pressure, and more when the flow is turbulent.

Two consequences follow.

- A line that is too small wastes power and heats the oil. Less pressure remains at the actuator, so its force is lower. If the pressure at the pump reaches the relief valve setting, a part of the flow rate leaves through the relief valve, and the actuator is also slower.
- A line that is larger than required operates correctly. It costs more, it is heavier, and it is more difficult to route.

The size of a line is therefore selected so that the velocity of the oil is at or below a guideline.

## Velocity guidelines

The three kinds of line have different guidelines, because a pressure loss has a larger effect where the pressure is low.

<p class="table-caption">Table 12.3-1. Common guidelines for the maximum velocity of the oil. For a real machine, the values of the manufacturer of the hose or of the machine apply.</p>

| Line | Maximum velocity | Reason |
| --- | --- | --- |
| Pressure line | 20 ft/s (6 m/s) | A small loss is a small fraction of a high pressure |
| Return line | 10 ft/s (3 m/s) | Pressure in the return line acts against the actuators, and it loads seals and filters |
| Pump inlet line | 4 ft/s (1.2 m/s) | Only the pressure of the atmosphere moves the oil to the pump. A small loss can cause cavitation |

For this reason, the three lines of one circuit have three sizes for the same flow rate. The inlet line is the largest, and the pressure line is the smallest.

The guidelines are not exact limits. A short line can accept a higher velocity, and a long line requires a lower velocity, because the pressure loss is proportional to the length.

## From the flow rate to the diameter

The steps are the reverse of the calculation of the velocity in Lesson 5.4.

1. Convert the flow rate to volume per second.
2. Divide by the maximum velocity. The result is the minimum area: \( A = Q / v \).
3. Convert the area to a diameter:

    \[
    d = \sqrt{\frac{4A}{\pi}}
    \]

4. Select the next larger standard size.

## A chart for the size of a line: the nomogram

Hose catalogs and textbooks contain a chart for these steps, a **nomogram**. It has three scales: the flow rate, the inside diameter and the velocity of the oil. A straight line through two known values crosses the third scale at the result. No calculation is required.

The type of line is selected first: suction, return or pressure. This fixes the velocity. The flow rate of the pump is then marked. The line through the two points crosses the middle scale at the inside diameter. A **suction line** is another name for the pump inlet line.

The nomogram below operates in the same way, and its line can be moved.

<iframe class="interactive" src="interactive/nomogram.html" title="A nomogram for the size of a line: three vertical scales for the flow rate, the inside diameter and the velocity of the oil, joined by a straight line that can be moved. The type of line fixes the velocity, and the flow rate of the pump gives the hose size. A second mode gives the velocity for a flow rate and a size. A table states the reading"></iframe>

[Open the nomogram in a new tab](interactive/nomogram.html){target="_blank" rel="noopener"}

1. Select the type of line: **Suction (pump inlet)**, **Return** or **Pressure**. This fixes the velocity on the right scale at the guideline for that line.
2. Set the flow rate of the pump on the left scale. Drag the handle, or use the slider.
3. Read the point where the line crosses the middle scale. This is the minimum inside diameter. Select the next standard hose size above it.
4. Keep the flow rate, and select the other two types of line. Compare the three sizes.
5. Select **Check a size** for the other direction: set a flow rate and a hose size, and read the velocity.

The colored parts of the velocity scale show the guidelines of Table 12.3-1. The nomogram solves only \( v = Q / A \). It does not show the pressure loss, which the first animation shows.

## The pressure rating

The size is one half of the selection. The other half is the strength.

- The **working pressure** of a hose is the highest pressure for continuous use. It is the value on the layline. It is equal to or higher than the highest pressure that can occur in the line. In most lines, this is the relief valve setting. At the rod end of a cylinder, it can be higher (Lesson 12.1).
- The **burst pressure** is the pressure at which a new hose fails in a test. For most hydraulic hose, it is four times the working pressure. The burst pressure is a safety margin. It is not a pressure for use.

The margin has reasons. The pressure in a real system rises above the relief valve setting for an instant when a valve closes or a load stops suddenly. A hose also loses strength with age, heat, bending and wear.

Two further points apply.

- For the same construction, a larger hose often has a lower working pressure. The rating is checked for the selected size.
- A line is as strong as its weakest part. Fittings, adapters and quick couplers have their own pressure ratings.

Return lines and inlet lines carry a low pressure, so a lighter hose is sufficient. An inlet hose has a different requirement: it must not collapse when the pressure inside is below the pressure of the atmosphere outside. A hose for inlet lines has a wire spiral for this purpose.

## Losses that the calculation does not include

The method of this lesson treats a straight line. A real line has further losses.

- Reducers and quick couplers: an adapter that reduces the size is a narrow place in the line. One small adapter or one small quick coupler can limit a whole circuit.
- Long lines: the hoses to the rear of a wide planter or an air seeder can be 30 ft (10 m) long or more. The loss is proportional to the length, so these lines are selected one size larger.
- Cold oil: oil of high viscosity loses considerably more pressure in the same line (Lesson 2.2). A line that is correct in summer can limit an implement on a cold morning until the oil is warm.

## Worked example: the lines of a pump

=== "US customary"

    Given: a pump delivers 16 gpm. The relief valve setting is 2,500 psi. The standard inside diameters of hose are 3/8, 1/2, 5/8, 3/4, 1, 1-1/4 and 1-1/2 in.

    Find: the size of the pressure line and the required working pressure of its hose. Then the sizes of the return line and the inlet line.

    Step 1: Flow rate in consistent units.

    \[
    Q = 16\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 61.6\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 2: Maximum velocity in consistent units. The guideline for a pressure line is 20 ft/s.

    \[
    20\ \frac{\text{ft}}{\text{s}} \times \frac{12\ \text{in}}{1\ \text{ft}} = 240\ \frac{\text{in}}{\text{s}}
    \]

    Step 3: Minimum area.

    \[
    A = \frac{Q}{v} = \frac{61.6\ \text{in}^3/\text{s}}{240\ \text{in/s}} = 0.257\ \text{in}^2
    \]

    Step 4: Minimum diameter.

    \[
    d = \sqrt{\frac{4 \times 0.257\ \text{in}^2}{\pi}} = 0.572\ \text{in}
    \]

    Step 5: Standard size. 1/2 in (0.500 in) is too small. The next larger size is 5/8 in (0.625 in), a -10 hose.

    Step 6: Velocity in the selected hose.

    \[
    A = \frac{\pi \times (0.625\ \text{in})^2}{4} = 0.307\ \text{in}^2 \qquad v = \frac{61.6\ \text{in}^3/\text{s}}{0.307\ \text{in}^2} = 201\ \frac{\text{in}}{\text{s}} = 16.7\ \frac{\text{ft}}{\text{s}}
    \]

    Step 7: Pressure rating. The hose requires a working pressure of at least 2,500 psi. A -10 hose with a working pressure of 3,000 psi is suitable.

    Step 8: The other lines. The same steps with 10 ft/s give 0.81 in for the return line: 1 in is selected. With 4 ft/s, they give 1.28 in for the inlet line: 1-1/2 in is selected.

    For 16 gpm, the pressure line is 5/8 in, the return line is 1 in, and the inlet line is 1-1/2 in. A pressure hose of 1/2 in would carry the oil at 26 ft/s, which is above the guideline.

=== "SI (metric)"

    Given: a pump delivers 60 L/min. The relief valve setting is 17.5 MPa. The standard inside diameters of hose are 10, 12.5, 16, 19, 25, 31.5 and 38 mm.

    Find: the size of the pressure line and the required working pressure of its hose. Then the sizes of the return line and the inlet line.

    Step 1: Flow rate in consistent units.

    \[
    Q = 60\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000{,}000\ \text{mm}^3}{1\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 1{,}000{,}000\ \frac{\text{mm}^3}{\text{s}}
    \]

    Step 2: Maximum velocity in consistent units. The guideline for a pressure line is 6 m/s.

    \[
    6\ \frac{\text{m}}{\text{s}} \times \frac{1{,}000\ \text{mm}}{1\ \text{m}} = 6{,}000\ \frac{\text{mm}}{\text{s}}
    \]

    Step 3: Minimum area.

    \[
    A = \frac{Q}{v} = \frac{1{,}000{,}000\ \text{mm}^3/\text{s}}{6{,}000\ \text{mm/s}} = 166.7\ \text{mm}^2
    \]

    Step 4: Minimum diameter.

    \[
    d = \sqrt{\frac{4 \times 166.7\ \text{mm}^2}{\pi}} = 14.6\ \text{mm}
    \]

    Step 5: Standard size. 12.5 mm is too small. The next larger size is 16 mm (DN 16).

    Step 6: Velocity in the selected hose.

    \[
    A = \frac{\pi \times (16\ \text{mm})^2}{4} = 201.1\ \text{mm}^2 \qquad v = \frac{1{,}000{,}000\ \text{mm}^3/\text{s}}{201.1\ \text{mm}^2} = 4{,}970\ \frac{\text{mm}}{\text{s}} = 4.97\ \frac{\text{m}}{\text{s}}
    \]

    Step 7: Pressure rating. The hose requires a working pressure of at least 17.5 MPa. A DN 16 hose with a working pressure of 21 MPa is suitable.

    Step 8: The other lines. The same steps with 3 m/s give 20.6 mm for the return line: 25 mm is selected. With 1.2 m/s, they give 32.6 mm for the inlet line: 38 mm is selected.

    For 60 L/min, the pressure line is 16 mm, the return line is 25 mm, and the inlet line is 38 mm. A pressure hose of 12.5 mm would carry the oil at 8.1 m/s, which is above the guideline.

The guidelines are common values, and the sizes are examples of standard sizes. This is an ideal calculation for a straight line: fittings, bends and quick couplers add losses that it does not include.

## Back to the planter

The question was whether a smaller hose with a higher pressure rating is a suitable replacement.

=== "US customary"

    It is not suitable for the planter. At 10 gpm, the velocity in the hose of 1/2 in is 16.3 ft/s, which is within the guideline of 20 ft/s. In the hose of 3/8 in, it is 29 ft/s. The animation gives a pressure loss of approximately 12 psi for the hose of 1/2 in and 70 psi for the hose of 3/8 in, and the power lost as heat increases from 0.07 hp to 0.41 hp.

    The answer depends on the flow rate. The cultivator of Lesson 12.1 receives 4 gpm. At this flow rate, the velocity in a hose of 3/8 in is 11.6 ft/s, which is within the guideline.

=== "SI (metric)"

    It is not suitable for the planter. At 40 L/min, the velocity in the hose of 12.5 mm is 5.4 m/s, which is within the guideline of 6 m/s. In the hose of 10 mm, it is 8.5 m/s. The animation gives a pressure loss of approximately 93 kPa for the hose of 12.5 mm and 414 kPa for the hose of 10 mm, and the power lost as heat increases from 0.06 kW to 0.28 kW.

    The answer depends on the flow rate. The cultivator of Lesson 12.1 receives 15 L/min. At this flow rate, the velocity in a hose of 10 mm is 3.2 m/s, which is within the guideline.

The pressure rating states nothing about the inside diameter. A hose is selected in this order: the inside diameter for the flow rate, and then the working pressure for the highest pressure in the line.

## Check your understanding

Check your understanding 1: Three sizes
{ .q-title }

One pump has a small pressure hose, a larger return hose and a very large inlet hose. The flow rate in all three is the same. Why are the sizes different?

??? question answer "Answer"
    A pressure loss has a larger effect where the pressure is low. In the pressure line, a small loss is a small fraction of a high pressure. In the return line, it acts against the actuators and loads the filter. In the inlet line, only the pressure of the atmosphere moves the oil, so almost no loss is acceptable.

Check your understanding 2: The burst pressure
{ .q-title }

A hose has a working pressure of 3,000 psi (21 MPa) and a burst pressure of 12,000 psi (84 MPa). A neighbor states that it is safe at 6,000 psi (42 MPa), "because that is only half of the burst pressure." What is the error?

??? question answer "Answer"
    The working pressure is the limit for use. The burst pressure is measured on a new hose in a test. The margin between them covers pressure peaks, age, heat, bending and wear. A hose that is used above its working pressure can burst without warning.

Check your understanding 3: A longer hose
{ .q-title }

The same hose is made twice as long. How does the pressure loss change?

??? question answer "Answer"
    It doubles. Each unit of length loses the same pressure at the same flow rate. For this reason, the long lines to the rear of a large implement are one size larger.

Check your understanding 4: Half the diameter
{ .q-title }

The inside diameter of a line is halved, and the flow rate is the same. By which factor does the velocity change?

??? question answer "Answer"
    By a factor of 4. The area depends on the square of the diameter, so half the diameter is one quarter of the area, and \( v = Q / A \).

## What to remember

- The pump determines the flow rate. The size of the line determines the velocity of the oil: \( v = Q / A \).
- A smaller line has a higher velocity, a considerably larger pressure loss and more heat.
- Common guidelines are 20 ft/s (6 m/s) for pressure lines, 10 ft/s (3 m/s) for return lines and 4 ft/s (1.2 m/s) for pump inlet lines.
- The size of a line: \( A = Q / v \), then \( d = \sqrt{4A / \pi} \), then the next larger standard size. A nomogram gives the same result with a straight line.
- The working pressure of the hose is at least the highest pressure in the line. The burst pressure is a safety margin and not a pressure for use.
- The pressure rating is checked for the selected size, and for the fittings and the couplers.
- The calculation is for a straight line. Reducers, couplers, long lines and cold oil add losses.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What determines the velocity of the oil in a line?**

- The flow rate and the inside diameter of the line
- The pressure
- The length of the line

The velocity is the flow rate divided by the inside area.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which velocity guideline does this book use for pressure lines?**

- 4 ft/s (1.2 m/s)
- 10 ft/s (3 m/s)
- 20 ft/s (6 m/s)

Pressure lines 20 ft/s, return lines 10 ft/s, pump inlet lines 4 ft/s.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Which line of a system requires the largest diameter for the same flow rate?**

- The pressure line
- The return line
- The pump inlet line

The inlet line has the lowest velocity guideline, because only the pressure of the atmosphere moves the oil into the pump.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The calculation gives a diameter between two standard sizes. Which size is selected?**

- The smaller size
- The larger size
- Either size

The larger size keeps the velocity below the guideline.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What is the burst pressure of a hose?**

- The pressure for continuous use
- The pressure at which a new hose fails in a test
- The relief valve setting

A hose is selected by its working pressure. The burst pressure is a safety margin.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. A hose is replaced by a hose of the same size with twice the length. How does the pressure loss change?**

- It doubles
- It remains the same
- It becomes four times as large

The pressure loss is proportional to the length.
{: .why }
</div>

## Practice questions

Practice 1: The size of a pressure line
{ .q-title }

=== "US customary"

    A circuit carries 8 gpm. Use the guideline of 20 ft/s. Calculate the minimum inside diameter, and select from 1/4, 3/8, 1/2 and 5/8 in.

    ??? question answer "Answer"
        \( Q = 8 \times 231 / 60 = 30.8 \) in³/s. \( A = 30.8 / 240 = 0.128 \) in². \( d = \sqrt{4 \times 0.128 / \pi} = 0.404 \) in. The size is 1/2 in.

=== "SI (metric)"

    A circuit carries 30 L/min. Use the guideline of 6 m/s. Calculate the minimum inside diameter, and select from 6.3, 10, 12.5 and 16 mm.

    ??? question answer "Answer"
        \( Q = 500{,}000 \) mm³/s. \( A = 500{,}000 / 6{,}000 = 83.3 \) mm². \( d = \sqrt{4 \times 83.3 / \pi} = 10.3 \) mm. The size is 12.5 mm.

Practice 2: The order of the sizes
{ .q-title }

Place these three lines of one pump in the order of their size, from the smallest to the largest: return line, pump inlet line, pressure line.

??? question answer "Answer"
    Pressure line, return line, pump inlet line.

Practice 3: Select by pressure
{ .q-title }

=== "US customary"

    A relief valve setting is 2,800 psi. Three hoses of the correct size are available, with working pressures of 2,250 psi, 3,000 psi and 4,000 psi. Which are suitable?

    ??? question answer "Answer"
        The hose with 3,000 psi and the hose with 4,000 psi. The working pressure of 2,250 psi is below the highest pressure in the line.

=== "SI (metric)"

    A relief valve setting is 19 MPa. Three hoses of the correct size are available, with working pressures of 16 MPa, 21 MPa and 28 MPa. Which are suitable?

    ??? question answer "Answer"
        The hose with 21 MPa and the hose with 28 MPa. The working pressure of 16 MPa is below the highest pressure in the line.

Practice 4: Use the nomogram
{ .q-title }

=== "US customary"

    Use the nomogram. A pump delivers 20 gpm. Select each type of line in turn. Find the standard size for (a) the pressure line, (b) the return line and (c) the suction line.

    ??? question answer "Answer"
        (a) 3/4 in (the minimum diameter is 0.64 in). (b) 1 in (0.90 in). (c) 1-1/2 in (1.43 in).

=== "SI (metric)"

    Use the nomogram. A pump delivers 80 L/min. Select each type of line in turn. Find the standard size for (a) the pressure line, (b) the return line and (c) the suction line.

    ??? question answer "Answer"
        (a) 19 mm (the minimum diameter is 16.8 mm). (b) 25 mm (23.8 mm). (c) 38 mm (37.6 mm).

Practice 5: Use the animation
{ .q-title }

Use the first animation with the start values for the flow rate and the length. Select the pressure line. By which factor does the pressure loss change from the start size to the next smaller size?

??? question answer "Answer"
    In US customary units, from approximately 12 psi in the hose of 1/2 in to approximately 70 psi in the hose of 3/8 in: almost 6 times. In SI units, from approximately 93 kPa in the hose of 12.5 mm to approximately 414 kPa in the hose of 10 mm: more than 4 times. The factors differ because 10 mm is larger than 3/8 in.

Practice 6: A replaced section
{ .q-title }

The lift cylinders of a wide implement extend slowly. The hoses from the tractor are long, and a previous owner replaced one section by a smaller hose. Explain how this can cause the fault.

??? question answer "Answer"
    The velocity in the small section is high, and its pressure loss is large. Less pressure remains at the cylinders, and the oil is hotter. If the pressure at the pump reaches the relief valve setting, a part of the flow rate leaves through the relief valve, so the cylinders extend more slowly. The section is replaced by a hose of the correct inside diameter.

Practice 7: Explain
{ .q-title }

A student states: "A hose with a higher pressure rating is always a better replacement." Give one reason why this can be incorrect.

??? question answer "Answer"
    The pressure rating states nothing about the inside diameter. A stronger hose with a smaller inside diameter increases the velocity and the pressure loss. A hose with more layers of wire is also stiffer and has a larger minimum bend radius, so its correct routing can be difficult.

## Challenge problem

A pump delivers 22 gpm (80 L/min). Select the sizes of the pressure line, the return line and the pump inlet line with the velocity guidelines of this lesson. Select from the standard sizes 1/2, 5/8, 3/4, 1, 1-1/4 and 1-1/2 in (12.5, 16, 19, 25, 31.5 and 38 mm).

??? question "What a good answer includes"
    - The method: A = Q / v, then d = the square root of 4A / pi, then the next larger standard size.
    - US customary: the flow rate is 84.7 in³/s. Pressure line: 0.353 in², 0.67 in, so 3/4 in. Return line: 0.706 in², 0.95 in, so 1 in. Inlet line: 1.76 in², 1.50 in, so 1-1/2 in.
    - SI: the flow rate is 1,333,000 mm³/s. Pressure line: 222 mm², 16.8 mm, so 19 mm. Return line: 444 mm², 23.8 mm, so 25 mm. Inlet line: 1,111 mm², 37.6 mm, so 38 mm.
    - A check that each hose and its fittings have a rating for the pressure in that line.
    - A statement that the result is for straight lines, and that fittings and couplers add losses.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kPa]: kilopascals
*[gpm]: gallons per minute
