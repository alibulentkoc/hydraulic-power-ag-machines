# Lesson 20.1 The Combine on a Hot Afternoon: The Heat Balance

<p class="lesson-path">Chapter 20. Heat and Coolers | Lesson 20.1 of 2</p>

A combine harvests in a dry, dusty field. In the morning the oil temperature on the display is normal. At two o'clock in the afternoon a warning appears: the hydraulic oil is too hot. The operator has done the same work all day, at the same engine speed and with the same header. Lesson 19.3 showed that every hydraulic system converts a part of its power into heat. This heat was the same in the morning.

The question for this lesson: what determines the temperature of the oil, and what has changed since the morning?

After this lesson, you will be able to:

- Calculate the heat of a system from its input power and its output power.
- Name the sources of heat in a circuit.
- State the two paths by which the heat leaves the oil.
- Calculate the steady oil temperature from the heat balance.
- Estimate the rate at which the oil warms and the time to reach the steady temperature.
- State the normal range and the limit of the oil temperature, and the effects of oil that is too hot.
- Explain the effect of the air temperature and of dust on the cooler.

The lesson builds on earlier lessons: hot oil has a low viscosity (Lesson 2.2); the reservoir transfers heat to the air (Lesson 4.2); hydraulic power, \( P = p \times Q \) (Lesson 5.4); the efficiency of a pump (Lesson 5.5); the heat at a relief valve (Lesson 8.2); and the heat of three kinds of supply (Lesson 19.3).

## Run a day of harvest

The animation shows the combine, the path of the heat in its hydraulic system and a chart of the temperatures from 8:00 to 18:00. The three parts move together.

<iframe class="interactive" src="interactive/hot-harvest.html" title="The combine on a hot day: buttons to start and pause the day and to clean the cooler, a selection of low or high dust in the field, a slider for the heat from the system and a slider for the highest air temperature. Left: a combine in a field with the screen of its oil cooler, which collects dust. Middle: the path of the heat, from the valves, lines and actuators through the oil cooler and the walls of the reservoir to the air. Right: a chart of the oil temperature and the air temperature over the day, with bands for the normal range, the hot range and the range above the limit. Tiles state the time, the oil temperature, the air temperature and the capacity of the cooler"></iframe>

