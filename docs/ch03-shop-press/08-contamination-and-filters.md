# Lesson 3.8 Contamination and Filters

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.8 of 11</p>

**A practical question.** A tractor is used with many implements, and the hoses are connected and disconnected every week. After two seasons the remote valve sticks, and the loader drifts down slowly. The oil on the dipstick looks clean. What is wrong with oil that looks clean?

## What you will be able to do

After this lesson, you will be able to:

- Name the kinds of contamination and where they come from.
- Compare the size of harmful particles with the clearances in pumps and valves.
- Read an ISO 4406 cleanliness code.
- Explain where filters are placed and what each one protects.
- Use the beta ratio to find how many particles pass a filter.
- Explain what the bypass valve and the clogging indicator of a filter do.

## Before you start

This lesson uses these ideas:

- The oil lubricates, seals and carries dirt away (Lesson 3.9).
- Cold oil is thick, and thick oil needs more pressure to flow (Lesson 3.10).
- A spool valve has a very small clearance between the spool and the body (Lesson 4.1).
- A check valve opens when the pressure before it overcomes its spring (Lesson 2.3).

## What contamination is

**Contamination** is anything in the oil that does not belong there. There are four kinds:

- **Particles:** dust, sand, metal from wear, pieces of seals and hoses, paint, rust.
- **Water:** from condensation in the reservoir, from rain and from pressure washers.
- **Air:** bubbles in the oil (Lesson 3.11).
- **Heat:** too much heat changes the oil itself (Lesson 14.1).

Manufacturers of hydraulic parts report that contaminated oil is the cause of most failures. This lesson is about particles and water.

## Particles that you cannot see

The eye can see a particle of about 40 µm (micrometres). One micrometre is one thousandth of a millimetre. The clearances in pumps and valves are much smaller than that.

![Circles drawn to the same scale: a human hair of 70 micrometres, the smallest visible particle of 40 micrometres, and particles of 14, 6 and 4 micrometres. At the right, a clearance of 10 micrometres between two metal parts. A 14 micrometre particle cannot enter, but smaller particles enter the clearance.](assets/particle-sizes.svg)
<figcaption>Figure 3.8-1. The particles that do the damage are too small to see. Drawn to the same scale.</figcaption>

<p class="table-caption">Table 3.8-1. Typical clearances in hydraulic parts. Typical values.</p>

| Part | Clearance |
| --- | --- |
| Gear pump, gear to side plate | 0.5 to 5 µm |
| Vane pump, vane tip to ring | 0.5 to 1 µm |
| Piston pump, piston to bore | 5 to 40 µm |
| Spool valve, spool to body | 1 to 25 µm |
| For comparison: human hair | about 70 µm |
| For comparison: smallest visible particle | about 40 µm |

The most harmful particles are about as large as the clearance. They enter the gap and scratch both surfaces. This answers the first part of the practical question: oil that looks clean can carry millions of particles that are too small to see.

### Wear makes more wear

Each scratch makes new metal particles. These particles go around the system and scratch other parts. The clearances grow, the leakage rises, and the parts wear faster. A pump that fails sends its particles to every valve and cylinder in the circuit.

### Where the particles come from

- **Built in:** dirt from manufacture and repair, such as weld scale, sand and thread sealant.
- **From outside:** through quick couplers, the breather of the reservoir, cylinder rod seals, the filler opening and new oil.
- **Made inside:** wear of pumps, valves, cylinders and hoses.

New oil is not clean oil. Oil from a drum is often dirtier than the level that a modern system needs.

## The ISO 4406 cleanliness code

A laboratory or a portable counter counts the particles in 1 mL of oil. The **ISO 4406** code reports the result as three numbers, for example **18/16/13**:

- The first number is for particles of 4 µm and larger.
- The second number is for particles of 6 µm and larger.
- The third number is for particles of 14 µm and larger.

Each number is a code for a range of counts. One step up means about twice as many particles.

<p class="table-caption">Table 3.8-2. Part of the ISO 4406 code table.</p>

