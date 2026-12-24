# Lesson 10.3 Buckling of the Rod

<p class="lesson-path">Chapter 10. The Front-End Loader: Cylinders | Lesson 10.3 of 4</p>

A front-end loader has a second pair of cylinders, the bucket cylinders, which tip the bucket. An operator levels a gravel yard. The bucket is tipped completely forward, so the bucket cylinders are at full extension, and the tractor drives forward with the lever in Hold. The edge of the bucket strikes a buried stone. The rod of one bucket cylinder bends sideways, and the cylinder is destroyed. The gauge at the pump did not exceed the relief valve setting at any time.

The question for this lesson: why does a rod bend sideways at a force that the steel can carry, and how is a cylinder checked against this failure?

After this lesson, you will be able to:

- Explain what buckling is, and why it occurs only when a cylinder pushes.
- Name the four quantities that determine the buckling load of a rod.
- Calculate the buckling load and the allowable load of a rod.
- Compare the allowable load with the largest force of the cylinder.
- State four measures that reduce the risk of buckling, and explain the function of a stop tube.

The lesson builds on earlier lessons: the largest force of a cylinder is the relief valve setting multiplied by the cap-end area (Lesson 10.2); the bore, the rod diameter, the stroke and the mounts of a cylinder, and the damage that a side load causes (Lesson 10.1); and a DCV in its center position blocks the ports of a cylinder and traps the oil (Lesson 9.2).

A simple test shows the effect. A plastic ruler stands on a table, and a hand pushes down on its upper end. A small force has no visible effect. At a certain force, the ruler suddenly bows to the side. A short piece of the same ruler carries a much larger force.

## Test the rod

The animation shows a cylinder at full extension between its two mounts. Three bars compare the load on the rod with the buckling load and the allowable load.

<iframe class="interactive" src="interactive/buckling.html" title="Buckling of a rod: sliders for the rod diameter, the extended length and the push load, a selection of the mounting, a drawing of the cylinder that bends when the load is too large, three bars that compare the loads, and a table that states the buckling load and the allowable load"></iframe>

