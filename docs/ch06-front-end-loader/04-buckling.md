# Lesson 6.4 Will the Rod Buckle?

<p class="lesson-path">Chapter 6. The Front-End Loader: Control, Holding and Lines | Lesson 6.4 of 6</p>

**A practical question.** A long, thin cylinder unfolds the wing of a toolbar. One day the rod bends sideways and the cylinder is destroyed. The pressure was below the relief valve setting, and the cylinder was pushing less than its rated force. What went wrong?

## What you will be able to do

After this lesson, you will be able to:

- Explain what buckling is, and why it happens only when a cylinder pushes.
- Name the four things that set the buckling load of a rod.
- Calculate the buckling load and the allowable load of a cylinder rod.
- Compare the allowable load with the force that the cylinder can give.
- State three ways to make a cylinder safer against buckling.

## Before you start

This lesson uses these ideas:

- The push force of a cylinder is the pressure multiplied by the cap-end area (Lesson 4.3).
- Bore, rod diameter, stroke and mounts (Lesson 4.2).

Try this first. Stand a plastic ruler on a table and push down on its top end. A small push does nothing. At a certain push the ruler suddenly bows to the side. That is buckling. A short piece of the same ruler carries a much larger push.

## What buckling is

A rod that is pulled stays straight. A rod that is pushed can fail in two ways:

- A **short, thick** rod is crushed. This needs a very large force.
- A **long, thin** rod bends sideways long before the steel is crushed. This is **buckling**.

Buckling is sudden. Below the buckling load the rod stays straight. At the buckling load it bows out, and the bent rod can carry even less, so it folds. A bent rod is scrap, and it usually destroys the head and the seals too.

Buckling does not depend on the strength of the steel. It depends on the stiffness and the shape of the rod. A stronger steel does not help.

A cylinder rod is loaded as a column only when the cylinder **pushes**. The risk is highest when the rod is fully extended, because the column is then at its longest.

## What sets the buckling load

The **buckling load** is the push at which a straight rod bows out:

\[
F_\text{buckle} = \frac{\pi^2 \times E \times I}{(K \times L)^2}
\]

Four things are in this equation:

- \( E \) is the **modulus of elasticity**: the stiffness of the material. For steel it is about 30,000,000 psi (200,000 MPa). It is almost the same for all steels.
- \( I \) is the **area moment of inertia**: a number that states how well the shape of the rod resists bending. For a solid round rod of diameter \( d \):

\[
I = \frac{\pi \times d^4}{64}
\]

- \( L \) is the length of the column: the distance between the two mounts when the cylinder is fully extended.
- \( K \) is the **mounting factor**. It states how the mounts hold the ends.

This is the Euler equation for a column (say "oiler").

<p class="table-caption">Table 6.4-1. How each change affects the buckling load.</p>

| Change | Buckling load |
| --- | --- |
| Rod diameter twice as large | 16 times larger, because of \( d^4 \) |
| Rod diameter 25% larger | About 2.4 times larger |
| Length twice as long | One quarter, because of \( L^2 \) |
| Stronger steel | No real change |
| A mounting that holds the ends more firmly | Larger |

The diameter has by far the strongest effect. A small increase in rod diameter gives a large increase in the buckling load.

### The mounting factor

<figure markdown>
![Four columns under a push load, each with its bent shape as a dashed line. Both ends pinned: K is 1.0. One end fixed and the other free: K is 2.0. One end fixed and the other pinned: K is 0.7. Both ends fixed: K is 0.5.](assets/buckling-ends.svg)
<figcaption>Figure 6.4-1. Four ways to hold the ends of a column, and the mounting factor for each.</figcaption>
</figure>

<p class="table-caption">Table 6.4-2. Mounting factors.</p>

| How the ends are held | \( K \) | Example |
| --- | --- | --- |
| A pin at both ends | 1.0 | Most cylinders on farm machines |
| One end fixed, the other end free to move sideways | 2.0 | A cylinder that is bolted down at its base and pushes a load that nothing guides |
| One end fixed, the other end pinned and guided | 0.7 | A flange-mounted cylinder that pushes a guided part |
| Both ends fixed and guided | 0.5 | A cylinder that is bolted down and pushes a part that slides in rigid guides |

