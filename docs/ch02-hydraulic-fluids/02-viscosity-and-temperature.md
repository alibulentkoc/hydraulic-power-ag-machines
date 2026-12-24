# Lesson 2.2 Viscosity and Temperature

<p class="lesson-path">Chapter 2. Hydraulic Fluids | Lesson 2.2 of 3</p>

The cold tractor of Lesson 2.1 has a second problem at the other end of the day. On a hot afternoon of hard work, the same loader is slower under load than it was in the morning after warm-up, and a raised bucket drifts down more quickly. The oil is the same oil all day. In the morning it was too thick, and in the afternoon it is too thin.

The question for this lesson: how thick is "too thick" and how thin is "too thin", and how does an operator select an oil that is suitable for both the cold morning and the hot afternoon?

After this lesson, you will be able to:

- Define viscosity, and distinguish dynamic viscosity from kinematic viscosity.
- Describe the effects of a viscosity that is too high and of one that is too low.
- Explain the meaning of an ISO viscosity grade and of the viscosity index.
- Read a chart of viscosity against temperature, and determine whether an oil is suitable for a temperature range.
- Describe three methods for the measurement of viscosity.

The lesson builds on Lesson 2.1: the oil must lubricate and seal, viscosity is the most important property of a hydraulic fluid, and the viscosity of the oil in the cold tractor changed by a factor of more than 60.

=== "US customary"

    Oil temperatures in this lesson are in degrees Fahrenheit (°F). Data sheets for oil use degrees Celsius (°C). Two values are worth remembering: 104 °F is 40 °C, and 212 °F is 100 °C.

=== "SI (metric)"

    Oil temperatures in this lesson are in degrees Celsius (°C).

## Read the oil of the tractor on a chart

The chart shows the viscosity of three grades of oil at each oil temperature. The colored bands are example limits of a pump manufacturer, and each band is also named in words.

<iframe class="interactive" src="interactive/viscosity.html" title="Viscosity and temperature chart: buttons for ISO VG 32, 46 and 68, a slider for the oil temperature, a chart with bands for too thick, warm-up only, running range and too thin, and a table that states the viscosity and the condition"></iframe>

