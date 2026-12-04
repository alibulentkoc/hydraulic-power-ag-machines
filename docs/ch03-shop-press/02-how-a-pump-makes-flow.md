# Lesson 3.2 How a Pump Makes Flow

<p class="lesson-path">Chapter 3. The Shop Press: A Pump, a Relief Valve and the Oil | Lesson 3.2 of 4</p>

**A practical question.** A parts catalog lists a pump as "1.5 in³/rev" (25 cm³/rev). It does not list a flow in gallons or liters per minute. What does this number mean? And how much flow does this pump give on your tractor?

## What you will be able to do

After this lesson, you will be able to:

- Explain in three steps how a positive displacement pump moves oil.
- Explain why oil enters a pump.
- Explain what the displacement of a pump is.
- Calculate the theoretical flow of a pump from its displacement and its shaft speed.
- Explain the difference between a fixed and a variable displacement pump, and recognize their symbols.
- Explain why a positive displacement pump must have a relief valve.

## Before you start

This lesson uses these ideas:

- The pump makes flow. The load sets the pressure (Lesson 3.1).
- The plunger and the two check valves of a bottle jack (Lesson 2.2).
- Flow is volume in each unit of time (Lesson 4.4).
- Air pressure pushes the oil into the pump inlet (Lesson 10.1).

## A pump moves oil in closed chambers

Every hydraulic pump has one or more **chambers**: small spaces that change size as the shaft turns. Each chamber does three things, again and again:

1. **The chamber grows at the inlet.** The pressure in it falls below the air pressure. The air pressure on the oil in the reservoir pushes oil into the chamber.
2. **The chamber is closed off from the inlet** and is opened to the outlet.
3. **The chamber shrinks at the outlet.** The oil cannot be compressed much and cannot go back, so it is pushed out into the system.

You have seen this pump already. The plunger of the bottle jack in Lesson 2.2 is a pump with one chamber. The pump on a tractor does the same thing with many chambers, and a turning shaft does the work of the handle.

A pump of this kind is called a **positive displacement** pump. "Positive" means that the oil has no way back: each chamber of oil that goes in at the inlet must come out at the outlet.

!!! note "A pump does not pull the oil in"
    People say that a pump "sucks" oil. The pump only makes space. The air pressure on the reservoir pushes the oil into that space, and air pressure is limited: 14.7 psi (101 kPa) at sea level. This is why the inlet line must be large, short and free of restrictions. If the oil cannot fill the chambers in time, the pump cavitates (Lesson 10.1).

## Displacement

The **displacement** of a pump is the volume of oil that it moves in one turn of its shaft. Its symbol in this book is \( V_d \).

=== "US customary"

    Displacement is given in cubic inches per revolution (in³/rev). A pump of 1.5 in³/rev moves 1.5 in³ of oil in each turn of its shaft.

=== "SI (metric)"

    Displacement is given in cubic centimeters per revolution (cm³/rev). Catalogs often write "cc" for cm³. A pump of 25 cm³/rev moves 25 cm³ of oil in each turn of its shaft.

Displacement is the size of the pump. It is fixed by the size of the chambers and their number. For the one-piston pump in this lesson, it is the piston area multiplied by the stroke.

## Flow from displacement and speed

The pump moves one displacement of oil in each turn. So the flow is the displacement multiplied by the number of turns in each minute:

\[
Q = V_d \times N
\]

where \( Q \) is the flow, \( V_d \) is the displacement and \( N \) is the shaft speed in revolutions per minute (rpm).

=== "US customary"

    With \( V_d \) in in³/rev and \( N \) in rpm, the flow is in cubic inches per minute. One gallon is 231 in³, so divide by 231 to change to gallons per minute (gpm).

=== "SI (metric)"

    With \( V_d \) in cm³/rev and \( N \) in rpm, the flow is in cubic centimeters per minute. One liter is 1,000 cm³, so divide by 1,000 to change to liters per minute (L/min).

This flow is called the **theoretical flow**. A real pump gives a little less, because some oil leaks back inside the pump. Lesson 8.1 covers this.

This answers the practical question. The catalog gives the displacement because it belongs to the pump. The flow also depends on the speed at which your machine turns the pump.

<p class="table-caption">Table 3.2-1. What changes the flow of a pump.</p>

| Change | Effect on the flow |
| --- | --- |
| The shaft turns faster | More flow, in proportion to the speed |
| A pump with a larger displacement is fitted | More flow, in proportion to the displacement |
| The pressure rises | Almost no change. The flow falls a little because of leakage inside the pump |
| The inlet is restricted | Less flow, with noise and damage: the chambers do not fill |

## Fixed and variable displacement

A **fixed displacement** pump moves the same volume in every turn. Only the shaft speed changes its flow. Most gear pumps are of this kind.

