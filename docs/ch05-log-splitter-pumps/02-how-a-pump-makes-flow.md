# Lesson 5.2 How a Pump Makes Flow

<p class="lesson-path">Chapter 5. The Log Splitter: Pumps | Lesson 5.2 of 5</p>

The pump of the log splitter in Lesson 5.1 is a small unit that is bolted to the engine. Its nameplate states "0.71 in³/rev" (11 cm³/rev in a metric catalog). It does not state a flow rate in gallons per minute or liters per minute, and it does not state a pressure. Lesson 5.1 used this value to obtain a flow rate of 11 gpm (40 L/min) at 3,600 rpm.

The question for this lesson: what happens inside a pump in one revolution of its shaft, and why does the manufacturer specify the pump by a volume for each revolution and not by a flow rate or a pressure?

After this lesson, you will be able to:

- Describe the three steps by which a positive displacement pump moves oil.
- Explain why atmospheric pressure, and not the pump, moves the oil into the pump inlet.
- Define the displacement of a pump.
- Calculate the theoretical flow rate of a pump from its displacement and its shaft speed.
- Distinguish a fixed displacement pump from a variable displacement pump, and identify their ISO symbols.
- Explain why a circuit with a positive displacement pump requires a relief valve.

The lesson builds on earlier lessons: the pump plunger and the two check valves of the bottle jack (Lessons 3.2 and 3.3); absolute pressure and atmospheric pressure (Lesson 3.1); and the principle that the pump delivers a flow rate and the resistance to that flow produces the pressure (Lesson 4.1).

## Operate a pump with one piston

The animation shows the simplest pump that a shaft can drive. A crank on the shaft moves one piston in and out of a chamber, and two check valves permit flow in one direction only. This is the pump plunger of the bottle jack, with a rotating shaft in place of the handle. The drawing is at the left. At the right, the same pump is drawn with ISO 1219-1 symbols, and beside it is the single symbol that represents a complete pump in a circuit diagram.

<iframe class="interactive" src="interactive/pump-basics.html" title="A pump with one piston: sliders for the shaft speed, the piston diameter and the stroke, a drawing of the piston, the crank, two check valves and a reservoir, a chart of the flow rate at the outlet, the circuit of the same pump with ISO symbols that moves with the drawing, the ISO symbol of a complete pump, and a table that states the displacement and the flow rate"></iframe>

