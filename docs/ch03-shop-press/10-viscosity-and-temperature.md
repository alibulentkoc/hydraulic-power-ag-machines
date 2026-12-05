# Lesson 3.10 Viscosity and Temperature

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.10 of 11</p>

**A practical question.** On a cold winter morning a loader is slow, and the pump makes a whining noise. After an hour of work it behaves normally. On a hot afternoon of hard work, the same loader feels weak and a raised load drifts down faster. The oil is the same all day. What changes?

## What you will be able to do

After this lesson, you will be able to:

- Explain viscosity in plain words, and tell dynamic viscosity from kinematic viscosity.
- Describe three ways to measure viscosity.
- Describe what happens when the oil is too thick and when it is too thin.
- Explain what an ISO viscosity grade means.
- Read a chart of viscosity against temperature to judge if an oil suits a temperature range.

## Before you start

This lesson uses these ideas:

- The oil must lubricate and seal (Lesson 3.9).
- Fast or restricted flow loses pressure and makes heat (Lesson 4.4).

=== "US customary"

    Oil temperatures in this lesson are in degrees Fahrenheit (°F). Oil data sheets use degrees Celsius (°C). Two values to remember: 104 °F is 40 °C, and 212 °F is 100 °C.

=== "SI (metric)"

    Oil temperatures in this lesson are in degrees Celsius (°C).

## What viscosity is

**Viscosity** is the resistance of a fluid to flow. Honey has a high viscosity: it pours slowly. Water has a low viscosity: it pours fast. In everyday words, a high-viscosity oil is "thick" and a low-viscosity oil is "thin."

### Two kinds of viscosity

There are two viscosity numbers. They are not the same, and they have different units.

- **Dynamic viscosity** tells how hard the liquid is to stir or to shear. Its common unit is the centipoise (cP). One centipoise is one millipascal-second (\( \text{mPa} \cdot \text{s} \)). Water at room temperature is about 1 cP.
- **Kinematic viscosity** tells how fast the liquid flows under its own weight. Its unit is the centistoke (cSt). One centistoke is one square millimeter per second (mm²/s). Water at room temperature is about 1 cSt.

Density connects the two:

\[
\text{dynamic viscosity (cP)} = \text{kinematic viscosity (cSt)} \times \text{density (g/mL)}
\]

Hydraulic oil has a density of about 0.87 g/mL, so for oil the number in cP is about 13% smaller than the number in cSt. For water, with a density of 1.00 g/mL, the two numbers are the same.

Oil grades and pump data use **kinematic** viscosity in centistokes. This lesson uses centistokes from here on. Hydraulic oil at its working temperature is usually between about 15 and 50 cSt. The same units are used in the US and in SI countries. Check the unit each time you read a viscosity value: a value in cP and a value in cSt cannot be compared directly.

## Too thick and too thin

The oil must be thin enough to flow and thick enough to seal and lubricate. Both limits matter.

<p class="table-caption">Table 3.10-1. What happens when the viscosity is wrong.</p>

| Oil too thick (too cold, or the wrong grade) | Oil too thin (too hot, or the wrong grade) |
| --- | --- |
| The oil cannot fill the pump fast enough. The pump is noisy and can be damaged | The oil film between moving parts is too thin. Parts wear faster |
| The actuators are slow, because the oil loses much pressure in the lines and valves | Oil leaks through the small gaps inside the pump, the valves and the cylinders |
| The engine uses more power to move the oil | The actuators get slow and weak under load, and a held load drifts down faster |
| Filters can go into bypass, so the oil is not filtered | The leakage makes more heat, so the oil gets even thinner |

<figure markdown>
![Two section views of a piston in a cylinder. With oil of the correct viscosity, little oil leaks through the gap around the piston. With oil that is too thin, much oil leaks through the gap.](assets/clearance-leakage.svg)
<figcaption>Figure 3.10-1. Oil that is too thin leaks through the small gaps inside components. Simplified drawing: the gap is drawn much larger than it is.</figcaption>
</figure>

## Temperature changes viscosity

The viscosity of oil is not one number. It falls quickly as the oil warms. An oil can be 20 or more times thicker at a cold start than at its working temperature.