A larger \( K \) gives a lower buckling load. The free end is the worst case: \( K = 2.0 \) gives one quarter of the buckling load of the pinned case.

### The allowable load

Do not load a rod close to its buckling load. Real cylinders are not perfect columns: the load is a little off center, the pins have friction, and loads come with shocks. Divide the buckling load by a **safety factor**:

\[
F_\text{allowable} = \frac{F_\text{buckle}}{\text{safety factor}}
\]

This book uses a safety factor of 3. Cylinder manufacturers use values from about 2.5 to 4 and publish charts of allowable push load against length for each rod size. Use the manufacturer's chart for a real machine.

## Ways to make a cylinder safer against buckling

- **Choose a larger rod.** Most cylinders are offered with two or three rod sizes for the same bore.
- **Shorten the column.** Move a mount, or choose a mounting style that reduces the distance between the mounts.
- **Keep side loads off the rod.** Worn pins, mounts that are out of line and loads that push from the side all bring buckling closer.
- **Use a stop tube on long strokes.** A stop tube is a spacer on the rod that keeps the piston away from the head at full extension. The piston and the head then support the rod over a longer distance.

## See it work

A cylinder is drawn fully extended between its mounts. The bars compare the load on the rod with the buckling load and the allowable load. Predict first, then try each step.

<iframe class="interactive" src="interactive/buckling.html" title="Will the rod buckle: sliders for the rod diameter, the extended length and the push load, a choice of mounting, a drawing of the cylinder that bends when the load is too large, three bars that compare the loads, and a table that states the buckling load and the allowable load"></iframe>

