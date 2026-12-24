# Lesson 6.2 Filters: Types, Locations and Ratings

<p class="lesson-path">Chapter 6. The Tractor Hydraulic System: Filters | Lesson 6.2 of 2</p>

The loader tractor of Lesson 6.1 is in the shop. The mechanic drains the oil, flushes the system and installs new filter elements. The owner asks three questions. Where are the filters of this tractor? Would a finer filter have saved the valve? The third question comes on the next cold morning: the warning light of the filter is on, although the element is new.

The question for this lesson: which filters does a hydraulic system have, what does each one protect, and why can a new filter element let particles pass on a cold morning?

After this lesson, you will be able to:

- Distinguish a strainer from a filter, and surface filtration from depth filtration.
- Name the locations of filters in a system, and state what each location protects.
- Explain why the suction line has a coarse strainer and not a fine filter.
- Calculate the efficiency of a filter from its beta ratio, and the number of particles that pass.
- Explain the functions of the bypass valve and the clogging indicator.
- Estimate the pressure drop of a filter element with cold oil and at another flow rate.
- Identify the ISO symbols of filters.

The lesson builds on earlier lessons: the size of harmful particles and the ISO 4406 code (Lesson 6.1); the viscosity of oil increases steeply at low temperature (Lesson 2.2); atmospheric pressure fills the pump, so the suction line can lose very little pressure (Lessons 2.3 and 5.2); the suction strainer, the return line and the breather cap of the reservoir (Lesson 4.2); and a check valve opens at its cracking pressure (Lesson 3.3).

## Load a filter element

The animation shows a return filter as a section view. Its ISO symbol is at the right, and both show the condition of the bypass valve.

<iframe class="interactive" src="interactive/filter.html" title="Inside a return filter: sliders for the particles held in the element, the oil temperature and the flow rate, a section view of the filter with its element, bypass valve and clogging indicator, moving particles, the ISO symbol of a filter with a bypass valve, and tiles that state the pressure drop, the condition of the bypass valve, the part of the oil that is filtered and the indication of the clogging indicator"></iframe>