This answers the practical question. On the cold morning the oil is thick: the pump cannot fill easily, so it whines, and the loader is slow. On the hot afternoon the oil is thin: it leaks inside the pump and the valves, so the loader is weak and the load drifts down.

The **viscosity index** (VI) tells how much an oil changes with temperature. An oil with a higher viscosity index changes less. Oils for machines that work outdoors in all seasons usually have a high viscosity index.

## Viscosity grades

Industrial hydraulic oils are sold by **ISO viscosity grade** (ISO VG). The grade number is the viscosity in centistokes at 40 °C (104 °F). ISO VG 46 oil is about 46 cSt at 40 °C. Common grades are ISO VG 32, 46 and 68. A higher number is a thicker oil at every temperature.

Engine oils and many tractor fluids use SAE grades, such as SAE 10W-30. The two numbers describe the oil when cold and when hot. SAE numbers and ISO VG numbers are on different scales, so do not compare them directly. Use the grade that the operator's manual names for the temperatures where you work. Many manuals give a chart of grades against outdoor temperature.

## How viscosity is measured

No instrument reads viscosity directly. Each one measures a time or a force, and a formula changes that reading into a viscosity. Three instruments are common.

<p class="table-caption">Table 3.10-2. Three ways to measure viscosity.</p>

| Instrument | What you do | What it gives first |
| --- | --- | --- |
| Falling ball viscometer | Drop a steel ball through the liquid and time its fall between two marks. A slow fall means a thick liquid | Dynamic viscosity |
| Saybolt viscometer | Let a fixed volume of liquid drain from a cup through a small hole and time it. A slow drain means a thick liquid | Kinematic viscosity |
| Rotary viscometer | A motor turns a rotor in the liquid, and the instrument measures how hard it must push | Dynamic viscosity |

The drain time of the Saybolt cup, in seconds, is itself used as a viscosity unit: **Saybolt Universal Seconds** (SUS, also written SSU). Older oil data and many US data sheets give viscosity in SUS. A higher number of seconds is a thicker oil.

Each formula has conditions. Outside them, the instrument still gives a number, but the number is wrong. A falling ball that drops too fast, for example, gives a viscosity that is much too high. Two rules always apply:

- **A viscosity value needs a temperature.** A value without one cannot be used.
- **Compare values of the same kind.** Change both to kinematic or both to dynamic first, and make sure that they are for the same temperature.

??? info "Deeper look (optional): from Saybolt seconds to centistokes"
    For a drain time \( t \) in seconds, the kinematic viscosity \( \nu \) in centistokes is:

    \[
    \nu = 0.220\,t - \frac{135}{t} \quad \text{for } t \text{ above 100 s}
    \]

    \[
    \nu = 0.226\,t - \frac{195}{t} \quad \text{for } t \text{ from 32 s to 100 s}
    \]

    Below 32 s the liquid is too thin for the method, and no formula applies.

    **Example.** A warm engine oil drains in 275 s. Its density is 0.868 g/mL.

    \[
    \nu = 0.220 \times 275 - \frac{135}{275} = 60.5 - 0.5 = 60\ \text{cSt}
    \]

    \[
    \text{dynamic viscosity} = 60\ \text{cSt} \times 0.868\ \frac{\text{g}}{\text{mL}} = 52\ \text{cP}
    \]

    For oils, a quick estimate is "a little less than 0.22 times the seconds."

### Try the instruments

The **Viscosity Measurement Laboratory** is a separate browser simulation of the three instruments. It needs no equipment.

