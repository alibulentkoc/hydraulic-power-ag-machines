# Lesson 20.2 The Oil Cooler: Types, Size and Faults

<p class="lesson-path">Chapter 20. Heat and Coolers | Lesson 20.2 of 2</p>

The combine of Lesson 20.1 is sold to a farm in a hotter region, where the air reaches 105 °F (40 °C) during the harvest. With a clean cooler, the oil is now above the normal range on the hottest days. The dealer must decide whether a larger cooler solves the problem, and a technician must be able to distinguish a cooler that is too small from a cooler with a fault and from a system that produces too much heat.

The question for this lesson: how does an oil cooler remove heat, how is its size selected, and how is the cause of hot oil found?

After this lesson, you will be able to:

- Describe an air-cooled and a water-cooled oil cooler, and identify their symbols.
- State the location of a cooler in a circuit, and the function of its bypass valve.
- Calculate the capacity that a cooler requires from the heat, the oil temperature and the air temperature.
- Calculate the temperature decrease of the oil in a cooler, and the temperature increase of oil that loses pressure in a valve.
- Use temperature measurements to distinguish a fault of the cooler from a source of heat in the system.
- State the function of a heater.

The lesson builds on earlier lessons: the return line and the reservoir (Lesson 4.2); the return filter and its bypass valve (Lesson 6.2); the check valve (Lesson 3.3); the case drain of a motor (Lesson 13.2); and the heat balance (Lesson 20.1).

## Compare three ways to cool a machine

