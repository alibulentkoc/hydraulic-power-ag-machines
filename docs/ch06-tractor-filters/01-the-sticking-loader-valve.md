# Lesson 6.1 The Loader Valve That Sticks: Contamination

<p class="lesson-path">Chapter 6. The Tractor Hydraulic System: Filters | Lesson 6.1 of 2</p>

A hose to a lift cylinder of a tractor loader bursts in the field. The operator removes it, has a new hose made, and installs it one hour later. During that hour the open fittings on the tractor have no caps, and the new hose lies on the ground beside the wheel. The loader works normally again. A few days later the loader continues to rise for a moment after the operator releases the lever, and a raised bucket drifts down slowly. The oil on the dipstick looks clean, and the tractor has a filter.

The question for this lesson: what has entered the oil, how does it make a valve stick and a load drift, and why did the filter not prevent it?

After this lesson, you will be able to:

- Name the four kinds of contamination and the sources of particles.
- Compare the size of harmful particles with the clearances in pumps and valves.
- Explain how particles make a valve spool stick and how they increase internal leakage.
- Read an ISO 4406 cleanliness code and compare it with a target.
- Trace the path of a particle through a circuit, from its point of entry to the filter.
- Describe the working practice that keeps particles out during a repair.

The lesson builds on earlier lessons: the oil lubricates, seals and carries particles away (Lesson 2.1); the DCV has three positions and holds the cylinder in its center position (Lesson 4.1); a loaded cylinder drifts when oil leaks from it (Lesson 3.3); and the moving parts of a pump have small clearances through which oil leaks (Lesson 5.5).

## Operate the loader after the repair

The animation shows the loader two times: as a drawing at the left, and as a circuit diagram at the right. The two drawings move together. The replaced hose is marked in the circuit diagram.

<iframe class="interactive" src="interactive/sticking-valve.html" title="A loader valve that sticks: a lever with Raise, Hold and Lower, buttons for capped or open hose ends during the repair, sliders for the hours of work since the repair and for the load in the bucket, a drawing of the tractor loader, a circuit diagram with the replaced hose marked, labels that state when the spool sticks and when the loader drifts, and a table that states the cleanliness code of the oil, the time for which the spool sticks and the drift speed"></iframe>