[Open the animation in a new tab](interactive/filter.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Start with the values after **Reset**. Follow the particles, and find the place where they stop.
3. Increase the particles held in the element in steps. Read the pressure drop and the clogging indicator.
4. Find the value at which the bypass valve opens. Observe the particles, and observe the bypass line in the ISO symbol.
5. Select **Reset**. Decrease the oil temperature, and find the temperature at which the bypass valve opens with an element that is almost clean.
6. With cold oil, decrease the flow rate. Find a flow rate at which the bypass valve closes again.

## How a filter holds particles

A filter passes the oil through a porous **element**. The oil passes through the pores, and particles that are larger than the pores stay in the element. There are two kinds of element.

A **strainer** is a screen of woven wire. Its openings are all of approximately the same size, and it holds particles on its surface. This is surface filtration. A strainer is coarse, typically 75 to 150 µm, it has a low pressure drop, and it can be cleaned and used again.

A **filter** in the narrower sense has an element of fibers, which are cellulose (paper), glass fiber or a mixture. The oil follows a long, irregular path between the fibers, and particles are held throughout the thickness of the material. This is depth filtration. Such an element holds much smaller particles, down to a few micrometers, and it holds a larger mass of them. It cannot be cleaned. It is replaced.

The material of an element is folded into pleats around a perforated core. The pleats give a large area in a small housing, so the velocity of the oil through the material is low and the pressure drop is small.

## Where the filters are

A system has filters at several locations, and each location has a different task. Figure 6.2-1 shows them in one circuit. A real machine has some of them, seldom all.

<figure markdown>
![A circuit diagram with five numbered filter locations. 1: a suction strainer in the line from the reservoir to the pump. 2: a pressure filter in the pressure line after the pump. 3: a return filter with a bypass valve in the line from the directional control valve to the reservoir. 4: an off-line filter with its own small pump, which takes oil from the reservoir and returns it. 5: a breather cap with an air filter on the reservoir.](assets/filter-locations.svg)
<figcaption>Figure 6.2-1. The locations of filters in a hydraulic system. Simplified.</figcaption>
</figure>

<p class="table-caption">Table 6.2-1. The locations of filters.</p>

| Location | Protects | Typical element | Remarks |
| --- | --- | --- | --- |
| 1. Suction strainer, in the reservoir at the end of the suction line | The pump, from large particles | Wire screen, 75 to 150 µm | It must cause almost no pressure drop. It is inside the reservoir, so its condition is not visible |
| 2. Pressure filter, in the pressure line after the pump | The components after it: proportional valves, servo valves and other components with very small clearances | Glass fiber, 3 to 10 µm | Its housing must withstand the full system pressure and pressure peaks, so it is heavy and expensive |
| 3. Return filter, in the return line before the reservoir | The reservoir, and through it the pump and the whole system | Cellulose or glass fiber, 10 to 25 µm | The most common location. It holds the particles from wear and from the cylinder rods before they reach the reservoir. Low pressure, so the housing is light |
| 4. Off-line filter, in a separate loop with its own small pump | The oil in the reservoir | Glass fiber, 3 to 10 µm, often with an element that absorbs water | The flow rate through it is constant and independent of the work of the machine, so it filters well. It can also carry the oil cooler |
| 5. Breather cap, on top of the reservoir | The oil, from dust in the air | Air filter, 3 to 10 µm | Air enters each time the oil level falls (Lesson 4.2). On a dusty field, this is a main path of particles into the oil |

### Why the suction line has only a coarse strainer

A fine filter before the pump appears to be the best protection for the pump. It is not used, for the reason that Lessons 2.3 and 5.2 gave: only atmospheric pressure pushes the oil into the pump, so the suction line can lose only a few psi (tens of kPa) before the pump chambers do not fill completely. A fine element has a higher pressure drop than this, most of all with cold oil or with particles in it. The pump would cavitate, and cavitation destroys a pump faster than particles do.

The suction line therefore receives a coarse strainer, or no element. Some manufacturers omit the strainer and rely on a clean reservoir and a good return filter, because a blocked strainer that nobody can see is a hazard to the pump. The fine filtration is in the return line, in the pressure line or in an off-line loop.

### Filters on a tractor

On many tractors the hydraulic system uses the oil of the transmission and the rear axle (Lesson 4.2). Particles from the wear of gears and wet brakes are in the same oil. A tractor typically has a suction screen in the transmission housing and one or two filters in spin-on or cartridge form, in the supply line to the hydraulic pump or in the return line. The operator's manual states their locations and the interval for the change.

An implement that worked on another tractor carries the oil of that tractor in its cylinders and hoses. When it is connected, this oil enters the return line of the tractor. This is one more reason for the location of the return filter.

## Forms of construction

<p class="table-caption">Table 6.2-2. Forms of construction of filters.</p>

| Form | Description | Typical use |
| --- | --- | --- |
| Spin-on | The element and its thin steel can are one part, which is screwed onto a filter head, as the oil filter of an engine | Return lines and low-pressure lines, up to a few hundred psi (approximately 1 to 3 MPa) |
| Cartridge in a bowl | A replaceable element in a bowl that is screwed into a filter head. Only the element is replaced | Pressure filters and return filters. The animation shows this form |
| In-tank return filter | The filter housing is mounted in the top plate of the reservoir, and the element hangs inside the reservoir. The return line is connected to its head | Power units and mobile machines. No return hose after the filter, and little space is required |
| In-line | A housing with two ports in a line | All locations |

## How good is a filter? The beta ratio

A filter has a rating in micrometers. A rating alone is not sufficient, because no element holds all particles above one size and none below it. Two older terms are still in use. A **nominal rating** states a size of which the element holds a large part, often not defined exactly. An **absolute rating** states the largest hard particle that can pass. Neither states how many particles of a given size pass.

The **beta ratio** does. In a standardized test, particles are counted before and after the filter. For particles of the size \( x \) µm and larger,

\[
\beta_x = \frac{\text{number of particles before the filter}}{\text{number of particles after the filter}}
\]

The part of these particles that the element holds is its efficiency:

\[
\text{efficiency} = \frac{\beta_x - 1}{\beta_x}
\]

<p class="table-caption">Table 6.2-3. Beta ratio and efficiency.</p>

| Beta ratio | Efficiency | Of 1,000 particles, this number passes |
| --- | --- | --- |
| 2 | 50% | 500 |
| 10 | 90% | 100 |
| 75 | 98.7% | 13 |
| 200 | 99.5% | 5 |
| 1,000 | 99.9% | 1 |

An element with \( \beta_{10} = 200 \) holds 199 of each 200 particles of 10 µm and larger. The beta ratio applies to one pass through the element. The oil circulates, so the element removes particles again on each pass, and the cleanliness of the oil in service is a balance between the particles that enter and the particles that the filters remove.

A finer element is not better in every case. It reaches a lower ISO 4406 code, but it has a higher pressure drop, it fills with particles sooner, and it costs more. The element is selected for the cleanliness target of the most sensitive component of the system (Table 6.1-3).

## The pressure drop, the bypass valve and the clogging indicator

The oil requires a pressure difference to pass an element. This **pressure drop** increases in three cases, which you observed in the animation.

- The element fills with particles, so fewer pores are open.
- The oil is cold. The pressure drop of an element is approximately in proportion to the viscosity of the oil.
- The flow rate is high. The pressure drop is approximately in proportion to the flow rate.

A very large pressure drop can collapse the element, and a collapsed element releases all the particles that it held. Most return filters and many pressure filters therefore have a **bypass valve**. It is a check valve with a spring, in parallel with the element. It opens when the pressure drop reaches its cracking pressure, which is typically 15 to 50 psi (100 to 350 kPa) for a return filter.

!!! warning "An open bypass valve means no filtration"
    When the bypass valve is open, a part of the oil passes around the element with all of its particles. The filter gives no sign of this on its outside. Change the element at the interval of the manufacturer, or earlier when the clogging indicator shows that it is full.

A **clogging indicator** shows the pressure drop: a pointer on a colored scale, a pin that rises, or an electrical switch with a warning light. It responds before the bypass valve opens. It must be read with the oil at operating temperature, because cold oil gives a large pressure drop with a clean element.

A pressure filter before a servo valve often has no bypass valve, so that no unfiltered oil can reach the valve. Its element is then built to withstand the full pressure difference.

## Filters in a circuit diagram

<figure markdown>
![Three ISO symbols. A filter or strainer: a diamond with a dashed line across the flow line. A filter with a bypass valve: the diamond with a spring-loaded check valve in a parallel line. A filter with a clogging indicator: the diamond with a small indicator connected to it.](assets/filter-symbols.svg)
<figcaption>Figure 6.2-2. ISO symbols of filters. Simplified.</figcaption>
</figure>

The symbol of a filter is a square that stands on one corner, with a dashed line across the flow line. The dashed line represents the element. The same symbol represents a strainer. A bypass valve is drawn as a check valve with a spring in a line around the symbol. The symbol does not state the location or the rating. The location follows from the line in which the symbol is drawn.

## Filters in the animation of the oil

Four parts of the page [Contamination control](interactive/contamination.html){target="_blank" rel="noopener"} show the filters of this lesson in motion.

1. Select **Filtering**. Name the five devices that keep particles out or remove them, and read the code as each one starts to work.
2. Select **Locations**. Follow the oil from the reservoir through the circuit, and name each filter with its typical rating.
3. Select **Bypass**. Compare the symbol at the left with the section view at the right. Read the pressure drop at which the clogging indicator responds and the pressure drop at which the bypass valve opens.
4. State what passes to the system while the bypass valve is open.
5. Select **Beta ratio**. Read the number of particles before and after the filter, and calculate the beta ratio and the efficiency.

## Selecting and servicing a filter

Four values describe a filter for a given location.

- The flow rate. A return filter must pass the largest flow rate of the return line, and this can exceed the pump flow rate. When a cylinder with one rod retracts, the oil that leaves the cap end is the pump flow rate multiplied by the ratio of the area of the piston to the area around the rod.
- The pressure rating of the housing: the full system pressure for a pressure filter, a low pressure for a return filter.
- The beta ratio at the particle size that the cleanliness target requires.
- The capacity: the mass of particles that the element holds before its pressure drop reaches the limit.

For service, the element is changed at the interval of the manufacturer or when the indicator requires it. A fiber element is not cleaned and used again. The new element is kept in its package until the moment of installation, the seal is oiled, and the area around the filter head is cleaned first. After a pump failure, all elements are changed after the system is flushed.

## Worked example: a filter rating and a cold morning

Part 1. A filter is rated \( \beta_{10} = 200 \). The oil before it contains 2,000 particles of 10 µm and larger in 1 mL.

\[
\text{particles after the filter} = \frac{2{,}000}{200} = 10\ \text{in 1 mL} \qquad \text{efficiency} = \frac{200 - 1}{200} = 0.995 = 99.5\%
\]

Part 2. The pressure drop with cold oil, and the flow rate in the return line.

=== "US customary"

    Given: a clean element has a pressure drop of 3 psi at 20 gpm with oil at 120 °F, which has approximately 31 cSt. The bypass valve opens at 25 psi. On a cold morning the oil is at 40 °F and has approximately 400 cSt. The pump delivers 20 gpm at full engine speed. The largest cylinder has a bore of 4 in and a rod diameter of 2 in.

    Find: (a) the pressure drop with cold oil at full flow rate and at one half of it, and (b) the flow rate in the return line when the cylinder retracts at full pump flow rate.

    Step 1: Cold oil at 20 gpm. The pressure drop increases in proportion to the viscosity.

    \[
    \Delta p = 3\ \text{psi} \times \frac{400\ \text{cSt}}{31\ \text{cSt}} = 39\ \text{psi}
    \]

    This exceeds 25 psi, so the bypass valve opens.

    Step 2: Cold oil at 10 gpm. The pressure drop is also in proportion to the flow rate.

    \[
    \Delta p = 39\ \text{psi} \times \frac{10\ \text{gpm}}{20\ \text{gpm}} = 19\ \text{psi}
    \]

    This is below 25 psi, so the bypass valve stays closed.

    Step 3: Return flow rate. The area of the piston is 12.57 in², and the area around the rod is \( 12.57 - 3.14 = 9.43 \) in².

    \[
    Q_\text{return} = 20\ \text{gpm} \times \frac{12.57\ \text{in}^2}{9.43\ \text{in}^2} = 26.7\ \text{gpm}
    \]

    The return filter is selected for at least 26.7 gpm, not for 20 gpm.

=== "SI (metric)"

    Given: a clean element has a pressure drop of 20 kPa at 75 L/min with oil at 50 °C, which has approximately 30 cSt. The bypass valve opens at 175 kPa. On a cold morning the oil is at 5 °C and has approximately 380 cSt. The pump delivers 75 L/min at full engine speed. The largest cylinder has a bore of 100 mm and a rod diameter of 50 mm.

    Find: (a) the pressure drop with cold oil at full flow rate and at one half of it, and (b) the flow rate in the return line when the cylinder retracts at full pump flow rate.

    Step 1: Cold oil at 75 L/min. The pressure drop increases in proportion to the viscosity.

    \[
    \Delta p = 20\ \text{kPa} \times \frac{380\ \text{cSt}}{30\ \text{cSt}} = 253\ \text{kPa}
    \]

    This exceeds 175 kPa, so the bypass valve opens.

    Step 2: Cold oil at 37.5 L/min. The pressure drop is also in proportion to the flow rate.

    \[
    \Delta p = 253\ \text{kPa} \times \frac{37.5\ \text{L/min}}{75\ \text{L/min}} = 127\ \text{kPa}
    \]

    This is below 175 kPa, so the bypass valve stays closed.

    Step 3: Return flow rate. The area of the piston is 7,854 mm², and the area around the rod is \( 7{,}854 - 1{,}963 = 5{,}891 \) mm².

    \[
    Q_\text{return} = 75\ \text{L/min} \times \frac{7{,}854\ \text{mm}^2}{5{,}891\ \text{mm}^2} = 100\ \text{L/min}
    \]

    The return filter is selected for at least 100 L/min, not for 75 L/min.

The proportion to viscosity and to flow rate applies to laminar flow in the element, which is the usual condition. The values are examples.

## Back to the tractor in the shop

The owner had three questions.

Where are the filters? A tractor of this kind has a suction screen in the transmission housing, one or two filters in the supply line to the hydraulic pump or in the return line, and a breather on the housing. Each protects the components that are after it in the direction of flow.

Would a finer filter have saved the valve? No. The particles entered between the DCV and the cylinders, and they passed the spool before they reached any filter (Lesson 6.1). No filter at any of the usual locations is between a cylinder hose and the DCV. A finer return element would have removed the particles from the oil sooner and limited the wear afterward, but the first damage was done on the first strokes. A fine filter in the suction line would have caused cavitation.

Why is the warning light on with a new element on a cold morning? The oil has more than ten times its normal viscosity, so the pressure drop of the clean element exceeds the setting of the indicator, and at full engine speed the bypass valve opens. The element is not full. The remedy is to warm the oil at low engine speed and light load, as Lesson 2.1 described for the pump. The light must go out when the oil is warm. If it stays on, the element is full.

## Check your understanding

Check your understanding 1: Which location?
{ .q-title }

A student wants to protect the pump well and proposes a 10 µm filter in the suction line. Explain why designers do not do this.

??? question answer "Answer"
    A fine element has a pressure drop of several psi (tens of kPa), and more with cold oil or with particles in it. Only atmospheric pressure pushes the oil into the pump, so the pump would not fill and would cavitate. The suction line receives a coarse strainer, and the fine filter is in the return line or the pressure line.

Check your understanding 2: Two filters with the same rating
{ .q-title }

Two filters are both sold as "10 micron". One has \( \beta_{10} = 2 \), and the other has \( \beta_{10} = 200 \). Compare the number of particles of 10 µm and larger that pass each one.

??? question answer "Answer"
    The first passes one half of them, and the second passes 1 of 200. Of 1,000 particles, 500 pass the first filter and 5 pass the second. The rating in micrometers alone does not describe a filter.

Check your understanding 3: The indicator in the morning
{ .q-title }

The clogging indicator of a return filter is in the red range at the first start on a cold morning, and in the green range one half hour later. Is the element full?

??? question answer "Answer"
    No. The cold oil has a high viscosity and gives a large pressure drop with a clean element. The indicator is read with the oil at operating temperature.

## What to remember

- A strainer is a coarse wire screen that holds particles on its surface. A filter element of fibers holds fine particles throughout its thickness and is replaced, not cleaned.
- The suction line has only a coarse strainer, because the pump inlet can lose very little pressure.
- The return filter is the most common filter. A pressure filter protects sensitive valves, an off-line filter cleans the oil of the reservoir at a constant flow rate, and the breather cap filters the air.
- A filter protects the components that are after it in the direction of flow.
- The beta ratio is the number of particles before the filter divided by the number after it. The efficiency is \( (\beta - 1) / \beta \).
- The pressure drop of an element increases with the particles that it holds, with the viscosity of the oil and with the flow rate.
- When the bypass valve is open, oil passes without filtration. The clogging indicator is read with warm oil.
- A return filter is selected for the largest flow rate of the return line, which can exceed the pump flow rate.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Why is a fine filter not installed in the suction line?**

- Its pressure drop would prevent the pump from filling, and the pump would cavitate
- The oil in the suction line is already clean
- A fine element cannot withstand the high pressure of the suction line

Only atmospheric pressure pushes the oil into the pump, so the suction line can lose very little pressure.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. A filter has a beta ratio of 75 for particles of 6 µm and larger. What is its efficiency for these particles?**

- 75%
- 98.7%
- 25%

The efficiency is (75 - 1) / 75 = 0.987.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Which location holds the particles from the wear of cylinders before they reach the reservoir?**

- The suction strainer
- The breather cap
- The return filter

The return filter is in the line from the DCV to the reservoir.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The bypass valve of a filter is open. What is the condition of the oil after the filter?**

- All of it is filtered, at a higher pressure
- A part of it has passed around the element without filtration
- No oil passes

The bypass valve opens a path around the element. It protects the element from collapse.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. The oil temperature falls, and the viscosity of the oil becomes four times as large. What happens to the pressure drop of a filter element at the same flow rate?**

- It becomes approximately four times as large
- It stays the same
- It becomes approximately one quarter

The pressure drop of an element is approximately in proportion to the viscosity of the oil.
{: .why }
</div>

## Practice questions

Practice 1: Particles after a filter
{ .q-title }

The oil before a filter contains 5,000 particles of 6 µm and larger in 1 mL. The filter has \( \beta_6 = 75 \). Calculate (a) the number of these particles after the filter and (b) the efficiency.

??? question answer "Answer"
    (a) \( 5{,}000 / 75 = 67 \) particles in 1 mL. (b) \( (75 - 1) / 75 = 0.987 \), which is 98.7%.

Practice 2: A beta ratio from a test
{ .q-title }

In a test, the oil contains 12,000 particles of 10 µm and larger in 1 mL before a filter and 60 after it. Calculate the beta ratio and the efficiency.

??? question answer "Answer"
    \( \beta_{10} = 12{,}000 / 60 = 200 \). The efficiency is \( 199 / 200 = 0.995 \), which is 99.5%.

Practice 3: Cold oil
{ .q-title }

=== "US customary"

    A clean return element has a pressure drop of 4 psi at 15 gpm with oil of 30 cSt. Its bypass valve opens at 25 psi. Calculate the viscosity at which the bypass valve opens at 15 gpm.

    ??? question answer "Answer"
        The pressure drop is in proportion to the viscosity: \( 30 \times 25 / 4 = 188 \) cSt. Above approximately 190 cSt the bypass valve opens.

=== "SI (metric)"

    A clean return element has a pressure drop of 30 kPa at 60 L/min with oil of 30 cSt. Its bypass valve opens at 175 kPa. Calculate the viscosity at which the bypass valve opens at 60 L/min.

    ??? question answer "Answer"
        The pressure drop is in proportion to the viscosity: \( 30 \times 175 / 30 = 175 \) cSt. Above approximately 175 cSt the bypass valve opens.

Practice 4: The flow rate in the return line
{ .q-title }

=== "US customary"

    A pump delivers 12 gpm. A cylinder has a bore of 3 in and a rod diameter of 1.5 in. Calculate the flow rate through the return filter when the cylinder retracts.

    ??? question answer "Answer"
        The area of the piston is 7.07 in², and the area around the rod is \( 7.07 - 1.77 = 5.30 \) in². \( Q = 12 \times 7.07 / 5.30 = 16.0 \) gpm.

=== "SI (metric)"

    A pump delivers 45 L/min. A cylinder has a bore of 80 mm and a rod diameter of 40 mm. Calculate the flow rate through the return filter when the cylinder retracts.

    ??? question answer "Answer"
        The area of the piston is 5,027 mm², and the area around the rod is \( 5{,}027 - 1{,}257 = 3{,}770 \) mm². \( Q = 45 \times 5{,}027 / 3{,}770 = 60 \) L/min.

Practice 5: Name the location
{ .q-title }

State the filter location that fits each description: (a) its housing must withstand the full system pressure, (b) it has its own pump, (c) it filters air, (d) it is a coarse wire screen inside the reservoir.

??? question answer "Answer"
    (a) The pressure filter. (b) The off-line filter. (c) The breather cap. (d) The suction strainer.

## Challenge problem

A manufacturer adds a proportional valve to a machine that had only manually operated DCVs. The cleanliness target changes from 19/17/14 to 18/16/13. The machine has a suction strainer of 125 µm, a return filter with \( \beta_{25} = 75 \) and a breather cap without an air filter, and it works in dusty fields. (a) Name two changes to the filtration, and state the location of each one. (b) The designer considers a pressure filter without a bypass valve directly before the proportional valve. State one advantage and one requirement on its element. (c) Explain why a finer suction strainer is not one of the changes.

??? question "What a good answer includes"
    - (a) A finer return element, for example with a beta ratio of 200 at 10 µm, and a breather cap with an air filter, because dust enters with the air at each change of the oil level. An off-line filter is a further possibility.
    - (b) Advantage: no unfiltered oil can reach the proportional valve, also with cold oil or a full element. Requirement: the element must withstand the full pressure difference without collapse, and it needs a clogging indicator, because a full element reduces the flow rate to the valve.
    - (c) The suction line can lose only a few psi (tens of kPa). A finer element there causes cavitation, most of all with cold oil.


*[DCV]: directional control valve
*[psi]: pounds per square inch
*[kPa]: kilopascals
*[MPa]: megapascals
*[gpm]: gallons per minute
*[cSt]: centistokes
*[µm]: micrometers
