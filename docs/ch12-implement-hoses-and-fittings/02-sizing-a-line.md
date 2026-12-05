# Lesson 12.2 Sizing a Line: Velocity and Pressure Rating

<p class="lesson-path">Chapter 12. Connecting an Implement: Hoses, Tubes and Fittings | Lesson 12.2 of 2</p>

**A practical question.** A 1/2 in (12.5 mm) pressure hose on an implement must be replaced. The shop has a 3/8 in (10 mm) hose with the same fittings and a higher pressure rating. It is cheaper and easier to bend. Is it a good replacement?

## What you will be able to do

After this lesson, you will be able to:

- Explain why the oil speed decides the inside diameter of a line.
- Use speed guidelines for pressure lines, return lines and pump inlet lines.
- Calculate the smallest inside diameter for a flow and choose a standard size.
- Read a line sizing nomogram.
- Explain working pressure and burst pressure, and choose a hose by its working pressure.

## Before you start

This lesson uses these ideas:

- The speed of oil in a line is the flow divided by the inside area: \( v = Q / A \) (Lesson 5.4).
- Power that is lost in a line becomes heat (Lesson 5.4).
- Only air pressure fills a pump, so the inlet line must lose very little pressure (Lesson 2.3).
- Hose sizes and laylines (Lesson 12.1).

## The size of a line sets the oil speed

The pump sets the flow. The line does not change the flow: the same volume passes each second through a large line or a small one. What changes is the **speed** of the oil. In a small line the oil must move fast.

Fast oil rubs hard on the wall of the line. This friction uses pressure. The pressure that is lost does no work at the actuator. It becomes heat.

The loss rises very quickly as the line gets smaller. For the same flow, a line with half the inside diameter has four times the oil speed, and it loses about 16 times the pressure or more.

Two things follow:

- A line that is too small wastes power, heats the oil and makes the actuators slow and weak.
- A line that is larger than needed works well, but it costs more, weighs more and is harder to route.

So a line is sized to keep the oil speed at or below a guideline.

## Speed guidelines

The three kinds of line have different guidelines, because a pressure loss matters more where the pressure is low.

<p class="table-caption">Table 12.2-1. Common guidelines for the largest oil speed. Use the values of the hose or machine manufacturer for a real machine.</p>

| Line | Largest oil speed | Why |
| --- | --- | --- |
| Pressure line | 20 ft/s (6 m/s) | A small loss is a small part of a high pressure |
| Return line | 10 ft/s (3 m/s) | Pressure in the return line pushes back on the actuators and on seals and filters |
| Pump inlet line | 4 ft/s (1.2 m/s) | Only air pressure pushes the oil to the pump. A small loss can cause cavitation |

This is why the three lines of one circuit have three sizes for the same flow. The inlet line is the largest, the return line is in the middle and the pressure line is the smallest.

## From flow to diameter

The steps are the reverse of the speed calculation in Lesson 5.4:

1. Change the flow to volume per second.
2. Divide by the largest speed. This gives the smallest area: \( A = Q / v \).
3. Change the area to a diameter:

\[
d = \sqrt{\frac{4A}{\pi}}
\]

4. Choose the next **larger** standard size.

## A sizing chart: the nomogram

Hose catalogs and textbooks give a chart for these steps, called a **nomogram**. It has three scales: flow, inside diameter and oil speed. A straight line through any two known values crosses the third scale at the answer. No calculation is needed.

The usual use has three steps. First choose the type of line: suction, return or pressure. That fixes the oil speed. Then mark the flow from the pump. The line through the two points crosses the middle scale at the inside diameter. A **suction line** is another name for the pump inlet line.

The nomogram below works the same way, and you can move the line.

<iframe class="interactive" src="interactive/nomogram.html" title="Line sizing nomogram: three vertical scales for flow, inside diameter and oil speed, joined by a straight line that you can move. Choose the type of line, which fixes the oil speed, and set the flow from the pump to find the hose size. A second mode finds the oil speed from a flow and a size. A table states the reading"></iframe>

[Open the nomogram in a new tab](interactive/nomogram.html){target="_blank" rel="noopener"}

**Try this:**

