# Lesson 14.1 Loader Ride Control: The Accumulator as a Spring

<p class="lesson-path">Chapter 14. Loader Ride Control: Accumulators | Lesson 14.1 of 3</p>

A wheel loader carries a full bucket of gravel across a yard at 6 mph (10 km/h). At each bump, the bucket bounces, the whole loader pitches, and gravel falls from the bucket. The operator reduces the speed. A second loader of the same size crosses the same yard at the same speed without this motion. Its operator has switched on the "ride control".

The question for this lesson: what does the ride control change in the circuit of the lift cylinders, and why does a vessel with gas reduce the motion and the pressure?

After this lesson, you will be able to:

- Explain why trapped oil transmits each shock from the loader to the load.
- Estimate the highest pressure in a lift cylinder from the acceleration of the load.
- State the function of an accumulator, and identify its symbol in a circuit.
- Describe the two positions of a ride control valve.
- Explain why an accumulator has no effect when the pressure of the system is below its precharge pressure.
- Calculate the volume of oil in an accumulator at rest.
- State the hazard of an accumulator after the engine is stopped.

The lesson builds on earlier lessons: stored energy in a hydraulic system (Lesson 1.2); oil is almost incompressible (Lesson 2.1); a relief valve limits the pressure only in the line to which it is connected (Lesson 8.2); in the center position, a DCV blocks the lines of a cylinder, and trapped oil holds the load (Lessons 9.3 and 10.4); and a solenoid valve (Lesson 9.4).

## Travel with and without the ride control

The animation shows a loader that travels over bumps, a chart of the pressure in its lift cylinders, and the circuit. The two parts move together.

<iframe class="interactive" src="interactive/ride-control.html" title="The ride control of a loader: buttons for the ride control (off, on) and for the load in the bucket (empty, half, full), and a slider for the travel speed. Left: a loader that travels over bumps, and a chart of the pressure at the cap end of the lift cylinders during the last six seconds. Right: the circuit with a pump, a relief valve, the directional control valve in its center position, the lift cylinders, the ride control valve and an accumulator. A table states the pressure at rest, the highest and the lowest pressure, the vertical motion of the bucket and the oil in the accumulator"></iframe>