[Open the animation in a new tab](interactive/buckling.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Read the buckling load and the allowable load for the first values.
3. Increase the load until the message changes. Then increase it until the rod buckles.
4. Return the load to a safe value. Double the length and read the buckling load.
5. Return the length to its first value. Increase the rod diameter by one step and read the buckling load.
6. Choose **Barrel fixed, rod end free**. Compare the buckling load with the value for a pin at both ends.

The table beside the drawing states the same results as text.

## Worked example: check a cylinder rod

A cylinder with a pin at each end unfolds the wing of an implement.

=== "US customary"

    **Given:** the bore is 3 in and the rod diameter is 1.5 in. The distance between the pins at full extension is 60 in. The relief valve is set at 2,500 psi. For steel, \( E = 30{,}000{,}000 \) psi. The mounting factor is \( K = 1.0 \). The safety factor is 3.

    **Find:** (a) the buckling load, (b) the allowable load, and (c) if the rod is safe at the largest push of the cylinder.

    **Step 1. Area moment of inertia of the rod.**

    \[
    I = \frac{\pi \times d^4}{64} = \frac{\pi \times (1.5\ \text{in})^4}{64} = 0.2485\ \text{in}^4
    \]

    **Step 2. Buckling load.**

    \[
    F_\text{buckle} = \frac{\pi^2 \times E \times I}{(K \times L)^2} = \frac{\pi^2 \times 30{,}000{,}000\ \text{lb/in}^2 \times 0.2485\ \text{in}^4}{(1.0 \times 60\ \text{in})^2} = 20{,}440\ \text{lb}
    \]

    **Step 3. Allowable load.**

    \[
    F_\text{allowable} = \frac{20{,}440\ \text{lb}}{3} = 6{,}810\ \text{lb}
    \]

    **Step 4. Largest push of the cylinder.** The cap-end area is \( \pi \times (3\ \text{in})^2 / 4 = 7.07 \) in².

    \[
    F = p \times A = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 7.07\ \text{in}^2 = 17{,}670\ \text{lb}
    \]

    **Step 5. Compare.** The cylinder can push with 17,670 lb. The rod is allowed to carry 6,810 lb. The rod is **not safe**.

    **Step 6. Try a rod of 2 in.**

    \[
    I = \frac{\pi \times (2\ \text{in})^4}{64} = 0.7854\ \text{in}^4 \qquad F_\text{buckle} = \frac{\pi^2 \times 30{,}000{,}000 \times 0.7854}{60^2} = 64{,}600\ \text{lb}
    \]

    \[
    F_\text{allowable} = \frac{64{,}600\ \text{lb}}{3} = 21{,}530\ \text{lb}
    \]

    This is above 17,670 lb. The rod of 2 in is safe.

    **What the answer means:** with the rod of 1.5 in, the cylinder can push almost as hard as the buckling load itself. Any blocked wing could buckle it. A rod that is only 1/2 in larger carries more than three times the load.

=== "SI (metric)"

    **Given:** the bore is 80 mm and the rod diameter is 40 mm. The distance between the pins at full extension is 1,500 mm. The relief valve is set at 16 MPa (16 N/mm²). For steel, \( E = 200{,}000 \) MPa (200,000 N/mm²). The mounting factor is \( K = 1.0 \). The safety factor is 3.

    **Find:** (a) the buckling load, (b) the allowable load, and (c) if the rod is safe at the largest push of the cylinder.

    **Step 1. Area moment of inertia of the rod.**

    \[
    I = \frac{\pi \times d^4}{64} = \frac{\pi \times (40\ \text{mm})^4}{64} = 125{,}700\ \text{mm}^4
    \]

    **Step 2. Buckling load.**

    \[
    F_\text{buckle} = \frac{\pi^2 \times E \times I}{(K \times L)^2} = \frac{\pi^2 \times 200{,}000\ \text{N/mm}^2 \times 125{,}700\ \text{mm}^4}{(1.0 \times 1{,}500\ \text{mm})^2} = 110{,}200\ \text{N} = 110.2\ \text{kN}
    \]

    **Step 3. Allowable load.**

    \[
    F_\text{allowable} = \frac{110.2\ \text{kN}}{3} = 36.7\ \text{kN}
    \]

    **Step 4. Largest push of the cylinder.** The cap-end area is \( \pi \times (80\ \text{mm})^2 / 4 = 5{,}027 \) mm².

    \[
    F = p \times A = 16\ \frac{\text{N}}{\text{mm}^2} \times 5{,}027\ \text{mm}^2 = 80{,}400\ \text{N} = 80.4\ \text{kN}
    \]

    **Step 5. Compare.** The cylinder can push with 80.4 kN. The rod is allowed to carry 36.7 kN. The rod is **not safe**.

    **Step 6. Try a rod of 50 mm.**

    \[
    I = \frac{\pi \times (50\ \text{mm})^4}{64} = 306{,}800\ \text{mm}^4 \qquad F_\text{buckle} = \frac{\pi^2 \times 200{,}000 \times 306{,}800}{1{,}500^2} = 269{,}200\ \text{N} = 269.2\ \text{kN}
    \]

    \[
    F_\text{allowable} = \frac{269.2\ \text{kN}}{3} = 89.7\ \text{kN}
    \]

    This is above 80.4 kN. The rod of 50 mm is safe.

    **What the answer means:** with the rod of 40 mm, the cylinder can push with more than twice the allowable load. A blocked wing could buckle it. A rod that is only 10 mm larger carries more than twice the load.

**Assumptions:** the rod is treated as a solid steel column over the full distance between the pins. This is on the safe side, because the barrel is stiffer than the rod. The load acts along the center line. A larger rod also makes the rod-end area smaller, so the cylinder retracts faster and pulls with less force (Lesson 4.3).

??? info "Deeper look (optional): short, thick rods"
    The Euler equation is correct only for a column that is long compared with its thickness. For a short, thick rod it gives a buckling load that is higher than the load that crushes the steel, which is not possible. Engineers then use a second equation, the Johnson equation, which also uses the yield strength of the steel. The animation changes to that equation when it is needed and says so. For the long, thin rods that are at risk on farm machines, the Euler equation is the one that applies.

## Check your understanding

??? question "Check your understanding 1: Push or pull"
    The same cylinder pulls a load of 10,000 lb and later pushes a load of 10,000 lb. In which case can the rod buckle?

    **Answer:** only when it pushes.

    **Why:** a pull keeps the rod straight. A push loads the rod as a column, and a column can bow sideways.

??? question "Check your understanding 2: A stronger steel"
    A rod buckled. The owner wants a new rod of the same size, made of a stronger steel. Does this help?

    **Answer:** no.

    **Why:** the buckling load depends on the stiffness \( E \), which is almost the same for all steels, and on the diameter and the length. Strength is not in the equation. A larger rod diameter helps.

    **A common wrong answer** is "yes, a stronger steel carries more load." That is true for crushing and for pulling, but not for the buckling of a long rod.

??? question "Check your understanding 3: Half the length"
    A cylinder is replaced by one with the same rod and half the extended length. How does the buckling load change?

    **Answer:** it is four times larger.

    **Why:** the length is squared in the bottom of the equation. Half the length gives one quarter of \( L^2 \).

## On the farm

**The answer to the practical question.** The force that a cylinder can give, \( p \times A \), and the load that its rod can carry are two separate limits. A long cylinder with a thin rod can push harder than its own rod can stand. On the toolbar, the wing met an obstruction, the pressure rose toward the relief valve setting, and the push passed the buckling load of the long rod. The pressure was "within limits", but the rod was not.

**Where to look for the risk.** Buckling is a risk for long cylinders that push: wing-fold cylinders, the lift cylinders of high-lift loaders and telescopic handlers, and long hitch or steering cylinders on wide implements. The last stage of a telescopic cylinder is thin and far from its base, which is one reason why a trailer must stand on level ground when it tips.

**A bent rod.** Replace a bent rod. Do not straighten it. Then find the cause: a rod that is too thin for the length, a worn or seized pin, a mount that is out of line, or a relief valve setting that someone raised.

## Common mistakes

- **Checking only the force that the pressure can give.** The rod has its own limit. Check both.
- **Using the retracted length.** The column is longest, and weakest, at full extension.
- **Using the stroke as the length.** Use the distance between the two mounts.
- **Choosing a stronger steel to stop buckling.** Stiffness and diameter matter, not strength. Choose a larger rod.
- **Leaving out the safety factor.** The buckling load is the load at which the rod fails, not a working load.
- **Mixing units.** With E in psi, use inches and pounds. With E in MPa (N/mm²), use millimeters and newtons.

## Key points

- Buckling is the sudden sideways bending of a long, thin rod that is pushed.
- It can happen only when the cylinder pushes, and the risk is highest at full extension.
- Buckling load: \( F_\text{buckle} = \pi^2 \times E \times I / (K \times L)^2 \), with \( I = \pi \times d^4 / 64 \) for a solid round rod.
- Twice the rod diameter gives 16 times the buckling load. Twice the length gives one quarter.
- The mounting factor \( K \) is 1.0 for a pin at both ends.
- Allowable load = buckling load / safety factor. This book uses 3.
- The push force of a cylinder and the allowable load of its rod are separate limits. Check both.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. When can a cylinder rod buckle?**

- When the cylinder pulls
- When the cylinder pushes
- In both cases

Only a push loads the rod as a column. A pull keeps it straight.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The rod diameter doubles. How does the buckling load change?**

- 2 times larger
- 4 times larger
- 16 times larger

The area moment of inertia depends on the diameter to the fourth power.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The extended length doubles. How does the buckling load change?**

- It falls to one half
- It falls to one quarter
- It does not change

The length is squared in the bottom of the equation.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What is the mounting factor K for a cylinder with a pin at each end?**

- 0.5
- 1.0
- 2.0

Pinned ends give K = 1.0. This is the usual case on farm machines.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. The buckling load of a rod is 30,000 lb (or 30 kN). The safety factor is 3. What is the allowable load?**

- 10,000 lb (10 kN)
- 30,000 lb (30 kN)
- 90,000 lb (90 kN)

The allowable load is the buckling load divided by the safety factor.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Buckling load"
    === "US customary"

        A cylinder has a rod of 1.25 in and a pin at each end. The distance between the pins at full extension is 40 in. Find (a) the buckling load and (b) the allowable load with a safety factor of 3.

        **Answer:** \( I = \pi \times 1.25^4 / 64 = 0.1198 \) in⁴. (a) \( F_\text{buckle} = \pi^2 \times 30{,}000{,}000 \times 0.1198 / 40^2 = 22{,}180 \) lb. (b) \( 22{,}180 / 3 = 7{,}390 \) lb.

    === "SI (metric)"

        A cylinder has a rod of 30 mm and a pin at each end. The distance between the pins at full extension is 1,000 mm. Find (a) the buckling load and (b) the allowable load with a safety factor of 3.

        **Answer:** \( I = \pi \times 30^4 / 64 = 39{,}760 \) mm⁴. (a) \( F_\text{buckle} = \pi^2 \times 200{,}000 \times 39{,}760 / 1{,}000^2 = 78{,}480 \) N = 78.5 kN. (b) \( 78.5 / 3 = 26.2 \) kN.

??? question "Practice 2: A free end"
    === "US customary"

        The cylinder of the worked example (rod 1.5 in, length 60 in) is now fixed at its base, and its rod end is free to move sideways. What is the buckling load?

        **Answer:** \( K = 2.0 \), so the effective length is 120 in. \( F_\text{buckle} = \pi^2 \times 30{,}000{,}000 \times 0.2485 / 120^2 = 5{,}110 \) lb. This is one quarter of the value for a pin at both ends.

    === "SI (metric)"

        The cylinder of the worked example (rod 40 mm, length 1,500 mm) is now fixed at its base, and its rod end is free to move sideways. What is the buckling load?

        **Answer:** \( K = 2.0 \), so the effective length is 3,000 mm. \( F_\text{buckle} = \pi^2 \times 200{,}000 \times 125{,}700 / 3{,}000^2 = 27{,}570 \) N = 27.6 kN. This is one quarter of the value for a pin at both ends.

??? question "Practice 3: Check a cylinder"
    === "US customary"

        A cylinder has a bore of 3.5 in and a rod of 2 in. The distance between its pins at full extension is 48 in, and the relief valve is set at 3,000 psi. Is the rod safe with a safety factor of 3?

        **Answer:** push force: \( A = \pi \times 3.5^2 / 4 = 9.62 \) in², \( F = 3{,}000 \times 9.62 = 28{,}860 \) lb. Rod: \( I = 0.7854 \) in⁴, \( F_\text{buckle} = \pi^2 \times 30{,}000{,}000 \times 0.7854 / 48^2 = 100{,}900 \) lb, allowable \( = 33{,}640 \) lb. The allowable load is above the push force, so the rod is safe.

    === "SI (metric)"

        A cylinder has a bore of 90 mm and a rod of 50 mm. The distance between its pins at full extension is 1,200 mm, and the relief valve is set at 20 MPa. Is the rod safe with a safety factor of 3?

        **Answer:** push force: \( A = \pi \times 90^2 / 4 = 6{,}362 \) mm², \( F = 20 \times 6{,}362 = 127{,}200 \) N = 127.2 kN. Rod: \( I = 306{,}800 \) mm⁴, \( F_\text{buckle} = \pi^2 \times 200{,}000 \times 306{,}800 / 1{,}200^2 = 420{,}500 \) N = 420.5 kN, allowable \( = 140.2 \) kN. The allowable load is above the push force, so the rod is safe.

??? question "Practice 4: Diameter"
    A rod is replaced by one with twice the diameter. The length and the mounts are the same. How does the buckling load change?

    **Answer:** it is 16 times larger, because \( I \) depends on \( d^4 \) and \( 2^4 = 16 \).

??? question "Practice 5: Three ways"
    State three ways to make a long cylinder safer against buckling.

    **Answer:** any three of: a larger rod, a shorter distance between the mounts, a mounting that holds the ends more firmly, a stop tube, and removing side loads (worn pins and mounts that are out of line).

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** a cylinder has two limits: the force that the pressure can give and the load at which its rod buckles. On a long, thin cylinder the buckling load can be lower than the force at the relief valve pressure. When the wing was blocked, the push rose above the buckling load, and the rod bent sideways.

## Challenge problem

An implement builder needs a wing-fold cylinder with a distance of 80 in (2,000 mm) between its pins at full extension. The cylinder can push with 12,000 lb (48 kN) at the relief valve setting. Rods of 1.5, 1.75 and 2 in (40, 45 and 50 mm) are offered. Find the smallest rod that is safe with a safety factor of 3. Then name one change to the machine that would allow a smaller rod.

??? question "What a good answer includes"
    - For each rod, calculate the area moment of inertia, then the buckling load with K = 1.0, then the allowable load.
    - US customary: the allowable loads are about 3,830 lb, 7,100 lb and 12,110 lb. Only the rod of 2 in is above 12,000 lb.
    - SI: the allowable loads are about 20.7 kN, 33.1 kN and 50.5 kN. Only the rod of 50 mm is above 48 kN.
    - A change that allows a smaller rod: a shorter distance between the pins, a lower relief valve setting on this circuit, or a mounting that holds the ends more firmly.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