[Open the animation in a new tab](interactive/sticking-valve.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With **Open, on the ground** selected and 0 hours of work, raise the loader to half of its height and select **Hold**. Observe the loader and the DCV symbol.
3. Set 30 hours of work. Raise the loader and select **Hold**. Observe the label at the DCV, and compare the position of the lever with the position of the DCV symbol.
4. Leave the lever in **Hold** and read the drift speed. Increase the load in the bucket and read it again.
5. In the circuit diagram, follow the oil from the replaced hose when the loader is lowered. Find the first component that it enters, and find the filter.
6. Select **Capped** and repeat step 3.

## What contamination is

**Contamination** is any substance in the oil that does not belong there. There are four kinds.

- Particles: dust, sand, metal from wear, pieces of seals and hoses, paint and rust.
- Water: from condensation in the reservoir, from rain and from pressure washers.
- Air: bubbles in the oil (Lesson 2.3).
- Excessive heat, which changes the oil itself. Chapter 20 treats heat.

Manufacturers of hydraulic components report that contaminated oil is the cause of most failures of hydraulic systems. This lesson treats particles and water.

## The spool of the DCV

Lesson 4.1 presented the DCV as a symbol with three boxes. Inside most DCVs, the part that moves is a **spool**: a round steel bar with wide sections, called lands, and narrow sections between them. The spool slides in a bore of the valve body. In each position the lands block some ports, and the narrow sections connect others. Springs return the spool to its center position when the operator releases the lever. Chapter 9 covers the DCV in full.

The spool must slide freely, and it must also seal. Both requirements are met by a very small **clearance** between the lands and the bore. A thin film of oil fills this clearance. It lubricates the spool, and only a very small quantity of oil leaks through it.

## Particles that the eye cannot see

The unit for the size of a particle is the micrometer (µm). One micrometer is one thousandth of a millimeter, which is approximately 0.00004 in. The eye can see a particle of approximately 40 µm. The clearances in pumps and valves are much smaller.

<figure markdown>
![Circles drawn to the same scale: a human hair of 70 micrometers, the smallest visible particle of 40 micrometers, and particles of 14, 6 and 4 micrometers. At the right, a clearance of 10 micrometers between two metal parts. A particle of 14 micrometers cannot enter, but smaller particles enter the clearance.](assets/particle-sizes.svg)
<figcaption>Figure 6.1-1. Particles and a clearance, drawn to the same scale. The particles that cause the damage are too small to see.</figcaption>
</figure>

<p class="table-caption">Table 6.1-1. Clearances in hydraulic components. Typical values.</p>

| Component | Clearance |
| --- | --- |
| Gear pump, gear to side plate | 0.5 to 5 µm |
| Vane pump, vane tip to cam ring | 0.5 to 1 µm |
| Piston pump, piston to bore | 5 to 40 µm |
| DCV, spool to bore | 1 to 25 µm |
| For comparison: a human hair | Approximately 70 µm |
| For comparison: the smallest visible particle | Approximately 40 µm |

Oil that looks clean can therefore carry millions of particles. The oil on the dipstick of the loader tractor gives no information about them.

## How particles damage a valve

Particles damage the DCV in two ways, and the loader shows both.

Particles that are smaller than the clearance enter it with the leakage oil and collect there. This is **silting**. The friction between the spool and the bore increases, and the centering springs need more time to return the spool. The spool sticks. In the animation, the lever is in Hold, and the DCV symbol still shows the Raise position for a moment. On a real machine a spool can also stick completely, and the loader then moves until the operator forces the lever or stops the engine.

Particles that are approximately as large as the clearance are the most harmful. They are pressed between the two surfaces and scratch both. This is **abrasive wear**. The clearance increases, and more oil leaks through it. In the Hold position, the load pressurizes the oil in the cap ends of the lift cylinders, and this oil now leaks past the lands of the spool to the reservoir. The loader drifts. The drift speed is the leakage flow rate divided by the cross-sectional area of the cylinders, as for the bottle jack in Lesson 3.3, and it increases with the load.

Wear also produces new particles. Each scratch removes metal, the metal particles circulate with the oil, and they scratch other surfaces. The clearances increase, the leakage increases, and the wear accelerates. A pump that fails sends its particles to every valve and every cylinder of the circuit.

!!! warning "Safety: a valve that sticks is a hazard"
    A loader that continues to move after the lever is released can strike a person, a vehicle or a building. Stop work when a valve does not return, lower the loader to the ground, and have the system repaired and cleaned. Do not work or stand under a raised loader that drifts.

## Where the particles come from

Particles have three origins.

- Built-in particles remain from manufacture and from repairs: weld scale, sand, metal chips, thread sealant, and rubber and wire from a hose that was cut to length.
- Particles enter from outside: through quick couplers, through the breather cap of the reservoir, on cylinder rods as they retract, through the filler opening and with new oil.
- Particles are produced inside: by the wear of pumps, valves, cylinders and hoses.

New oil is not clean oil. Oil from a drum often contains more particles than a modern system permits, so it is added through a filter.

The field repair added particles of the first two origins at one time. The saw that cut the new hose left rubber and wire particles inside it. Soil entered the open ends of the hose on the ground, and dust settled in the open fittings on the tractor for an hour.

## Follow one quantity of oil from the refinery to the machine

The page [Contamination control](interactive/contamination.html){target="_blank" rel="noopener"} is an animation in nine parts. It follows one quantity of oil from the refinery into a machine, and the ISO 4406 code at the right changes as particles enter and as filters remove them. The section after the next explains this code. The buttons under the drawing select a part.

1. Select **New oil**. Count the transfers between the refinery and the reservoir of the machine, and read the code after each transfer.
2. Select **New parts**. Name the particles that six new components bring into a system.
3. Select **Running**. Name the three ways in which a system in operation receives new particles.
4. Select **Damage**. Compare the three cases of a particle and a clearance in the drawing with the description in this lesson.
5. Read the table under the animation. For each of the four sources, state one measure that controls it.

## Why the filter did not prevent it

The path of the oil gives the answer. You followed it in step 5. The replaced hose connects the DCV with the lift cylinders. When the loader is lowered for the first time after the repair, the oil in this hose flows to the DCV and passes the spool. Only then does it reach the return filter and the reservoir. The particles reach the valve before they reach the filter.

A filter protects the components that are after it in the direction of flow. Particles that enter the circuit at another place pass through other components first. A filter also does not hold every particle on the first pass. Lesson 6.2 treats the locations and the ratings of filters. The conclusion for the repair is that a filter cannot replace clean work.

## The ISO 4406 cleanliness code

A laboratory or a portable particle counter counts the particles in 1 mL of oil. The standard **ISO 4406** reports the result as three numbers, for example 18/16/13.

- The first number represents the particles of 4 µm and larger.
- The second number represents the particles of 6 µm and larger.
- The third number represents the particles of 14 µm and larger.

Each number is a code for a range of counts. An increase of one code number corresponds to approximately twice as many particles.

<p class="table-caption">Table 6.1-2. A part of the ISO 4406 code table.</p>

| Code number | Particles in 1 mL: more than | Up to and including |
| --- | --- | --- |
| 13 | 40 | 80 |
| 14 | 80 | 160 |
| 15 | 160 | 320 |
| 16 | 320 | 640 |
| 17 | 640 | 1,300 |
| 18 | 1,300 | 2,500 |
| 19 | 2,500 | 5,000 |
| 20 | 5,000 | 10,000 |
| 21 | 10,000 | 20,000 |
| 22 | 20,000 | 40,000 |
| 23 | 40,000 | 80,000 |

Oil at 18/16/13 contains up to 2,500 particles of 4 µm and larger, up to 640 particles of 6 µm and larger, and up to 80 particles of 14 µm and larger in each milliliter. A lower code represents cleaner oil.

<p class="table-caption">Table 6.1-3. Cleanliness targets. Typical values. The manufacturer of the machine or of the component states the required value.</p>

| System | Typical target |
| --- | --- |
| Gear pumps, cylinders and manually operated DCVs | 19/17/14 |
| Piston pumps, hydraulic motors and proportional valves | 18/16/13 |
| Servo valves | 16/14/11 |
| For comparison: new oil from a drum | Often 21/19/16, or more particles |

In the animation, select **Monitoring**. It shows where an oil sample is taken, how a particle counter counts the particles, and how the counts become the code. A sample is taken from a line with flow while the system operates, and a code that rises from one sample to the next is an early sign of wear.

## Water in the oil

Oil that contains free water looks milky or cloudy. Water enters by condensation in a reservoir that is partly empty, with rain through a damaged breather cap or filler cap, and from a pressure washer that is directed at seals and breather caps.

Water reduces the lubrication, causes rust, consumes additives and can freeze in a line. Standard filter elements do not remove it. If the oil is milky, the point of entry is found and repaired, and the oil and the filter elements are changed.

## Clean work during a repair

The procedure for a hose replacement keeps the three origins of particles in mind.

1. Lower the loader to the ground, stop the engine and release the pressure, as Lesson 1.2 describes.
2. Clean the fittings and the area around them before the hose is loosened.
3. Close each open port and each open line with a clean cap or plug at once.
4. Have the inside of the new hose cleaned after it is cut and assembled. Hose shops use a foam projectile or a flush for this purpose. Keep both ends capped until the moment of installation.
5. Do not lay a hose or a fitting on the ground.
6. Wipe both halves of a quick coupler before they are connected, and use the dust caps.
7. Add oil through a filter, or from a clean container that was closed.

After a pump failure, clean work is not sufficient. The particles of the failed pump are in the whole circuit, so the system is flushed and all filter elements are changed before the new pump runs.

## Worked example: an oil report after the repair

The owner sends an oil sample of the loader tractor to a laboratory.

Given: the particle counter reports, for 1 mL of oil, 31,000 particles of 4 µm and larger, 7,200 particles of 6 µm and larger and 900 particles of 14 µm and larger. The target of the manufacturer is 19/17/14.

Find: (a) the ISO 4406 code of the oil, (b) the comparison with the target, and (c) the number of particles of 4 µm and larger in the oil of the system.

Step 1: Code numbers from Table 6.1-2. The count of 31,000 is more than 20,000 and not more than 40,000, so the first number is 22. The count of 7,200 is more than 5,000 and not more than 10,000, so the second number is 20. The count of 900 is more than 640 and not more than 1,300, so the third number is 17.

Step 2: Comparison. The oil is at 22/20/17, and the target is 19/17/14. Each number is three code numbers above the target. Each code number is a factor of approximately 2, so the oil contains approximately \( 2 \times 2 \times 2 = 8 \) times as many particles as the target permits.

Step 3: Number of particles in the system.

=== "US customary"

    The system holds 16 gal of oil. One gallon is 3,785 mL.

    \[
    16\ \text{gal} \times 3{,}785\ \frac{\text{mL}}{\text{gal}} = 60{,}560\ \text{mL} \qquad 60{,}560\ \text{mL} \times 31{,}000\ \frac{1}{\text{mL}} = 1.9 \times 10^9
    \]

=== "SI (metric)"

    The system holds 60 L of oil, which is 60,000 mL.

    \[
    60{,}000\ \text{mL} \times 31{,}000\ \frac{1}{\text{mL}} = 1.9 \times 10^9
    \]

The oil of the system carries approximately 1.9 billion particles of 4 µm and larger, and none of them is visible. The oil and the filter elements must be changed, and the cause must be removed, or the wear continues.

## Back to the loader valve

The question was what has entered the oil, how it makes a valve stick and a load drift, and why the filter did not prevent it.

Particles entered the oil: rubber and wire from the cut hose, soil from the ground and dust from the air. Most of them are smaller than 40 µm, so the oil looks clean. The smallest particles collected in the clearance between the spool of the DCV and its bore, the friction increased, and the springs returned the spool late. The loader continued to rise. Particles of the size of the clearance scratched the spool and the bore, the clearance increased, and oil from the cap ends of the lift cylinders leaked through it. The loader drifted. The filter did not prevent the damage, because the oil from the replaced hose passed through the DCV before it reached the filter.

The repair of this machine now includes an oil change, new filter elements and probably a new DCV. Two caps and a clean hose would have prevented all of it.

## Check your understanding

Check your understanding 1: Oil that looks clean
{ .q-title }

A sample of oil in a glass jar is clear and bright. Can you conclude that it is clean enough for a piston pump?

??? question answer "Answer"
    No. The eye sees particles of approximately 40 µm and larger. The particles that wear a pump are of the size of its clearances, which is a few micrometers. Only a particle count shows them.

Check your understanding 2: Stick or drift
{ .q-title }

State which effect of particles causes (a) a spool that returns late and (b) a loader that drifts.

??? question answer "Answer"
    (a) Silting: fine particles collect in the clearance and increase the friction. (b) Abrasive wear: particles of the size of the clearance scratch the surfaces, the clearance increases, and oil leaks from the cylinders through it.

Check your understanding 3: Code numbers
{ .q-title }

Oil A is at 17/15/12, and oil B is at 20/18/15. Approximately how many times as many particles does oil B contain?

??? question answer "Answer"
    Approximately 8 times. Each number of oil B is three code numbers higher, and each code number is a factor of approximately 2.

## What to remember

- Contamination is particles, water, air and excessive heat. It is the cause of most failures of hydraulic systems.
- The eye sees particles of approximately 40 µm and larger. The clearances in pumps and valves are a few micrometers.
- Fine particles collect in a clearance and make a spool stick. Particles of the size of the clearance scratch the surfaces, and the larger clearance leaks.
- Wear produces particles, and particles produce wear.
- The ISO 4406 code states three numbers, for particles of 4 µm, 6 µm and 14 µm and larger in 1 mL. One code number more is approximately twice as many particles.
- A filter protects the components that are after it in the direction of flow. It does not replace clean work.
- New oil is not clean oil. Caps, plugs, clean hoses and clean couplers are the least expensive protection.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which particles are the most harmful to the spool of a DCV?**

- Particles that are large enough to see
- Particles that are approximately as large as the clearance
- Particles that are much larger than the clearance

Particles of the size of the clearance are pressed between the two surfaces and scratch both.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. An oil is at 20/18/15. What does the first number represent?**

- The viscosity grade of the oil
- The particles of 20 µm and larger
- A code for the count of particles of 4 µm and larger in 1 mL

The three numbers are codes for the counts of particles of 4 µm, 6 µm and 14 µm and larger.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The oil of a system changes from 18/16/13 to 19/17/14. What has happened?**

- It contains approximately twice as many particles
- It contains approximately one half as many particles
- It contains one particle more in each milliliter

One code number more corresponds to approximately twice as many particles.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A new hose between the DCV and a cylinder contains particles. Which component do they reach first when the cylinder retracts?**

- The return filter
- The DCV
- The reservoir

The oil from the hose passes through the DCV before it reaches the return filter.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The oil in a reservoir looks milky. What does it contain?**

- Metal particles
- Too much additive
- Water

Free water makes the oil milky or cloudy. Standard filter elements do not remove it.
{: .why }
</div>

## Practice questions

Practice 1: Read a particle count
{ .q-title }

A particle counter reports 4,100 particles of 4 µm and larger, 1,000 particles of 6 µm and larger and 130 particles of 14 µm and larger in 1 mL. State the ISO 4406 code.

??? question answer "Answer"
    19/17/14. The count of 4,100 is in the range of code 19, the count of 1,000 is in the range of code 17, and the count of 130 is in the range of code 14.

Practice 2: Compare with a target
{ .q-title }

The oil of a machine with a piston pump is at 21/19/15. The target is 18/16/13. (a) By how many code numbers does the first number exceed the target? (b) Approximately how many times as many particles of 4 µm and larger does the oil contain?

??? question answer "Answer"
    (a) Three code numbers. (b) Approximately \( 2 \times 2 \times 2 = 8 \) times.

Practice 3: The number of particles
{ .q-title }

=== "US customary"

    A system holds 25 gal of oil at the upper limit of code 18 for particles of 4 µm and larger. Calculate the number of these particles in the system. One gallon is 3,785 mL.

    ??? question answer "Answer"
        \( 25 \times 3{,}785 = 94{,}625 \) mL. \( 94{,}625 \times 2{,}500 = 2.4 \times 10^8 \), which is approximately 240 million particles.

=== "SI (metric)"

    A system holds 100 L of oil at the upper limit of code 18 for particles of 4 µm and larger. Calculate the number of these particles in the system.

    ??? question answer "Answer"
        \( 100{,}000\ \text{mL} \times 2{,}500 = 2.5 \times 10^8 \), which is 250 million particles.

Practice 4: The path of a particle
{ .q-title }

A particle enters the system through the breather cap of the reservoir. The circuit has a suction strainer and a return filter. Name the components that the particle passes before it reaches the return filter for the first time, if it is too small for the strainer.

??? question answer "Answer"
    The suction line and the strainer, the pump, the pressure line, the DCV, and then the cylinder or the return line, according to the position of the DCV. The particle passes through the pump and the DCV before the return filter can hold it.

Practice 5: After a pump failure
{ .q-title }

A mechanic replaces a failed gear pump and starts the machine. The new pump fails after 50 hours. Explain the probable cause.

??? question answer "Answer"
    The failed pump sent its metal particles into the whole circuit. They remained in the lines, the valves, the cylinders and the reservoir, and they returned to the new pump. The system must be flushed and all filter elements changed before a new pump runs.

## Challenge problem

A contractor owns three tractors and eight implements with hydraulic cylinders. The implements are exchanged between the tractors every week. The oil of one tractor is at 22/20/17, and the oil of the other two is at 19/17/14. (a) Explain how the oil of the two clean tractors can become contaminated although their own filters are in good condition. (b) Propose a working procedure for the couplers and the implements. (c) The contractor proposes to save money by changing filter elements at twice the interval of the manufacturer. State your judgment, with one reason from this lesson.

??? question "What a good answer includes"
    - (a) Each implement carries the oil of the last tractor in its cylinders and hoses. When it is connected to another tractor, this oil returns to that tractor with its particles. Dust on the couplers enters at each connection.
    - (b) Wipe both halves of each coupler, use the dust caps, store the hose ends off the ground, and clean the oil of the contaminated tractor and of the implements that it used before they are connected to the other tractors.
    - (c) The proposal is not acceptable. Wear produces particles and particles produce wear, so the cost of the particles that a filter element no longer holds is paid in pumps and valves. An element that is full of particles can also let the oil pass without filtration, which Lesson 6.2 explains.


*[DCV]: directional control valve
*[µm]: micrometers