| Code number | Particles in 1 mL, up to |
| --- | --- |
| 13 | 80 |
| 14 | 160 |
| 15 | 320 |
| 16 | 640 |
| 17 | 1,300 |
| 18 | 2,500 |
| 19 | 5,000 |
| 20 | 10,000 |
| 21 | 20,000 |
| 22 | 40,000 |

So oil at 18/16/13 has up to 2,500 particles of 4 µm and larger, up to 640 of 6 µm and larger, and up to 80 of 14 µm and larger, in each millilitre. A lower code means cleaner oil.

<p class="table-caption">Table 3.8-3. Typical cleanliness targets. Use the value of the manufacturer for a real machine.</p>

| System | Typical target |
| --- | --- |
| Gear pumps, cylinders, simple valves | 19/17/14 |
| Piston pumps and motors, proportional valves | 18/16/13 |
| Servo valves | 16/14/11 |
| New oil from a drum, as delivered | often 21/19/16 or dirtier |

## Where the filters are

A filter holds particles in a porous **element**. A machine has filters in several places, and each one has a different task.

<p class="table-caption">Table 3.8-4. Filter locations.</p>

| Location | What it protects | Notes |
| --- | --- | --- |
| Suction strainer, in the reservoir before the pump | The pump, from large pieces | Coarse, about 100 µm or more. A fine filter here would starve the pump and cause cavitation (Lesson 3.11). |
| Pressure filter, after the pump | Sensitive valves | Must hold the full system pressure. Costly. |
| Return filter, before the reservoir | The reservoir and so the whole system | The most common filter. It catches the wear particles before they go around again. |
| Breather, on the reservoir | The oil, from dust in the air | Air goes in and out each time the oil level changes. |

![Three ISO symbols. A filter or strainer: a diamond with a dashed line across the flow line. A filter with a bypass valve: the diamond with a spring-loaded check valve in a parallel line. A filter with a clogging indicator: the diamond with a small indicator connected to it.](assets/filter-symbols.svg)
<figcaption>Figure 3.8-2. ISO symbols of filters. Simplified.</figcaption>

## How good is a filter? The beta ratio

A filter has a size rating in micrometres. The rating alone does not say how many particles of that size the filter stops. The **beta ratio** does:

\[
\beta_x = \frac{\text{particles of size } x \text{ and larger before the filter}}{\text{particles of size } x \text{ and larger after the filter}}
\]

The share of these particles that the filter holds is its efficiency:

\[
\text{efficiency} = \frac{\beta_x - 1}{\beta_x}
\]

<p class="table-caption">Table 3.8-5. Beta ratio and efficiency.</p>

| Beta ratio | Efficiency | Of 1,000 particles, this many pass |
| --- | --- | --- |
| 2 | 50% | 500 |
| 10 | 90% | 100 |
| 75 | 98.7% | 13 |
| 200 | 99.5% | 5 |
| 1,000 | 99.9% | 1 |

A filter marked \( \beta_{10} = 200 \) stops 199 of each 200 particles of 10 µm and larger.

## The bypass valve and the clogging indicator

As the element fills with dirt, the oil needs more pressure to pass it. This **pressure drop** also rises when the oil is cold and thick, and when the flow is high.

A very high pressure drop can crush the element. Most filters have a **bypass valve** to prevent this. It is a check valve with a spring, in parallel with the element. When the pressure drop reaches its setting, it opens.

!!! warning "An open bypass valve means no filtering"
    With the bypass valve open, oil goes around the element with all its dirt. The filter still looks normal from outside. Change the element on schedule, or when the indicator says so.

A **clogging indicator** shows the pressure drop: a colored pointer, a pop-up pin or a warning light. Read it with warm oil. With cold oil it can show red for a clean element.

## Water in the oil

Oil with free water looks milky or cloudy. Water comes from condensation in a reservoir that is partly empty, from rain through a bad breather or filler cap, and from a pressure washer aimed at seals and breathers.

Water reduces the lubrication, causes rust, uses up additives and can freeze in a line. Standard filters do not remove it. If the oil is milky, find the entry point, then change the oil and the filters.

