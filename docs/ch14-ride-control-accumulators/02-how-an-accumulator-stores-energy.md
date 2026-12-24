# Lesson 14.2 How an Accumulator Stores Energy

<p class="lesson-path">Chapter 14. Loader Ride Control: Accumulators | Lesson 14.2 of 3</p>

The accumulator of the loader of Lesson 14.1 has a label with three values: a gas volume of 1 gal (4 L), a maximum pressure of 3,000 psi (21 MPa) and a precharge pressure of 600 psi (4 MPa). The service schedule of the loader requires a check of the precharge pressure once each year, at a stated temperature. A technician finds 350 psi (2.4 MPa) and adds nitrogen.

The question for this lesson: how does an accumulator store energy, how much oil does it deliver between two pressures, and why does the precharge pressure determine this volume?

After this lesson, you will be able to:

- Explain why a gas stores energy and oil does not.
- Describe the bladder, the piston and the diaphragm accumulator, and name the parts of a bladder accumulator.
- Identify the symbols of accumulators.
- Calculate the gas volume and the oil volume of an accumulator for a slow change, with absolute pressures.
- Calculate the usable volume of oil between two working pressures, for a slow and for a fast discharge.
- Select a precharge pressure, and state the effects of a precharge pressure that is too high or too low.
- Estimate the change of the precharge pressure with the temperature.

The lesson builds on earlier lessons: oil is almost incompressible (Lesson 2.1); gauge pressure and absolute pressure (Lesson 3.1); and the accumulator as a gas spring, with its precharge pressure (Lesson 14.1).

## Charge and discharge an accumulator

The animation shows a section through a bladder accumulator, its symbol, and a chart of the gas pressure against the gas volume.

<iframe class="interactive" src="interactive/accumulator.html" title="Inside a bladder accumulator: sliders for the precharge pressure, the minimum pressure and the maximum pressure, buttons for the pressure of the system (zero, minimum, maximum) and for a slow or a fast discharge. A section view shows the bladder with nitrogen and the oil below it. A chart shows the gas pressure against the gas volume with the usable volume marked. A table states the usable volume of oil, the oil at the maximum and at the minimum pressure, and the ratio of the precharge pressure to the minimum pressure"></iframe>