1. Select the type of line: **Suction (pump inlet)**, **Return** or **Pressure**. This fixes the oil speed on the right scale at the guideline for that line.
2. Set the flow from the pump on the left scale. Drag the handle, or use the slider.
3. Read where the line crosses the middle scale. That is the smallest inside diameter. Choose the next standard hose size above it.
4. Keep the flow and select the other two types of line. Compare the three sizes.
5. Select **Check a size** to work the other way: set a flow and a hose size, and read the oil speed.

The colored parts of the speed scale show the guidelines of Table 12.2-1. The nomogram solves only \( v = Q / A \). It does not show the pressure loss, which the next animation does.

## Pressure rating

The size is one half of the choice. The other half is strength.

- The **working pressure** of a hose is the highest pressure for continuous use. It is the number on the layline. It must be equal to or higher than the highest pressure in that line, which is usually the relief valve setting.
- The **burst pressure** is the pressure at which a new hose fails in a test. For most hydraulic hose it is four times the working pressure. The burst pressure is a safety margin. It is not a pressure that you can use.

The margin exists for good reasons. The pressure in a real system jumps above the relief valve setting for an instant when a valve closes or a load stops suddenly. Hoses also get weaker with age, heat, bending and wear.

Two more points:

- **For the same construction, a larger hose often has a lower working pressure.** Check the rating of the size that you choose.
- **A system is as strong as its weakest part.** Fittings, adapters and quick couplers have their own pressure ratings.

Return lines and inlet lines carry low pressure, so they can use a lighter hose. An inlet hose has a different requirement: it must not collapse when the pressure inside is below the air pressure outside. Hose for inlet lines has a wire spiral for this.

## See it work

Choose the type of line, the flow, the inside diameter and the length. Predict first, then try each step.

<iframe class="interactive" src="interactive/line-sizing.html" title="Size a hydraulic line: buttons for pressure, return or pump inlet line, sliders for the flow and the length, a list of inside diameters, a drawing with bars for the oil speed and the pressure loss, and a table that states the speed, the guideline, the smallest diameter, the pressure loss and the power lost as heat"></iframe>