A **variable displacement** pump has a mechanism that changes the size of its chambers while the pump runs. Its flow can change from zero to full at the same shaft speed. Lesson 7.3 shows how.

Circuit diagrams show the difference with one arrow.

<figure markdown>
![Three ISO pump symbols. A fixed displacement pump is a circle with a filled triangle that points out of the circle toward the outlet. A variable displacement pump is the same symbol with a long arrow across the circle. The third symbol shows a pump with its drive shaft and a curved arrow for the direction of rotation.](assets/pump-symbols.svg)
<figcaption>Figure 3.2-1. ISO symbols for hydraulic pumps.</figcaption>
</figure>

## Two families of pump

Not every pump is a positive displacement pump. The water pump on an engine and the pump on most sprayers are **centrifugal** pumps. A spinning wheel throws the liquid outward. There are no closed chambers, so the liquid can slip back past the wheel.

<p class="table-caption">Table 3.2-2. Positive displacement pumps and centrifugal pumps.</p>

| | Positive displacement pump | Centrifugal pump |
| --- | --- | --- |
| How it moves the liquid | In closed chambers | A spinning wheel throws it outward |
| Flow when the pressure rises | Almost the same | Falls quickly |
| If the outlet is blocked | The pressure rises until a part fails | The liquid turns inside the pump. The pressure stays limited |
| Pressure it can reach | High: thousands of psi (tens of MPa) | Low: tens to a few hundred psi (up to about 1 MPa) |
| Typical use | Hydraulic systems | Sprayers, water and engine coolant |

Hydraulic systems use positive displacement pumps because the flow must stay almost the same when the load, and so the pressure, changes. A loader must not slow to a stop each time the bucket gets heavier.

!!! warning "A positive displacement pump needs a relief valve"
    A positive displacement pump keeps pushing oil into the line when the oil has nowhere to go. The pressure rises in a fraction of a second until a hose bursts, a housing cracks or the drive fails. Every circuit with a positive displacement pump has a relief valve, or a pump control that does the same job. Never run a pump against a closed line that has no relief valve.

## See it work

A shaft moves one piston in and out. Two check valves let the oil move in one direction only. The small chart shows the flow that leaves the pump. Predict first, then try each step.

<iframe class="interactive" src="interactive/pump-basics.html" title="A one-piston pump: sliders for the shaft speed, the piston diameter and the stroke, a drawing of the piston, the crank, two check valves and a reservoir, a chart of the outlet flow, and a table that states the displacement and the flow"></iframe>