The page [Oil temperature: three ways to cool the same machine](../ch06-tractor-filters/interactive/contamination.html#cooling){target="_blank" rel="noopener"} shows one machine with a reservoir only, with an air-cooled cooler and with a water-cooled cooler. A realistic view and the circuit diagram move together. The page opens in a new tab. Select **Temperature & cooling** at the top if the other part of the page appears.

1. In the first drawing, select each of the three options. Observe the temperatures in the realistic view and in the circuit diagram. State the location of the cooler in the circuit.
2. Go to "How each option gets rid of heat". Study the section view of the air-cooled cooler and of the water-cooled cooler, with the symbol under each. State the difference between the two symbols.
3. In the section view of the reservoir, follow the oil around the baffle (Lesson 4.2).
4. Go to "Calculator: compare the three options". Read the oil temperature with the reservoir only, and the rating that each cooler requires.
5. Increase the air temperature in the calculator by a round amount. State the change of the required rating of the air-cooled cooler.
6. Go to "Charts and nomograms", to the chart "Oil heating across a valve". Read the temperature increase of oil that passes a relief valve.

## The air-cooled cooler

An **air-cooled oil cooler** is constructed as the radiator of an engine. The oil flows through tubes. Thin fins on the outside of the tubes give a large surface to the air, and a fan moves air between the fins. The fan is driven by the engine, by an electric motor or by a small hydraulic motor.

This type requires no water, so it is the usual cooler of mobile machines. It has three limits.

- It cannot cool the oil below the temperature of the air, and its capacity decreases as the air becomes warmer.
- The fins collect dust, chaff and seeds. The air then does not pass, although the oil still flows (Lesson 20.1).
- On many machines it is mounted in a stack with the engine radiator and other coolers. The air that reaches it is then warmer than the outside air.

## The water-cooled cooler

A **water-cooled oil cooler** transfers the heat of the oil to cooling water. In the common **shell and tube** type, the water flows through a bundle of tubes, and the oil flows around the tubes inside a shell. Baffles in the shell direct the oil across the tubes several times.

Water removes far more heat than air for the same volume, so a water-cooled cooler is compact and quiet. It requires a supply of cooling water, so it is the usual cooler of stationary systems in factories. A leak in a tube mixes the two liquids. The oil pressure in the cooler is therefore held above the water pressure, so that a leak sends oil into the water and not water into the oil.

![Five symbols. A reservoir: an open rectangle with a line that ends below the oil level. A cooler: a diamond on the flow line with two filled triangles inside that point out. A cooler with air as the coolant: two coolant lines with open triangles. A cooler with water as the coolant: two coolant lines with filled triangles. A heater: a diamond with two filled triangles inside that point in.](assets/thermal-symbols.svg)
<figcaption>Figure 20.2-1. Symbols of the reservoir, the cooler and the heater, in the style of ISO 1219. The triangles inside the diamond show the direction of the heat, not of the oil. Simplified.</figcaption>

A diamond is the basic form of the symbols for components that condition the oil: the filter, the cooler and the heater. In the symbol of the cooler, two triangles point out of the diamond, because heat leaves the oil. In the symbol of the heater, they point in. Two short lines for the coolant can be added: open triangles for air, and filled triangles for a liquid.

## The cooler in the circuit

A cooler is built for a low pressure. Its usual location is the return line, after the valves and before the reservoir (Figure 20.2-2). Three details of this location matter.

![A circuit diagram. The return oil from the valves flows through an air-cooled oil cooler and then through a return filter into the reservoir. A check valve with a spring is connected in parallel with the cooler.](assets/cooler-circuit.svg)
<figcaption>Figure 20.2-2. An oil cooler in the return line, with a bypass check valve. Symbols in the style of ISO 1219. Simplified.</figcaption>

- Cold oil has a high viscosity (Lesson 2.2), and its pressure loss in the narrow tubes of the cooler is high. A **bypass check valve** in parallel with the cooler opens at a set pressure difference and passes the oil around the cooler. It protects the cooler at a cold start. Cold oil also requires no cooling.
- The flow rate in the return line is not constant. When a cylinder retracts, it is larger than the flow rate of the pump (Lesson 19.2). The cooler and its bypass valve must accept this flow rate.
- The case drain of a pump or a motor must not pass through a cooler in the return line, because the pressure loss of the cooler would act on the shaft seal (Lesson 13.2).

Some systems have a separate cooling circuit: a small pump takes oil from the reservoir and sends it through the cooler, and often through a filter, at a constant flow rate. The cooler then operates independently of the functions of the machine.

Many machines control the temperature. A thermostatic valve passes the oil around the cooler until it is warm, or a control changes the speed of the fan. Oil that is too cold is a fault also: its viscosity is high, and the pump can cavitate (Lesson 2.3).

## The size of a cooler

The heat balance of Lesson 20.1 gives the heat that the cooler must remove: the heat of the system minus the heat that the reservoir removes at the allowed oil temperature.

Manufacturers rate a cooler by the heat that it removes for each degree of the **entering temperature difference**, ETD: the temperature of the oil that enters the cooler minus the temperature of the air or the water that enters it.

\[
K_\text{cooler} = \frac{P_\text{cooler}}{T_\text{oil in} - T_\text{coolant in}}
\]

This is the capacity of the cooler in the heat balance. Catalogs name it the specific heat dissipation or the specific cooling capacity, in Btu per hour or hp for each °F, or in kW for each °C. The value depends on the flow rate of the oil and on the flow rate of the air, and the catalog gives it as a curve against the oil flow rate.

The selection has four steps.

1. Determine the heat for the cooler at the most severe condition: the largest heat of the system and the highest air temperature.
2. Divide by the entering temperature difference at the allowed oil temperature.
3. Add a reserve of 10 to 20% for dust on the fins and for hot days.
4. Select the first cooler whose curve is above this value at the oil flow rate of the system, and verify its pressure loss.

## Two temperature differences that a technician can measure

The oil that passes the cooler becomes colder by a few degrees. The heat that it gives up is its mass flow rate multiplied by its specific heat capacity and by the temperature decrease:

\[
P_\text{cooler} = \rho \times Q \times c \times (T_\text{in} - T_\text{out})
\]

For mineral oil, the density \( \rho \) is approximately 7.26 lb/gal (0.87 kg/L), and the specific heat capacity \( c \) is approximately 0.45 Btu for each lb and °F (1.9 kJ for each kg and °C). At the full flow rate of the pump, the decrease in one pass is small, often 5 to 15 °F (3 to 8 °C). The oil passes the cooler many times in each hour.

Oil that loses pressure without doing work becomes warmer at that location. The power \( \Delta p \times Q \) heats the mass flow rate \( \rho \times Q \), so the flow rate cancels:

\[
\Delta T = \frac{\Delta p}{\rho \times c}
\]

For mineral oil this is approximately 7.5 °F for each 1,000 psi (6 °C for each 10 MPa). Oil that passes a relief valve at 2,500 psi (17 MPa) leaves it approximately 19 °F (10 °C) warmer than it entered.

Both differences can be measured from outside, with an infrared thermometer or a contact thermometer on the lines.

## Finding the cause of hot oil

The heat balance has two sides, and the search follows them.

<p class="table-caption">Table 20.2-1. Hot oil: observations and probable causes.</p>

| Observation | Probable cause |
| --- | --- |
| The screen or the fins are covered. Little air leaves the cooler | Dust on the cooler. Clean it, with the engine stopped |
| The fan turns slowly or not at all | The drive of the fan: a belt, an electric motor, a fuse, or the hydraulic motor of the fan |
| The oil leaves the cooler nearly as hot as it enters, and the cooler is clean | The bypass valve or the thermostatic valve remains open, so the oil passes around the cooler |
| The cooler operates correctly, and the oil is still too hot | The system produces more heat than before. Find the source |
| One valve, or the line after it, is much hotter than the lines before it | Oil loses pressure there: a relief valve that is open, a valve that is partly open, a restriction |
| The housing of the pump or of a motor is much hotter than the reservoir | High leakage in that component (Lessons 5.5 and 13.3) |
| The oil is too hot only during one function | A fault of that function. Use the method of Lesson 19.2 |
| The oil level is low | Less oil stores the heat, and the oil remains in the reservoir for a shorter time. Find the leak |

!!! warning "Measure without touching"
    Lines and components of a system with hot oil burn the skin. Use a thermometer, and keep hands and clothing away from the fan and the belts.

## The heater

In a cold climate, the oil can be too viscous for the pump at the start (Lesson 2.1). Some machines and many stationary systems have a **heater** in the reservoir: an electric element below the oil level, with a thermostat. Its surface must have a low power for each unit of area, so that the oil at the surface does not burn. Its symbol is the diamond with two triangles that point in (Figure 20.2-1).

## Worked example: a cooler for a hotter region

=== "US customary"

    Given: the hydraulic system of the combine converts 9 hp into heat. The reservoir has a capacity of 0.03 hp for each °F. The oil must remain at or below 140 °F with air at 105 °F. The flow rate through the cooler is 12 gpm. The present cooler has a capacity of 0.2 hp for each °F.

    Find: (a) the oil temperature with the present cooler, (b) the capacity that the new cooler requires, with a reserve of 15%, and (c) the temperature decrease of the oil in the new cooler.

    Step 1: The present cooler at 105 °F.

    \[
    T_\text{oil} = 105\ {}^\circ\text{F} + \frac{9\ \text{hp}}{(0.03 + 0.2)\ \text{hp}/{}^\circ\text{F}} = 105 + 39 = 144\ {}^\circ\text{F}
    \]

    Step 2: Heat for the new cooler. The allowed temperature difference is \( 140 - 105 = 35 \) °F. The reservoir removes \( 0.03 \times 35 = 1.05 \) hp.

    \[
    P_\text{cooler} = 9\ \text{hp} - 1.05\ \text{hp} = 7.95\ \text{hp}
    \]

    Step 3: Capacity, with the reserve.

    \[
    K_\text{cooler} = \frac{7.95\ \text{hp}}{35\ {}^\circ\text{F}} = 0.227\ \frac{\text{hp}}{ {}^\circ\text{F}} \qquad 0.227 \times 1.15 = 0.26\ \frac{\text{hp}}{ {}^\circ\text{F}}
    \]

    Catalogs often use Btu per hour. One horsepower is 2,545 Btu/h, so the capacity is \( 0.26 \times 2{,}545 = 660 \) Btu/h for each °F.

    Step 4: Temperature decrease of the oil. The mass flow rate is \( 12\ \text{gal/min} \times 7.26\ \text{lb/gal} = 87.1\ \text{lb/min} \). One horsepower is 42.4 Btu/min, so the heat is \( 7.95 \times 42.4 = 337\ \text{Btu/min} \).

    \[
    T_\text{in} - T_\text{out} = \frac{337\ \text{Btu/min}}{87.1\ \dfrac{\text{lb}}{\text{min}} \times 0.45\ \dfrac{\text{Btu}}{\text{lb} \cdot {}^\circ\text{F}}} = 8.6\ {}^\circ\text{F}
    \]

    The present cooler holds the oil at 144 °F, slightly above the normal range. A cooler with 0.26 hp for each °F is required. In operation, the oil leaves it approximately 9 °F colder than it enters.

=== "SI (metric)"

    Given: the hydraulic system of the combine converts 6.5 kW into heat. The reservoir has a capacity of 0.042 kW for each °C. The oil must remain at or below 60 °C with air at 40 °C. The flow rate through the cooler is 45 L/min. The present cooler has a capacity of 0.3 kW for each °C.

    Find: (a) the oil temperature with the present cooler, (b) the capacity that the new cooler requires, with a reserve of 15%, and (c) the temperature decrease of the oil in the new cooler.

    Step 1: The present cooler at 40 °C.

    \[
    T_\text{oil} = 40\ {}^\circ\text{C} + \frac{6.5\ \text{kW}}{(0.042 + 0.3)\ \text{kW}/{}^\circ\text{C}} = 40 + 19 = 59\ {}^\circ\text{C}
    \]

    Step 2: Heat for the new cooler. The allowed temperature difference is \( 60 - 40 = 20 \) °C. The reservoir removes \( 0.042 \times 20 = 0.84 \) kW.

    \[
    P_\text{cooler} = 6.5\ \text{kW} - 0.84\ \text{kW} = 5.66\ \text{kW}
    \]

    Step 3: Capacity, with the reserve.

    \[
    K_\text{cooler} = \frac{5.66\ \text{kW}}{20\ {}^\circ\text{C}} = 0.283\ \frac{\text{kW}}{ {}^\circ\text{C}} \qquad 0.283 \times 1.15 = 0.33\ \frac{\text{kW}}{ {}^\circ\text{C}}
    \]

    Step 4: Temperature decrease of the oil. The mass flow rate is \( 45\ \text{L/min} \times 0.87\ \text{kg/L} = 39.2\ \text{kg/min} = 0.653\ \text{kg/s} \).

    \[
    T_\text{in} - T_\text{out} = \frac{5.66\ \text{kJ/s}}{0.653\ \dfrac{\text{kg}}{\text{s}} \times 1.9\ \dfrac{\text{kJ}}{\text{kg} \cdot {}^\circ\text{C}}} = 4.6\ {}^\circ\text{C}
    \]

    The present cooler holds the oil at 59 °C, at the upper end of the normal range and with no reserve for dust. A cooler with 0.33 kW for each °C is required. In operation, the oil leaves it approximately 5 °C colder than it enters.

The two sets of values describe two similar machines and are not conversions of each other. The example treats the temperature of the oil that enters the cooler as the temperature of the reservoir, and the air that enters the cooler as the outside air.

## Back to the combine

The question was how an oil cooler removes heat, how its size is selected, and how the cause of hot oil is found.

An air-cooled cooler passes the oil through finned tubes in a stream of air. It removes heat in proportion to the entering temperature difference, and its capacity for each degree is its rating. The size follows from the heat balance at the most severe condition, with a reserve. For the hotter region, the combine requires a cooler with more capacity than the present one: 0.26 hp for each °F in place of 0.2 (0.33 kW for each °C in place of 0.3).

The technician follows the two sides of the balance. First the cooler: the fins, the fan, and the temperature decrease of the oil between its inlet and its outlet. Then the heat: a component that is hotter than its surroundings shows the location at which oil loses pressure without work.

## Check your understanding

Check your understanding 1: Two symbols
{ .q-title }

Two diamond symbols are on a return line. One has a dashed line across the flow. The other has two filled triangles that point out. Name the two components.

??? question answer "Answer"
    The first is a filter. The second is a cooler: the triangles show that heat leaves the oil.

Check your understanding 2: The limit of air
{ .q-title }

A customer requires an oil temperature of 95 °F (35 °C) on days with air at 100 °F (38 °C). Can a larger air-cooled cooler provide this?

??? question answer "Answer"
    No. An air-cooled cooler removes heat only when the oil is warmer than the air. No size of cooler brings the oil below the air temperature. A water-cooled cooler with cold water, or a refrigerated system, is required.

Check your understanding 3: The bypass valve
{ .q-title }

After a cold start, the oil is at 20 °F (-7 °C). State the path of the return oil, and the reason.

??? question answer "Answer"
    Through the bypass check valve, around the cooler. Cold oil has a high viscosity, and the pressure loss in the tubes of the cooler exceeds the value of the spring of the bypass valve. The valve protects the cooler from this pressure.

Check your understanding 4: A hot valve
{ .q-title }

A technician measures 150 °F (66 °C) on the line before a valve and 168 °F (76 °C) on the line after it. Estimate the pressure that the oil loses in the valve.

??? question answer "Answer"
    The increase is 18 °F (10 °C). At 7.5 °F for each 1,000 psi (6 °C for each 10 MPa), the loss is approximately 2,400 psi (17 MPa). A loss of this size is typical for a relief valve that is open.

## What to remember

- An air-cooled cooler passes the oil through finned tubes, and a fan moves air across the fins. It is the usual cooler of mobile machines.
- A water-cooled cooler is compact and requires cooling water. The oil pressure is held above the water pressure.
- The symbol of a cooler is a diamond with two triangles that point out. The symbol of a heater has triangles that point in.
- A cooler is located in the return line or in a separate circuit. A bypass check valve protects it from the pressure loss of cold oil.
- The capacity of a cooler is the heat that it removes for each degree of the entering temperature difference.
- The size follows from the heat at the most severe condition, divided by the entering temperature difference, with a reserve of 10 to 20%.
- Oil that loses pressure without work becomes warmer by approximately 7.5 °F for each 1,000 psi (6 °C for each 10 MPa).
- For hot oil, examine the cooler first and then search for a source of heat with a thermometer.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Why is an air-cooled cooler the usual type on a mobile machine?**

- It can cool the oil below the air temperature
- It requires no cooling water
- It does not collect dust
- It is built for a high pressure

A mobile machine has air and a fan, and no supply of cooling water.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Where is an oil cooler usually located?**

- In the suction line of the pump
- In the pressure line, before the valves
- In the return line, before the reservoir
- In the pilot line

A cooler is built for a low pressure, and the return line has a low pressure.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. What is the entering temperature difference?**

- The oil temperature at the inlet of the cooler minus the coolant temperature at its inlet
- The oil temperature at the inlet minus the oil temperature at the outlet
- The air temperature at the outlet minus the air temperature at the inlet
- The oil temperature minus the temperature limit

It is the largest temperature difference that is available to the cooler.
{: .why }
</div>

<div class="kq" data-ok="4" markdown>
**4. The oil leaves a clean cooler nearly as hot as it enters, and the fan turns. What is the probable cause?**

- The air is too cold
- The pump is too small
- The relief valve setting is too low
- The oil passes around the cooler through an open bypass valve

Oil that does not pass through the tubes gives up no heat.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Oil passes a valve and loses 2,000 psi (14 MPa) without work. By how much does its temperature increase?**

- Approximately 2 °F (1 °C)
- Approximately 15 °F (8 °C)
- Approximately 75 °F (42 °C)
- It does not change

The increase is approximately 7.5 °F for each 1,000 psi (6 °C for each 10 MPa).
{: .why }
</div>

## Practice questions

Practice 1: The capacity of a cooler
{ .q-title }

A cooler must remove 5 hp (4 kW). The oil enters at 140 °F (60 °C), and the air enters at 100 °F (38 °C). Calculate the capacity that is required, without a reserve.

??? question answer "Answer"
    US customary: 5 hp / 40 °F = 0.125 hp for each °F, or 318 Btu/h for each °F.

    SI: 4 kW / 22 °C = 0.18 kW for each °C.

Practice 2: The same cooler on a hotter day
{ .q-title }

The cooler of Practice 1 operates on a day with air at 115 °F (46 °C), and the oil enters at 140 °F (60 °C). Calculate the heat that it removes.

??? question answer "Answer"
    US customary: 0.125 × 25 = 3.1 hp.

    SI: 0.18 × 14 = 2.5 kW.

    The heat of the system is unchanged, so the oil temperature increases until the balance is restored.

Practice 3: The temperature decrease of the oil
{ .q-title }

A cooler removes 6 hp (4.5 kW) from a flow rate of 15 gpm (57 L/min). Calculate the temperature decrease of the oil.

??? question answer "Answer"
    US customary: the mass flow rate is 15 × 7.26 = 109 lb/min. The heat is 6 × 42.4 = 254 Btu/min. The decrease is 254 / (109 × 0.45) = 5.2 °F.

    SI: the mass flow rate is 57 × 0.87 / 60 = 0.827 kg/s. The decrease is 4.5 / (0.827 × 1.9) = 2.9 °C.

Practice 4: A cooler or a source
{ .q-title }

The oil of a machine is 20 °F (11 °C) hotter than last year under the same conditions. The technician measures a temperature decrease of 12 °F (7 °C) across the cooler. Last year it was 8 °F (4.5 °C) at the same flow rate. State the side of the heat balance on which the cause lies.

??? question answer "Answer"
    The cooler removes more heat than last year, because the oil gives up more heat in each pass. The cooler therefore operates correctly, and the system produces more heat. The technician searches for a source of heat.

Practice 5: The case drain
{ .q-title }

A mechanic connects the case drain of a hydraulic motor to the return line before the cooler. State the risk.

??? question answer "Answer"
    The pressure loss of the cooler and of the filter after it acts in the housing of the motor. With cold oil it can be high. The shaft seal of the motor is built for a low pressure and can fail (Lesson 13.2). The case drain leads to the reservoir by its own line.

## Challenge problem

A sprayer has a hydraulic fan drive and a boom control. Its oil reaches 175 °F (80 °C) in the afternoon with air at 95 °F (35 °C). You have an infrared thermometer and the circuit diagram. Write a test plan of at most eight steps that distinguishes these causes: dust on the cooler, a fan that turns too slowly, a bypass valve that remains open, a relief valve that is open during a part of the time, and a worn pump. For each step, state the measurement and the result that you expect for each cause.

??? question "What a good answer includes"
    - The plan begins with the observations that require no tool: the screen and the fins, the air flow, the oil level.
    - It measures the oil temperature at the inlet and at the outlet of the cooler, and it interprets a small difference with a clean cooler as oil that passes around the cooler, or as a low air flow.
    - It measures the line before and after each relief valve and compares the difference with 7.5 °F for each 1,000 psi (6 °C for each 10 MPa).
    - It compares the temperature of the pump housing and of its case drain line with the reservoir.
    - It uses the diagram to find the functions that are active when the temperature increases.
    - It states the safety rules: no contact with hot components, distance from the fan and the belts, engine stopped for cleaning.

*[ETD]: entering temperature difference
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
*[Btu]: British thermal units
