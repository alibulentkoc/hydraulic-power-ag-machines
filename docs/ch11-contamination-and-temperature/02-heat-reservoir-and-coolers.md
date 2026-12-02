# Lesson 11.2 Heat, the Reservoir and Coolers

<p class="lesson-path">Chapter 11. Contamination and Temperature Control | Lesson 11.2 of 2</p>

**A practical question.** A combine works in a dusty field on a hot afternoon. After two hours a warning shows that the hydraulic oil is too hot. In the morning, with the same work, the temperature was normal. What sets the temperature of the oil, and what has changed?

## What you will be able to do

After this lesson, you will be able to:

- Explain where the heat in a hydraulic system comes from.
- Calculate the heat that a system makes from its power and its efficiency.
- State the normal and the highest oil temperatures, and what too much heat does.
- Name the parts of a reservoir and explain what each one does.
- Estimate the steady oil temperature of a system, with and without a cooler.
- Recognize the ISO symbols of the reservoir, the cooler and the heater.

## Before you start

This lesson uses these ideas:

- Power that does no work becomes heat: \( P = p \times Q \) (Lesson 2.3).
- Hot oil is thin. Thin oil leaks more and lubricates less (Lesson 3.2).
- Air bubbles in the oil damage the pump (Lesson 3.3).
- Overall efficiency of a pump and of a motor (Lessons 5.3 and 7.2).
- An open relief valve turns all the power of its flow into heat (Lesson 10.1).

## Where the heat comes from

A hydraulic system gets power from the engine and gives power to the load. The difference is lost, and all of it becomes heat in the oil.

\[
P_\text{heat} = P_\text{in} - P_\text{out} = P_\text{in} \times (1 - \eta)
\]

Here \( P_\text{in} \) is the power into the pump, \( P_\text{out} \) is the power to the load, and \( \eta \) is the overall efficiency of the system, as a decimal.

The main sources of heat are:

- Flow through a relief valve (Lesson 10.1).
- Flow control valves that throttle the oil (Lesson 9.2).
- Pressure losses in hoses, fittings and valves (Lesson 4.2).
- Leakage inside pumps, motors and valves.
- An open-center system with the oil going around at pressure.

A system with a fixed pump and throttling valves can have an efficiency of 60 to 75%. Then one quarter or more of the engine power that goes into the pump heats the oil.

## How hot is too hot?

<p class="table-caption">Table 11.2-1. Oil temperature in the reservoir. Typical values for mineral oil. Use the limits of the manufacturer.</p>

| Oil temperature | What it means |
| --- | --- |
| 100 to 140 °F (40 to 60 °C) | Normal working range |
| 140 to 180 °F (60 to 82 °C) | Hot. The oil ages faster, and the leakage is higher |
| Above 180 °F (82 °C) | Too hot. Stop and find the cause |

Too much heat does three things:

- **The oil gets thin.** The leakage rises, the machine gets slower, and the oil film between the parts gets weaker.
- **The oil ages.** Hot oil reacts with air. It turns dark, and makes acids, sludge and varnish. A common rule: above 140 °F (60 °C), each rise of 18 °F (10 °C) cuts the life of the oil by about half.
- **The seals harden.** Seals and hoses get hard and crack, and they start to leak.

!!! warning "Hot oil burns"
    Oil at 180 °F (82 °C) burns the skin in a second. Let the machine cool before you open a line, a filter or the reservoir. Lines and reservoirs can stay hot for a long time.

## The reservoir

The reservoir, or tank, is more than a container. It has five tasks:

1. **Store** the oil, and take up the changes of volume when cylinders extend and retract.
2. **Cool** the oil. Its walls give heat to the air.
3. **Let air out.** The oil rests for a short time, and the bubbles rise to the surface.
4. **Let dirt and water settle** on the bottom.
5. **Feed the pump** with a steady supply of oil, free of bubbles.

![A cross section of a reservoir. The return line enters at the left and ends below the oil level. A baffle in the middle separates the return side from the suction side. The suction line with a coarse strainer is at the right. A thin drain line ends above the oil level. On top are a breather with a filter and a filler cap. A sight gauge with a thermometer is on the side, and a drain plug is at the lowest point. Air bubbles rise on the return side, and dirt settles on the bottom.](assets/reservoir.svg)
<figcaption>Figure 11.2-1. The parts of a reservoir. Simplified.</figcaption>