[Open the Viscosity Measurement Laboratory in a new tab](https://alibulentkoc.github.io/viscosity-measurement-lab/lab/viscosity-lab.html){target="_blank" rel="noopener"}

Suggested steps:

1. Open **Fluid Library**. Compare water, a hydraulic oil of ISO VG 46 and honey.
2. Open **Unit Conversion**. Change 46 cSt to centipoise for an oil with a density of 0.875 g/mL. Check the result with the equation above.
3. Open **Saybolt**. Select a hydraulic oil and watch the cup drain. Change the temperature and compare the drain times.
4. Open **Falling Ball**. Change the size of the sphere and read the message about the validity of the result.
5. Open **Temperature Effect** and compare its curve with the chart below.

The laboratory was written for a bench exercise, so some of its pages ask for measured values. You can use the values that it suggests.

## See it work

The chart shows the viscosity of three grades at each oil temperature. The colored bands show example limits. Predict first, then try each step.

<iframe class="interactive" src="interactive/viscosity.html" title="Viscosity and temperature chart: buttons for ISO VG 32, 46 and 68, a slider for the oil temperature, a chart with bands for too thick, warm-up only, running range and too thin, and a table that states the viscosity and the condition"></iframe>

[Open the animation in a new tab](interactive/viscosity.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With ISO VG 46, move the temperature from the lowest value to the highest. Watch how fast the viscosity falls.
3. Find the temperature range in which ISO VG 46 is in the running range. The table gives the same values.
4. Set the lowest temperature. Select each grade and compare.
5. Set a high temperature and find the grade that stays in the running range longest.
6. Find a grade that suits both a cold start and hot work. Decide if one exists on this chart.

The viscosity scale on the chart is logarithmic. Each main step up the scale is ten times thicker. This is the usual way to draw these charts, because the viscosity changes so much.

## Worked example: does this grade suit the season?

A machine uses ISO VG 46 oil. The pump manufacturer gives these limits: 13 to 80 cSt for continuous work, and no load on the pump above 1,000 cSt. These are the example limits on the chart.

=== "US customary"

    **Given:** in winter the oil is at 20 °F at the first start. In summer the oil reaches 160 °F during hard work.

    **Find:** if ISO VG 46 suits both conditions, and if ISO VG 32 is better.

    **Step 1. Read the chart for ISO VG 46 at 20 °F.** The viscosity is about 1,060 cSt. This is above 1,000 cSt: too thick to load the pump.

    **Step 2. Read the chart for ISO VG 46 at 160 °F.** The viscosity is about 14 cSt. This is inside the running range of 13 to 80 cSt, but close to the lower limit.

    **Step 3. Try ISO VG 32.** At 20 °F it is about 555 cSt: thick, but the machine can start and warm up at low load. At 160 °F it is about 11 cSt: below 13 cSt, so it is too thin.

    **What the answer means:** no grade on this chart is ideal for both conditions. ISO VG 46 protects the pump in summer but needs a careful warm-up, or a heater, at 20 °F. ISO VG 32 starts more easily in winter but is too thin for hard summer work. This is why manuals give different grades for different seasons, and why oils with a high viscosity index are used on machines that work all year.

=== "SI (metric)"

    **Given:** in winter the oil is at -10 °C at the first start. In summer the oil reaches 70 °C during hard work.

    **Find:** if ISO VG 46 suits both conditions, and if ISO VG 32 is better.

    **Step 1. Read the chart for ISO VG 46 at -10 °C.** The viscosity is about 1,470 cSt. This is above 1,000 cSt: too thick to load the pump.

    **Step 2. Read the chart for ISO VG 46 at 70 °C.** The viscosity is about 15 cSt. This is inside the running range of 13 to 80 cSt, but close to the lower limit.

    **Step 3. Try ISO VG 32.** At -10 °C it is about 750 cSt: thick, but the machine can start and warm up at low load. At 70 °C it is about 11 cSt: below 13 cSt, so it is too thin.

    **What the answer means:** no grade on this chart is ideal for both conditions. ISO VG 46 protects the pump in summer but needs a careful warm-up, or a heater, at -10 °C. ISO VG 32 starts more easily in winter but is too thin for hard summer work. This is why manuals give different grades for different seasons, and why oils with a high viscosity index are used on machines that work all year.

**Assumptions:** the curves are typical for mineral oils with a viscosity index near 100. The limits are example values. Use the oil data sheet and the pump manufacturer's limits for a real machine.

## Check your understanding

??? question "Check your understanding 1: The grade number"
    What does the number 68 in ISO VG 68 tell you?

    **Answer:** the oil has a viscosity of about 68 cSt at 40 °C (104 °F).

    **A common wrong answer** is that it is the viscosity at any temperature. The viscosity is 68 cSt only at 40 °C. It is much higher when the oil is cold and much lower when it is hot.

??? question "Check your understanding 2: Weak when hot"
    A loader works well in the morning. In the afternoon, when the oil is very hot, it lifts slowly under load. Explain why.

    **Answer:** hot oil is thin. More oil leaks through the gaps inside the pump and the valves, so less flow reaches the cylinders under load. Speed depends on flow (Lesson 4.4), so the loader is slower.

??? question "Check your understanding 3: A thicker oil to stop leaks?"
    An owner wants to use a much thicker oil than the manual names, to make an old pump seal better. Give one risk.

    **Answer:** at a cold start the thicker oil can be too thick to fill the pump, and the pump is damaged. The thicker oil also loses more pressure in the lines, so the machine is slower and uses more fuel until the oil is hot.

## On the farm

**Warm up in cold weather.** Run the engine at low speed with no hydraulic load for some minutes. Then move each cylinder slowly through part of its stroke. The oil warms as it moves through the pump and the valves. Follow the warm-up procedure in the operator's manual.

**Watch the oil temperature in hot work.** Keep the oil cooler and the radiator screens clean. Chaff and dust on the cooler are a common cause of hot oil at harvest. An oil temperature warning means the oil is too thin to protect the pump: stop and find the cause.

**Keep to the grade in the manual.** Many manuals give a chart of oil grades against the outdoor temperature. A machine that moves to a colder or hotter region, or that changes from summer work to winter work, can need a different grade.

## Common mistakes

- **Giving a viscosity with no temperature.** Every value needs its temperature.
- **Thinking that a thicker oil always protects better.** Oil that is too thick does not fill the pump when it is cold.
- **Mixing up cSt and cP.** Centistokes is kinematic viscosity. Centipoise is dynamic viscosity.
- **Working hard with cold oil.** Warm up first at a low engine speed.
- **Ignoring a dirty oil cooler.** Hot oil gets thin, leaks inside the parts and lubricates poorly.

## Key points

- Viscosity is the resistance of a fluid to flow. Oil grades use kinematic viscosity in centistokes (cSt).
- Dynamic viscosity in cP is kinematic viscosity in cSt multiplied by the density in g/mL.
- Viscosity is measured with a falling ball, a Saybolt cup or a rotary viscometer. Every value needs a temperature.
- Oil that is too thick does not fill the pump and makes the actuators slow.
- Oil that is too thin leaks inside the components and lubricates poorly.
- Viscosity falls quickly as the oil warms. One oil can be thick in the morning and thin in the afternoon.
- The ISO VG number is the viscosity in cSt at 40 °C (104 °F). A higher number is a thicker oil.
- A higher viscosity index means less change with temperature.
- Use the grade that the manual names for the temperatures where you work. Warm up in cold weather and keep the cooler clean in hot weather.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What does ISO VG 46 mean?**

- A viscosity of 46 cSt at 40 °C (104 °F)
- A viscosity of 46 cP at any temperature
- An oil for 46 °C

The ISO viscosity grade is the kinematic viscosity in centistokes at 40 °C.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. The oil gets warmer. What happens to its viscosity?**

- It rises
- It falls
- It stays the same

Oil gets thinner as it warms, and the change is large.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What happens when the oil is too thick?**

- It leaks inside the pump
- It does not fill the pump, and the actuators are slow
- It boils

Thick oil flows slowly into the pump inlet and through the lines.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. What happens when the oil is too thin?**

- It leaks inside the components and lubricates poorly
- It cannot pass the filter
- It makes the pump cavitate

Thin oil passes through clearances easily and gives a thin lubricating film.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What does a higher viscosity index mean?**

- A thicker oil
- Less change of viscosity with temperature
- A higher price only

An oil with a high viscosity index stays closer to its grade from cold to hot.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Thick or thin?"
    State if each symptom points to oil that is too thick or too thin: (a) the pump whines at a cold start, (b) a raised load drifts down faster when the oil is hot, (c) the cylinders are slow for the first minutes of the day, (d) the pump wears out early on a machine that always runs hot.

    **Answer:** (a) too thick, (b) too thin, (c) too thick, (d) too thin.

??? question "Practice 2: Read the chart"
    Use the chart in "See it work." Give your answer in the units you chose.

    === "US customary"

        (a) What is the viscosity of ISO VG 46 at 104 °F? (b) About what is the viscosity of ISO VG 68 at 140 °F? (c) Is ISO VG 68 at 140 °F in the running range?

        **Answer:** (a) 46 cSt. (b) about 28 cSt. (c) yes, it is between 13 and 80 cSt.

    === "SI (metric)"

        (a) What is the viscosity of ISO VG 46 at 40 °C? (b) About what is the viscosity of ISO VG 68 at 60 °C? (c) Is ISO VG 68 at 60 °C in the running range?

        **Answer:** (a) 46 cSt. (b) about 28 cSt. (c) yes, it is between 13 and 80 cSt.

??? question "Practice 3: A cold start"
    === "US customary"

        A machine with ISO VG 68 oil stands outdoors at 32 °F. Use the chart. Can the operator load the hydraulics at once?

        **Answer:** no. At 32 °F, ISO VG 68 is about 1,090 cSt, above the 1,000 cSt limit of this example. Warm up at low speed and no load first.

    === "SI (metric)"

        A machine with ISO VG 68 oil stands outdoors at 0 °C. Use the chart. Can the operator load the hydraulics at once?

        **Answer:** no. At 0 °C, ISO VG 68 is about 1,090 cSt, above the 1,000 cSt limit of this example. Warm up at low speed and no load first.

??? question "Practice 4: Viscosity index"
    Two oils are both ISO VG 46. Oil A has a viscosity index of 100. Oil B has a viscosity index of 160. Which oil is thinner at a cold start, and which is thicker at a high working temperature?

    **Answer:** oil B in both cases. An oil with a higher viscosity index changes less with temperature, so it is thinner than oil A when cold and thicker than oil A when hot. At 40 °C the two are the same.

??? question "Practice 5: The blocked cooler"
    At harvest, the hydraulic oil temperature warning of a combine comes on every afternoon. The oil level is correct. Name the first thing to check and explain why hot oil is a problem.

    **Answer:** check that the oil cooler and its screens are clean. Hot oil is thin. It leaks inside the pump and the motors and gives a thin oil film, so parts wear faster and the actuators lose speed.

??? question "Practice 6: Two kinds of viscosity"
    A hydraulic oil is 46 cSt at 40 °C (104 °F). Its density is 0.875 g/mL. (a) What is its dynamic viscosity in cP? (b) A rotary viscometer reads 40 \( \text{mPa} \cdot \text{s} \) for the same oil at the same temperature. Does this agree?

    **Answer:** (a) \( 46 \times 0.875 = 40.3 \) cP. (b) Yes. One \( \text{mPa} \cdot \text{s} \) is one cP, so the instrument reads 40 cP, which is the same within the precision of the reading.

??? question "Practice 7: A value in Saybolt seconds"
    An old data sheet gives the viscosity of an oil as 215 SUS at 100 °F. Is this oil closer to ISO VG 32, 46 or 68? Use the equation in the Deeper look, and note that 100 °F is close to 40 °C.

    **Answer:** \( 0.220 \times 215 - 135 / 215 = 47.3 - 0.6 = 46.7 \) cSt. The oil is close to ISO VG 46.

??? question "Practice 8: Explain"
    Explain why the answer "use a thinner oil" does not solve the cold-start problem of a machine that also does hard work in summer.

    **Answer:** a thinner oil is easier to pump when cold, but it is also thinner when hot. In hard summer work it can fall below the lowest viscosity that the pump needs. The correct answer is the grade in the manual for the season, a high viscosity index oil, or a warm-up procedure.

## Challenge problem

The manual of a tractor names ISO VG 46. A neighbor suggests ISO VG 68 "to protect the pump better in summer". Explain what the thicker oil would do on a cold morning and on a hot afternoon. Then give two better ways to protect the pump in hot weather.

??? question "What a good answer includes"
    - On a cold morning the thicker oil is even thicker: the pump fills poorly, it may cavitate, and the actuators are slow for longer.
    - On a hot afternoon the thicker oil is a little thicker than VG 46, but the manufacturer chose VG 46 for the clearances and the temperatures of this machine.
    - Better ways: keep the oil cooler and the reservoir clean, keep the oil level correct, and do not hold levers against the relief valve.
    - Also acceptable: an oil of the named grade with a high viscosity index, if the manual allows it.


*[cSt]: centistokes
*[cP]: centipoise
*[SUS]: Saybolt Universal Seconds
*[VI]: viscosity index