[Open the animation in a new tab](interactive/hot-harvest.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Start** with low dust. Observe the oil temperature and the air temperature in the chart until the end of the day. State the difference between the two lines in the morning and in the afternoon.
3. Select **Reset**, select **High** for the dust, and select **Start**. Record the time at which the warning appears, and the capacity of the cooler at that time.
4. Select **Clean the cooler**. Observe the oil temperature during the next minutes of the day.
5. Run the day with high dust again. Clean the cooler every two hours. State whether the oil remains in the normal range.
6. Select **Reset**. Change the heat from the system, and read the oil temperature at 8:00 for three values.
7. Change the highest air temperature by a round amount, and compare the oil temperature at 15:00 of two days with low dust.

## Where the heat comes from

A hydraulic system receives mechanical power from the engine at the shaft of the pump. It delivers mechanical power at its cylinders and motors. The difference does not disappear. All of it becomes heat, and nearly all of this heat enters the oil.

\[
P_\text{heat} = P_\text{in} - P_\text{out} = P_\text{in} \times (1 - \eta)
\]

In this equation, \( P_\text{in} \) is the power at the shaft of the pump, \( P_\text{out} \) is the power at the actuators, and \( \eta \) is the overall efficiency of the system as a decimal.

Each source of this heat appeared in an earlier lesson.

- Flow through a relief valve: its whole power is heat (Lesson 8.2).
- Flow control valves and partly open DCVs, which reduce a pressure (Lessons 11.3 and 19.3).
- The excess flow of a fixed displacement pump (Lesson 19.3).
- Pressure losses in hoses, fittings, filters and valves (Lesson 12.3).
- Leakage and friction in pumps, motors and cylinders (Lessons 5.5 and 13.3).

A system with a fixed displacement pump and valves that reduce pressure can have an overall efficiency of approximately 60 to 75%. One quarter or more of the power at the pump shaft then heats the oil.

## Where the heat goes

The oil gives its heat to the air by two paths.

- The walls of the reservoir, and to a smaller degree the lines and the components (Lesson 4.2).
- The **oil cooler**: a heat exchanger in which the oil flows through tubes with fins, and a fan moves air across the fins.

For both paths, the heat that leaves in each second is proportional to the temperature difference between the oil and the air:

\[
P_\text{removed} = K \times (T_\text{oil} - T_\text{air})
\]

The factor \( K \) is the **heat transfer capacity** of the system: the power that it transfers for each degree of temperature difference. It is the sum of the capacity of the reservoir and the capacity of the cooler:

\[
K = k \times A + K_\text{cooler}
\]

Here \( A \) is the surface area of the reservoir, and \( k \) is the heat that one unit of this area transfers for each degree. For a steel reservoir in still air, \( k \) is approximately 0.001 hp for each ft² and each °F (15 W for each m² and each °C). The capacity of a cooler is stated by its manufacturer. On a mobile machine, the cooler has several times the capacity of the reservoir, because the reservoir is small.

## The heat balance

When the oil is cold, the temperature difference is small, and little heat leaves. The oil becomes warmer. With each degree, more heat leaves. The temperature increases until the heat that leaves is equal to the heat that enters. From then on it is steady. This condition is the **heat balance**:

\[
P_\text{heat} = K \times (T_\text{oil} - T_\text{air}) \qquad T_\text{oil} = T_\text{air} + \frac{P_\text{heat}}{K}
\]

Three statements follow from this equation.

- The balance determines the temperature difference between the oil and the air, not the oil temperature. When the air is warmer by a certain amount, the oil is warmer by the same amount.
- Twice the heat doubles the temperature difference.
- One half of the capacity \( K \) doubles the temperature difference also. Dust and chaff on the fins of the cooler close the path of the air and reduce \( K \).

## How fast the oil warms

The oil and the metal of the system store heat. Their **heat capacity** \( C \) is the energy that increases their temperature by one degree. The power that remains in the oil increases its temperature:

\[
\frac{\Delta T_\text{oil}}{\Delta t} = \frac{P_\text{heat} - K \times (T_\text{oil} - T_\text{air})}{C}
\]

At the start, with the oil at the temperature of the air, the rate is \( P_\text{heat} / C \). The rate decreases as the oil approaches the steady temperature. The ratio

\[
\tau = \frac{C}{K}
\]

is the **time constant** of the system. After one time constant, the oil has covered approximately two thirds of the difference to the steady temperature. After three time constants, it has covered 95%.

On a mobile machine, the time constant is short, often 10 to 20 minutes, because the oil volume is small. The oil temperature therefore follows the conditions closely. The slow change over a day in the animation has other causes: the air becomes warmer, and the cooler collects dust.

## How hot is too hot

<p class="table-caption">Table 20.1-1. Oil temperature in the reservoir. Typical values for mineral oil. The limits of the manufacturer of the machine apply.</p>

| Oil temperature | Meaning |
| --- | --- |
| 100 to 140 °F (40 to 60 °C) | Normal operating range |
| 140 to 180 °F (60 to 82 °C) | Hot. The oil ages faster, and the leakage increases |
| Above 180 °F (82 °C) | Too hot. Stop the machine and find the cause |

Oil that is too hot has three effects.

- The viscosity decreases (Lesson 2.2). The leakage in the pump, the motors and the valves increases, the machine becomes slower, and the oil film between moving surfaces becomes thinner. More leakage produces more heat, so the condition makes itself worse.
- The oil ages. Hot oil reacts with air and forms acids, sludge and varnish. A common rule: above 140 °F (60 °C), each increase of 18 °F (10 °C) reduces the life of the oil by approximately one half.
- Seals and hoses harden and crack, and leaks follow.

!!! warning "Hot oil burns"
    Oil at 180 °F (82 °C) burns the skin within one second. Let the machine cool before a line, a filter or the reservoir is opened. Lines and reservoirs remain hot for a long time.

## Worked example: the morning, the afternoon and a dusty cooler

=== "US customary"

    Given: the hydraulic system of a combine converts 9 hp into heat. The reservoir has a capacity of 0.03 hp for each °F, and the clean cooler has 0.2 hp for each °F. The oil and the metal store 90 Btu for each °F. The air is at 70 °F in the morning and at 95 °F in the afternoon.

    Find: (a) the steady oil temperature in the morning and in the afternoon, (b) the steady oil temperature in the afternoon with a cooler at 40% of its capacity, (c) the time constant with the clean cooler, and (d) the rate of warming at a start with the oil at the temperature of the air.

    Step 1: Capacity with the clean cooler, and the temperature difference.

    \[
    K = 0.03 + 0.2 = 0.23\ \frac{\text{hp}}{ {}^\circ\text{F}} \qquad T_\text{oil} - T_\text{air} = \frac{9\ \text{hp}}{0.23\ \text{hp}/{}^\circ\text{F}} = 39\ {}^\circ\text{F}
    \]

    Step 2: Steady oil temperatures.

    \[
    T_\text{morning} = 70 + 39 = 109\ {}^\circ\text{F} \qquad T_\text{afternoon} = 95 + 39 = 134\ {}^\circ\text{F}
    \]

    Step 3: The cooler at 40% of its capacity, in the afternoon.

    \[
    K = 0.03 + 0.4 \times 0.2 = 0.11\ \frac{\text{hp}}{ {}^\circ\text{F}} \qquad T_\text{oil} = 95\ {}^\circ\text{F} + \frac{9\ \text{hp}}{0.11\ \text{hp}/{}^\circ\text{F}} = 95 + 82 = 177\ {}^\circ\text{F}
    \]

    Step 4: Time constant. One horsepower is 2,545 Btu in each hour.

    \[
    K = 0.23\ \frac{\text{hp}}{ {}^\circ\text{F}} \times \frac{2{,}545\ \text{Btu/h}}{1\ \text{hp}} = 585\ \frac{\text{Btu}}{\text{h} \cdot {}^\circ\text{F}} \qquad \tau = \frac{90\ \text{Btu}/{}^\circ\text{F}}{585\ \text{Btu}/(\text{h} \cdot {}^\circ\text{F})} = 0.154\ \text{h} = 9\ \text{min}
    \]

    Step 5: Rate of warming at the start.

    \[
    \frac{P_\text{heat}}{C} = \frac{9\ \text{hp} \times 2{,}545\ \text{Btu/h for each hp}}{90\ \text{Btu}/{}^\circ\text{F}} = 255\ \frac{ {}^\circ\text{F}}{\text{h}} = 4.2\ \frac{ {}^\circ\text{F}}{\text{min}}
    \]

    The oil is at 109 °F in the morning and at 134 °F in the afternoon, both in the normal range. With the cooler at 40%, it reaches 177 °F, at the upper end of the hot range. The system reaches its balance in approximately half an hour.

=== "SI (metric)"

    Given: the hydraulic system of a combine converts 6.5 kW into heat. The reservoir has a capacity of 0.042 kW for each °C, and the clean cooler has 0.3 kW for each °C. The oil and the metal store 180 kJ for each °C. The air is at 21 °C in the morning and at 35 °C in the afternoon.

    Find: (a) the steady oil temperature in the morning and in the afternoon, (b) the steady oil temperature in the afternoon with a cooler at 40% of its capacity, (c) the time constant with the clean cooler, and (d) the rate of warming at a start with the oil at the temperature of the air.

    Step 1: Capacity with the clean cooler, and the temperature difference.

    \[
    K = 0.042 + 0.3 = 0.342\ \frac{\text{kW}}{ {}^\circ\text{C}} \qquad T_\text{oil} - T_\text{air} = \frac{6.5\ \text{kW}}{0.342\ \text{kW}/{}^\circ\text{C}} = 19\ {}^\circ\text{C}
    \]

    Step 2: Steady oil temperatures.

    \[
    T_\text{morning} = 21 + 19 = 40\ {}^\circ\text{C} \qquad T_\text{afternoon} = 35 + 19 = 54\ {}^\circ\text{C}
    \]

    Step 3: The cooler at 40% of its capacity, in the afternoon.

    \[
    K = 0.042 + 0.4 \times 0.3 = 0.162\ \frac{\text{kW}}{ {}^\circ\text{C}} \qquad T_\text{oil} = 35\ {}^\circ\text{C} + \frac{6.5\ \text{kW}}{0.162\ \text{kW}/{}^\circ\text{C}} = 35 + 40 = 75\ {}^\circ\text{C}
    \]

    Step 4: Time constant. One kilowatt is one kilojoule in each second.

    \[
    \tau = \frac{180\ \text{kJ}/{}^\circ\text{C}}{0.342\ \text{kJ}/(\text{s} \cdot {}^\circ\text{C})} = 526\ \text{s} = 9\ \text{min}
    \]

    Step 5: Rate of warming at the start.

    \[
    \frac{P_\text{heat}}{C} = \frac{6.5\ \text{kJ/s}}{180\ \text{kJ}/{}^\circ\text{C}} = 0.036\ \frac{ {}^\circ\text{C}}{\text{s}} = 2.2\ \frac{ {}^\circ\text{C}}{\text{min}}
    \]

    The oil is at 40 °C in the morning and at 54 °C in the afternoon, both in the normal range. With the cooler at 40%, it reaches 75 °C, in the upper part of the hot range. The system reaches its balance in approximately half an hour.

The example assumes that the whole lost power heats the oil, that the oil has one temperature everywhere, and that the capacities do not change with the temperature. The capacities are example values. The air that the cooler receives on a real machine is often warmer than the outside air, because it has passed near the engine.

## Back to the combine

The question was what determines the temperature of the oil, and what has changed since the morning.

The heat balance determines it. The oil is warmer than the air by the heat of the system divided by the heat transfer capacity. The heat was the same all day. Two other quantities changed. The air became warmer, and the oil temperature increased by the same amount: this alone left the oil in the normal range. Dust and chaff collected on the cooler and reduced its capacity: this moved the oil to its limit.

The first action of the operator is therefore to clean the screen and the fins of the cooler, with the engine stopped. If the oil is too hot with a clean cooler, the cause is on the other side of the balance: a source of heat that was not present before. Lesson 20.2 treats the cooler itself and the search for such a source.

## Check your understanding

Check your understanding 1: Efficiency and heat
{ .q-title }

Two systems each receive 30 hp (22 kW) at the pump shaft. System A has an overall efficiency of 85%, and system B has 70%. State the heat of each, and the ratio.

??? question answer "Answer"
    System A: 30 × 0.15 = 4.5 hp (22 × 0.15 = 3.3 kW). System B: 30 × 0.30 = 9 hp (22 × 0.30 = 6.6 kW). System B produces twice the heat, although its efficiency is lower by only 15 points.

Check your understanding 2: A cooler day
{ .q-title }

On a day with air at 60 °F (15 °C), the oil of a machine is steady at 105 °F (40 °C). State the steady oil temperature for the same work with air at 100 °F (37 °C).

??? question answer "Answer"
    145 °F (62 °C). The temperature difference between the oil and the air remains 45 °F (25 °C), because the heat and the capacity are the same.

Check your understanding 3: Half of the capacity
{ .q-title }

The capacity of the whole system decreases to one half. The oil was 40 °F (22 °C) warmer than the air. State the new difference.

??? question answer "Answer"
    80 °F (44 °C). The same heat must leave through one half of the capacity, so the temperature difference doubles.

Check your understanding 4: A short time constant
{ .q-title }

A student states that a machine whose oil is too hot at two o'clock has collected heat since the morning. Is this correct?

??? question answer "Answer"
    No. The time constant of a mobile machine is a fraction of an hour, so the oil reaches its balance soon after each change. The oil at two o'clock is hot because of the conditions at two o'clock: the air temperature, the heat of the system and the capacity of the cooler at that time.

## What to remember

- The power that a hydraulic system does not deliver at its actuators becomes heat in the oil: \( P_\text{heat} = P_\text{in} \times (1 - \eta) \).
- The heat leaves through the walls of the reservoir and through the oil cooler. The heat that leaves is proportional to the temperature difference between the oil and the air.
- At the heat balance, \( T_\text{oil} = T_\text{air} + P_\text{heat} / K \).
- Warmer air increases the oil temperature by the same amount. More heat or less capacity increases the temperature difference.
- The time constant \( C / K \) of a mobile machine is short. The oil temperature follows the present conditions.
- The normal range is approximately 100 to 140 °F (40 to 60 °C). Above approximately 180 °F (82 °C), stop and find the cause.
- Oil that is too hot has a low viscosity, ages fast and damages seals.
- A cooler with dust on its fins is the first cause to examine.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. A system receives 40 hp (30 kW) and has an overall efficiency of 75%. What is its heat?**

- 30 hp (22.5 kW)
- 10 hp (7.5 kW)
- 4 hp (3 kW)
- 40 hp (30 kW)

One quarter of the input power is not delivered at the actuators.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. What does the heat balance determine?**

- The oil temperature, independent of the air
- The air temperature
- The temperature difference between the oil and the air
- The viscosity of the oil

The heat that leaves is proportional to this difference.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The air becomes warmer by 20 °F (11 °C). The work and the cooler are the same. What happens to the steady oil temperature?**

- It increases by the same amount
- It remains the same
- It doubles
- It increases by one half of this amount

The temperature difference between the oil and the air remains the same.
{: .why }
</div>

<div class="kq" data-ok="4" markdown>
**4. Dust covers the fins of the cooler. What changes in the heat balance?**

- The heat of the system increases
- The heat capacity of the oil decreases
- The air temperature increases
- The heat transfer capacity decreases

The air cannot pass between the fins, so the cooler transfers less heat for each degree.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Which is an effect of oil that is too hot?**

- A higher viscosity
- More leakage and faster aging of the oil
- A higher relief valve setting
- A lower pressure of the load

Hot oil has a low viscosity, and it reacts faster with air.
{: .why }
</div>

## Practice questions

Practice 1: The heat of a relief valve
{ .q-title }

An operator holds a lever against the end of a stroke for 10% of the time. During this time, 12 gpm (45 L/min) passes the relief valve at 2,500 psi (17 MPa). Calculate the mean heat from this source.

??? question answer "Answer"
    US customary: 12 gpm is 46.2 in³/s. The power is 2,500 psi × 46.2 in³/s = 115,500 in lb/s, or 17.5 hp. The mean over the time is 1.75 hp.

    SI: 45 L/min is 0.00075 m³/s. The power is 17,000,000 N/m² × 0.00075 m³/s = 12,750 W. The mean over the time is approximately 1.3 kW.

Practice 2: The steady temperature
{ .q-title }

A system produces 6 hp (4.5 kW) of heat. Its capacity is 0.15 hp for each °F (0.2 kW for each °C). The air is at 90 °F (32 °C). Calculate the steady oil temperature.

??? question answer "Answer"
    US customary: 6 / 0.15 = 40 °F above the air, so 130 °F.

    SI: 4.5 / 0.2 = 22.5 °C above the air, so 54.5 °C.

Practice 3: The capacity that is required
{ .q-title }

The oil of the system of Practice 2 must remain at or below 140 °F (60 °C) with air at 105 °F (40 °C). Calculate the capacity that is required.

??? question answer "Answer"
    US customary: the allowed difference is 35 °F. K = 6 hp / 35 °F = 0.17 hp for each °F.

    SI: the allowed difference is 20 °C. K = 4.5 kW / 20 °C = 0.225 kW for each °C.

Practice 4: The time constant
{ .q-title }

A system stores 120 Btu for each °F and has a capacity of 0.2 hp for each °F. SI: 250 kJ for each °C and 0.25 kW for each °C. Calculate the time constant, and estimate the time to reach the steady temperature.

??? question answer "Answer"
    US customary: K = 0.2 × 2,545 = 509 Btu for each hour and °F. The time constant is 120 / 509 = 0.24 h, or 14 min. The oil is near its steady temperature after three time constants, approximately 42 min.

    SI: the time constant is 250 kJ/°C divided by 0.25 kJ/(s °C), which is 1,000 s or 17 min. Three time constants are approximately 50 min.

Practice 5: Which side of the balance
{ .q-title }

The oil of a sprayer is too hot. The cooler is clean, its fan turns, and the air is not warmer than on other days. State the side of the heat balance on which the cause lies, and name three possible causes.

??? question answer "Answer"
    The capacity and the air are unchanged, so the heat of the system has increased. Possible causes: a relief valve that is open during a part of the time, for example by a wrong setting or by a lever that is held; a worn pump or motor with a high leakage; a valve that remains partly open; a restriction in a line.

## Challenge problem

A self-propelled forage harvester has a hydraulic system with an input power of 60 hp (45 kW) and an overall efficiency of 78%. The reservoir has a surface of 20 ft² (1.9 m²). The oil must remain at or below 150 °F (65 °C) on a day with air at 105 °F (40 °C). Calculate the capacity that the cooler must have. Then state the oil temperature on that day if the cooler has lost 30% of its capacity by dust, and give one recommendation for the design and one for the operator.

??? question "What a good answer includes"
    - The heat: 60 × 0.22 = 13.2 hp (45 × 0.22 = 9.9 kW).
    - The capacity of the reservoir: 0.001 × 20 = 0.02 hp for each °F (15 × 1.9 = 28.5 W, or 0.029 kW, for each °C).
    - The capacity that is required: 13.2 / 45 = 0.293 hp for each °F (9.9 / 25 = 0.396 kW for each °C). The cooler must supply 0.273 hp for each °F (0.367 kW for each °C).
    - With 70% of the cooler: K = 0.02 + 0.191 = 0.211 hp for each °F, a difference of 63 °F and an oil temperature of 168 °F. SI: K = 0.029 + 0.257 = 0.286 kW for each °C, a difference of 35 °C and an oil temperature of 75 °C.
    - A recommendation for the design, for example a cooler with a reserve of capacity, a screen that is easy to clean, or a fan that can reverse. A recommendation for the operator, for example to clean the screen at fixed intervals in dusty conditions.

*[DCV]: directional control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
*[Btu]: British thermal units