<p class="table-caption">Table 11.2-2. Parts of a reservoir.</p>

| Part | What it does |
| --- | --- |
| Return line | Brings the oil back. It ends below the oil level, so that the oil does not splash and take in air. |
| Baffle | A plate between the return side and the suction side. The oil must take the long way, so it has time to cool, to lose its air and to drop its dirt. |
| Drain line | Brings back the small leakage flow from pump and motor cases and from the spring chambers of valves. It ends above the oil level. |
| Suction line and strainer | Feed the pump. The inlet is below the oil level and above the bottom, away from the air at the top and the dirt at the bottom. |
| Breather with filter | Lets air in and out when the oil level changes, and keeps dust out. |
| Sight gauge with thermometer | Shows the oil level and the oil temperature. Read both before work and during work. Some machines have a dipstick and a separate temperature gauge. |
| Drain plug | At the lowest point, to drain water, sludge and old oil. |

### Why the drain line ends above the oil

A drain line must have no back pressure. It carries the small leakage flow from the case of a pump or a motor, and from the spring chambers of valves (Lesson 10.2). Any pressure in this line pushes on the shaft seal of the pump or the motor, and it adds to the setting of the valve.

The return line carries a large flow that comes in surges, and it ends under the oil. A drain line that is joined to it, or that ends deep in the oil, gets a part of that pressure. So the drain line goes to the reservoir alone and ends in the air space, at the pressure of the air. Its flow is small, so it does not foam the oil.

Some pump manufacturers ask for a case drain that ends below the oil level, so that the case cannot run empty. Follow the installation instructions of the part.

### How large?

A common rule for a stationary system is a reservoir volume of about 3 times the flow of the pump in one minute. For a pump of 10 gpm (40 L/min), that is 30 gal (120 L). The oil then rests for about 3 minutes on each pass.

Mobile machines have no room for this. Their reservoirs are often 1 to 2 times the pump flow per minute, or less. The oil has less time to cool and to lose its air. For this reason, most mobile machines need an oil cooler.

## The heat balance

The oil gets warmer until the heat that leaves is equal to the heat that the system makes. Then the temperature is steady.

The heat that leaves a surface is in proportion to the area and to the temperature difference between the oil and the air:

\[
P_\text{out, heat} = k \times A \times (T_\text{oil} - T_\text{air})
\]

Here \( A \) is the surface area of the reservoir, and \( k \) is a factor for how well the wall gives heat to the air. For a steel reservoir in still air, \( k \) is about 0.001 hp for each ft² and each °F. In SI units this is about 15 W for each m² and each °C.

At the steady temperature the two are equal, so:

\[
T_\text{oil} - T_\text{air} = \frac{P_\text{heat}}{k \times A}
\]

Two things follow. Twice the heat gives twice the temperature rise. And on a hot day the oil is hotter by the same amount as the air.

## Coolers

When the walls of the reservoir cannot remove the heat, the system needs an **oil cooler**, also called a heat exchanger.

- An **air-cooled** cooler is a radiator. The oil flows inside tubes, and a fan blows air between thin fins on the outside of the tubes. This is the usual type on mobile machines. Often it is next to the engine radiator. Dust, chaff and seeds collect on the air side and cover the fins. The oil still flows, but the air cannot pass, so the cooler removes much less heat.
- A **water-cooled** cooler passes the oil around tubes with cooling water. This type is common in factories.

The cooler is normally in the return line, where the pressure is low. Many coolers have a bypass valve that lets cold, thick oil go around the cooler.

In cold climates, some machines have a **heater** in the reservoir to warm the oil before the start.

![Three ISO symbols. A reservoir: an open rectangle with a line that ends below the oil level. A cooler: a diamond on the flow line with two arrows that point out. A heater: a diamond with two arrows that point in.](assets/thermal-symbols.svg)
<figcaption>Figure 11.2-2. ISO symbols of the reservoir, the cooler and the heater. Simplified.</figcaption>

## See it work

A system makes heat, and the reservoir and a cooler remove it. Predict first, then try each step.