[Open the animation in a new tab](interactive/ride-control.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the ride control **Off** and a **Full** bucket, observe the loader for 10 seconds. Record the pressure at rest, the highest pressure, the lowest pressure and the vertical motion of the bucket.
3. Compare the highest pressure with the line of the relief valve setting in the chart. Find the relief valve in the circuit, and state why it does not limit this pressure.
4. Select **On**. Wait 10 seconds, and record the same four values.
5. In the circuit, find the two connections that the ride control valve has opened.
6. Change the travel speed from the lowest to the highest value with the ride control on, and then off.
7. Select **Empty** with the ride control on. Read the message, and compare the pressure at rest with the precharge pressure under "Assumptions".

## Trapped oil is a rigid connection

During travel, the DCV of the lift cylinders is in its center position. It blocks both lines, and the oil at the cap end is trapped. Oil is almost incompressible (Lesson 2.1), so the trapped oil is a nearly rigid connection between the loader and the bucket. The bucket follows each motion of the front of the loader.

At rest, the lift cylinders carry the weight of the arms, the bucket and the load. At a bump, the front of the loader accelerates upward and accelerates the load with it. The cylinders now supply the force for the weight and, in addition, the force for the acceleration. With \( a \) as the upward acceleration of the load and \( g \) as the acceleration of gravity:

\[
p = p_\text{rest} \times \left( 1 + \frac{a}{g} \right)
\]

An upward acceleration of \( 1\,g \) doubles the pressure. A downward acceleration of \( 1\,g \) reduces it to zero: the load is in free fall for an instant, and material leaves the bucket.

Three consequences follow.

- The pressure peaks load the cylinders, the hoses and the pins of the arms at each bump. Repeated peaks cause fatigue.
- The relief valve of the system does not limit these peaks. It is connected to the pump line, and the closed DCV separates it from the lift cylinders.
- The load is a large mass at the end of a long arm. Its motion pitches the whole loader on its tires, and the tires have little damping. The operator must reduce the speed.

## A gas spring: the accumulator

An **accumulator** is a pressure vessel that stores oil at pressure. The most common type contains a gas, and a bladder or a piston separates the gas from the oil. The gas is dry nitrogen.

A gas is compressible. When the pressure of the oil rises, oil enters the accumulator and compresses the gas. When the pressure falls, the gas expands and returns the oil. The gas acts as a spring, and the oil transmits its force.

In a circuit, the symbol of a gas-charged accumulator is an upright vessel with rounded ends. A line across the vessel separates the two fluids. The gas is above the line and is marked with an open triangle, and the port for the oil is at the bottom. Lesson 14.2 treats the types of accumulator and their calculation.

## The ride control circuit

The **ride control valve** is a solenoid valve with two positions.

- Off: the valve blocks all its ports. The lift cylinders are connected only to the DCV. This is the circuit of every loader without ride control.
- On: the valve connects the cap end of the lift cylinders to the accumulator, and it connects the rod end to the reservoir.

With the valve on, the load rests on the gas spring. At a bump, the front of the loader rises, and the load does not follow at once: the rods move into the cylinders, oil leaves the cap end and enters the accumulator, and the pressure rises only moderately. After the bump, the gas returns the oil. The line to the accumulator has a restriction, which converts a part of the energy of each motion into heat, so the motion decays (Lesson 11.2).

The connection of the rod end to the reservoir is necessary. When the rods move in and out, the volume of the rod end changes. If the rod end were blocked, its trapped oil would prevent the motion.

Two points apply to the use of the ride control.

- A soft connection is not suitable for digging and for precise placement of a load, because the bucket does not follow the lever exactly. On many loaders, a controller therefore switches the ride control on only above a low travel speed.
- When the valve opens, oil moves between the cylinders and the accumulator until their pressures are equal, so the arms can move slightly. Many machines balance the two pressures before the valve opens.

## The precharge pressure

The **precharge pressure** is the pressure of the gas when the accumulator contains no oil. The manufacturer of the machine specifies it.

Oil enters the accumulator only when the pressure of the oil is above the precharge pressure. Below it, the gas fills the whole vessel, and the accumulator has no effect. This is the result with the empty bucket in the animation: the pressure at rest is below the precharge pressure, so the ride control is on without an effect.

Above the precharge pressure, oil enters until the gas has the pressure of the oil. For a slow change at constant temperature, the product of the gas pressure and the gas volume is constant:

\[
p_0 \times V_0 = p \times V
\]

where \( p_0 \) and \( V_0 \) are the precharge pressure and the gas volume of the empty accumulator, and \( p \) and \( V \) are the pressure and the gas volume with oil. The volume of oil in the accumulator is \( V_0 - V \). The pressures in this equation are absolute pressures. At the pressures of a hydraulic system, gauge pressures give almost the same result. Lesson 14.2 treats the equation in full.

A precharge pressure that is too low is also a fault. The accumulator is then almost full of oil at rest, the small volume of gas is a stiff spring, and the accumulator loses its effect. A loader whose ride control has become harsh over some years has often lost a part of its precharge.

## The accumulator stores energy

An accumulator keeps oil at pressure after the engine is stopped. This is its function, and it is its hazard (Lesson 1.2).

!!! warning "Safety: discharge the accumulator before any work"
    Before a line of a circuit with an accumulator is opened, the arms are lowered to the ground, the engine is stopped, and the accumulator is discharged as the manual of the machine describes. An accumulator is charged only with dry nitrogen, with the charging equipment for this purpose. Oxygen or compressed air in contact with oil at pressure can explode. An accumulator is not welded, drilled or opened.

## Worked example: the pressure at a bump and the oil in the accumulator

=== "US customary"

    Given: the pressure at the cap end of the lift cylinders is 1,200 psi at rest with a full bucket, and 450 psi with an empty bucket. The accumulator has a gas volume of 1 gal (231 in³) and a precharge pressure of 600 psi.

    Find: (a) the pressure during an upward acceleration of 0.9 g with the ride control off, (b) the volume of oil in the accumulator at rest with the full bucket and the ride control on, and (c) the effect of the accumulator with the empty bucket.

    Step 1: Pressure with trapped oil during the acceleration.

    \[
    p = 1{,}200\ \text{psi} \times \left( 1 + 0.9 \right) = 2{,}280\ \text{psi}
    \]

    Step 2: Gas volume at rest with the full bucket.

    \[
    V = V_0 \times \frac{p_0}{p} = 231\ \text{in}^3 \times \frac{600\ \text{psi}}{1{,}200\ \text{psi}} = 115.5\ \text{in}^3
    \]

    Step 3: Volume of oil in the accumulator.

    \[
    V_0 - V = 231\ \text{in}^3 - 115.5\ \text{in}^3 = 115.5\ \text{in}^3 = 0.5\ \text{gal}
    \]

    Step 4: Empty bucket. The pressure at rest, 450 psi, is below the precharge pressure of 600 psi. No oil enters the accumulator, and the accumulator has no effect.

    With the ride control off, the bump raises the pressure to 2,280 psi, almost twice the pressure at rest. With the ride control on and a full bucket, the accumulator contains 0.5 gal of oil, and the gas has one half of its first volume.

=== "SI (metric)"

    Given: the pressure at the cap end of the lift cylinders is 8 MPa at rest with a full bucket, and 3 MPa with an empty bucket. The accumulator has a gas volume of 4 L and a precharge pressure of 4 MPa.

    Find: (a) the pressure during an upward acceleration of 0.9 g with the ride control off, (b) the volume of oil in the accumulator at rest with the full bucket and the ride control on, and (c) the effect of the accumulator with the empty bucket.

    Step 1: Pressure with trapped oil during the acceleration.

    \[
    p = 8\ \text{MPa} \times \left( 1 + 0.9 \right) = 15.2\ \text{MPa}
    \]

    Step 2: Gas volume at rest with the full bucket.

    \[
    V = V_0 \times \frac{p_0}{p} = 4\ \text{L} \times \frac{4\ \text{MPa}}{8\ \text{MPa}} = 2\ \text{L}
    \]

    Step 3: Volume of oil in the accumulator.

    \[
    V_0 - V = 4\ \text{L} - 2\ \text{L} = 2\ \text{L}
    \]

    Step 4: Empty bucket. The pressure at rest, 3 MPa, is below the precharge pressure of 4 MPa. No oil enters the accumulator, and the accumulator has no effect.

    With the ride control off, the bump raises the pressure to 15.2 MPa, almost twice the pressure at rest. With the ride control on and a full bucket, the accumulator contains 2 L of oil, and the gas has one half of its first volume.

The calculation uses gauge pressures, which changes the volumes by approximately 1%. The acceleration is an example value. These are the values of the animation, not the data of a specific loader.

## Back to the loader

The question was what the ride control changes in the circuit, and why a vessel with gas reduces the motion and the pressure.

Without ride control, the oil at the cap end of the lift cylinders is trapped and almost rigid. Each bump accelerates the load together with the loader, and the pressure rises to approximately twice the pressure at rest. The relief valve does not limit it.

The ride control valve connects the cap end to an accumulator and the rod end to the reservoir. The gas in the accumulator is a spring between the load and the loader. The load no longer follows each motion of the loader, so its acceleration is smaller, and the pressure changes less. In the animation, at 6 mph (10 km/h) with a full bucket, the highest pressure decreases from approximately 2,360 psi to 1,650 psi (from 15.6 MPa to 11.1 MPa), and the lowest pressure no longer reaches zero, so the load remains in the bucket.

The effect requires a correct precharge pressure. With a pressure at rest below the precharge pressure, the accumulator contains no oil and has no effect.

## Check your understanding

Check your understanding 1: The relief valve
{ .q-title }

The relief valve setting of a loader is 2,500 psi (17.5 MPa). During travel over a bump, the pressure at the cap end of the lift cylinders reaches 2,800 psi (19 MPa). Why does the relief valve not open?

??? question answer "Answer"
    The relief valve is connected to the pump line. In the center position, the DCV blocks the lines of the lift cylinders, so the relief valve is separated from the trapped oil and does not sense its pressure.

Check your understanding 2: The rod end
{ .q-title }

Why does the ride control valve connect the rod end of the lift cylinders to the reservoir?

??? question answer "Answer"
    The rods move in and out while the load moves on the gas spring, so the volume of the rod end changes. Oil must enter and leave the rod end freely. With a blocked rod end, its trapped oil would prevent the motion, and the accumulator would have no effect.

Check your understanding 3: An empty bucket
{ .q-title }

The ride control of a loader is effective with a full bucket and has no effect with an empty bucket. The system has no fault. Explain.

??? question answer "Answer"
    With the empty bucket, the pressure at rest at the cap end is below the precharge pressure of the accumulator. The gas fills the whole vessel, no oil enters, and the oil in the cylinders is as rigid as without an accumulator.

Check your understanding 4: After the engine is stopped
{ .q-title }

A mechanic stops the engine of a loader with ride control and at once loosens a fitting at the accumulator line. State the hazard.

??? question answer "Answer"
    The accumulator contains oil at pressure after the engine is stopped. The gas pushes this oil out through the loosened fitting as a jet, which can penetrate the skin. The arms are lowered, and the accumulator is discharged as the manual describes, before a fitting is loosened.

## What to remember

- With the DCV in its center position, the oil in the lift cylinders is trapped and almost rigid. The load follows each motion of the loader.
- The pressure with trapped oil is \( p = p_\text{rest} \times (1 + a / g) \). A bump can double it, and the relief valve of the system does not limit it.
- An accumulator is a pressure vessel in which a gas, usually nitrogen, acts as a spring on the oil.
- The ride control valve connects the cap end of the lift cylinders to the accumulator and the rod end to the reservoir.
- The gas spring reduces the acceleration of the load, the pressure peaks and the pitching of the loader.
- The precharge pressure is the gas pressure without oil. Oil enters the accumulator only above this pressure.
- At rest, \( p_0 \times V_0 = p \times V \) gives the gas volume, and \( V_0 - V \) is the volume of oil.
- An accumulator stores energy after the engine is stopped. It is discharged before any work, and it is charged only with nitrogen.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Why does the bucket follow each motion of a loader without ride control?**

- The pump holds the bucket
- The oil in the lift cylinders is trapped and almost incompressible
- The relief valve is closed

The DCV blocks both lines, and trapped oil is a nearly rigid connection.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The pressure at rest is 1,000 psi (7 MPa). The load accelerates upward at 1 g with trapped oil. What is the pressure?**

- 1,000 psi (7 MPa)
- 1,500 psi (10.5 MPa)
- 2,000 psi (14 MPa)

The pressure is the pressure at rest multiplied by 1 + a/g, which is 2.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. What acts as the spring in an accumulator?**

- The gas
- The oil
- The steel vessel

A gas is compressible. The oil only transmits the force.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. To which components does the ride control valve connect the two ends of the lift cylinders?**

- Both ends to the accumulator
- The cap end to the accumulator and the rod end to the reservoir
- The cap end to the reservoir and the rod end to the pump

The cap end carries the load and rests on the gas spring. The rod end exchanges oil freely with the reservoir.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The pressure of the system is below the precharge pressure of an accumulator. How much oil does the accumulator contain?**

- It is full of oil
- It is half full of oil
- None

Oil enters only when its pressure is above the precharge pressure.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. Which gas is used to charge an accumulator?**

- Dry nitrogen
- Compressed air
- Oxygen

Oxygen or air in contact with oil at pressure can explode.
{: .why }
</div>

## Practice questions

Practice 1: The pressure at a bump
{ .q-title }

=== "US customary"

    The pressure at rest in the lift cylinders is 900 psi. Calculate the pressure with trapped oil for an upward acceleration of 0.6 g and for a downward acceleration of 0.5 g.

    ??? question answer "Answer"
        Upward: \( 900 \times (1 + 0.6) = 1{,}440 \) psi. Downward: \( 900 \times (1 - 0.5) = 450 \) psi.

=== "SI (metric)"

    The pressure at rest in the lift cylinders is 6 MPa. Calculate the pressure with trapped oil for an upward acceleration of 0.6 g and for a downward acceleration of 0.5 g.

    ??? question answer "Answer"
        Upward: \( 6 \times (1 + 0.6) = 9.6 \) MPa. Downward: \( 6 \times (1 - 0.5) = 3 \) MPa.

Practice 2: The oil in the accumulator
{ .q-title }

=== "US customary"

    An accumulator has a gas volume of 150 in³ and a precharge pressure of 500 psi. It is connected to a pressure of 800 psi. Calculate the gas volume and the volume of oil, with gauge pressures.

    ??? question answer "Answer"
        \( V = 150 \times 500 / 800 = 93.8 \) in³. The volume of oil is \( 150 - 93.8 = 56.2 \) in³.

=== "SI (metric)"

    An accumulator has a gas volume of 2.5 L and a precharge pressure of 3.5 MPa. It is connected to a pressure of 5.6 MPa. Calculate the gas volume and the volume of oil, with gauge pressures.

    ??? question answer "Answer"
        \( V = 2.5 \times 3.5 / 5.6 = 1.56 \) L. The volume of oil is \( 2.5 - 1.56 = 0.94 \) L.

Practice 3: Effective or not
{ .q-title }

An accumulator has a precharge pressure of 600 psi (4 MPa). State for each pressure at rest whether the ride control is effective: (a) 450 psi (3 MPa), (b) 825 psi (5.5 MPa), (c) 1,200 psi (8 MPa).

??? question answer "Answer"
    (a) Not effective: the pressure is below the precharge pressure. (b) Effective. (c) Effective.

Practice 4: Use the animation
{ .q-title }

With a full bucket at the start value of the speed, record the highest pressure, the lowest pressure and the vertical motion of the bucket with the ride control off and on. State the reduction of the highest pressure in percent.

??? question answer "Answer"
    In US customary units: off approximately 2,360 psi, 0 psi and 3.4 in; on approximately 1,650 psi, 480 psi and 2.2 in. The highest pressure is lower by approximately 30%. In SI units: off approximately 15.6 MPa, 0 MPa and 85 mm; on approximately 11.1 MPa, 3.1 MPa and 56 mm, lower by approximately 29%.

Practice 5: A harsh ride
{ .q-title }

The ride control of an older loader has become less effective with a full bucket, although the valve operates. Name the probable cause, and explain it.

??? question answer "Answer"
    The accumulator has lost a part of its precharge. With a low precharge pressure, the accumulator is almost full of oil at rest. The remaining volume of gas is small, so the spring is stiff, and the pressure rises steeply for a small motion of the rods.

Practice 6: Ride control during loading
{ .q-title }

Why is the ride control switched off while the loader fills its bucket from a pile?

??? question answer "Answer"
    With the ride control on, the arms rest on a gas spring, and the rod end is open to the reservoir. The bucket then yields under the force of the pile and does not follow the lever exactly. Digging and precise placement require the rigid connection of trapped oil.

## Challenge problem

A loader without ride control carries pallets of fragile goods across a rough yard. The owner asks whether a reduction of the relief valve setting would protect the load and the machine from the pressure peaks during travel. Answer the owner, and propose a solution. State one condition that the solution requires for a light pallet.

??? question "What a good answer includes"
    - A lower relief valve setting has no effect on the peaks. During travel, the DCV blocks the lines of the lift cylinders, and the relief valve is on the pump side of the DCV. It would only reduce the lifting capacity.
    - The peaks result from the acceleration of the load with trapped, almost rigid oil: the pressure is the pressure at rest multiplied by 1 + a/g.
    - The solution is a ride control: a valve that connects the cap end to an accumulator and the rod end to the reservoir during travel. A lower travel speed also reduces the peaks.
    - The condition: the pressure at rest with the light pallet must be above the precharge pressure of the accumulator. Otherwise, the accumulator contains no oil and has no effect.
    - A statement on safety: the accumulator stores energy and is discharged before any work on the circuit.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[DCV]: directional control valve