[Open the animation in a new tab](interactive/pump-basics.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Watch one turn of the shaft. Find the moment when each check valve opens.
3. Read the displacement and the flow in the table.
4. Double the shaft speed. Read the displacement and the flow again.
5. Return the speed to its first value and increase the stroke. Find which numbers change.
6. Look at the chart. The flow comes in pulses, and the dashed line is the average.

The table beside the drawing states the same results as text.

## Worked example: flow at two engine speeds

A tractor has a fixed displacement pump that turns at the speed of the engine.

=== "US customary"

    **Given:** the displacement is 1.5 in³/rev. The engine runs at 2,200 rpm at full speed and at 900 rpm at low idle.

    **Find:** the theoretical flow at each speed.

    **Step 1. Flow at full speed, in cubic inches per minute.**

    \[
    Q = V_d \times N = 1.5\ \frac{\text{in}^3}{\text{rev}} \times 2{,}200\ \frac{\text{rev}}{\text{min}} = 3{,}300\ \frac{\text{in}^3}{\text{min}}
    \]

    **Step 2. Change to gallons per minute.**

    \[
    Q = 3{,}300\ \frac{\text{in}^3}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 14.3\ \text{gpm}
    \]

    **Step 3. Flow at low idle.**

    \[
    Q = 1.5\ \frac{\text{in}^3}{\text{rev}} \times 900\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 5.8\ \text{gpm}
    \]

    **What the answer means:** this pump gives 14.3 gpm at full engine speed and 5.8 gpm at low idle. Every function on the tractor is about 2.4 times slower at low idle. The largest force is the same at both speeds, because the relief valve setting does not change.

=== "SI (metric)"

    **Given:** the displacement is 25 cm³/rev. The engine runs at 2,200 rpm at full speed and at 900 rpm at low idle.

    **Find:** the theoretical flow at each speed.

    **Step 1. Flow at full speed, in cubic centimeters per minute.**

    \[
    Q = V_d \times N = 25\ \frac{\text{cm}^3}{\text{rev}} \times 2{,}200\ \frac{\text{rev}}{\text{min}} = 55{,}000\ \frac{\text{cm}^3}{\text{min}}
    \]

    **Step 2. Change to liters per minute.**

    \[
    Q = 55{,}000\ \frac{\text{cm}^3}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 55\ \text{L/min}
    \]

    **Step 3. Flow at low idle.**

    \[
    Q = 25\ \frac{\text{cm}^3}{\text{rev}} \times 900\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 22.5\ \text{L/min}
    \]

    **What the answer means:** this pump gives 55 L/min at full engine speed and 22.5 L/min at low idle. Every function on the tractor is about 2.4 times slower at low idle. The largest force is the same at both speeds, because the relief valve setting does not change.

**Assumptions:** the pump turns at engine speed. On many machines a gear set drives the pump faster or slower than the engine, and then \( N \) is the speed of the pump shaft. The result is the theoretical flow, with no leakage inside the pump.

??? info "Deeper look (optional): why the flow comes in pulses"
    One piston gives oil only during half of each turn, so its flow comes in separate pulses. Real pumps use several chambers that empty one after another. Their pulses overlap, and the flow is much smoother. A small pulse remains. It is called **flow ripple**, and it is one source of the whine of a hydraulic pump. Pumps with more chambers, such as piston pumps with 7 or 9 pistons, have less ripple.

## Check your understanding

??? question "Check your understanding 1: Twice the speed"
    The shaft speed of a fixed displacement pump doubles. What happens to (a) the displacement and (b) the flow?

    **Answer:** (a) the displacement does not change. (b) The flow doubles.

    **Why:** the displacement is the volume in one turn. It belongs to the pump. The flow is the displacement multiplied by the number of turns in each minute.

??? question "Check your understanding 2: A blocked outlet"
    A positive displacement pump runs and its outlet line is closed. There is no relief valve. What happens?

    **Answer:** the pressure rises very fast until a part fails.

    **Why:** each chamber of oil that enters the pump must leave it. The oil compresses very little, so with no way out the pressure climbs until a hose, a seal, the housing or the drive breaks.

    **A common wrong answer** is "the pump stops giving flow and nothing happens." That describes a centrifugal pump.

??? question "Check your understanding 3: How the oil gets in"
    A student says: "The pump creates suction, and suction pulls the oil up from the reservoir." What is a better explanation?

    **Answer:** the growing chamber lowers the pressure at the inlet. The air pressure on the oil in the reservoir is now higher, and it pushes the oil into the pump.

    **Why this matters:** the push is limited to the air pressure. A pump cannot fill itself through a long, narrow or blocked inlet line, or with cold, thick oil.

## On the farm

**Flow on the tractor's data sheet.** A tractor's specifications give the pump flow "at rated engine speed". That flow is the displacement multiplied by the pump speed at that engine speed. At a lower engine speed the flow is lower in proportion.

**A pump on the PTO.** Some implements, such as large planters and wood splitters, carry their own pump on the tractor's PTO shaft. The PTO turns at 540 or 1,000 rpm, which is much slower than the engine. A PTO pump needs a large displacement, or a gear set that raises the speed, to give a useful flow.

**Two pump families on one sprayer.** The pump that moves the spray liquid on most sprayers is a centrifugal pump. On many machines a hydraulic motor turns it. The tractor's positive displacement pump supplies the motor, and the centrifugal pump supplies the nozzles.

## Common mistakes

- **Saying that the pump sucks the oil in.** The pump makes space. Air pressure pushes the oil in.
- **Mixing up displacement and flow.** Displacement is the volume in one turn. Flow is the volume in one minute.
- **Expecting the flow to fall much when the pressure rises.** A positive displacement pump gives almost the same flow.
- **Running a pump against a closed line with no relief valve.** The pressure rises until a part fails.
- **Using the engine speed when the pump turns at another speed.** Use the speed of the pump shaft.

## Key points

- A hydraulic pump moves oil in closed chambers: the chamber grows at the inlet, closes, and shrinks at the outlet.
- The pump makes space. Air pressure pushes the oil in.
- Displacement \( V_d \) is the volume moved in one turn of the shaft.
- Theoretical flow: \( Q = V_d \times N \).
- A fixed displacement pump changes its flow only with speed. A variable displacement pump can change its flow at the same speed.
- Pressure changes the flow of a positive displacement pump very little, so the pump needs a relief valve.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What is the displacement of a pump?**

- The volume that it moves in one turn of the shaft
- The volume that it moves in one minute
- Its largest pressure

Displacement belongs to the pump. Flow also depends on the speed.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. The shaft speed of a fixed displacement pump doubles. What happens to the flow?**

- It stays the same
- It doubles
- It is four times larger

Flow is displacement multiplied by speed.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. What pushes the oil into the pump inlet?**

- The pump pulls it in
- Air pressure on the oil in the reservoir
- The relief valve

The growing chamber lowers the pressure, and air pressure pushes the oil in.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A positive displacement pump runs against a closed line with no relief valve. What happens?**

- The flow stops and nothing else happens
- The pressure rises until a part fails
- The pump turns backward

Each chamber of oil must leave the pump, and the oil compresses very little.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. What can a variable displacement pump do that a fixed pump cannot?**

- Change its flow at the same shaft speed
- Work with no oil
- Turn with no engine

Its mechanism changes the size of the chambers while it runs.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Flow from displacement"
    === "US customary"

        A pump has a displacement of 2.3 in³/rev and turns at 1,800 rpm. What is its theoretical flow in gpm?

        **Answer:** \( Q = 2.3 \times 1{,}800 = 4{,}140 \) in³/min. \( 4{,}140 / 231 = 17.9 \) gpm.

    === "SI (metric)"

        A pump has a displacement of 40 cm³/rev and turns at 1,800 rpm. What is its theoretical flow in L/min?

        **Answer:** \( Q = 40 \times 1{,}800 = 72{,}000 \) cm³/min = 72 L/min.

??? question "Practice 2: Choose a displacement"
    === "US customary"

        An implement needs 20 gpm. The pump will turn at 2,000 rpm. What displacement is needed?

        **Answer:** \( V_d = Q / N \). \( Q = 20 \times 231 = 4{,}620 \) in³/min. \( V_d = 4{,}620 / 2{,}000 = 2.31 \) in³/rev. Choose the next larger standard pump.

    === "SI (metric)"

        An implement needs 75 L/min. The pump will turn at 2,000 rpm. What displacement is needed?

        **Answer:** \( V_d = Q / N \). \( Q = 75{,}000 \) cm³/min. \( V_d = 75{,}000 / 2{,}000 = 37.5 \) cm³/rev. Choose the next larger standard pump.

??? question "Practice 3: A PTO pump"
    === "US customary"

        A pump of 4.5 in³/rev is mounted on a PTO shaft. What is its flow (a) at 540 rpm and (b) at 1,000 rpm?

        **Answer:** (a) \( 4.5 \times 540 / 231 = 10.5 \) gpm. (b) \( 4.5 \times 1{,}000 / 231 = 19.5 \) gpm.

    === "SI (metric)"

        A pump of 70 cm³/rev is mounted on a PTO shaft. What is its flow (a) at 540 rpm and (b) at 1,000 rpm?

        **Answer:** (a) \( 70 \times 540 / 1{,}000 = 37.8 \) L/min. (b) \( 70 \times 1{,}000 / 1{,}000 = 70 \) L/min.

??? question "Practice 4: Displacement of a piston pump"
    === "US customary"

        A pump has 9 pistons. Each piston has a diameter of 0.75 in and a stroke of 0.5 in. What is the displacement of the pump?

        **Answer:** the area of one piston is \( \pi \times 0.75^2 / 4 = 0.442 \) in². One piston moves \( 0.442 \times 0.5 = 0.221 \) in³ in each turn. Nine pistons move \( 9 \times 0.221 = 1.99 \) in³/rev.

    === "SI (metric)"

        A pump has 9 pistons. Each piston has a diameter of 20 mm and a stroke of 12 mm. What is the displacement of the pump?

        **Answer:** the area of one piston is \( \pi \times 20^2 / 4 = 314 \) mm². One piston moves \( 314 \times 12 = 3{,}770 \) mm³ = 3.77 cm³ in each turn. Nine pistons move \( 9 \times 3.77 = 33.9 \) cm³/rev.

??? question "Practice 5: Which family?"
    State the pump family, positive displacement or centrifugal, for each: (a) the pump that raises a loader, (b) the coolant pump on an engine, (c) the plunger of a bottle jack, (d) the pump that supplies the nozzles of a field sprayer.

    **Answer:** (a) positive displacement, (b) centrifugal, (c) positive displacement, (d) centrifugal on most sprayers.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** the number is the displacement: the volume of oil that the pump moves in one turn of its shaft. The flow is the displacement multiplied by the shaft speed, so it depends on the machine. At 2,200 rpm this pump gives a theoretical flow of 14.3 gpm (55 L/min).

## Challenge problem

An implement needs 15 gpm (57 L/min) from a pump on the PTO shaft. The PTO turns at 540 rpm. Find the displacement that the pump needs. Then find the displacement if a gearbox turns the pump three times as fast as the PTO. State one advantage of the gearbox.

??? question "What a good answer includes"
    - US customary: 15 x 231 / 540 = 6.4 in³/rev at PTO speed. At 1,620 rpm: 15 x 231 / 1,620 = 2.1 in³/rev.
    - SI: 57,000 / 540 = 106 cm³/rev at PTO speed. At 1,620 rpm: 57,000 / 1,620 = 35 cm³/rev.
    - With the gearbox, a much smaller and cheaper pump gives the same flow.
    - These are theoretical values. A real pump needs a little more displacement, because of internal leakage.


*[psi]: pounds per square inch
*[kPa]: kilopascals
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[PTO]: power take-off