<iframe class="interactive" src="interactive/heat-balance.html" title="Heat balance of a hydraulic system: sliders for the power into the pump, the efficiency and the air temperature, buttons for a clean cooler, a cooler with dust on its air fins or no cooler, a cross section of the reservoir with its parts, a thermometer with green, yellow and red zones, and tiles that state the heat and the steady oil temperature"></iframe>

[Open the animation in a new tab](interactive/heat-balance.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Start with the values after **Reset**. Read the heat and the steady oil temperature.
3. In the drawing, follow the path of the oil from the return line to the suction strainer. Find what the baffle does.
4. Select **Dusty air fins**. Dust and chaff now cover the air side of the cooler. Read the new temperature.
5. Select **None**. Find how much heat the reservoir alone can remove.
6. With no cooler, lower the power or raise the efficiency until the oil is in the normal range.
7. Select **Clean** again. Raise the air temperature and watch the oil temperature.

The table and the tiles state the same results as text.

## Worked example: does this system need a cooler?

=== "US customary"

    **Given:** the engine gives 20 hp to the pump. The overall efficiency of the system is 75%. The reservoir has a surface area of 30 ft², and \( k = 0.001 \) hp for each ft² and each °F. The air is at 80 °F. The oil must stay at or below 140 °F.

    **Find:** (a) the heat, (b) the steady oil temperature with no cooler, and (c) the heat that a cooler must remove.

    **Step 1. Heat.**

    \[
    P_\text{heat} = 20\ \text{hp} \times (1 - 0.75) = 5\ \text{hp}
    \]

    **Step 2. Steady temperature with no cooler.**

    \[
    T_\text{oil} - T_\text{air} = \frac{5\ \text{hp}}{0.001\ \dfrac{\text{hp}}{\text{ft}^2 \cdot {}^\circ\text{F}} \times 30\ \text{ft}^2} = 167\ {}^\circ\text{F} \qquad T_\text{oil} = 80 + 167 = 247\ {}^\circ\text{F}
    \]

    This is far too hot. The system needs a cooler.

    **Step 3. Heat that the reservoir removes at 140 °F.** The allowed temperature difference is \( 140 - 80 = 60 \) °F.

    \[
    0.001\ \frac{\text{hp}}{\text{ft}^2 \cdot {}^\circ\text{F}} \times 30\ \text{ft}^2 \times 60\ {}^\circ\text{F} = 1.8\ \text{hp}
    \]

    **Step 4. Heat for the cooler.**

    \[
    5\ \text{hp} - 1.8\ \text{hp} = 3.2\ \text{hp}
    \]

    Cooler catalogs often use Btu per hour. One horsepower is 2,545 Btu/h, so \( 3.2 \times 2{,}545 = 8{,}100 \) Btu/h.

=== "SI (metric)"

    **Given:** the engine gives 15 kW to the pump. The overall efficiency of the system is 75%. The reservoir has a surface area of 2.8 m², and \( k = 15 \) W for each m² and each °C. The air is at 25 °C. The oil must stay at or below 60 °C.

    **Find:** (a) the heat, (b) the steady oil temperature with no cooler, and (c) the heat that a cooler must remove.

    **Step 1. Heat.**

    \[
    P_\text{heat} = 15\ \text{kW} \times (1 - 0.75) = 3.75\ \text{kW} = 3{,}750\ \text{W}
    \]

    **Step 2. Steady temperature with no cooler.**

    \[
    T_\text{oil} - T_\text{air} = \frac{3{,}750\ \text{W}}{15\ \dfrac{\text{W}}{\text{m}^2 \cdot {}^\circ\text{C}} \times 2.8\ \text{m}^2} = 89\ {}^\circ\text{C} \qquad T_\text{oil} = 25 + 89 = 114\ {}^\circ\text{C}
    \]

    This is far too hot. The system needs a cooler.

    **Step 3. Heat that the reservoir removes at 60 °C.** The allowed temperature difference is \( 60 - 25 = 35 \) °C.

    \[
    15\ \frac{\text{W}}{\text{m}^2 \cdot {}^\circ\text{C}} \times 2.8\ \text{m}^2 \times 35\ {}^\circ\text{C} = 1{,}470\ \text{W} = 1.5\ \text{kW}
    \]

    **Step 4. Heat for the cooler.**

    \[
    3.75\ \text{kW} - 1.5\ \text{kW} = 2.3\ \text{kW}
    \]

**What the answer means:** the walls of the reservoir remove about one third of the heat. The cooler must remove the rest. If dust blocks the cooler, the oil temperature climbs toward the value of Step 2.

**Assumptions:** all the lost power heats the oil, the heat from the hoses and the cylinders is ignored, and the air around the reservoir is still. The value of \( k \) is an example. Moving air raises it.

## Check your understanding

??? question "Check your understanding 1: Efficiency and heat"
    Two systems take 30 hp (22 kW) each. System A has an efficiency of 85%, and system B has 70%. Which one makes more heat, and how many times more?

    **Answer:** system B makes twice the heat.

    **Why:** A loses 15% of the power, and B loses 30%. The heat is the lost power.

??? question "Check your understanding 2: The baffle"
    A reservoir has no baffle. The return line and the suction line are next to each other. Name two problems.

    **Answer:** the pump takes in hot oil with air bubbles, and dirt has no time to settle.

    **Why:** the oil goes straight from the return line to the pump. It has no time to cool, to lose its air or to drop its particles. Only a part of the oil in the reservoir is used.

??? question "Check your understanding 3: A hot day"
    A machine works with a steady oil temperature of 130 °F (54 °C) when the air is at 70 °F (21 °C). The same work is done when the air is at 100 °F (38 °C). Estimate the oil temperature.

    **Answer:** about 160 °F (71 °C).

    **Why:** the heat is the same, so the temperature difference between the oil and the air is the same: 60 °F (33 °C). The oil is hotter by the same amount as the air.

## On the farm

**The answer to the practical question.** The heat that the combine makes is about the same all day. What changed is the heat that leaves. In the afternoon the air is hotter, and chaff and dust cover the air fins of the oil cooler. The cooler removes less heat, so the oil temperature rises. Clean the cooler and the screens. If the oil is still too hot, look for a new source of heat, such as a relief valve that opens.

**Keep the cooler clean.** Blow out the fins of the oil cooler with compressed air, from the clean side to the dirty side, as often as the manual says. In harvest that can be every day.

**Check the oil level.** With too little oil, the same heat goes into a smaller volume, the oil goes around faster, and the pump can take in air. Check the level with the cylinders in the position that the manual gives.

**Feel for the source, with care.** A part that is much hotter than the rest of the system shows where power is lost: a valve that is partly open, a relief valve that is passing oil, or a worn pump. Use an infrared thermometer. Do not use your hand.

**Cold starts.** Below freezing, the oil is too thick for the pump and the filters (Lessons 3.2 and 11.1). Run the engine at low speed with no load until the oil is warm.

## Common mistakes

- **Treating hot oil as normal.** Oil above 180 °F (82 °C) loses its life fast and damages seals. Find the cause.
- **Adding a larger cooler without looking for the source of the heat.** A relief valve that passes oil or a worn pump makes heat that was not in the design. Repair the cause first.
- **Forgetting the air temperature.** The oil is hotter than the air by an amount that depends on the heat. On a hot day the same machine has hotter oil.
- **Washing the cooler with a pressure washer at close range.** The jet bends the fins and blocks the air path. Use compressed air, or water at low pressure.
- **Filling the reservoir to the top.** The oil needs an air space for changes of level and for the bubbles to leave.

## Key points

- All the power that a hydraulic system loses becomes heat in the oil: \( P_\text{heat} = P_\text{in} \times (1 - \eta) \).
- The normal oil temperature is 100 to 140 °F (40 to 60 °C). Above 180 °F (82 °C) the oil and the seals are damaged.
- The reservoir stores and cools the oil, lets air out, lets dirt settle and feeds the pump.
- The baffle makes the oil take a long path from the return line to the suction line.
- The oil temperature is steady when the heat that leaves is equal to the heat that is made. The temperature rise above the air is in proportion to the heat.
- Mobile machines have small reservoirs and need a cooler. Dust on the air side of the cooler is the most common cause of hot oil.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Where does the heat in a hydraulic system come from?**

- From the sun only
- From the power that the system loses
- From the friction of the tires
- From the breather

All the power that does not reach the load becomes heat in the oil.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. A pump takes 20 hp (15 kW), and the system has an efficiency of 75%. How much heat is made?**

- 5 hp (3.75 kW)
- 15 hp (11.25 kW)
- 20 hp (15 kW)
- 0.75 hp (0.56 kW)

The system loses 25% of the power: 20 × 0.25 = 5 hp, or 15 × 0.25 = 3.75 kW.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What does the baffle in a reservoir do?**

- It filters the oil
- It makes the oil take a long path, so that it cools and loses its air
- It measures the oil level
- It raises the pressure

The baffle separates the return side from the suction side.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. Why do most mobile machines need an oil cooler?**

- Their reservoirs are small
- Their oil is different
- Their pumps turn slowly
- They have no relief valve

A small reservoir has little surface and gives the oil little time to cool.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. The heat that a system makes doubles. What happens to the temperature rise of the oil above the air?**

- It stays the same
- It about doubles
- It halves
- It rises by 18 °F (10 °C)

The heat that leaves is in proportion to the temperature difference, so twice the heat needs twice the difference.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Heat"
    A pump takes 40 hp (30 kW) from the engine. The overall efficiency of the system is 70%. How much heat does the system make?

    **Answer:** 12 hp (9 kW).

    **Why:** the system loses 30% of the power. 40 hp × 0.30 = 12 hp. 30 kW × 0.30 = 9 kW.

??? question "Practice 2: Reservoir size"
    A stationary power unit has a pump of 15 gpm (60 L/min). Use the rule of 3 times the flow per minute to estimate the volume of the reservoir.

    **Answer:** 45 gal (180 L).

    **Why:** 3 × 15 = 45 gal. 3 × 60 = 180 L.

??? question "Practice 3: Steady temperature"
    A system makes 2 hp (1.5 kW) of heat. Its reservoir has 40 ft² (3.7 m²) of surface, with \( k = 0.001 \) hp for each ft² and °F (15 W for each m² and °C). The air is at 70 °F (21 °C). Estimate the steady oil temperature with no cooler.

    **Answer:** about 120 °F (48 °C).

    **Why:** US: 2 / (0.001 × 40) = 50 °F above the air, so 120 °F. SI: 1,500 / (15 × 3.7) = 27 °C above the air, so 48 °C.

??? question "Practice 4: Return line"
    Why does the return line end below the oil level?

    **Answer:** so that the returning oil does not splash and mix air into the oil.

    **Why:** oil that falls onto the surface takes air with it and makes foam. Air in the oil makes the system spongy and damages the pump (Lesson 3.3).

??? question "Practice 5: Oil life"
    An oil lasts 4,000 hours at 140 °F (60 °C). Use the rule in this lesson to estimate its life at 176 °F (80 °C).

    **Answer:** about 1,000 hours.

    **Why:** the temperature is 36 °F (20 °C) higher, which is two steps of 18 °F (10 °C). Each step halves the life: 4,000 to 2,000 to 1,000 hours.

## Challenge problem

A skid steer loader works with a hydraulic hammer for long periods. The operator reports that the oil warning comes on after 40 minutes, and that the machine is slower when it is hot. List the possible causes in two groups: more heat made, and less heat removed. For each cause, say what you would check. Then explain why the machine is slower when the oil is hot.

??? question "What a good answer includes"
    - More heat made: a relief valve that opens during the work, a flow that is too high for the attachment, a worn pump or motor with high leakage.
    - Less heat removed: dust and chaff on the air fins of the cooler, a fan that does not turn, a low oil level, a high air temperature.
    - Checks: clean the cooler, check the fan and the oil level, measure temperatures with an infrared thermometer, compare the flow of the machine with the rating of the hammer.
    - Hot oil is thin. The leakage in the pump, the valves and the motors rises, so less flow reaches the actuators.
    - Safety: let the machine cool before you open any line.


*[hp]: horsepower
*[kW]: kilowatts
*[gpm]: gallons per minute
*[Btu]: British thermal units
*[ISO]: International Organization for Standardization