[Open the animation in a new tab](interactive/pump-basics.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Observe one revolution of the shaft. Find the moment at which each check valve opens, in the drawing and in the circuit.
3. Read the displacement and the flow rate in the table.
4. Double the shaft speed, and read the displacement and the flow rate again.
5. Return the shaft speed to its first value and increase the stroke. Determine which values change.
6. Examine the chart. The flow rate arrives in pulses, and the dashed line is the average.

## Three steps in a closed chamber

Every hydraulic pump has one or more **chambers**, which are spaces that change in volume while the shaft rotates. Each chamber repeats three steps.

1. The volume of the chamber increases while the chamber is open to the inlet. The pressure in the chamber falls below atmospheric pressure, and oil from the reservoir enters.
2. The chamber is closed to the inlet and opened to the outlet.
3. The volume of the chamber decreases. The oil is nearly incompressible and cannot return to the inlet, so the chamber forces it into the outlet line.

In the pump of the animation, the two check valves perform step 2. Most pumps on machines have no check valves. Their rotating parts carry each chamber from the inlet to the outlet. Lesson 5.3 shows how gear pumps, vane pumps and piston pumps do this.

A pump of this kind is a **positive displacement pump**. The term means that each volume of oil that enters at the inlet must leave at the outlet. The oil has no path back.

## Atmospheric pressure fills the pump

A common statement is that a pump "sucks" oil from the reservoir. A liquid cannot be pulled. The pump only increases the volume of a chamber, which lowers the absolute pressure in that chamber. The air above the oil in the reservoir is at atmospheric pressure, approximately 14.7 psi (101 kPa) absolute at sea level. The difference between this pressure and the lower pressure in the chamber pushes the oil through the inlet line into the pump. You met the same principle at the suction check valve of the bottle jack.

The pressure difference that is available to fill a pump can therefore never exceed atmospheric pressure, and in practice only a small part of it can be used. Three design rules follow from this. The inlet line is large in diameter and short. It has no restrictions, and its strainer is kept clean. And the reservoir is vented, so that the air above the oil stays at atmospheric pressure.

If the oil cannot fill the chambers in the available time, the chambers fill partly with vapor and air. This condition is called cavitation. It produces noise and reduces the flow rate, and it damages the pump. Chapter 2 treats it.

## Displacement

The **displacement** of a pump is the volume of oil that the pump delivers in one revolution of its shaft, without leakage. Its symbol in this book is \( V_d \).

=== "US customary"

    The unit of displacement is the cubic inch per revolution (in³/rev). A pump of 0.26 in³/rev delivers 0.26 in³ of oil in each revolution of its shaft.

=== "SI (metric)"

    The unit of displacement is the cubic centimeter per revolution (cm³/rev). Catalogs often write "cc" for cm³. A pump of 5.5 cm³/rev delivers 5.5 cm³ of oil in each revolution of its shaft.

The displacement is a geometric property of the pump. The size and the number of the chambers determine it. For the pump of the animation, it is the cross-sectional area of the piston multiplied by the stroke of the piston. For this reason a manufacturer specifies a pump by its displacement: the value belongs to the pump and does not depend on the machine.

## Flow rate from displacement and shaft speed

The pump delivers one displacement of oil in each revolution. The flow rate is therefore the displacement of the pump multiplied by the rotational speed of the pump shaft:

\[
Q = V_d \times N
\]

where \( Q \) is the flow rate, \( V_d \) is the displacement and \( N \) is the shaft speed in revolutions per minute (rpm).

=== "US customary"

    With \( V_d \) in in³/rev and \( N \) in rpm, the flow rate is in cubic inches per minute. One gallon is 231 in³, so the flow rate in gallons per minute (gpm) is this value divided by 231.

=== "SI (metric)"

    With \( V_d \) in cm³/rev and \( N \) in rpm, the flow rate is in cubic centimeters per minute. One liter is 1,000 cm³, so the flow rate in liters per minute (L/min) is this value divided by 1,000.

This value is the **theoretical flow rate**. A real pump delivers slightly less, because a small quantity of oil leaks from the outlet side to the inlet side inside the pump. Lesson 5.5 treats this internal leakage and the efficiency of a pump.

The equation contains no pressure. This is the quantitative form of the principle of Lesson 4.1: the pump determines the flow rate, and the resistance determines the pressure.

<p class="table-caption">Table 5.2-1. The effect of four changes on the flow rate of a positive displacement pump.</p>

| Change | Effect on the flow rate |
| --- | --- |
| The shaft speed increases | The flow rate increases in proportion to the shaft speed |
| A pump with a larger displacement is installed | The flow rate increases in proportion to the displacement |
| The pressure at the outlet increases | Almost none. The flow rate decreases slightly, because the internal leakage increases |
| The inlet line is restricted | The flow rate decreases, with noise and damage, because the chambers do not fill |

## Fixed and variable displacement

A **fixed displacement pump** delivers the same volume in every revolution. Only the shaft speed changes its flow rate. The pump of the shop press is of this type, and so are most gear pumps.

A **variable displacement pump** has a mechanism that changes the volume of its chambers while the pump operates. Its flow rate can be set to any value from zero to the maximum at a constant shaft speed. Lesson 5.3 shows the mechanism.

In a circuit diagram, one arrow distinguishes the two types.

<figure markdown>
![Three ISO pump symbols. A fixed displacement pump is a circle with a solid triangle that points out of the circle toward the outlet. A variable displacement pump is the same symbol with a long arrow across the circle. The third symbol shows a pump with its drive shaft and a curved arrow for the direction of rotation.](assets/pump-symbols.svg)
<figcaption>Figure 5.2-1. ISO symbols of hydraulic pumps.</figcaption>
</figure>

## Positive displacement pumps and centrifugal pumps

Not every pump is a positive displacement pump. The coolant pump of an engine and the pump of most field sprayers are **centrifugal pumps**. A rotating impeller accelerates the liquid outward. A centrifugal pump has no closed chambers, so the liquid can slip back past the impeller.

<p class="table-caption">Table 5.2-2. Positive displacement pumps and centrifugal pumps.</p>

| | Positive displacement pump | Centrifugal pump |
| --- | --- | --- |
| Method | Closed chambers carry the liquid from the inlet to the outlet | A rotating impeller accelerates the liquid outward |
| Flow rate when the outlet pressure increases | Almost constant | Decreases rapidly |
| Blocked outlet | The pressure increases until a component fails | The liquid circulates inside the pump, and the pressure stays limited |
| Pressure range | High: thousands of psi (tens of MPa) | Low: from tens of psi to a few hundred psi (up to approximately 1 MPa) |
| Typical application | Hydraulic systems | Sprayers, water supply and engine coolant |

Hydraulic systems use positive displacement pumps because the flow rate, and therefore the speed of the actuator, must stay almost constant when the load changes. The ram of a press must not slow down and stop each time the part resists more.

!!! warning "Safety: a positive displacement pump requires a relief valve"
    A positive displacement pump continues to deliver oil when the oil has no path. The pressure increases within a fraction of a second until a hose bursts, a housing cracks or the drive fails. Every circuit with a positive displacement pump has a relief valve, or a pump control with the same function. A pump must never operate against a closed line that has no relief valve.

## Why the flow rate pulsates

The chart in the animation shows that one piston delivers oil only during one half of each revolution. The flow rate of this pump is a series of separate pulses. Real pumps have several chambers that discharge one after another. Their pulses overlap, and the flow rate is much more uniform. A small variation remains. It is called **flow ripple**, and it is one source of the whine of a hydraulic pump. A pump with more chambers, such as a piston pump with 7 or 9 pistons, has less flow ripple.

## Worked example: the pump of the shop press

=== "US customary"

    Given: the pump of the press has a displacement of 0.26 in³/rev. An electric motor drives it at 1,750 rpm.

    Find: (a) the theoretical flow rate, and (b) the theoretical flow rate if the same pump is driven by a motor that rotates at 3,450 rpm.

    Step 1: Flow rate in cubic inches per minute. The flow rate is the displacement of the pump multiplied by the rotational speed of the pump shaft.

    \[
    Q = V_d \times N = 0.26\ \frac{\text{in}^3}{\text{rev}} \times 1{,}750\ \frac{\text{rev}}{\text{min}} = 455\ \frac{\text{in}^3}{\text{min}}
    \]

    Step 2: Conversion to gallons per minute.

    \[
    Q = 455\ \frac{\text{in}^3}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 2.0\ \text{gpm}
    \]

    Step 3: Flow rate at 3,450 rpm.

    \[
    Q = 0.26\ \frac{\text{in}^3}{\text{rev}} \times 3{,}450\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 3.9\ \text{gpm}
    \]

    The pump delivers 2.0 gpm, which is the flow rate of the press in Lesson 4.1. The faster motor almost doubles the flow rate, and the ram of the press would move almost two times as fast. The largest force of the press would not change, because the relief valve setting and the cross-sectional area of the piston do not change.

=== "SI (metric)"

    Given: the pump of the press has a displacement of 5.5 cm³/rev. An electric motor drives it at 1,450 rpm.

    Find: (a) the theoretical flow rate, and (b) the theoretical flow rate if the same pump is driven by a motor that rotates at 2,900 rpm.

    Step 1: Flow rate in cubic centimeters per minute. The flow rate is the displacement of the pump multiplied by the rotational speed of the pump shaft.

    \[
    Q = V_d \times N = 5.5\ \frac{\text{cm}^3}{\text{rev}} \times 1{,}450\ \frac{\text{rev}}{\text{min}} = 7{,}975\ \frac{\text{cm}^3}{\text{min}}
    \]

    Step 2: Conversion to liters per minute.

    \[
    Q = 7{,}975\ \frac{\text{cm}^3}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 8.0\ \text{L/min}
    \]

    Step 3: Flow rate at 2,900 rpm.

    \[
    Q = 5.5\ \frac{\text{cm}^3}{\text{rev}} \times 2{,}900\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 16.0\ \text{L/min}
    \]

    The pump delivers 8.0 L/min, which is the flow rate of the press in Lesson 4.1. The faster motor doubles the flow rate, and the ram of the press would move two times as fast. The largest force of the press would not change, because the relief valve setting and the cross-sectional area of the piston do not change.

The shaft speed in the equation is the speed of the pump shaft. On many machines a gear set drives the pump faster or slower than the engine. The results are theoretical flow rates, without internal leakage.

## Check your understanding

Check your understanding 1: Twice the shaft speed
{ .q-title }

The shaft speed of a fixed displacement pump doubles. What happens to (a) the displacement and (b) the flow rate?

??? question answer "Answer"
    (a) The displacement does not change. (b) The flow rate doubles.

    The displacement is the volume for one revolution, and it is a property of the pump. The flow rate is the displacement multiplied by the number of revolutions in each minute.

Check your understanding 2: A blocked outlet
{ .q-title }

A positive displacement pump operates, and its outlet line is closed. The circuit has no relief valve. What happens?

??? question answer "Answer"
    The pressure increases very rapidly until a component fails.

    Each volume of oil that enters the pump must leave it. Oil is nearly incompressible, so without a path the pressure increases until a hose, a seal, the housing or the drive breaks. A common incorrect answer is "the pump stops delivering oil and nothing else happens". That describes a centrifugal pump.

Check your understanding 3: The inlet
{ .q-title }

A student states: "The pump creates suction, and the suction pulls the oil up from the reservoir." Give a correct explanation.

??? question answer "Answer"
    The chamber increases in volume and lowers the absolute pressure at the inlet. Atmospheric pressure on the oil in the reservoir is now the higher pressure, and it pushes the oil into the pump.

    The consequence is practical. The available pressure difference is limited to less than atmospheric pressure, so a pump cannot fill through a long, narrow or blocked inlet line, or with cold oil of high viscosity.

## Pumps on other machines

The specification sheet of a tractor states the pump flow rate "at rated engine speed". This value is the displacement of the pump multiplied by the speed of the pump shaft at that engine speed. At a lower engine speed the flow rate is lower in proportion, and every hydraulic function is slower. The largest force of each cylinder does not change, because the relief valve setting does not change.

Some implements, such as large planters and wood splitters, carry their own pump on the power take-off (PTO) shaft of the tractor. The PTO rotates at 540 or 1,000 rpm, which is much slower than the engine. A PTO pump therefore needs a large displacement, or a gear set that increases the speed, to deliver a useful flow rate.

A field sprayer often has both families of pump. A centrifugal pump supplies the nozzles with spray liquid. On many machines a hydraulic motor drives this pump, and the positive displacement pump of the tractor supplies the hydraulic motor.

## Back to the nameplate

The question was what happens inside a pump in one revolution, and why the nameplate states a volume for each revolution.

In each revolution, every chamber of the pump increases in volume at the inlet, fills with oil that atmospheric pressure pushes in, and decreases in volume at the outlet. The pump therefore delivers one displacement of oil in each revolution, at any pressure. The displacement is a property of the pump alone. The flow rate also depends on the shaft speed, which belongs to the engine, and the pressure depends on the load, which belongs to the log. For the log splitter, 0.71 in³/rev at 3,600 rpm gives 11 gpm (11 cm³/rev gives 40 L/min), and the same pump on a slower engine would deliver less.

## What to remember

- A hydraulic pump moves oil in closed chambers. A chamber increases in volume at the inlet, is closed, and decreases in volume at the outlet.
- The pump lowers the pressure at its inlet. Atmospheric pressure on the oil in the reservoir pushes the oil in.
- The displacement \( V_d \) is the volume that the pump delivers in one revolution of its shaft.
- The theoretical flow rate is the displacement multiplied by the shaft speed: \( Q = V_d \times N \). The pressure does not appear in this equation.
- A fixed displacement pump changes its flow rate only with the shaft speed. A variable displacement pump can change its flow rate at a constant shaft speed.
- The outlet pressure changes the flow rate of a positive displacement pump very little, so the circuit requires a relief valve.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. A pump is specified as 1.5 in³/rev (25 cm³/rev). What does this value state?**

- The volume that the pump delivers in one revolution of its shaft
- The volume that the pump delivers in one minute
- The volume of oil that the pump housing contains

This is the displacement. It is a property of the pump. The flow rate also depends on the shaft speed.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A fixed displacement pump is moved from an engine at 2,200 rpm to a PTO shaft at 540 rpm. What happens to its flow rate?**

- It stays the same, because the displacement is the same
- It falls to approximately one half
- It falls to approximately one quarter

The flow rate is the displacement multiplied by the shaft speed, and 540 / 2,200 is approximately 0.25.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What moves the oil from the reservoir into the inlet of a pump?**

- The pump pulls the oil
- Atmospheric pressure on the oil in the reservoir
- The pressure in the outlet line

The pump lowers the absolute pressure in its chambers, and atmospheric pressure pushes the oil in.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. The pressure at the outlet of a positive displacement pump doubles. The shaft speed is constant. What happens to the flow rate?**

- It decreases slightly
- It falls to one half
- It doubles

The equation for the flow rate contains no pressure. Only the internal leakage increases with the pressure.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. Which property distinguishes a variable displacement pump from a fixed displacement pump?**

- It can operate without a relief valve or a pump control
- Its flow rate does not depend on the shaft speed
- Its flow rate can be changed at a constant shaft speed

A mechanism changes the volume of its chambers while the pump operates.
{: .why }
</div>

## Practice questions

Practice 1: Flow rate from displacement
{ .q-title }

=== "US customary"

    A pump has a displacement of 2.3 in³/rev and rotates at 1,800 rpm. Calculate its theoretical flow rate in gpm.

    ??? question answer "Answer"
        \( Q = 2.3 \times 1{,}800 = 4{,}140 \) in³/min. \( 4{,}140 / 231 = 17.9 \) gpm.

=== "SI (metric)"

    A pump has a displacement of 40 cm³/rev and rotates at 1,800 rpm. Calculate its theoretical flow rate in L/min.

    ??? question answer "Answer"
        \( Q = 40 \times 1{,}800 = 72{,}000 \) cm³/min, which is 72 L/min.

Practice 2: Select a displacement
{ .q-title }

=== "US customary"

    An implement requires 20 gpm. The pump shaft will rotate at 2,000 rpm. Calculate the displacement that is required.

    ??? question answer "Answer"
        \( Q = 20 \times 231 = 4{,}620 \) in³/min. \( V_d = Q / N = 4{,}620 / 2{,}000 = 2.31 \) in³/rev. The next larger standard pump is selected.

=== "SI (metric)"

    An implement requires 75 L/min. The pump shaft will rotate at 2,000 rpm. Calculate the displacement that is required.

    ??? question answer "Answer"
        \( Q = 75{,}000 \) cm³/min. \( V_d = Q / N = 75{,}000 / 2{,}000 = 37.5 \) cm³/rev. The next larger standard pump is selected.

Practice 3: A tractor at two engine speeds
{ .q-title }

=== "US customary"

    A tractor has a fixed displacement pump of 1.5 in³/rev that rotates at engine speed. Calculate the theoretical flow rate (a) at 2,200 rpm and (b) at a low idle of 900 rpm. (c) State the effect on the speed and on the largest force of a loader cylinder.

    ??? question answer "Answer"
        (a) \( 1.5 \times 2{,}200 / 231 = 14.3 \) gpm. (b) \( 1.5 \times 900 / 231 = 5.8 \) gpm. (c) At low idle each cylinder moves approximately 2.4 times slower. The largest force is the same, because the relief valve setting does not change.

=== "SI (metric)"

    A tractor has a fixed displacement pump of 25 cm³/rev that rotates at engine speed. Calculate the theoretical flow rate (a) at 2,200 rpm and (b) at a low idle of 900 rpm. (c) State the effect on the speed and on the largest force of a loader cylinder.

    ??? question answer "Answer"
        (a) \( 25 \times 2{,}200 / 1{,}000 = 55 \) L/min. (b) \( 25 \times 900 / 1{,}000 = 22.5 \) L/min. (c) At low idle each cylinder moves approximately 2.4 times slower. The largest force is the same, because the relief valve setting does not change.

Practice 4: Displacement of a piston pump
{ .q-title }

=== "US customary"

    A pump has 9 pistons. Each piston has a diameter of 0.75 in and a stroke of 0.5 in. Calculate the displacement of the pump.

    ??? question answer "Answer"
        The cross-sectional area of one piston is \( \pi \times 0.75^2 / 4 = 0.442 \) in². One piston delivers \( 0.442 \times 0.5 = 0.221 \) in³ in each revolution. Nine pistons deliver \( 9 \times 0.221 = 1.99 \) in³/rev.

=== "SI (metric)"

    A pump has 9 pistons. Each piston has a diameter of 20 mm and a stroke of 12 mm. Calculate the displacement of the pump.

    ??? question answer "Answer"
        The cross-sectional area of one piston is \( \pi \times 20^2 / 4 = 314 \) mm². One piston delivers \( 314 \times 12 = 3{,}770 \) mm³, which is 3.77 cm³, in each revolution. Nine pistons deliver \( 9 \times 3.77 = 33.9 \) cm³/rev.

Practice 5: Which family?
{ .q-title }

State the family, positive displacement or centrifugal, of each pump: (a) the pump that raises a loader, (b) the coolant pump of an engine, (c) the pump plunger of a bottle jack, (d) the pump that supplies the nozzles of a field sprayer.

??? question answer "Answer"
    (a) Positive displacement. (b) Centrifugal. (c) Positive displacement. (d) Centrifugal, on most sprayers.

Practice 6: The nameplate
{ .q-title }

Explain in two or three sentences why the nameplate of a pump states a displacement and not a flow rate.

??? question answer "Answer"
    The displacement is the volume that the pump delivers in one revolution of its shaft. It is a geometric property of the pump. The flow rate is the displacement multiplied by the shaft speed, and the shaft speed depends on the machine that drives the pump.

## Challenge problem

An implement requires 15 gpm (57 L/min) from a pump on the PTO shaft of a tractor. The PTO rotates at 540 rpm. (a) Calculate the displacement that the pump requires. (b) Calculate the displacement if a gearbox drives the pump at three times the speed of the PTO. (c) State one advantage of the gearbox. (d) The inlet line of the pump is 10 ft (3 m) long and has a small diameter. Explain, with reference to atmospheric pressure, why this pump is likely to be noisy and to deliver less than the calculated flow rate.

??? question "What a good answer includes"
    - US customary: (a) 15 × 231 / 540 = 6.4 in³/rev. (b) At 1,620 rpm: 15 × 231 / 1,620 = 2.1 in³/rev.
    - SI: (a) 57,000 / 540 = 106 cm³/rev. (b) At 1,620 rpm: 57,000 / 1,620 = 35 cm³/rev.
    - (c) With the gearbox, a much smaller and less expensive pump delivers the same flow rate.
    - (d) Only atmospheric pressure pushes the oil into the pump, and a long, narrow inlet line uses a large part of this small pressure difference. The chambers do not fill completely, so the pump cavitates: it is noisy, and its flow rate is less than the theoretical value.
    - The calculated values are theoretical. A real pump requires a slightly larger displacement, because of internal leakage.


*[psi]: pounds per square inch
*[kPa]: kilopascals
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[PTO]: power take-off