[Open the animation in a new tab](interactive/buckling.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Read the buckling load and the allowable load for the starting values.
3. Increase the load until the message changes. Then increase it until the rod buckles.
4. Return the load to a safe value. Double the length, and read the buckling load.
5. Return the length to its starting value. Increase the rod diameter by one step, and read the buckling load.
6. Select **Barrel fixed, rod end free**. Compare the buckling load with the value for a pin at both ends.

## What buckling is

A rod under tension stays straight. A rod under compression can fail in two ways.

- A **short, thick** rod yields: the steel is compressed beyond its yield strength. This requires a very large force.
- A **long, thin** rod bends sideways at a much smaller force. This is **buckling**.

Buckling is sudden. Below the buckling load, the rod stays straight. At the buckling load, it bows to the side. A bent rod carries less than a straight rod, so it folds. A bent rod cannot be used again, and it usually destroys the head and the seals as well.

The buckling of a long rod does not depend on the strength of the steel. It depends on the stiffness of the material and on the dimensions of the rod.

The rod is loaded as a column only when the cylinder **pushes**. The risk is greatest at full extension, because the column is then longest.

## The buckling load

The **buckling load** is the compressive force at which a straight column bows to the side. The Euler equation gives it.

\[
F_{b} = \frac{\pi^2 \times E \times I}{(K \times L)^2}
\]

- \( E \) is the **modulus of elasticity**, the stiffness of the material. For steel it is approximately 30,000,000 psi (200,000 MPa), and it is almost the same for all steels.
- \( I \) is the **area moment of inertia**, which describes how the cross section resists bending. For a solid round rod of diameter \( d \):

\[
I = \frac{\pi \times d^4}{64}
\]

- \( L \) is the length of the column: the distance between the two mounts at full extension.
- \( K \) is the **mounting factor**, which describes how the mounts hold the two ends. The product \( K \times L \) is the effective length.

<p class="table-caption">Table 10.3-1. The effect of each change on the buckling load.</p>

| Change | Buckling load |
| --- | --- |
| Twice the rod diameter | 16 times as large, because of \( d^4 \) |
| A rod diameter that is 25% larger | 2.4 times as large |
| Twice the length | One quarter, because of \( L^2 \) |
| A steel of higher strength | Almost no change |
| A mounting that holds the ends more firmly | Larger |

The rod diameter has the strongest effect by far.

## The mounting factor

<figure markdown>
![Four columns under a compressive load, each with its bent shape as a dashed line. A pin at both ends: K is 1.0. One end fixed and the other free: K is 2.0. One end fixed and the other pinned: K is 0.7. Both ends fixed: K is 0.5.](assets/buckling-ends.svg)
<figcaption>Figure 10.3-1. Four ways to hold the ends of a column, and the mounting factor of each.</figcaption>
</figure>

<p class="table-caption">Table 10.3-2. Mounting factors.</p>

| How the ends are held | \( K \) | Example |
| --- | --- | --- |
| A pin at both ends | 1.0 | Most cylinders on agricultural machines |
| One end fixed, the other end free to move sideways | 2.0 | A cylinder that is bolted at its base and pushes a load without a guide |
| One end fixed, the other end pinned and guided | 0.7 | A cylinder with a flange mount that pushes a guided part |
| Both ends fixed and guided | 0.5 | A cylinder that is bolted at its base and pushes a part in rigid guides |

A larger \( K \) gives a smaller buckling load. With a free end, \( K \) = 2.0, and the buckling load is one quarter of the value for a pin at both ends.

## The allowable load

A rod is not loaded near its buckling load. A real cylinder is not a perfect column: the load is not exactly on the center line, the pins have friction, and shock loads occur. The buckling load is therefore divided by a **safety factor**.

\[
F_{allow} = \frac{F_{b}}{\text{safety factor}}
\]

This book uses a safety factor of 3. Manufacturers of cylinders use values of approximately 2.5 to 4, and they publish charts of the allowable push load against the length for each rod diameter. For a real machine, the chart of the manufacturer is used.

A cylinder therefore has two separate limits when it pushes: the force that the pressure produces, and the allowable load of the rod. A long cylinder with a thin rod can produce more force than its own rod can carry.

## A short, thick rod

The Euler equation is correct only for a column that is long in relation to its diameter. For a short, thick rod, it gives a buckling load above the load at which the steel yields, which is not possible. A second equation, the Johnson equation, is then used. It also contains the yield strength of the steel. The animation changes to this equation when it applies, and the message states it. The rods at risk on agricultural machines are long and thin, and the Euler equation applies to them.

## Measures against buckling

- A larger rod: most cylinders are available with two or three rod diameters for the same bore.
- A shorter column: a mount is moved, or a mounting is selected that reduces the distance between the mounts.
- No side load: worn pins, mounts that are not in line and forces from the side reduce the load at which the rod bends.
- A stop tube for a long stroke: the next section describes it.

A larger rod has one more effect: the rod-end area is smaller, so the cylinder retracts faster and pulls with less force (Lesson 10.2).

## The stop tube

At full extension, the piston of a long cylinder is next to the head. The piston and the bearing of the rod in the head are the two supports of the rod, and they are then close together. A side load, or the weight of a long horizontal rod, tilts the piston and bends the rod. The bearing and the seals wear at one side, and the rod buckles at a smaller load.

A **stop tube** is a spacer on the rod between the piston and the head. The piston stops earlier, so the distance between the two supports at full extension is larger. The stroke is shorter by the length of the stop tube. A cylinder with a barrel for a stroke of 40 in (1,000 mm) and a stop tube of 4 in (100 mm) has a stroke of 36 in (900 mm). For the original stroke, a longer barrel is required.

Stop tubes are used on cylinders with a long stroke, mainly when they are horizontal or carry a side load. The [stop tube page of the hydraulic cylinders site](https://alibulentkoc.github.io/hydraulic-cylinders/index.html#stop-tube){target="_blank" rel="noopener"} shows the same cylinder with and without a stop tube. Select "Fit a stop tube", and compare the distance between the piston and the head at full extension.

## Worked example: a bucket cylinder

A bucket cylinder has a pin at each end, so \( K \) = 1.0. The safety factor is 3.

=== "US customary"

    Given: a bore of 2.5 in and a rod diameter of 1.25 in. The distance between the pins at full extension is 42 in. The relief valve setting is 2,500 psi. For steel, \( E \) = 30,000,000 psi.

    Find: (a) the buckling load, (b) the allowable load, (c) whether the rod is safe at the largest force of the cylinder, and (d) the same for a rod diameter of 1.5 in.

    Step 1: Area moment of inertia of the rod.

    \[
    I = \frac{\pi \times d^4}{64} = \frac{\pi \times (1.25\ \text{in})^4}{64} = 0.1198\ \text{in}^4
    \]

    Step 2: Buckling load.

    \[
    F_{b} = \frac{\pi^2 \times E \times I}{(K \times L)^2} = \frac{\pi^2 \times 30{,}000{,}000\ \text{lb/in}^2 \times 0.1198\ \text{in}^4}{(1.0 \times 42\ \text{in})^2} = 20{,}110\ \text{lb}
    \]

    Step 3: Allowable load.

    \[
    F_{allow} = \frac{20{,}110\ \text{lb}}{3} = 6{,}700\ \text{lb}
    \]

    Step 4: Largest force of the cylinder. The cap-end area is 4.91 in².

    \[
    F = p \times A = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.91\ \text{in}^2 = 12{,}270\ \text{lb}
    \]

    The cylinder produces 12,270 lb, and the rod is allowed to carry 6,700 lb. The rod is not safe.

    Step 5: A rod diameter of 1.5 in.

    \[
    I = \frac{\pi \times (1.5\ \text{in})^4}{64} = 0.2485\ \text{in}^4 \qquad F_{b} = \frac{\pi^2 \times 30{,}000{,}000\ \text{lb/in}^2 \times 0.2485\ \text{in}^4}{(42\ \text{in})^2} = 41{,}710\ \text{lb}
    \]

    \[
    F_{allow} = \frac{41{,}710\ \text{lb}}{3} = 13{,}900\ \text{lb}
    \]

    This is above 12,270 lb, so the rod of 1.5 in is safe. A rod that is 1/4 in larger carries approximately twice the load.

=== "SI (metric)"

    Given: a bore of 63 mm and a rod diameter of 30 mm. The distance between the pins at full extension is 1,100 mm. The relief valve setting is 17.5 MPa. For steel, \( E \) = 200,000 MPa, which is 200,000 N/mm².

    Find: (a) the buckling load, (b) the allowable load, (c) whether the rod is safe at the largest force of the cylinder, and (d) the same for a rod diameter of 40 mm.

    Step 1: Area moment of inertia of the rod.

    \[
    I = \frac{\pi \times d^4}{64} = \frac{\pi \times (30\ \text{mm})^4}{64} = 39{,}760\ \text{mm}^4
    \]

    Step 2: Buckling load.

    \[
    F_{b} = \frac{\pi^2 \times E \times I}{(K \times L)^2} = \frac{\pi^2 \times 200{,}000\ \text{N/mm}^2 \times 39{,}760\ \text{mm}^4}{(1.0 \times 1{,}100\ \text{mm})^2} = 64{,}860\ \text{N} = 64.9\ \text{kN}
    \]

    Step 3: Allowable load.

    \[
    F_{allow} = \frac{64.9\ \text{kN}}{3} = 21.6\ \text{kN}
    \]

    Step 4: Largest force of the cylinder. The cap-end area is 3,117 mm².

    \[
    F = p \times A = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 54{,}550\ \text{N} = 54.6\ \text{kN}
    \]

    The cylinder produces 54.6 kN, and the rod is allowed to carry 21.6 kN. The rod is not safe.

    Step 5: A rod diameter of 40 mm.

    \[
    I = \frac{\pi \times (40\ \text{mm})^4}{64} = 125{,}700\ \text{mm}^4 \qquad F_{b} = \frac{\pi^2 \times 200{,}000\ \text{N/mm}^2 \times 125{,}700\ \text{mm}^4}{(1{,}100\ \text{mm})^2} = 205{,}000\ \text{N} = 205\ \text{kN}
    \]

    \[
    F_{allow} = \frac{205\ \text{kN}}{3} = 68.3\ \text{kN}
    \]

    This is above 54.6 kN, so the rod of 40 mm is safe. A rod that is 10 mm larger carries approximately three times the load.

The calculation treats the cylinder as a solid steel column with the diameter of the rod over the whole distance between the pins. The barrel is stiffer than the rod, so the result is on the safe side. The load is assumed to act along the center line.

## Back to the loader

The question was why a rod bends sideways at a force that the steel can carry, and how a cylinder is checked against this failure.

A long rod under compression fails by buckling, and the buckling load depends on the stiffness of the steel, the rod diameter, the length and the mounting. It does not depend on the strength of the steel. The check has three steps: the buckling load, the allowable load with a safety factor, and the comparison with the largest force on the rod.

The bucket cylinders of the loader bent for two reasons. First, the bucket was tipped completely forward, so the cylinders were at full extension, and the column was at its longest. Second, the force did not come from the pump. The lever was in Hold, so the DCV blocked the ports and trapped the oil. The moving tractor pushed the bucket against the stone, and the stone pushed the rods against the trapped oil. The relief valve at the pump is not connected to a blocked cylinder, so the pressure in the cap ends rose above the relief valve setting, and the gauge at the pump did not show it. The force on the rods exceeded the buckling load. For this reason, some loader valves have a separate relief valve at the cylinder ports.

The manuals of loaders therefore state that the operator does not push or level material with the bucket tipped completely forward.

!!! warning "Safety and service"
    A bent rod is replaced, not straightened. The cause is then found: a rod that is too thin for its length, a worn or seized pin, a mount that is not in line, a relief valve setting that was raised, or a force from outside on a cylinder at full extension. The last stage of a telescopic cylinder is thin and far from its base. A dump trailer therefore stands on level, firm ground before the box is raised.

## Check your understanding

Check your understanding 1: Push or pull
{ .q-title }

The same cylinder pulls a load of 10,000 lb (45 kN) and later pushes the same load. In which case can the rod buckle?

??? question answer "Answer"
    Only when it pushes. Tension keeps the rod straight. Compression loads the rod as a column, and a column can bow to the side.

Check your understanding 2: A steel of higher strength
{ .q-title }

A rod has buckled. The owner orders a new rod of the same diameter in a steel of higher strength. Does this prevent the failure?

??? question answer "Answer"
    No. The buckling load of a long rod depends on the modulus of elasticity, which is almost the same for all steels, and on the diameter and the length. The yield strength is not in the Euler equation. A larger rod diameter increases the buckling load.

Check your understanding 3: Half the length
{ .q-title }

A cylinder is replaced by one with the same rod diameter and half the extended length. How does the buckling load change?

??? question answer "Answer"
    It is 4 times as large. The length is squared in the denominator of the equation.

Check your understanding 4: The gauge at the pump
{ .q-title }

In the opening case, the gauge at the pump did not exceed the relief valve setting. Explain why the rod buckled.

??? question answer "Answer"
    The lever was in Hold, so the oil in the bucket cylinders was trapped, and the pump was not connected to them. The force came from the moving tractor. The pressure in the cap ends rose above the relief valve setting, and the gauge at the pump did not measure it.

## What to remember

- Buckling is the sudden sideways bending of a long, thin rod under compression.
- It occurs only when the cylinder pushes, and the risk is greatest at full extension.
- The buckling load is \( \pi^2 \times E \times I / (K \times L)^2 \), with \( I = \pi \times d^4 / 64 \) for a solid round rod.
- Twice the rod diameter gives 16 times the buckling load. Twice the length gives one quarter.
- The mounting factor \( K \) is 1.0 for a pin at both ends.
- The allowable load is the buckling load divided by the safety factor. This book uses 3.
- The force that the pressure produces and the allowable load of the rod are separate limits. Both are checked.
- A force from outside on a cylinder with trapped oil is not limited by the relief valve at the pump.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. When can the rod of a cylinder buckle?**

- When the cylinder pulls
- When the cylinder pushes
- In both cases

Only compression loads the rod as a column.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The rod diameter doubles. How does the buckling load change?**

- It is 2 times as large
- It is 4 times as large
- It is 16 times as large

The area moment of inertia contains the diameter to the fourth power.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The extended length doubles. How does the buckling load change?**

- It decreases to one half
- It decreases to one quarter
- It does not change

The length is squared in the denominator.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What is the mounting factor K of a cylinder with a pin at each end?**

- 0.5
- 1.0
- 2.0

A pin at both ends is the usual case on agricultural machines.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. The buckling load of a rod is 30,000 lb (135 kN), and the safety factor is 3. What is the allowable load?**

- 10,000 lb (45 kN)
- 30,000 lb (135 kN)
- 90,000 lb (405 kN)

The allowable load is the buckling load divided by the safety factor.
{: .why }
</div>

## Practice questions

Practice 1: The buckling load
{ .q-title }

=== "US customary"

    A cylinder has a rod diameter of 1.25 in and a pin at each end. The distance between the pins at full extension is 40 in. Calculate (a) the buckling load and (b) the allowable load with a safety factor of 3.

    ??? question answer "Answer"
        \( I = 0.1198 \) in⁴. (a) \( F_{b} = \pi^2 \times 30{,}000{,}000 \times 0.1198 / 40^2 = 22{,}180 \) lb. (b) \( 22{,}180 / 3 = 7{,}390 \) lb.

=== "SI (metric)"

    A cylinder has a rod diameter of 30 mm and a pin at each end. The distance between the pins at full extension is 1,000 mm. Calculate (a) the buckling load and (b) the allowable load with a safety factor of 3.

    ??? question answer "Answer"
        \( I = 39{,}760 \) mm⁴. (a) \( F_{b} = \pi^2 \times 200{,}000 \times 39{,}760 / 1{,}000^2 = 78{,}500 \) N, which is 78.5 kN. (b) \( 78.5 / 3 = 26.2 \) kN.

Practice 2: A free end
{ .q-title }

=== "US customary"

    A cylinder has a rod diameter of 1.5 in and a length of 60 in at full extension. It is fixed at its base, and its rod end is free to move sideways. Calculate the buckling load, and compare it with the value for a pin at both ends.

    ??? question answer "Answer"
        \( K \) = 2.0, so the effective length is 120 in. \( F_{b} = \pi^2 \times 30{,}000{,}000 \times 0.2485 / 120^2 = 5{,}110 \) lb. With a pin at both ends it is 20,440 lb, which is 4 times as large.

=== "SI (metric)"

    A cylinder has a rod diameter of 40 mm and a length of 1,500 mm at full extension. It is fixed at its base, and its rod end is free to move sideways. Calculate the buckling load, and compare it with the value for a pin at both ends.

    ??? question answer "Answer"
        \( K \) = 2.0, so the effective length is 3,000 mm. \( F_{b} = \pi^2 \times 200{,}000 \times 125{,}700 / 3{,}000^2 = 27{,}600 \) N, which is 27.6 kN. With a pin at both ends it is 110.2 kN, which is 4 times as large.

Practice 3: A wing-fold cylinder
{ .q-title }

=== "US customary"

    The cylinder that unfolds the wing of a toolbar has a bore of 3 in, a rod diameter of 1.5 in and a pin at each end. The distance between the pins at full extension is 60 in, and the relief valve setting is 2,500 psi. State whether the rod is safe with a safety factor of 3.

    ??? question answer "Answer"
        Largest force: \( 2{,}500 \times 7.07 = 17{,}670 \) lb. Buckling load: 20,440 lb, so the allowable load is 6,810 lb. The rod is not safe. A wing that is blocked can buckle it.

=== "SI (metric)"

    The cylinder that unfolds the wing of a toolbar has a bore of 80 mm, a rod diameter of 40 mm and a pin at each end. The distance between the pins at full extension is 1,500 mm, and the relief valve setting is 16 MPa. State whether the rod is safe with a safety factor of 3.

    ??? question answer "Answer"
        Largest force: \( 16 \times 5{,}027 = 80{,}400 \) N, which is 80.4 kN. Buckling load: 110.2 kN, so the allowable load is 36.7 kN. The rod is not safe. A wing that is blocked can buckle it.

Practice 4: Check a cylinder
{ .q-title }

=== "US customary"

    A cylinder has a bore of 3.5 in, a rod diameter of 2 in and a pin at each end. The distance between the pins at full extension is 48 in, and the relief valve setting is 3,000 psi. State whether the rod is safe with a safety factor of 3.

    ??? question answer "Answer"
        Largest force: \( 3{,}000 \times 9.62 = 28{,}860 \) lb. \( I = 0.7854 \) in⁴, \( F_{b} = 100{,}900 \) lb, and the allowable load is 33,640 lb. This is above the largest force, so the rod is safe.

=== "SI (metric)"

    A cylinder has a bore of 90 mm, a rod diameter of 50 mm and a pin at each end. The distance between the pins at full extension is 1,200 mm, and the relief valve setting is 20 MPa. State whether the rod is safe with a safety factor of 3.

    ??? question answer "Answer"
        Largest force: \( 20 \times 6{,}362 = 127{,}200 \) N, which is 127.2 kN. \( I = 306{,}800 \) mm⁴, \( F_{b} = 420.5 \) kN, and the allowable load is 140.2 kN. This is above the largest force, so the rod is safe.

Practice 5: Four measures
{ .q-title }

State four measures that reduce the risk of buckling for a long cylinder.

??? question answer "Answer"
    A larger rod, a shorter distance between the mounts, a mounting that holds the ends more firmly, a stop tube, and the removal of side loads (worn pins, and mounts that are not in line). Any four are correct.

## Challenge problem

A manufacturer of implements requires a wing-fold cylinder with a distance of 80 in (2,000 mm) between its pins at full extension. The largest force of the cylinder at the relief valve setting is 12,000 lb (48 kN). Rod diameters of 1.5, 1.75 and 2 in (40, 45 and 50 mm) are available. (a) Find the smallest rod that is safe with a safety factor of 3. (b) Name one change to the machine that permits a smaller rod. (c) The wing is folded out, and the tractor then turns so that the wing strikes a post. State whether the check of part (a) covers this case, and explain.

??? question "What a good answer includes"
    - (a) For each rod: the area moment of inertia, the buckling load with \( K \) = 1.0, and the allowable load.
    - US customary: the allowable loads are 3,830 lb, 7,100 lb and 12,110 lb. Only the rod of 2 in is above 12,000 lb.
    - SI: the allowable loads are 20.7 kN, 33.1 kN and 50.5 kN. Only the rod of 50 mm is above 48 kN.
    - (b) A shorter distance between the pins, a lower relief valve setting in this circuit, or a mounting that holds the ends more firmly.
    - (c) It does not. The check uses the largest force that the pump produces. With the DCV in its center position, the oil is trapped, and a force from outside is not limited by the relief valve at the pump. The force of the post on the wing can exceed the buckling load.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
*[DCV]: directional control valve