!!! tip "Clean work habits"
    - Wipe both halves of a quick coupler before you connect them. Use dust caps.
    - Cap or plug hoses and ports at once when you open a system.
    - Add oil through a filter, or from a clean, closed container.
    - Change filter elements on schedule. Do not clean and reuse a paper element.
    - After a pump failure, flush the system and change all filters. The particles of the old pump are in the whole circuit.

## See it work

Return oil passes a filter on its way to the reservoir. Predict first, then try each step.

<iframe class="interactive" src="interactive/filter.html" title="Inside a return filter: sliders for the dirt in the element, the oil temperature and the flow, a cross section of the filter with its element, bypass valve and clogging indicator, moving dirt particles, and tiles that state the pressure drop, the state of the bypass valve, the share of oil that is filtered and the indicator"></iframe>

[Open the animation in a new tab](interactive/filter.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Start with the values after **Reset**. Follow the dirt particles. Find where they stop.
3. Raise the dirt in the element in steps. Watch the pressure drop and the indicator.
4. Find the amount of dirt at which the bypass valve opens. Watch the particles now.
5. Select **Reset**. Lower the oil temperature. Find the temperature at which a nearly clean element goes into bypass.
6. With cold oil, lower the flow. Find a flow at which the bypass valve closes again.

The table and the tiles state the same results as text.

## Worked example: an oil report and a cold morning

**Part A. Read an oil report.** A particle counter gives these counts for 1 mL of oil: 8,000 particles of 4 µm and larger, 1,900 of 6 µm and larger, and 150 of 14 µm and larger. The target of the machine is 18/16/13.

**Step 1. Find the three code numbers in Table 3.8-2.** 8,000 is above 5,000 and not above 10,000, so the first number is 20. 1,900 is above 1,300 and not above 2,500, so the second number is 18. 150 is above 80 and not above 160, so the third number is 14.

**Step 2. Compare.** The oil is at **20/18/14**. The target is 18/16/13. The first two numbers are two steps too high. Each step is about a factor of 2, so the oil has about 4 times as many small particles as the target allows.

**Part B. Use a beta ratio.** Before a filter the oil has 2,000 particles of 10 µm and larger in 1 mL. The filter is rated \( \beta_{10} = 200 \).

\[
\text{particles after the filter} = \frac{2{,}000}{200} = 10 \text{ in 1 mL} \qquad \text{efficiency} = \frac{200 - 1}{200} = 0.995 = 99.5\%
\]

**Part C. Does the filter bypass on a cold morning?**

=== "US customary"

    **Given:** a clean element has a pressure drop of 3 psi at 20 gpm with warm oil (120 °F, about 29 cSt). The bypass valve opens at 25 psi. On a cold morning the oil is at 40 °F and has about 270 cSt.

    **Find:** the pressure drop at full flow and at half flow.

    **Step 1. Full flow.** The pressure drop rises in proportion to the viscosity.

    \[
    \Delta p = 3\ \text{psi} \times \frac{270\ \text{cSt}}{29\ \text{cSt}} = 28\ \text{psi}
    \]

    This is above 25 psi. The bypass valve opens.

    **Step 2. Half flow.** The pressure drop also rises in proportion to the flow. At 10 gpm:

    \[
    \Delta p = 28\ \text{psi} \times \frac{10\ \text{gpm}}{20\ \text{gpm}} = 14\ \text{psi}
    \]

    This is below 25 psi. The bypass valve stays closed.

=== "SI (metric)"

    **Given:** a clean element has a pressure drop of 20 kPa at 75 L/min with warm oil (50 °C, about 28 cSt). The bypass valve opens at 175 kPa. On a cold morning the oil is at 5 °C and has about 265 cSt.

    **Find:** the pressure drop at full flow and at half flow.

    **Step 1. Full flow.** The pressure drop rises in proportion to the viscosity.

    \[
    \Delta p = 20\ \text{kPa} \times \frac{265\ \text{cSt}}{28\ \text{cSt}} = 189\ \text{kPa}
    \]

    This is above 175 kPa. The bypass valve opens.

    **Step 2. Half flow.** The pressure drop also rises in proportion to the flow. At 37.5 L/min:

    \[
    \Delta p = 189\ \text{kPa} \times \frac{37.5\ \text{L/min}}{75\ \text{L/min}} = 95\ \text{kPa}
    \]

    This is below 175 kPa. The bypass valve stays closed.

**What the answer means:** at full engine speed on a cold morning, even a clean filter lets unfiltered oil pass. Warm the machine up at low engine speed. The flow is lower, the filter works, and the pump is not starved.

**Assumptions:** the flow in the element is laminar, so the pressure drop is in proportion to viscosity and flow. The values are examples.

## Check your understanding

??? question "Check your understanding 1: Clean to the eye"
    A sample of oil in a glass jar looks clear and bright. Can you conclude that it is clean enough for a piston pump?

    **Answer:** no.

    **Why:** the eye sees particles of about 40 µm and larger. The particles that wear a pump are about 5 to 15 µm. Only a particle count shows them.

??? question "Check your understanding 2: Which filter?"
    A student wants to protect the pump well and proposes a fine 10 µm filter in the suction line. Why is this a bad idea?

    **Answer:** a fine filter in the suction line has a high pressure drop, and the pump inlet has very little pressure to spare.

    **Why:** only about one atmosphere pushes the oil into the pump (Lesson 3.11). A fine element, cold oil or some dirt would starve the pump and cause cavitation. The suction line gets a coarse strainer. The fine filter goes in the return line or the pressure line.

??? question "Check your understanding 3: Code numbers"
    Oil A is at 17/15/12. Oil B is at 20/18/15. About how many times more particles does oil B have?

    **Answer:** about 8 times.

    **Why:** each number of B is three steps higher. Each step is a factor of about 2, and 2 × 2 × 2 = 8.

## On the farm

**The answer to the practical question.** Each time a hose is connected, dust on the coupler goes into the oil. The particles are too small to see, but they are as large as the clearance of the spool in the remote valve. They scratch the spool and the bore. The spool starts to stick, and the larger clearance lets oil leak past, so the loader drifts down. Wipe the couplers, change the filter on schedule, and have the oil tested.

**Shared oil.** On many tractors, the hydraulic system uses the oil of the transmission and the rear axle. Wear particles from gears and wet brakes are in the same oil. The filter interval of the manufacturer takes this into account. Keep to it.

**Implements bring their oil.** An implement that worked on another tractor carries that tractor's oil, with its dirt and water, in its cylinders and hoses. When you connect it, the oils mix. A dirty implement can contaminate a clean tractor.

**Oil analysis.** A laboratory report for a small sample gives the ISO code, the water content and the wear metals. For a costly machine, one sample at each service shows a problem long before a failure.

## Common mistakes

- **Judging the oil by eye.** The harmful particles are too small to see. Use the service interval and a particle count.
- **Thinking that new oil is clean.** Oil from a drum is often dirtier than the target of the system. Add it through a filter.
- **Putting a fine filter in the suction line.** The pump inlet has very little pressure. A fine element there causes cavitation.
- **Reading the clogging indicator with cold oil.** Thick oil gives a high pressure drop with a clean element. Read the indicator when the oil is warm.
- **Changing only the pump after a pump failure.** The particles of the old pump are in the whole circuit. Flush the system and change the filters, or the new pump fails too.

## Key points

- Contamination is particles, water, air and too much heat. It is the cause of most hydraulic failures.
- The harmful particles are about 5 to 15 µm. The eye sees 40 µm and larger.
- The ISO 4406 code gives three numbers, for particles of 4, 6 and 14 µm and larger in 1 mL. One step up is about twice as many particles.
- The suction strainer is coarse. The fine filtering is in the return line or the pressure line.
- A beta ratio of 200 means that 1 of 200 particles passes: an efficiency of 99.5%.
- The pressure drop of a filter rises with dirt, with cold oil and with flow. When the bypass valve opens, oil passes unfiltered.
- New oil is not clean oil. Clean couplers and closed containers are the cheapest protection.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. What is the smallest particle that the eye can see?**

- About 1 µm
- About 5 µm
- About 40 µm
- About 500 µm

The eye sees about 40 µm. The particles that wear pumps and valves are smaller.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. In the code 18/16/13, what does the last number describe?**

- Particles of 4 µm and larger
- Particles of 6 µm and larger
- Particles of 14 µm and larger
- The water content

The three numbers are for 4, 6 and 14 µm and larger, in this order.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The code of an oil goes up by one step. What does this mean?**

- About twice as many particles
- About half as many particles
- 10 more particles
- The oil is cleaner

Each step of the ISO 4406 code is a factor of about 2. A higher number is dirtier.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A filter has a beta ratio of 200 for 10 µm. How many of 200 such particles pass?**

- 0
- 1
- 20
- 100

Beta is the count before divided by the count after: 200 / 200 = 1.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What happens when the bypass valve of a filter opens?**

- The flow stops
- The oil goes around the element, unfiltered
- The filter cleans itself
- The pump stops

The bypass valve protects the element from collapse. The oil then carries its dirt to the reservoir.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Read a code"
    A report gives 4,100 particles of 4 µm and larger, 600 of 6 µm and larger, and 70 of 14 µm and larger, in 1 mL. Write the ISO 4406 code.

    **Answer:** 19/16/13.

    **Why:** 4,100 is above 2,500 and not above 5,000: code 19. 600 is above 320 and not above 640: code 16. 70 is above 40 and not above 80: code 13.

??? question "Practice 2: Beta ratio"
    A filter is rated \( \beta_{6} = 75 \). The oil before it has 3,000 particles of 6 µm and larger in 1 mL. How many pass, and what is the efficiency?

    **Answer:** 40 particles in 1 mL pass. The efficiency is 98.7%.

    **Why:** 3,000 / 75 = 40. Efficiency = (75 - 1) / 75 = 0.987.

??? question "Practice 3: Pressure drop"
    A clean element has a pressure drop of 4 psi (28 kPa) with oil of 30 cSt. What is the pressure drop at the same flow with cold oil of 300 cSt? The bypass valve opens at 25 psi (170 kPa). Does it open?

    **Answer:** 40 psi (280 kPa). The bypass valve opens.

    **Why:** the viscosity is 10 times higher, so the pressure drop is 10 times higher. This is above the setting of the bypass valve.

??? question "Practice 4: Filter location"
    Which filter catches the wear particles of a cylinder before they reach the reservoir?

    **Answer:** the return filter.

    **Why:** the oil from the cylinder goes through the directional control valve and the return line to the reservoir. The return filter is in this line.

??? question "Practice 5: Milky oil"
    The oil in the sight glass of a sprayer is milky. What is the contaminant, and what do you do?

    **Answer:** water. Find where it enters, then change the oil and the filters.

    **Why:** free water mixes with the oil in small drops and makes it cloudy. Standard filters do not remove water, and the cause must be repaired or the new oil becomes milky too.

## Challenge problem

A used baler is connected to a tractor that has a variable displacement piston pump. The baler stood outside for a year with its couplers uncovered. List the contaminants that the baler can bring, how each one enters the tractor, and what you would do before and after you connect it.

??? question "What a good answer includes"
    - Particles: dust and rust on and in the couplers, and wear particles in the old oil of the baler.
    - Water: rain and condensation in the hoses and cylinders.
    - Old or different oil in the baler mixes with the tractor oil when the cylinders move.
    - Before: clean the couplers, and if possible drain or flush the baler circuit.
    - After: watch the clogging indicator, change the tractor filter early, and take an oil sample.
    - The piston pump has a tight cleanliness target, so the risk is higher than with a gear pump.


*[ISO]: International Organization for Standardization
*[µm]: micrometres
*[cSt]: centistokes
*[psi]: pounds per square inch
*[kPa]: kilopascals
*[gpm]: gallons per minute