[Open the animation in a new tab](interactive/accumulator.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the pressure of the system at **Zero**, name the parts of the accumulator. State the position of the poppet valve, and its reason.
3. Select **Maximum**. Observe the bladder, and read the gas volume and the oil volume.
4. Select **Minimum**. Read the oil volume. The difference between the two oil volumes is the usable volume.
5. Reduce the precharge pressure in steps to its lowest value. Record the usable volume at each step, and read the message at the lowest value.
6. Increase the precharge pressure above the minimum pressure. Read the message.
7. Select **Reset**, then **Maximum**, then **Fast**, and then **Minimum**. Compare the usable volume with the value for a slow discharge, and compare the two curves in the chart.

## A gas stores energy, oil does not

Energy is stored when a force moves through a distance. Oil is almost incompressible (Lesson 2.1): a large increase of its pressure changes its volume very little, so oil alone stores very little energy. A gas is compressible. The same increase of pressure reduces its volume considerably, and the gas returns this work when it expands.

An accumulator therefore combines the two fluids. The gas stores the energy, and the oil carries it to the circuit.

## The types of accumulator

<p class="table-caption">Table 14.2-1. Types of accumulator.</p>

| Type | Separation of gas and oil | Properties | Typical use |
| --- | --- | --- | --- |
| Bladder accumulator | A rubber bladder that contains the gas | Fast response, no friction, tolerant of contamination. The most common type. The ratio of the maximum pressure to the precharge pressure is limited | Energy storage, shock absorption, ride control |
| Diaphragm accumulator | A rubber diaphragm across a small, round vessel | Small, light and of low cost. Small volumes. Many types are welded and cannot be repaired | Suspensions, ride control, brake circuits of mobile machines |
| Piston accumulator | A free piston with seals in a cylinder | Large volumes and large pressure ratios. The seals cause friction and wear, and gas can leak past them slowly | Large energy storage, high flow rates |
| Spring-loaded accumulator | A piston with a spring. No gas | Simple, small volumes and low pressures | Small industrial circuits |
| Weight-loaded accumulator | A piston with a weight. No gas | A constant pressure at every volume. Very large and heavy | Old stationary presses |

Mobile machines use gas-charged accumulators almost without exception. The gas is dry nitrogen, because it does not react with the oil or the rubber and contains no water.

## The parts of a bladder accumulator

The section in the animation shows four parts.

- The **shell** is a steel pressure vessel without a weld seam. Its label states the gas volume and the maximum pressure.
- The **bladder** is a rubber bag that hangs from the top of the shell. It contains the nitrogen.
- The **gas valve** at the top is used to check and to adjust the precharge pressure. It has a protective cap.
- The **poppet valve** at the oil port is held open by a spring. When the last oil leaves, the bladder pushes the poppet onto its seat. The closed poppet prevents the bladder from being pushed out through the oil port.

<figure markdown>
![Four symbols of accumulators. Each is an upright vessel with rounded ends and a port line at the bottom. Gas-charged: a line across the vessel with an open triangle above it. Gas-charged with a piston: a double line with an open triangle above it. Spring-loaded: a line with a spring above it. Weight-loaded: a line with a block above it.](assets/accumulator-symbols.svg)
<figcaption>Figure 14.2-1. Symbols for accumulators, in the style of ISO 1219.</figcaption>
</figure>

In each symbol, the port for the oil is at the bottom, and the element that stores the energy is above the line: a gas, a spring or a weight.

## Three pressures and one gas law

Three pressures describe an accumulator in a circuit.

- \( p_0 \), the **precharge pressure**: the gas pressure without oil. The gas then has its largest volume, \( V_0 \).
- \( p_1 \), the **minimum working pressure**: the lowest pressure at which the circuit still requires oil from the accumulator.
- \( p_2 \), the **maximum working pressure**: the pressure to which the pump charges the accumulator.

For a slow change, the gas remains at the temperature of its surroundings, and the product of its pressure and its volume is constant. This is Boyle's law, and such a change is named **isothermal**:

\[
p_0 \times V_0 = p_1 \times V_1 = p_2 \times V_2
\]

The pressures in a gas law are **absolute pressures**: the gauge pressure plus the pressure of the atmosphere, 14.7 psi (0.1 MPa). At 2,000 psi the difference is small, but the calculation is correct only with absolute pressures.

The volume of oil in the accumulator is \( V_0 - V \). The **usable volume** is the oil that the accumulator delivers when the pressure falls from \( p_2 \) to \( p_1 \):

\[
\Delta V = V_1 - V_2 = p_0 \times V_0 \times \left( \frac{1}{p_1} - \frac{1}{p_2} \right)
\]

The usable volume is always considerably smaller than the size of the accumulator. With the start values of the animation, an accumulator of 1 gal (4 L) delivers less than one half of this volume.

## A fast discharge delivers less oil

A gas that expands does work and becomes colder. During a slow discharge, heat from the shell and the oil keeps the gas at its temperature. During a fast discharge, in a few seconds or less, there is no time for this heat transfer. The gas becomes cold, and its pressure falls more steeply than Boyle's law states. Such a change is named **adiabatic**:

\[
p_1 \times V_1^{\,n} = p_2 \times V_2^{\,n} \qquad V_1 = V_2 \times \left( \frac{p_2}{p_1} \right)^{1/n}
\]

For nitrogen, \( n = 1.4 \). The minimum pressure is reached after a smaller volume of oil has left, so the usable volume is smaller. With the start values of the animation, it is approximately one third smaller.

A real process is between the two cases. An accumulator that is charged slowly by a pump and discharged in a few seconds is calculated with Boyle's law for the charge and with the adiabatic equation for the discharge. The ride control of Lesson 14.1 is a fast process: each bump lasts a fraction of a second.

## The selection of the precharge pressure

The precharge pressure determines how much of the vessel contains gas at the working pressures.

<p class="table-caption">Table 14.2-2. The effect of the precharge pressure. The limits are common guide values for bladder accumulators. The data sheet of the manufacturer applies.</p>

| Precharge pressure | Effect |
| --- | --- |
| Above the minimum pressure | The accumulator is empty of oil before the minimum pressure is reached. The bladder strikes the poppet valve in each cycle and is damaged |
| Approximately 90% of the minimum pressure | The usual value for energy storage. A small quantity of oil remains at the minimum pressure and protects the bladder. The usable volume is close to its maximum |
| 60% to 80% of the working pressure | The usual range for shock absorption, where the pressure moves in both directions from a mean value |
| Less than one quarter of the maximum pressure | The bladder is compressed and folded so far that it is damaged. Most of the vessel contains oil that is not usable |

An accumulator loses a small quantity of nitrogen through the rubber each year. A precharge pressure that has become too low reduces the usable volume and makes a gas spring harsh (Lesson 14.1). For this reason, the precharge pressure is checked at the stated interval.

The check is made with no oil pressure in the circuit, with the gauge and the charging equipment of the manufacturer, and only nitrogen is added (Lesson 14.1).

## The precharge pressure and the temperature

The pressure of a gas in a closed volume is proportional to its absolute temperature:

\[
\frac{p_a}{T_a} = \frac{p_b}{T_b}
\]

with absolute pressures, and with temperatures in kelvin or in degrees Rankine. A precharge pressure that is correct in a cool shop is higher at the operating temperature of the machine. The manufacturer therefore states the precharge pressure for a temperature, usually approximately 68 °F (20 °C).

## The energy in an accumulator

For a slow change between the two working pressures, the energy that the gas delivers is

\[
E = p_0 \times V_0 \times \ln \left( \frac{p_2}{p_1} \right)
\]

With the start values of the animation, this is approximately 145,000 in lb (18 kJ). This energy is small: it is the work of 1 hp during 22 seconds (of 1 kW during 18 seconds). The value of an accumulator is not the quantity of energy. It is the short time in which the energy is available, and the fact that it is available without the pump.

## Worked example: the usable volume

=== "US customary"

    Given: an accumulator has a gas volume of 231 in³ (1 gal). The precharge pressure is 900 psi, the minimum working pressure is 1,000 psi, and the maximum working pressure is 2,000 psi. These are gauge pressures.

    Find: the usable volume of oil (a) for a slow discharge and (b) for a fast discharge.

    Step 1: Absolute pressures.

    \[
    p_0 = 900 + 14.7 = 914.7\ \text{psi} \qquad p_1 = 1{,}014.7\ \text{psi} \qquad p_2 = 2{,}014.7\ \text{psi}
    \]

    Step 2: Gas volume at the maximum pressure, after a slow charge.

    \[
    V_2 = V_0 \times \frac{p_0}{p_2} = 231\ \text{in}^3 \times \frac{914.7\ \text{psi}}{2{,}014.7\ \text{psi}} = 104.9\ \text{in}^3
    \]

    Step 3: Gas volume at the minimum pressure after a slow discharge, and the usable volume.

    \[
    V_1 = 231\ \text{in}^3 \times \frac{914.7\ \text{psi}}{1{,}014.7\ \text{psi}} = 208.2\ \text{in}^3 \qquad \Delta V = 208.2 - 104.9 = 103.3\ \text{in}^3
    \]

    Step 4: Gas volume at the minimum pressure after a fast discharge, and the usable volume.

    \[
    V_1 = V_2 \times \left( \frac{p_2}{p_1} \right)^{1/1.4} = 104.9\ \text{in}^3 \times \left( \frac{2{,}014.7}{1{,}014.7} \right)^{0.714} = 104.9\ \text{in}^3 \times 1.632 = 171.2\ \text{in}^3
    \]

    \[
    \Delta V = 171.2 - 104.9 = 66.3\ \text{in}^3
    \]

    The accumulator of 1 gal delivers 103 in³ (0.45 gal) during a slow discharge and 66 in³ (0.29 gal) during a fast discharge.

=== "SI (metric)"

    Given: an accumulator has a gas volume of 4 L. The precharge pressure is 6.5 MPa, the minimum working pressure is 7 MPa, and the maximum working pressure is 14 MPa. These are gauge pressures.

    Find: the usable volume of oil (a) for a slow discharge and (b) for a fast discharge.

    Step 1: Absolute pressures.

    \[
    p_0 = 6.5 + 0.1 = 6.6\ \text{MPa} \qquad p_1 = 7.1\ \text{MPa} \qquad p_2 = 14.1\ \text{MPa}
    \]

    Step 2: Gas volume at the maximum pressure, after a slow charge.

    \[
    V_2 = V_0 \times \frac{p_0}{p_2} = 4\ \text{L} \times \frac{6.6\ \text{MPa}}{14.1\ \text{MPa}} = 1.87\ \text{L}
    \]

    Step 3: Gas volume at the minimum pressure after a slow discharge, and the usable volume.

    \[
    V_1 = 4\ \text{L} \times \frac{6.6\ \text{MPa}}{7.1\ \text{MPa}} = 3.72\ \text{L} \qquad \Delta V = 3.72 - 1.87 = 1.85\ \text{L}
    \]

    Step 4: Gas volume at the minimum pressure after a fast discharge, and the usable volume.

    \[
    V_1 = V_2 \times \left( \frac{p_2}{p_1} \right)^{1/1.4} = 1.87\ \text{L} \times \left( \frac{14.1}{7.1} \right)^{0.714} = 1.87\ \text{L} \times 1.632 = 3.05\ \text{L}
    \]

    \[
    \Delta V = 3.05 - 1.87 = 1.18\ \text{L}
    \]

    The accumulator of 4 L delivers 1.85 L during a slow discharge and 1.18 L during a fast discharge.

The gas is treated as an ideal gas. At high pressures, real nitrogen deviates from this, and the manufacturers supply correction factors or calculation programs.

## Back to the loader

The question was how an accumulator stores energy, how much oil it delivers between two pressures, and why the precharge pressure determines this volume.

The gas stores the energy. Oil that enters compresses the gas, and the gas returns the work when it expands. Between two working pressures, the accumulator delivers the difference of the two gas volumes, which follows from the gas law with absolute pressures. A fast discharge delivers less than a slow discharge.

The precharge pressure determines the gas volume at the working pressures. The technician found 350 psi (2.4 MPa) in place of 600 psi (4 MPa). With this precharge, the gas at a pressure at rest of 1,200 psi (8 MPa) has only approximately 30% of the volume of the vessel, in place of 50%. The gas spring is stiffer, and the ride control is less effective. With the correct precharge pressure, the first behavior returns.

## Check your understanding

Check your understanding 1: The poppet valve
{ .q-title }

State the function of the poppet valve at the oil port of a bladder accumulator, and the condition in which it is closed.

??? question answer "Answer"
    It prevents the bladder from being pushed out through the oil port. It is closed when the accumulator contains no oil: the bladder then fills the whole shell and pushes the poppet onto its seat.

Check your understanding 2: Absolute pressures
{ .q-title }

A student calculates a gas volume with gauge pressures of 100 psi (0.7 MPa) and 300 psi (2.1 MPa), and obtains one third of the first volume. Is the result exact?

??? question answer "Answer"
    No. With absolute pressures, the ratio is 114.7 / 314.7 = 0.36 (0.8 / 2.2 = 0.36), not 0.33. At low pressures, the pressure of the atmosphere is a considerable part of the absolute pressure, and the error with gauge pressures is large.

Check your understanding 3: Fast and slow
{ .q-title }

Why does an accumulator deliver less oil between the same two pressures during a fast discharge?

??? question answer "Answer"
    The gas does work as it expands and becomes colder, because there is no time for heat to enter. A colder gas has a lower pressure at the same volume. The minimum pressure is therefore reached at a smaller gas volume, after less oil has left.

Check your understanding 4: A low precharge pressure
{ .q-title }

An accumulator supplies a brake circuit. Its precharge pressure has fallen to one half of the specified value. State the effect on the number of brake applications that are possible with the engine stopped.

??? question answer "Answer"
    The number is smaller. With a lower precharge pressure, the gas volume between the two working pressures is smaller, so the usable volume of oil is smaller.

## What to remember

- The gas stores the energy, and the oil carries it. Oil alone stores very little energy.
- The gas-charged types are the bladder, the diaphragm and the piston accumulator. The gas is dry nitrogen.
- A bladder accumulator has a shell, a bladder, a gas valve and a poppet valve at the oil port.
- Three pressures describe an accumulator: the precharge pressure, the minimum working pressure and the maximum working pressure.
- For a slow change, \( p \times V \) is constant, with absolute pressures.
- The usable volume is \( V_1 - V_2 \). It is considerably smaller than the size of the accumulator.
- A fast discharge follows \( p \times V^{1.4} \) and delivers less oil.
- The precharge pressure for energy storage is approximately 90% of the minimum working pressure. A value above the minimum pressure and a value that is far too low both damage the bladder.
- The precharge pressure changes with the temperature and decreases slowly with time. It is checked at a stated interval and temperature.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Which part of a gas-charged accumulator stores the energy?**

- The gas
- The oil
- The shell

A gas is compressible and returns the work of its compression. Oil is almost incompressible.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. What is the precharge pressure?**

- The highest pressure of the pump
- The pressure of the oil at rest
- The pressure of the gas when the accumulator contains no oil

It is set through the gas valve with no oil pressure in the circuit.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Which pressures are used in the gas law?**

- Gauge pressures
- Absolute pressures
- Pressure differences

The absolute pressure is the gauge pressure plus the pressure of the atmosphere.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The absolute pressure of the gas doubles during a slow charge. What is the gas volume?**

- Twice the first volume
- One half of the first volume
- One quarter of the first volume

For a slow change, the product of the pressure and the volume is constant.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. How does the usable volume of a fast discharge compare with that of a slow discharge?**

- It is larger
- It is the same
- It is smaller

The gas becomes cold during a fast expansion, and its pressure falls more steeply.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. Which precharge pressure is usual for an accumulator that stores energy?**

- Approximately 90% of the minimum working pressure
- Equal to the maximum working pressure
- Approximately 10% of the minimum working pressure

A value slightly below the minimum pressure keeps a small quantity of oil in the accumulator and gives almost the largest usable volume.
{: .why }
</div>

## Practice questions

Practice 1: The oil in an accumulator
{ .q-title }

=== "US customary"

    An accumulator has a gas volume of 58 in³ (1 qt) and a precharge pressure of 500 psi. It is charged slowly to 1,500 psi. Calculate the gas volume and the volume of oil.

    ??? question answer "Answer"
        The absolute pressures are 514.7 psi and 1,514.7 psi. \( V = 58 \times 514.7 / 1{,}514.7 = 19.7 \) in³. The volume of oil is \( 58 - 19.7 = 38.3 \) in³.

=== "SI (metric)"

    An accumulator has a gas volume of 1 L and a precharge pressure of 3.5 MPa. It is charged slowly to 10 MPa. Calculate the gas volume and the volume of oil.

    ??? question answer "Answer"
        The absolute pressures are 3.6 MPa and 10.1 MPa. \( V = 1 \times 3.6 / 10.1 = 0.356 \) L. The volume of oil is \( 1 - 0.356 = 0.644 \) L.

Practice 2: The usable volume, slow
{ .q-title }

=== "US customary"

    An accumulator of 231 in³ has a precharge pressure of 1,350 psi. The working pressures are 1,500 psi and 3,000 psi. Calculate the usable volume for a slow discharge.

    ??? question answer "Answer"
        The absolute pressures are 1,364.7, 1,514.7 and 3,014.7 psi. \( V_1 = 231 \times 1{,}364.7 / 1{,}514.7 = 208.1 \) in³. \( V_2 = 231 \times 1{,}364.7 / 3{,}014.7 = 104.6 \) in³. \( \Delta V = 103.5 \) in³.

=== "SI (metric)"

    An accumulator of 4 L has a precharge pressure of 9 MPa. The working pressures are 10 MPa and 20 MPa. Calculate the usable volume for a slow discharge.

    ??? question answer "Answer"
        The absolute pressures are 9.1, 10.1 and 20.1 MPa. \( V_1 = 4 \times 9.1 / 10.1 = 3.60 \) L. \( V_2 = 4 \times 9.1 / 20.1 = 1.81 \) L. \( \Delta V = 1.79 \) L.

Practice 3: The usable volume, fast
{ .q-title }

=== "US customary"

    Calculate the usable volume of the accumulator of Practice 2 for a fast discharge.

    ??? question answer "Answer"
        \( V_1 = 104.6 \times (3{,}014.7 / 1{,}514.7)^{0.714} = 104.6 \times 1.635 = 171.0 \) in³. \( \Delta V = 171.0 - 104.6 = 66.4 \) in³.

=== "SI (metric)"

    Calculate the usable volume of the accumulator of Practice 2 for a fast discharge.

    ??? question answer "Answer"
        \( V_1 = 1.81 \times (20.1 / 10.1)^{0.714} = 1.81 \times 1.635 = 2.96 \) L. \( \Delta V = 2.96 - 1.81 = 1.15 \) L.

Practice 4: The precharge pressure at a higher temperature
{ .q-title }

=== "US customary"

    The precharge pressure of an accumulator is 1,000 psi at 70 °F. Estimate it at 140 °F. The absolute temperature in degrees Rankine is the temperature in °F plus 459.67.

    ??? question answer "Answer"
        \( p = 1{,}014.7 \times 599.67 / 529.67 = 1{,}149 \) psi absolute, which is 1,134 psi gauge.

=== "SI (metric)"

    The precharge pressure of an accumulator is 7 MPa at 20 °C. Estimate it at 60 °C. The absolute temperature in kelvin is the temperature in °C plus 273.15.

    ??? question answer "Answer"
        \( p = 7.1 \times 333.15 / 293.15 = 8.07 \) MPa absolute, which is 7.97 MPa gauge.

Practice 5: Select a type
{ .q-title }

Select a type of accumulator for each application, and give one reason: (a) the ride control of a small loader, (b) a large stationary system that requires 50 gal (200 L) of oil in a few seconds, (c) a circuit in which the maximum pressure is eight times the minimum pressure.

??? question answer "Answer"
    (a) A diaphragm or a bladder accumulator: small, light, fast, without friction. (b) Piston accumulators, often with additional gas bottles: large volumes. (c) A piston accumulator: a bladder does not tolerate a ratio above approximately four.

Practice 6: Use the animation
{ .q-title }

With the start values, record the usable volume for precharge pressures of 50%, 70% and 90% of the minimum pressure, for a slow discharge. State the relation.

??? question answer "Answer"
    In US customary units, 500, 700 and 900 psi give approximately 58, 81 and 103 in³. In SI units, 3.5, 5 and 6.5 MPa give approximately 1.01, 1.43 and 1.85 L. The usable volume is proportional to the absolute precharge pressure, as the equation for the usable volume states.

## Challenge problem

A clamp circuit requires 50 in³ (0.9 L) of oil from an accumulator while the pressure falls from 2,500 psi to 1,500 psi (from 17 MPa to 10 MPa). The precharge pressure is 90% of the absolute minimum pressure. Accumulators with a gas volume of 58, 231 and 578 in³ (1, 4 and 10 L) are available. Select a size for a slow discharge. Then check whether the same size is sufficient for a fast discharge.

??? question "What a good answer includes"
    - The absolute pressures: 1,514.7 and 2,514.7 psi, with a precharge pressure of 1,363 psi (10.1 and 17.1 MPa, with 9.09 MPa).
    - Slow: the usable volume is \( p_0 \times V_0 \times (1/p_1 - 1/p_2) \), which is 0.358 of the gas volume (0.368). The required gas volume is 50 / 0.358 = 140 in³ (0.9 / 0.368 = 2.44 L). The size of 231 in³ (4 L) is selected.
    - Fast: \( V_2 = 0.542 \times V_0 \) and \( V_1 = V_2 \times (p_2/p_1)^{0.714} = 1.436 \times V_2 \), so the usable volume is 0.237 of the gas volume (SI: 0.532, 1.457 and 0.243). The required gas volume is 211 in³ (3.71 L). The size of 231 in³ (4 L) is still sufficient, with a small margin.
    - A statement that the fast discharge requires approximately 50% more gas volume, and that a real gas and a real process require the data of the manufacturer.


*[psi]: pounds per square inch
*[MPa]: megapascals