[Open the animation in a new tab](interactive/line-sizing.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Read the oil speed and the pressure loss for the pressure line at the start values.
3. Choose the next smaller inside diameter. Compare the speed, the pressure loss and the power lost as heat.
4. Choose the smallest diameter in the list. Read the message.
5. Select **Reset**, then select **Return**. Find the smallest diameter that meets the guideline.
6. Select **Pump inlet**. Find the smallest diameter that meets the guideline. Compare the three sizes.
7. For one line, double the length. See how the pressure loss changes.

The table beside the drawing states the same results as text.

## Worked example: size the lines for a pump

=== "US customary"

    **Given:** a pump delivers 16 gpm. The relief valve is set at 2,500 psi. Standard hose inside diameters are 3/8, 1/2, 5/8, 3/4, 1, 1-1/4 and 1-1/2 in.

    **Find:** the hose size for the pressure line, and the working pressure that the hose needs. Then the sizes for the return line and the inlet line.

    **Step 1. Flow in consistent units.**

    \[
    Q = 16\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 61.6\ \frac{\text{in}^3}{\text{s}}
    \]

    **Step 2. Largest speed in consistent units.** The guideline for a pressure line is 20 ft/s.

    \[
    20\ \frac{\text{ft}}{\text{s}} \times \frac{12\ \text{in}}{1\ \text{ft}} = 240\ \frac{\text{in}}{\text{s}}
    \]

    **Step 3. Smallest area.**

    \[
    A = \frac{Q}{v} = \frac{61.6\ \text{in}^3/\text{s}}{240\ \text{in/s}} = 0.257\ \text{in}^2
    \]

    **Step 4. Smallest diameter.**

    \[
    d = \sqrt{\frac{4 \times 0.257\ \text{in}^2}{\pi}} = 0.572\ \text{in}
    \]

    **Step 5. Standard size.** 1/2 in (0.500 in) is too small. The next larger size is 5/8 in (0.625 in), a -10 hose.

    **Step 6. Check the speed in the chosen hose.**

    \[
    A = \frac{\pi \times (0.625\ \text{in})^2}{4} = 0.307\ \text{in}^2 \qquad v = \frac{61.6}{0.307} = 201\ \frac{\text{in}}{\text{s}} = 16.7\ \frac{\text{ft}}{\text{s}}
    \]

    **Step 7. Pressure rating.** The hose needs a working pressure of at least 2,500 psi. A -10 hose rated at 3,000 psi is suitable.

    **The other lines.** The same steps with 10 ft/s give 0.81 in for the return line: choose 1 in. With 4 ft/s they give 1.28 in for the inlet line: choose 1-1/2 in.

    **What the answer means:** for 16 gpm, the pressure line is 5/8 in, the return line is 1 in and the inlet line is 1-1/2 in. A 1/2 in pressure hose would carry the oil at 26 ft/s, above the guideline.

=== "SI (metric)"

    **Given:** a pump delivers 60 L/min. The relief valve is set at 17.5 MPa (175 bar). Standard hose inside diameters are 10, 12.5, 16, 19, 25, 31.5 and 38 mm.

    **Find:** the hose size for the pressure line, and the working pressure that the hose needs. Then the sizes for the return line and the inlet line.

    **Step 1. Flow in consistent units.**

    \[
    Q = 60\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000{,}000\ \text{mm}^3}{1\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 1{,}000{,}000\ \frac{\text{mm}^3}{\text{s}}
    \]

    **Step 2. Largest speed in consistent units.** The guideline for a pressure line is 6 m/s.

    \[
    6\ \frac{\text{m}}{\text{s}} \times \frac{1{,}000\ \text{mm}}{1\ \text{m}} = 6{,}000\ \frac{\text{mm}}{\text{s}}
    \]

    **Step 3. Smallest area.**

    \[
    A = \frac{Q}{v} = \frac{1{,}000{,}000\ \text{mm}^3/\text{s}}{6{,}000\ \text{mm/s}} = 166.7\ \text{mm}^2
    \]

    **Step 4. Smallest diameter.**

    \[
    d = \sqrt{\frac{4 \times 166.7\ \text{mm}^2}{\pi}} = 14.6\ \text{mm}
    \]

    **Step 5. Standard size.** 12.5 mm is too small. The next larger size is 16 mm (DN 16).

    **Step 6. Check the speed in the chosen hose.**

    \[
    A = \frac{\pi \times (16\ \text{mm})^2}{4} = 201.1\ \text{mm}^2 \qquad v = \frac{1{,}000{,}000}{201.1} = 4{,}970\ \frac{\text{mm}}{\text{s}} = 4.97\ \frac{\text{m}}{\text{s}}
    \]

    **Step 7. Pressure rating.** The hose needs a working pressure of at least 17.5 MPa. A DN 16 hose rated at 21 MPa is suitable.

    **The other lines.** The same steps with 3 m/s give 20.6 mm for the return line: choose 25 mm. With 1.2 m/s they give 32.6 mm for the inlet line: choose 38 mm.

    **What the answer means:** for 60 L/min, the pressure line is 16 mm, the return line is 25 mm and the inlet line is 38 mm. A 12.5 mm pressure hose would carry the oil at 8.1 m/s, above the guideline.

**Assumptions:** the guidelines are common values, and the sizes are examples of standard sizes. Fittings, bends and quick couplers add losses that this method does not count. Short lines can accept a higher speed, and long lines need a lower one.

## Back to the practical question

The 3/8 in (10 mm) hose is not a good replacement, although its pressure rating is high enough. It has about 60% of the inside area of the 1/2 in (12.5 mm) hose, so the oil moves about 1.7 times as fast. The animation shows that the pressure loss is then several times larger. The implement gets slower, and the oil gets hotter. Match the inside diameter first, and then check the pressure rating.

## Check your understanding

??? question "Check your understanding 1: Three sizes"
    One pump has a small pressure hose, a larger return hose and a very large inlet hose. The flow in all three is the same. Why are the sizes different?

    **Answer:** a pressure loss matters more where the pressure is low. In the pressure line a small loss is a small part of a high pressure. In the return line it pushes back on the actuators and the filter. In the inlet line only air pressure moves the oil, so almost no loss is allowed.

??? question "Check your understanding 2: Burst pressure"
    A hose has a working pressure of 3,000 psi (21 MPa) and a burst pressure of 12,000 psi (84 MPa). A neighbor says that it is safe to use at 6,000 psi (42 MPa), "because that is only half of the burst pressure." What is wrong?

    **Answer:** the working pressure is the limit for use. The burst pressure is measured on a new hose in a test. The margin between them covers pressure peaks, aging, heat, bending and wear. A hose that is used above its working pressure can burst without warning.

??? question "Check your understanding 3: A longer hose"
    The same hose is made twice as long. How does the pressure loss change?

    **Answer:** it doubles. Each length of hose loses the same pressure at the same flow. This is why long runs to the rear of a large implement need a larger line.

## On the farm

**Adapters that reduce the size.** A reducer that is added to make two parts fit puts a narrow place in the line. A whole circuit can be limited by one small adapter or one small quick coupler.

**Long implements.** The hoses to a fan motor at the rear of a wide planter or an air seeder can be 30 ft (10 m) long or more. If the motor does not reach its speed, check the hose size and the couplers before you blame the motor or the tractor.

**Cold oil.** Thick oil loses far more pressure in the same line (Lesson 2.2). A line that is correct in summer can starve an implement on a cold morning until the oil warms.

**Return lines of hydraulic motors.** Some motors need a return line with very low pressure, or a separate small line for leakage oil, called a case drain. A return line that is too small can damage the shaft seal of the motor. Chapter 13 covers this.

## Common mistakes

- **Choosing a hose by its pressure rating only.** The size must also suit the flow.
- **Using a smaller hose because it is rated higher.** The oil speed, the pressure loss and the heat all rise.
- **Using the pressure-line size for the pump inlet.** The inlet line needs the lowest speed and the largest size.
- **Rounding down to the smaller standard size.** Choose the next larger size.
- **Treating the burst pressure as a working pressure.** It is a safety margin.

## Key points

- The pump sets the flow. The size of the line sets the oil speed.
- A smaller line gives a higher speed, a much larger pressure loss and more heat.
- Common speed guidelines are 20 ft/s (6 m/s) for pressure lines, 10 ft/s (3 m/s) for return lines and 4 ft/s (1.2 m/s) for pump inlet lines.
- To size a line: \( A = Q / v \), then \( d = \sqrt{4A / \pi} \), then the next larger standard size. A nomogram gives the same answer with a straight line.
- The working pressure of the hose must be at least the highest pressure in the line. The burst pressure is a safety margin, not a usable pressure.
- Check the pressure rating of the size that you choose, and of the fittings and couplers.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What sets the speed of the oil in a line?**

- The flow and the size of the line
- The pressure
- The length of the line

Speed is flow divided by the inside area.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which speed guideline does this book use for pressure lines?**

- 4 ft/s (1.2 m/s)
- 10 ft/s (3 m/s)
- 20 ft/s (6 m/s)

Pressure lines 20 ft/s, return lines 10 ft/s, pump inlet lines 4 ft/s.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Which line of a system needs the largest diameter for the same flow?**

- The pressure line
- The return line
- The pump inlet line

The inlet line has the lowest speed limit, because only air pressure pushes the oil into the pump.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The calculation gives a diameter between two standard sizes. Which do you choose?**

- The smaller size
- The larger size
- Either one

The larger size keeps the speed below the guideline.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What is the burst pressure of a hose?**

- The pressure at which it can work all day
- A safety margin above the working pressure
- The relief valve setting

Use the working pressure to choose a hose. Never use the burst pressure.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Size a pressure line"
    === "US customary"

        A circuit carries 8 gpm. Use the guideline of 20 ft/s. Find the smallest inside diameter and choose from 1/4, 3/8, 1/2 and 5/8 in.

        **Answer:** \( Q = 8 \times 231 / 60 = 30.8 \) in³/s. \( A = 30.8 / 240 = 0.128 \) in². \( d = \sqrt{4 \times 0.128 / \pi} = 0.404 \) in. Choose 1/2 in.

    === "SI (metric)"

        A circuit carries 30 L/min. Use the guideline of 6 m/s. Find the smallest inside diameter and choose from 6.3, 10, 12.5 and 16 mm.

        **Answer:** \( Q = 500{,}000 \) mm³/s. \( A = 500{,}000 / 6{,}000 = 83.3 \) mm². \( d = \sqrt{4 \times 83.3 / \pi} = 10.3 \) mm. Choose 12.5 mm.

??? question "Practice 2: Which line is largest?"
    Put these three lines of one pump in order of size, from the smallest to the largest: return line, pump inlet line, pressure line.

    **Answer:** pressure line, return line, pump inlet line.

??? question "Practice 3: Choose by pressure"
    === "US customary"

        A relief valve is set at 2,800 psi. Three hoses of the correct size are available, with working pressures of 2,250 psi, 3,000 psi and 4,000 psi. Which can you use?

        **Answer:** the 3,000 psi hose or the 4,000 psi hose. The 2,250 psi hose is below the highest pressure in the line.

    === "SI (metric)"

        A relief valve is set at 19 MPa. Three hoses of the correct size are available, with working pressures of 16 MPa, 21 MPa and 28 MPa. Which can you use?

        **Answer:** the 21 MPa hose or the 28 MPa hose. The 16 MPa hose is below the highest pressure in the line.

??? question "Practice 4: Use the nomogram"
    === "US customary"

        Use the nomogram. A pump delivers 20 gpm. Select each type of line in turn. Find the standard size for (a) the pressure line, (b) the return line and (c) the suction line.

        **Answer:** (a) 3/4 in (the smallest diameter is 0.64 in). (b) 1 in (0.90 in). (c) 1-1/2 in (1.43 in).

    === "SI (metric)"

        Use the nomogram. A pump delivers 80 L/min. Select each type of line in turn. Find the standard size for (a) the pressure line, (b) the return line and (c) the suction line.

        **Answer:** (a) 19 mm (the smallest diameter is 16.8 mm). (b) 25 mm (23.8 mm). (c) 38 mm (37.6 mm).

??? question "Practice 5: Use the animation"
    Use the animation with the start values for the flow and the length. Select the pressure line. By what factor does the pressure loss change when you go from the start size to the next smaller size?

    **Answer:** in US units, from about 12 psi in the 1/2 in hose to about 70 psi in the 3/8 in hose: almost 6 times. In SI units, from about 0.93 bar in the 12.5 mm hose to about 4.1 bar in the 10 mm hose: more than 4 times.

??? question "Practice 6: The slow fan"
    A planter fan motor turns too slowly. The hoses from the tractor are long, and a previous owner replaced one section with a smaller hose. Explain how this can cause the fault.

    **Answer:** the small section forces the oil to a high speed and loses much pressure. Less pressure is left at the motor, and the oil is hotter. If the pressure at the pump reaches its limit, less flow reaches the motor, so it turns more slowly. Replace the section with hose of the correct inside diameter.

??? question "Practice 7: Explain"
    A student says, "A hose with a higher pressure rating is always a better replacement." Give one reason why this can be wrong.

    **Answer:** the pressure rating says nothing about the inside diameter. A stronger hose with a smaller inside diameter raises the oil speed and the pressure loss. A hose with more wire layers is also stiffer and has a larger smallest bend radius, so it can be hard to route correctly.

## Challenge problem

A pump gives 22 gpm (80 L/min). Size the pressure line, the return line and the pump inlet line with the speed guidelines of this lesson. Choose from the standard sizes 1/2, 5/8, 3/4, 1, 1-1/4 and 1-1/2 in (12.5, 16, 19, 25, 31.5 and 38 mm).

??? question "What a good answer includes"
    - Use A = Q / v, then d = the square root of 4A / pi, then the next larger standard size.
    - US customary: the flow is 84.7 in³/s. Pressure line: 0.353 in², 0.67 in, choose 3/4 in. Return line: 0.706 in², 0.95 in, choose 1 in. Inlet line: 1.76 in², 1.50 in, choose 1-1/2 in.
    - SI: the flow is 1,333,000 mm³/s. Pressure line: 222 mm², 16.8 mm, choose 19 mm. Return line: 444 mm², 23.8 mm, choose 25 mm. Inlet line: 1,111 mm², 37.6 mm, choose 38 mm.
    - A check that each hose and its fittings are rated for the pressure in that line.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