[Open the animation in a new tab](interactive/viscosity.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select ISO VG 46, the oil of the tractor. Move the temperature from the lowest value to the highest, and observe how rapidly the viscosity decreases.
3. Find the temperature range in which ISO VG 46 is in the running range.
4. Set the lowest temperature. Select each grade and compare the viscosities.
5. Set a high temperature and find the grade that stays in the running range longest.
6. Look for a grade that is suitable for both a cold start and hot work. Decide whether one exists on this chart.

The viscosity scale of the chart is logarithmic. Each main division is ten times the one below it. Charts of viscosity are drawn in this way because the viscosity changes over such a wide range.

## What viscosity is

**Viscosity** is the resistance of a fluid to flow. More exactly, it is the resistance of the fluid to shear: to the sliding of one layer of fluid over the next. Honey has a high viscosity, and water has a low viscosity. In everyday language, an oil of high viscosity is "thick", and an oil of low viscosity is "thin".

Consider a film of oil between a moving surface and a fixed surface, for example between a valve spool and its bore. The oil at the moving surface moves with it, and the oil at the fixed surface is at rest. The layers between them slide over each other. The force that is required to move the surface, for each unit of its area, is the shear stress \( \tau \). For oil, it is proportional to the speed of the surface \( v \) divided by the thickness of the film \( h \):

\[
\tau = \mu \times \frac{v}{h}
\]

The constant \( \mu \) is the **dynamic viscosity** of the oil. A fluid that follows this relation is called a Newtonian fluid, and hydraulic oils are Newtonian fluids for practical purposes. The common unit of dynamic viscosity is the centipoise (cP), which is equal to one millipascal-second (\( \text{mPa} \cdot \text{s} \)). Water at room temperature has a dynamic viscosity of approximately 1 cP.

The **kinematic viscosity** \( \nu \) is the dynamic viscosity divided by the density \( \rho \) of the fluid:

\[
\nu = \frac{\mu}{\rho}
\]

It describes how fast a fluid flows under its own weight. Its unit is the centistoke (cSt), which is equal to one square millimeter per second (mm²/s). With the dynamic viscosity in cP and the density in g/mL, the kinematic viscosity is in cSt. Water at room temperature has a kinematic viscosity of approximately 1 cSt.

Hydraulic oil has a density of approximately 0.87 g/mL, so for oil the value in cP is approximately 13% smaller than the value in cSt.

Oil grades and the data of pumps use the kinematic viscosity in centistokes, and this book uses centistokes from this point. The unit is the same in US customary and in SI practice. Hydraulic oil at its operating temperature usually has a viscosity between approximately 15 and 50 cSt. A value in cP and a value in cSt cannot be compared directly.

## Too thick and too thin

The oil must be thin enough to flow and thick enough to seal and to lubricate. Both limits are important.

<p class="table-caption">Table 2.2-1. The effects of a viscosity that is too high or too low.</p>

| Viscosity too high (oil too cold, or the wrong grade) | Viscosity too low (oil too hot, or the wrong grade) |
| --- | --- |
| The oil cannot fill the pump fast enough. The pump is noisy, and it can be damaged | The oil film between moving surfaces is too thin, and the surfaces wear more rapidly |
| The actuators are slow, because the oil loses much pressure in the lines and the valves | Oil leaks through the small clearances inside the pump, the valves and the cylinders |
| The engine supplies more power only to move the oil | The actuators are slow and weak under load, and a load that is held drifts more quickly |
| Filters can open their bypass, so the oil is not filtered | The leakage produces more heat, so the oil becomes thinner still |

<figure markdown>
![Two section views of a piston in a cylinder. With oil of the correct viscosity, little oil leaks through the clearance around the piston. With oil that is too thin, much oil leaks through the clearance.](assets/clearance-leakage.svg)
<figcaption>Figure 2.2-1. Oil that is too thin leaks through the small clearances inside components. Simplified drawing: the clearance is drawn much larger than it is.</figcaption>
</figure>

The right column explains the hot afternoon. The thin oil leaks through the clearances inside the pump, so less oil reaches the lift cylinders, and it leaks through the clearances of the valve that holds the load, so the raised bucket drifts.

## Viscosity changes with temperature

The viscosity of an oil is not one value. It decreases rapidly as the oil warms. An oil can be 20 or more times thicker at a cold start than at its operating temperature. A value of viscosity is therefore meaningful only together with its temperature.

The **viscosity index** (VI) describes how strongly the viscosity of an oil changes with temperature. An oil with a higher viscosity index changes less: it is less thick when cold and less thin when hot. Mineral hydraulic oils have a viscosity index of approximately 100. Oils for machines that work outdoors in all seasons have a viscosity index of 140 or more, which viscosity index improvers provide.

## Viscosity grades

Industrial hydraulic oils are sold by **ISO viscosity grade** (ISO VG). The number of the grade is the kinematic viscosity in centistokes at 40 °C (104 °F). An oil of grade ISO VG 46 has approximately 46 cSt at 40 °C (104 °F). Common grades are ISO VG 32, 46 and 68. A higher number is a thicker oil at every temperature.

Engine oils and many tractor fluids have SAE grades, for example SAE 10W-30. The two numbers describe the oil when it is cold and when it is hot. SAE numbers and ISO VG numbers are on different scales and cannot be compared directly. The manual of the machine specifies the grade for the temperatures of the region, often with a chart of grades against outdoor temperature.

## How viscosity is measured

No instrument indicates viscosity directly. Each one measures a time or a force, and an equation converts the measurement into a viscosity. Three instruments are common.

<p class="table-caption">Table 2.2-2. Three methods for the measurement of viscosity.</p>

| Instrument | Procedure | Result |
| --- | --- | --- |
| Falling ball viscometer | A steel ball falls through the liquid, and its fall between two marks is timed. A slow fall indicates a high viscosity | Dynamic viscosity |
| Saybolt viscometer | A fixed volume of liquid drains from a cup through a small orifice, and the drain is timed. A slow drain indicates a high viscosity | Kinematic viscosity |
| Rotational viscometer | A motor rotates a spindle in the liquid, and the instrument measures the torque that this requires | Dynamic viscosity |

The drain time of the Saybolt cup, in seconds, is itself used as a unit of viscosity: **Saybolt Universal Seconds** (SUS, also written SSU). Older oil data and many US data sheets state the viscosity in SUS. A larger number of seconds is a thicker oil.

Each equation has conditions. Outside these conditions the instrument still gives a value, but the value is incorrect. A ball that falls too fast, for example, gives a viscosity that is much too high. Two rules always apply. A value of viscosity requires a temperature. And two values can be compared only if both are kinematic or both are dynamic, and both are for the same temperature.

??? info "From Saybolt seconds to centistokes"
    For a drain time \( t \) in seconds, the kinematic viscosity \( \nu \) in centistokes is approximately:

    \[
    \nu = 0.220\,t - \frac{135}{t} \quad \text{for } t \text{ above 100 s}
    \]

    \[
    \nu = 0.226\,t - \frac{195}{t} \quad \text{for } t \text{ from 32 s to 100 s}
    \]

    Below 32 s the liquid is too thin for the method. These are empirical equations: the constants belong to the instrument and are valid only with the time in seconds and the viscosity in centistokes.

    Example: a warm engine oil drains in 275 s, and its density is 0.868 g/mL.

    \[
    \nu = 0.220 \times 275 - \frac{135}{275} = 60.5 - 0.5 = 60\ \text{cSt}
    \]

    \[
    \mu = \nu \times \rho = 60\ \text{cSt} \times 0.868\ \frac{\text{g}}{\text{mL}} = 52\ \text{cP}
    \]

The **Viscosity Measurement Laboratory** is a separate browser simulation of the three instruments. It requires no equipment.

[Open the Viscosity Measurement Laboratory in a new tab](https://alibulentkoc.github.io/viscosity-measurement-lab/lab/viscosity-lab.html){target="_blank" rel="noopener"}

1. Open **Fluid Library**. Compare water, a hydraulic oil of grade ISO VG 46 and honey.
2. Open **Unit Conversion**. Convert 46 cSt to centipoise for an oil with a density of 0.875 g/mL, and check the result with \( \mu = \nu \times \rho \).
3. Open **Saybolt**. Select a hydraulic oil and observe the cup while it drains. Change the temperature and compare the drain times.
4. Open **Falling Ball**. Change the size of the ball and read the message about the validity of the result.
5. Open **Temperature Effect** and compare its curve with the chart of this lesson.

The laboratory was written for a bench exercise, so some of its pages ask for measured values. The values that it suggests can be used.

## Worked example: is this grade suitable for the season?

The tractor has oil of grade ISO VG 46. The pump manufacturer states these limits: 13 to 80 cSt for continuous operation, and no load on the pump above 1,000 cSt. These are the example limits of the chart.

=== "US customary"

    Given: in winter the oil is at 20 °F at the first start. In summer the oil reaches 160 °F during hard work.

    Find: whether ISO VG 46 is suitable for both conditions, and whether ISO VG 32 is better.

    Step 1: ISO VG 46 at 20 °F. The chart gives approximately 1,060 cSt. This is above 1,000 cSt, so the oil is too thick for a load on the pump.

    Step 2: ISO VG 46 at 160 °F. The chart gives approximately 14 cSt. This is inside the range of 13 to 80 cSt, but close to its lower limit.

    Step 3: ISO VG 32. At 20 °F the chart gives approximately 555 cSt: the oil is thick, but the machine can start and warm up at a low load. At 160 °F it gives approximately 11 cSt, which is below 13 cSt, so the oil is too thin.

    No grade on this chart is ideal for both conditions. ISO VG 46 protects the pump in summer but requires a careful warm-up, or a heater, at 20 °F. ISO VG 32 starts more easily in winter but is too thin for hard work in summer.

=== "SI (metric)"

    Given: in winter the oil is at -10 °C at the first start. In summer the oil reaches 70 °C during hard work.

    Find: whether ISO VG 46 is suitable for both conditions, and whether ISO VG 32 is better.

    Step 1: ISO VG 46 at -10 °C. The chart gives approximately 1,470 cSt. This is above 1,000 cSt, so the oil is too thick for a load on the pump.

    Step 2: ISO VG 46 at 70 °C. The chart gives approximately 15 cSt. This is inside the range of 13 to 80 cSt, but close to its lower limit.

    Step 3: ISO VG 32. At -10 °C the chart gives approximately 750 cSt: the oil is thick, but the machine can start and warm up at a low load. At 70 °C it gives approximately 11 cSt, which is below 13 cSt, so the oil is too thin.

    No grade on this chart is ideal for both conditions. ISO VG 46 protects the pump in summer but requires a careful warm-up, or a heater, at -10 °C. ISO VG 32 starts more easily in winter but is too thin for hard work in summer.

The curves are typical for mineral oils with a viscosity index of approximately 100, and the limits are example values. For a real machine, the data sheet of the oil and the limits of the pump manufacturer apply.

## Back to the tractor: morning and afternoon

The question was how thick is too thick, how thin is too thin, and how an operator selects an oil for both conditions.

The limits come from the pump manufacturer, and they are stated as viscosities, not as temperatures: in the example, no load above 1,000 cSt, and continuous operation from 13 to 80 cSt. The chart converts these limits into temperatures for each grade. For the tractor with ISO VG 46, the oil is above the upper limit on a morning of 20 °F (-7 °C) or colder, and it approaches the lower limit at 160 °F (70 °C).

No single grade with a viscosity index of 100 covers this whole range. The owner has three solutions, and manuals describe all of them: a grade for each season, an oil with a high viscosity index that changes less with temperature, or a procedure that brings the oil into its range before work, which is a warm-up at low load in winter and a clean, effective oil cooler in summer.

## Check your understanding

Check your understanding 1: The grade number
{ .q-title }

An oil has the grade ISO VG 68. What does the number state?

??? question answer "Answer"
    The kinematic viscosity of the oil is approximately 68 cSt at 40 °C (104 °F).

    The viscosity has this value only at that temperature. It is much higher when the oil is cold and much lower when the oil is hot.

Check your understanding 2: Two units
{ .q-title }

A data sheet states 46 cSt, and a laboratory report for the same oil at the same temperature states 40 cP. Do the two values disagree?

??? question answer "Answer"
    No. Centistokes are kinematic viscosity, and centipoise are dynamic viscosity. With a density of 0.87 g/mL, \( \mu = \nu \times \rho = 46 \times 0.87 = 40 \) cP.

Check your understanding 3: The hot afternoon
{ .q-title }

A loader holds a raised load. The oil is very hot, and the load drifts more quickly than in the morning. Explain the observation with viscosity.

??? question answer "Answer"
    The hot oil has a low viscosity. More oil leaks through the clearances of the valve that holds the load and past the seals, so the oil leaves the cylinders more quickly, and the load drifts more quickly.

## What to remember

- Viscosity is the resistance of a fluid to shear. The dynamic viscosity \( \mu \) relates the shear stress to the speed and the film thickness, \( \tau = \mu \times v / h \). The kinematic viscosity is \( \nu = \mu / \rho \).
- Oil grades use the kinematic viscosity in centistokes (cSt). A value in cSt and a value in cP cannot be compared directly.
- Oil that is too thick does not fill the pump and loses pressure in the lines. Oil that is too thin leaks through the clearances and lubricates poorly.
- The viscosity decreases rapidly as the temperature increases. A value of viscosity requires a temperature.
- The ISO VG number is the viscosity in cSt at 40 °C (104 °F). The viscosity index states how strongly the viscosity changes with temperature.
- The limits of the pump manufacturer are viscosities. A chart of viscosity against temperature converts them into temperatures for a grade.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What does the grade ISO VG 46 state?**

- A kinematic viscosity of approximately 46 cSt at 40 °C (104 °F)
- A dynamic viscosity of 46 cP at every temperature
- An oil for use at 46 °C

The ISO viscosity grade is the kinematic viscosity in centistokes at 40 °C (104 °F).
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. An oil has a kinematic viscosity of 50 cSt and a density of 0.88 g/mL. What is its dynamic viscosity?**

- 57 cP
- 50 cP
- 44 cP

The dynamic viscosity is the kinematic viscosity multiplied by the density: 50 × 0.88 = 44 cP.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Which effect belongs to oil that is too thin?**

- The pump does not fill and is noisy at the start
- Oil leaks through the clearances inside the pump and the valves
- The filters open their bypass

Thin oil passes through the small clearances, so the actuators are slow under load and a held load drifts.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. Two oils have the same viscosity at 40 °C (104 °F). Oil A has a viscosity index of 100, and oil B has a viscosity index of 160. Which statement is correct?**

- Oil B is thinner than oil A when cold and thicker than oil A when hot
- Oil B is thicker than oil A at every temperature
- The two oils have the same viscosity at every temperature

A higher viscosity index means a smaller change of viscosity with temperature in both directions.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. A data sheet states "viscosity: 32" with no unit and no temperature. What can be concluded?**

- The oil is ISO VG 32
- The oil has 32 cP at room temperature
- Nothing. A value of viscosity requires a unit and a temperature

The same oil has very different viscosities at different temperatures and in different units.
{: .why }
</div>

## Practice questions

Practice 1: Read the chart
{ .q-title }

=== "US customary"

    Use the chart. (a) What is the viscosity of ISO VG 46 at 104 °F? (b) What is the approximate viscosity of ISO VG 68 at 140 °F? (c) Is ISO VG 68 at 140 °F in the running range of 13 to 80 cSt?

    ??? question answer "Answer"
        (a) 46 cSt. (b) Approximately 28 cSt. (c) Yes.

=== "SI (metric)"

    Use the chart. (a) What is the viscosity of ISO VG 46 at 40 °C? (b) What is the approximate viscosity of ISO VG 68 at 60 °C? (c) Is ISO VG 68 at 60 °C in the running range of 13 to 80 cSt?

    ??? question answer "Answer"
        (a) 46 cSt. (b) Approximately 28 cSt. (c) Yes.

Practice 2: A cold start
{ .q-title }

=== "US customary"

    A machine with oil of grade ISO VG 68 is outdoors at 32 °F. Use the chart. Can the operator load the hydraulic system immediately?

    ??? question answer "Answer"
        No. At 32 °F, ISO VG 68 has approximately 1,090 cSt, which is above the limit of 1,000 cSt of this example. The machine must warm up at low speed and without load.

=== "SI (metric)"

    A machine with oil of grade ISO VG 68 is outdoors at 0 °C. Use the chart. Can the operator load the hydraulic system immediately?

    ??? question answer "Answer"
        No. At 0 °C, ISO VG 68 has approximately 1,090 cSt, which is above the limit of 1,000 cSt of this example. The machine must warm up at low speed and without load.

Practice 3: Dynamic and kinematic
{ .q-title }

A hydraulic oil has 46 cSt at 40 °C (104 °F), and its density is 0.875 g/mL. (a) Calculate its dynamic viscosity in cP. (b) A rotational viscometer indicates 40 \( \text{mPa} \cdot \text{s} \) for the same oil at the same temperature. Do the values agree?

??? question answer "Answer"
    (a) \( \mu = 46 \times 0.875 = 40.3 \) cP. (b) Yes. One \( \text{mPa} \cdot \text{s} \) is one cP, and 40 is within the accuracy of the measurement.

Practice 4: Shear stress in a film
{ .q-title }

=== "US customary"

    A valve spool moves at 4 in/s in its bore. The oil film between them is 0.0004 in thick. The dynamic viscosity of the oil is 40 cP, which is \( 5.8 \times 10^{-6}\ \text{lb} \cdot \text{s/in}^2 \). Calculate the shear stress in the film.

    ??? question answer "Answer"
        \( \tau = \mu \times v / h = 5.8 \times 10^{-6} \times 4 / 0.0004 = 0.058 \) psi.

        The shear stress is small. It becomes important when the oil is cold: at 100 times the viscosity, the same motion requires 100 times the force.

=== "SI (metric)"

    A valve spool moves at 100 mm/s in its bore. The oil film between them is 0.010 mm thick. The dynamic viscosity of the oil is 40 cP, which is \( 0.040\ \text{Pa} \cdot \text{s} \). Calculate the shear stress in the film.

    ??? question answer "Answer"
        \( v / h = 100 / 0.010 = 10{,}000 \) 1/s. \( \tau = \mu \times v / h = 0.040 \times 10{,}000 = 400 \) Pa.

        The shear stress is small. It becomes important when the oil is cold: at 100 times the viscosity, the same motion requires 100 times the force.

Practice 5: Saybolt seconds
{ .q-title }

An old data sheet states the viscosity of an oil as 215 SUS at 100 °F. Is this oil closest to ISO VG 32, 46 or 68? Use the equation for a drain time above 100 s, and note that 100 °F is close to 40 °C.

??? question answer "Answer"
    \( \nu = 0.220 \times 215 - 135 / 215 = 47.3 - 0.6 = 46.7 \) cSt. The oil is closest to ISO VG 46.

## Challenge problem

A custom operator works in a region with winter mornings of 0 °F (-18 °C) and summer afternoons in which the oil reaches 180 °F (82 °C). The pump manufacturer permits a load from 13 to 1,000 cSt. (a) Use the chart to determine whether ISO VG 32, 46 or 68, each with a viscosity index of approximately 100, is suitable for both conditions. (b) The dealer offers an oil of grade ISO VG 46 with a viscosity index of 160. Explain, without numbers, how its curve on the chart differs from the curve of the ordinary ISO VG 46, and why it is more likely to be suitable. (c) Name one measure for the winter and one for the summer that helps with any oil.

??? question "What a good answer includes"
    - (a) None of the three is suitable for both conditions. At the winter temperature all three are above 1,000 cSt, and at the summer temperature ISO VG 32 and ISO VG 46 are below 13 cSt.
    - (b) The curve of the oil with the higher viscosity index is less steep. It passes through the same 46 cSt at 40 °C (104 °F), but it is lower at cold temperatures and higher at hot temperatures, so it stays inside the limits over a wider temperature range.
    - (c) Winter: a warm-up at low engine speed and without load, or a heater for the reservoir. Summer: a clean oil cooler and the correct oil level, so that the oil stays below its temperature limit.


*[cSt]: centistokes, which are square millimeters per second
*[cP]: centipoise, which are millipascal-seconds
*[SUS]: Saybolt Universal Seconds
*[VI]: viscosity index
*[ISO VG]: ISO viscosity grade
