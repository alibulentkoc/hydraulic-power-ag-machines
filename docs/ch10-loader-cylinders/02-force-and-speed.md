# Lesson 10.2 Cylinder Force and Speed

<p class="lesson-path">Chapter 10. The Front-End Loader: Cylinders | Lesson 10.2 of 4</p>

A front-end loader raises a full bucket slowly and lowers it faster. At full engine speed, the bucket rises faster. With a very heavy load, the bucket does not rise at all, and a hiss comes from the hydraulic system. The manual of the loader states a lifting capacity that is far below the force that its two lift cylinders produce.

The question for this lesson: what determines the force and the speed of a cylinder, and why is the force of the cylinders not the lifting capacity of the loader?

After this lesson, you will be able to:

- Calculate the two areas of a double-acting cylinder.
- Calculate the force of a cylinder from the pressure and the area.
- Calculate the pressure that a load requires, and state whether the cylinder moves or stalls.
- Calculate the speed of the rod and the time for a stroke from the flow rate.
- Explain why a double-acting cylinder retracts faster than it extends at the same flow rate.
- Apply the two equations to a telescopic cylinder, a tandem cylinder and a cylinder with spring return.
- Distinguish the ideal calculated force from the force of a real cylinder.
- Explain why the force of the lift cylinders is not the lifting capacity of a loader.

The lesson builds on earlier lessons: pressure is force divided by area (Lesson 3.1); the pump delivers a flow rate, and the load determines the pressure (Lessons 4.1 and 5.2); the relief valve limits the pressure, and it begins to open at its cracking pressure (Lessons 4.1 and 8.2); and the parts of a cylinder, with its bore, rod diameter and stroke (Lesson 10.1).

## Operate the loader

The animation shows the loader and its circuit. The table at the right states the force of the two lift cylinders. Compare this force with the load in the bucket.

<iframe class="interactive" src="interactive/loader.html" title="A front-end loader: a lever with Raise, Hold and Lower, sliders for the engine speed and the load in the bucket, a drawing of the tractor loader with its lift cylinder, the circuit with an engine, a pump, a relief valve, a directional control valve, a filter and two lift cylinders in parallel, and a table that states the flow rate of the pump, the speed of the rods, the time for a lift, the force of the two cylinders and the state of the relief valve"></iframe>

[Open the animation in a new tab](interactive/loader.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Raise**. Read the time for a full lift. Observe the force of the two cylinders and the cylinder pressure while the arms rise.
3. Compare the force of the two cylinders with the load in the bucket, at the start of the lift and at the end.
4. Select **Lower**. Set the engine speed to 2,400 rpm, and select **Raise** again. Compare the time and the pressure with step 2.
5. Lower the bucket. Increase the load until the loader stalls before it reaches the top. Then change the engine speed, and state whether this helps.

The load in the bucket does not change during the lift, but the force of the cylinders does. It is always larger than the load, and it is largest near the top. The sections that follow explain the force and the speed of one cylinder first, and then return to this observation.

## Two areas in one cylinder

In a double-acting cylinder, oil that enters at the cap end acts on the whole piston. Oil that enters at the rod end acts on the other side of the piston. The rod covers a part of this side, so the oil acts only on the ring around the rod. The same cylinder therefore has two areas.

- The **cap-end area**, \( A_{cap} \), is the full circle of the bore.
- The **rod-end area**, \( A_{ring} \), is the circle of the bore minus the circle of the rod. It is also named the annulus area.

<figure markdown>
![Section view of a double-acting cylinder with the bore diameter D and the rod diameter d. Two end views show the full circle of the cap-end area and the smaller ring of the rod-end area.](assets/cylinder-areas.svg)
<figcaption>Figure 10.2-1. The two areas of a double-acting cylinder. Simplified, not to scale.</figcaption>
</figure>

\[
A_{cap} = \frac{\pi \times D^2}{4} \qquad A_{ring} = \frac{\pi \times D^2}{4} - \frac{\pi \times d^2}{4}
\]

\( D \) is the bore, and \( d \) is the rod diameter.

## Force: pressure multiplied by area

The force on the rod is the pressure of the oil multiplied by the area on which the oil acts.

\[
F = p \times A
\]

\( A \) is the cap-end area when the rod extends and the rod-end area when it retracts.

<p class="table-caption">Table 10.2-1. Consistent units for force, pressure and area.</p>

| Quantity | US customary | SI |
| --- | --- | --- |
| Force \( F \) | lb | N (1 kN = 1,000 N) |
| Pressure \( p \) | psi, which is lb/in² | MPa, which is N/mm² (1 MPa = 10 bar) |
| Area \( A \) | in² | mm² |

With the units of one column, the equation requires no conversion.

The same equation gives the pressure that a load requires.

\[
p = \frac{F}{A}
\]

The pump does not select the pressure. The pressure rises until the force on the piston equals the load, and then the piston moves. A larger load requires a higher pressure.

The relief valve limits the pressure. If a load requires a pressure above the relief valve setting, the cylinder **stalls**: the rod does not move, and the flow of the pump passes through the relief valve to the reservoir. The hiss of the opening question is this flow. All of the hydraulic power then becomes heat in the oil (Lesson 8.2).

The largest force of a cylinder is therefore the relief valve setting multiplied by the area of its piston.

## Speed: flow rate divided by area

Each second, the pump delivers a volume of oil to the cylinder. The piston moves by the distance that makes room for this volume. A large area requires a short distance for the same volume, and a small area a long distance.

\[
v = \frac{Q}{A}
\]

\( v \) is the speed of the rod, \( Q \) is the flow rate into the cylinder, and \( A \) is the area at the side that the oil fills.

The flow rate of a pump is stated per minute. It is converted to a volume per second before it is divided by an area: 1 gal = 231 in³, 1 L = 1,000,000 mm³, and 1 min = 60 s.

The time for a complete stroke is the stroke divided by the speed.

\[
t = \frac{s}{v}
\]

The same flow rate fills the smaller rod-end area in a shorter time. A double-acting cylinder therefore retracts faster than it extends, and it produces less force when it retracts.

The speed does not depend on the load. With a fixed-displacement pump, a larger load increases the pressure and leaves the flow rate almost the same.

## The flow rate that leaves is not the flow rate that enters

The piston has one speed, so each side of it moves a volume in proportion to its area.

\[
\frac{Q_{cap}}{A_{cap}} = \frac{Q_{ring}}{A_{ring}} = v
\]

When the rod retracts, the oil enters the smaller rod end, and a larger flow rate leaves the cap end. No oil is produced: the rod enters the cylinder and displaces it. When the rod extends, less oil leaves than enters.

=== "US customary"

    A cylinder has a cap-end area of 4.91 in² and a rod-end area of 3.14 in². It retracts with 10 gpm at the rod end.

    \[
    Q_{out} = 10\ \text{gpm} \times \frac{4.91\ \text{in}^2}{3.14\ \text{in}^2} = 15.6\ \text{gpm}
    \]

    The return line and the DCV pass 15.6 gpm, not 10 gpm. During the extension, 10 gpm enters the cap end, and only 6.4 gpm leaves the rod end.

=== "SI (metric)"

    A cylinder has a cap-end area of 3,117 mm² and a rod-end area of 2,099 mm². It retracts with 40 L/min at the rod end.

    \[
    Q_{out} = 40\ \text{L/min} \times \frac{3{,}117\ \text{mm}^2}{2{,}099\ \text{mm}^2} = 59.4\ \text{L/min}
    \]

    The return line and the DCV pass 59.4 L/min, not 40 L/min. During the extension, 40 L/min enters the cap end, and only 26.9 L/min leaves the rod end.

The return line, the filter and the DCV are therefore selected for the larger flow rate.

## The same equations for other types of cylinder

The two equations apply to every type of Lesson 10.1. Only the area changes.

Double-rod cylinder: both sides have the rod-end area, so the force and the speed are the same in both directions.

Tandem cylinder: during the extension, the oil acts on the cap-end area of the rear piston and on the rod-end area of the front piston, because the common rod passes through the front barrel at both sides of its piston.

\[
A_{ext} = A_{cap} + A_{ring}
\]

The force is almost twice the force of one cylinder, and the cylinder requires almost twice the flow rate for the same speed.

Single-acting cylinder with spring return: the spring opposes the oil, and its force increases as it is compressed. The useful force is smallest at full stroke.

\[
F_{useful} = p \times A_{cap} - F_{spring}
\]

Telescopic cylinder: each stage has its own area. The largest stage moves first. For the same load and the same flow rate, each smaller stage requires a higher pressure and moves faster.

=== "US customary"

    Given: a single-acting telescopic cylinder with three stages. The diameters on which the oil acts are 5 in, 4 in and 3 in. The load on the cylinder is 12,000 lb, and the flow rate is 8 gpm, which is 30.8 in³/s.

    Find: the pressure and the speed of each stage.

    Step 1: Areas. \( A_1 = 19.63 \) in², \( A_2 = 12.57 \) in² and \( A_3 = 7.07 \) in².

    Step 2: Pressure and speed of each stage, with \( p = F / A \) and \( v = Q / A \).

    <p class="table-caption">Table 10.2-2. Pressure and speed of the three stages.</p>

    | Stage | Area | Pressure | Speed |
    | --- | --- | --- | --- |
    | 1 (5 in) | 19.63 in² | 611 psi | 1.57 in/s |
    | 2 (4 in) | 12.57 in² | 955 psi | 2.45 in/s |
    | 3 (3 in) | 7.07 in² | 1,698 psi | 4.36 in/s |

    The last stage requires 2.8 times the pressure of the first stage and moves 2.8 times as fast. The relief valve setting must be above 1,698 psi, or the last stage does not extend.

=== "SI (metric)"

    Given: a single-acting telescopic cylinder with three stages. The diameters on which the oil acts are 125 mm, 100 mm and 75 mm. The load on the cylinder is 50 kN, and the flow rate is 30 L/min, which is 500,000 mm³/s.

    Find: the pressure and the speed of each stage.

    Step 1: Areas. \( A_1 = 12{,}272 \) mm², \( A_2 = 7{,}854 \) mm² and \( A_3 = 4{,}418 \) mm².

    Step 2: Pressure and speed of each stage, with \( p = F / A \) and \( v = Q / A \).

    <p class="table-caption">Table 10.2-2. Pressure and speed of the three stages.</p>

    | Stage | Area | Pressure | Speed |
    | --- | --- | --- | --- |
    | 1 (125 mm) | 12,272 mm² | 4.07 MPa | 40.7 mm/s |
    | 2 (100 mm) | 7,854 mm² | 6.37 MPa | 63.7 mm/s |
    | 3 (75 mm) | 4,418 mm² | 11.3 MPa | 113 mm/s |

    The last stage requires 2.8 times the pressure of the first stage and moves 2.8 times as fast. The relief valve setting must be above 11.3 MPa, or the last stage does not extend.

On a dump trailer, the force on the cylinder also changes as the box tips, so the real pressures differ from this example with a constant load. The step in the pressure at each change of stage remains.

The [hydraulic cylinders site](https://alibulentkoc.github.io/hydraulic-cylinders/index.html){target="_blank" rel="noopener"} has a calculator for each type, with the substitution of the values in each formula. Open the [telescopic cylinder](https://alibulentkoc.github.io/hydraulic-cylinders/index.html#telescoping){target="_blank" rel="noopener"}, and read the pressure and the speed of each stage in its calculator. Then open the [tandem cylinder](https://alibulentkoc.github.io/hydraulic-cylinders/index.html#tandem){target="_blank" rel="noopener"}, and compare its force with the force of one cylinder with the same bore.

## Test the two equations

<iframe class="interactive" src="interactive/cylinder-explorer.html" title="Cylinder force and speed: sliders for the bore, the rod diameter, the stroke, the flow rate, the load and the relief valve setting, a selection of the direction, a moving section view of the cylinder, and a table that states the area, the pressure that the load requires, the largest force, the speed of the rod and the time for the stroke"></iframe>

[Open the animation in a new tab](interactive/cylinder-explorer.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Keep the starting values and the direction **Extend**. Select **Play**, and read the time for the stroke.
3. Select **Retract**. Compare the time for the stroke and the largest force.
4. Select **Extend** again. Increase the load until the cylinder stalls. Read the pressure that the load requires.
5. Select **Reset**. Double the flow rate. State what changes: the speed, the pressure, or both.
6. Double the bore. Read the largest force and the speed.

## Ideal values and a real cylinder

The equations give ideal values: no friction, no leakage and no pressure losses. A real cylinder produces less force and moves more slowly.

- Friction: the seals slide on the barrel and on the rod. A cylinder in good condition delivers approximately 90 to 95% of its ideal force. The value of the manufacturer is used when it is available.
- Start of motion: the seals grip more when the piston is at rest. The pressure rises above the value that the load requires before the piston starts.
- Very low speed: the piston can stick, move suddenly and stick again. Cold oil of high viscosity makes this worse.
- Pressure at the outlet side: the oil that leaves flows through the DCV, the lines and the filter. The pressure that this requires acts on the other side of the piston and opposes the motion.
- Leakage: a part of the flow rate passes the piston seal and the DCV, so the speed is lower, and more so at high pressure.
- The relief valve: it begins to open below its setting (Lesson 8.2). Near the setting, a part of the flow passes through it, and the rod is slow before it stalls.

A cylinder is therefore not selected so that the load requires the full relief valve setting. A margin remains for friction and for pressure losses.

## Cylinder force is not lifting capacity

The lift cylinders do not push straight up under the load. They push on the arms at a point near the pivot, and at an angle. The arms are a lever, and the load is at its long end.

<figure markdown>
![A loader arm that turns about a pivot on the frame. The lift cylinders push on the arm with the force F at the perpendicular distance a from the pivot. The weight of the arms and the bucket acts at the horizontal distance c from the pivot, and the load acts at the horizontal distance b.](assets/loader-moments.svg)
<figcaption>Figure 10.2-2. The forces on a loader arm. F is the force of the lift cylinders, W<sub>a</sub> is the weight of the arms and the bucket, and W is the load. The distance a is measured at a right angle to the center line of the cylinders. Simplified.</figcaption>
</figure>

The moment of a force about a pivot is the force multiplied by its perpendicular distance from the pivot. When the arms are at rest or move at a constant speed, the moment of the cylinders equals the moments of the two weights.

\[
F \times a = W \times b + W_a \times c
\]

The distance \( a \) is much shorter than the distance \( b \). The cylinders therefore produce a force several times as large as the load. In the animation, the force of the two cylinders is approximately 2 times the load at the bottom of the lift and approximately 4 times the load at the top. The distances change as the arms turn, so the ratio changes during the lift. A load that leaves the ground can stall higher up. The [mounting page of the hydraulic cylinders site](https://alibulentkoc.github.io/hydraulic-cylinders/mounting.html#clevis){target="_blank" rel="noopener"} shows this for a cylinder with a clevis mount that turns a lever: the calculator states the torque on the lever, which changes with the angle between the cylinder and the lever during the stroke.

Five facts separate the force of the cylinders from the lifting capacity of the loader.

- The lever of the arms: the load is several times as far from the pivot as the cylinders.
- The position: the ratio changes with the height, and the capacity is smallest where the ratio is largest.
- The weight of the arms, the bucket and an attachment, which the cylinders also carry.
- Friction and pressure losses, which reduce the ideal force.
- The tractor: the stability, the front axle and the tires limit the load. A loader can produce the force to raise a load that tips the tractor forward.

The manufacturer states the lifting capacity for a defined point and a defined height, for example at the pivot pin of the bucket and at full height. The capacity is taken from the manual of the loader, with the ballast that the manual requires. It is not calculated from the bore and the relief valve setting alone.

=== "US customary"

    Given: two lift cylinders with a bore of 2.5 in, and a relief valve setting of 2,500 psi. In one position of the arms, \( a \) = 15 in, \( b \) = 75 in and \( c \) = 45 in. The arms and the bucket weigh 1,000 lb.

    Find: the largest load in the bucket in this position, with ideal cylinders.

    Step 1: Largest force of the two cylinders.

    \[
    F = 2 \times 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.91\ \text{in}^2 = 24{,}540\ \text{lb}
    \]

    Step 2: Balance of the moments, solved for the load.

    \[
    W = \frac{F \times a - W_a \times c}{b} = \frac{24{,}540\ \text{lb} \times 15\ \text{in} - 1{,}000\ \text{lb} \times 45\ \text{in}}{75\ \text{in}} = 4{,}310\ \text{lb}
    \]

    The cylinders produce 24,540 lb, and the largest load is 4,310 lb, which is 18% of the cylinder force.

=== "SI (metric)"

    Given: two lift cylinders with a bore of 63 mm, and a relief valve setting of 17.5 MPa. In one position of the arms, \( a \) = 400 mm, \( b \) = 2,000 mm and \( c \) = 1,200 mm. The arms and the bucket weigh 4.5 kN.

    Find: the largest load in the bucket in this position, with ideal cylinders.

    Step 1: Largest force of the two cylinders.

    \[
    F = 2 \times 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 109{,}100\ \text{N} = 109.1\ \text{kN}
    \]

    Step 2: Balance of the moments, solved for the load.

    \[
    W = \frac{F \times a - W_a \times c}{b} = \frac{109.1\ \text{kN} \times 400\ \text{mm} - 4.5\ \text{kN} \times 1{,}200\ \text{mm}}{2{,}000\ \text{mm}} = 19.1\ \text{kN}
    \]

    The cylinders produce 109.1 kN, and the largest load is 19.1 kN, which is 18% of the cylinder force. A load of 19.1 kN is a mass of approximately 1,950 kg.

These are example values, not the values of a specific loader. A real loader lifts less than this ideal result.

## Worked example: one lift cylinder

=== "US customary"

    Given: a cylinder with a bore of 2.5 in, a rod diameter of 1.5 in and a stroke of 20 in. The tractor DCV (SCV) delivers 10 gpm to the cylinder. The relief valve setting is 2,500 psi. The cylinder must push with 6,000 lb.

    Find: (a) the pressure that the load requires, and whether the cylinder moves, (b) the largest force of the extension, (c) the speed and the time of the extension, and (d) the speed and the time of the retraction.

    Step 1: Areas.

    \[
    A_{cap} = \frac{\pi \times (2.5\ \text{in})^2}{4} = 4.91\ \text{in}^2 \qquad A_{ring} = 4.91\ \text{in}^2 - \frac{\pi \times (1.5\ \text{in})^2}{4} = 4.91\ \text{in}^2 - 1.77\ \text{in}^2 = 3.14\ \text{in}^2
    \]

    Step 2: Pressure that the load requires.

    \[
    p = \frac{F}{A_{cap}} = \frac{6{,}000\ \text{lb}}{4.91\ \text{in}^2} = 1{,}222\ \text{psi}
    \]

    This is below the relief valve setting of 2,500 psi, so the cylinder moves.

    Step 3: Largest force of the extension.

    \[
    F_{max} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.91\ \text{in}^2 = 12{,}270\ \text{lb}
    \]

    Step 4: Flow rate per second.

    \[
    Q = 10\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 38.5\ \frac{\text{in}^3}{\text{s}}
    \]

    Step 5: Speed and time of the extension.

    \[
    v_{ext} = \frac{38.5\ \text{in}^3/\text{s}}{4.91\ \text{in}^2} = 7.84\ \text{in/s} \qquad t_{ext} = \frac{20\ \text{in}}{7.84\ \text{in/s}} = 2.55\ \text{s}
    \]

    Step 6: Speed and time of the retraction.

    \[
    v_{ret} = \frac{38.5\ \text{in}^3/\text{s}}{3.14\ \text{in}^2} = 12.3\ \text{in/s} \qquad t_{ret} = \frac{20\ \text{in}}{12.3\ \text{in/s}} = 1.63\ \text{s}
    \]

    The cylinder moves the 6,000 lb load in 2.55 s at approximately half of the relief valve setting. It retracts 1.56 times as fast as it extends, which is the ratio of the two areas.

=== "SI (metric)"

    Given: a cylinder with a bore of 63 mm, a rod diameter of 36 mm and a stroke of 500 mm. The tractor DCV (SCV) delivers 40 L/min to the cylinder. The relief valve setting is 17.5 MPa (175 bar). The cylinder must push with 27 kN.

    Find: (a) the pressure that the load requires, and whether the cylinder moves, (b) the largest force of the extension, (c) the speed and the time of the extension, and (d) the speed and the time of the retraction.

    Step 1: Areas.

    \[
    A_{cap} = \frac{\pi \times (63\ \text{mm})^2}{4} = 3{,}117\ \text{mm}^2 \qquad A_{ring} = 3{,}117\ \text{mm}^2 - \frac{\pi \times (36\ \text{mm})^2}{4} = 3{,}117\ \text{mm}^2 - 1{,}018\ \text{mm}^2 = 2{,}099\ \text{mm}^2
    \]

    Step 2: Pressure that the load requires.

    \[
    p = \frac{F}{A_{cap}} = \frac{27{,}000\ \text{N}}{3{,}117\ \text{mm}^2} = 8.66\ \frac{\text{N}}{\text{mm}^2} = 8.66\ \text{MPa}
    \]

    This is below the relief valve setting of 17.5 MPa, so the cylinder moves.

    Step 3: Largest force of the extension.

    \[
    F_{max} = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 54{,}550\ \text{N} = 54.6\ \text{kN}
    \]

    Step 4: Flow rate per second.

    \[
    Q = 40\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000{,}000\ \text{mm}^3}{1\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 666{,}700\ \frac{\text{mm}^3}{\text{s}}
    \]

    Step 5: Speed and time of the extension.

    \[
    v_{ext} = \frac{666{,}700\ \text{mm}^3/\text{s}}{3{,}117\ \text{mm}^2} = 214\ \text{mm/s} \qquad t_{ext} = \frac{500\ \text{mm}}{214\ \text{mm/s}} = 2.34\ \text{s}
    \]

    Step 6: Speed and time of the retraction.

    \[
    v_{ret} = \frac{666{,}700\ \text{mm}^3/\text{s}}{2{,}099\ \text{mm}^2} = 318\ \text{mm/s} \qquad t_{ret} = \frac{500\ \text{mm}}{318\ \text{mm/s}} = 1.57\ \text{s}
    \]

    The cylinder moves the 27 kN load in 2.34 s at approximately half of the relief valve setting. It retracts 1.48 times as fast as it extends, which is the ratio of the two areas.

These are ideal values: no friction, no leakage, no pressure losses, and a load that stays the same over the stroke.

## Back to the loader

The question was what determines the force and the speed of a cylinder, and why the force of the cylinders is not the lifting capacity of the loader.

The force is the pressure multiplied by the area, and the relief valve setting limits the pressure. The speed is the flow rate divided by the area. The loader raises its bucket with the cap-end area and lowers it with the smaller rod-end area, so it lowers faster. The weight of the load also drives the rods in when the bucket is lowered, so the DCV must restrict the oil that leaves (the overrunning load of Lesson 8.3). A higher engine speed increases the flow rate of a fixed-displacement pump, so the bucket rises faster. It does not change the relief valve setting or the area, so it does not help a loader that has stalled. The hiss is the flow of the pump through the relief valve.

The lifting capacity is smaller than the force of the cylinders because the arms are a lever with the load at the long end, because the cylinders also carry the arms and the bucket, and because the tractor limits the load. The capacity is taken from the manual.

!!! warning "Safety: a raised load"
    Trapped oil holds a raised bucket. A hose that fails or a lever that is moved by mistake lets it fall. No person stands or works under a raised loader. A stalled loader is not held against the relief valve: the lever is released, and the load is reduced. A load above the capacity in the manual can tip the tractor, even if the cylinders raise it.

## Check your understanding

Check your understanding 1: The load doubles
{ .q-title }

=== "US customary"

    A cylinder moves a load at 1,000 psi. The load doubles. The flow rate does not change, and the relief valve setting is 2,500 psi. State what happens to the pressure and to the speed.

    ??? question answer "Answer"
        The pressure doubles to 2,000 psi, because the area is the same and \( p = F / A \). This is below the relief valve setting, so the cylinder moves. The ideal speed is the same, because it depends on the flow rate and the area. In a real system the speed decreases slightly, because the leakage increases with the pressure.

=== "SI (metric)"

    A cylinder moves a load at 7 MPa. The load doubles. The flow rate does not change, and the relief valve setting is 17.5 MPa. State what happens to the pressure and to the speed.

    ??? question answer "Answer"
        The pressure doubles to 14 MPa, because the area is the same and \( p = F / A \). This is below the relief valve setting, so the cylinder moves. The ideal speed is the same, because it depends on the flow rate and the area. In a real system the speed decreases slightly, because the leakage increases with the pressure.

Check your understanding 2: A larger bore
{ .q-title }

Cylinder A has a bore of 2 in (50 mm). Cylinder B has a bore of 4 in (100 mm). Both extend with the same flow rate. Which is faster, and by what factor?

??? question answer "Answer"
    Cylinder A is 4 times as fast. The area increases with the square of the bore, so twice the bore gives 4 times the area and one quarter of the speed. The answer "2 times" compares the diameters and not the areas.

Check your understanding 3: Does it lift?
{ .q-title }

=== "US customary"

    The cylinder of the worked example must push with 13,000 lb. State what happens.

    ??? question answer "Answer"
        \( p = 13{,}000 / 4.91 = 2{,}648 \) psi. This is above the relief valve setting of 2,500 psi. The cylinder stalls, the flow of the pump passes through the relief valve, and the oil heats.

=== "SI (metric)"

    The cylinder of the worked example must push with 58 kN. State what happens.

    ??? question answer "Answer"
        \( p = 58{,}000 / 3{,}117 = 18.6 \) MPa. This is above the relief valve setting of 17.5 MPa. The cylinder stalls, the flow of the pump passes through the relief valve, and the oil heats.

Check your understanding 4: The claim of a seller
{ .q-title }

A seller states: "The two cylinders of this loader produce 24,000 lb (107 kN), so the loader lifts 24,000 lb." Give two reasons why this is wrong.

??? question answer "Answer"
    The cylinders act on the arms near the pivot, and the load is several times as far from the pivot, so the load is a fraction of the cylinder force. The cylinders also carry the weight of the arms and the bucket. Further reasons are friction and pressure losses, and the stability of the tractor.

## What to remember

- A double-acting cylinder has two areas: the cap-end area and the smaller rod-end area.
- Force is pressure multiplied by area. The load determines the pressure, and the relief valve setting limits it.
- A load that requires more than the relief valve setting stalls the cylinder, and the oil heats.
- Speed is flow rate divided by area. The flow rate is converted to a volume per second first.
- A double-acting cylinder extends with more force and retracts with more speed.
- Twice the bore gives 4 times the force and one quarter of the speed.
- The flow rate that leaves the cap end during retraction is larger than the flow rate that enters the rod end.
- A tandem cylinder adds the areas of two pistons. A spring opposes the oil in a cylinder with spring return. In a telescopic cylinder, each smaller stage requires a higher pressure and moves faster.
- The equations give ideal values. A real cylinder produces less force and is slower.
- The force of the lift cylinders is not the lifting capacity of a loader. The lever of the arms, the weight of the arms and the tractor reduce it, and the capacity is taken from the manual.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. The pressure is the same, and the bore is larger. What happens to the force?**

- It is larger
- It is the same
- It is smaller

Force is pressure multiplied by area, and a larger bore has a larger area.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. The flow rate is the same in both directions. Which stroke of a double-acting cylinder is faster?**

- The extension
- The retraction
- Both are the same

The rod-end area is smaller, so the same flow rate moves the piston faster.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A load requires more pressure than the relief valve setting. What happens?**

- The cylinder moves slowly
- The cylinder stalls, and the relief valve opens
- The pump delivers more flow

The pressure cannot rise above the setting, so the force is too small.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. The engine speed doubles, so the flow rate of the pump doubles. What changes at the cylinder?**

- The speed doubles, and the largest force is the same
- The largest force doubles, and the speed is the same
- Both double

The flow rate determines the speed. The largest force depends on the relief valve setting and the area.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The two lift cylinders of a loader produce 20,000 lb (90 kN). What is the lifting capacity of the loader?**

- 20,000 lb (90 kN)
- 10,000 lb (45 kN), half for each cylinder
- A smaller value that the manual states

The arms are a lever with the load at the long end, and the cylinders also carry the arms and the bucket.
{: .why }
</div>

## Practice questions

Practice 1: Which area?
{ .q-title }

A cylinder extends to raise the box of a dump trailer. On which area does the oil act?

??? question answer "Answer"
    On the cap-end area. Oil enters the cap end and acts on the whole piston.

Practice 2: The force of a log splitter
{ .q-title }

=== "US customary"

    The cylinder of a log splitter has a bore of 4 in. The relief valve setting is 2,500 psi. Calculate the largest ideal force.

    ??? question answer "Answer"
        \( A = 12.57 \) in². \( F = 2{,}500 \times 12.57 = 31{,}400 \) lb.

=== "SI (metric)"

    The cylinder of a log splitter has a bore of 100 mm. The relief valve setting is 17.5 MPa. Calculate the largest ideal force.

    ??? question answer "Answer"
        \( A = 7{,}854 \) mm². \( F = 17.5 \times 7{,}854 = 137{,}400 \) N, which is 137 kN.

Practice 3: The speed of a log splitter
{ .q-title }

=== "US customary"

    The same cylinder receives 11 gpm and has a stroke of 24 in. Calculate the time of the extension.

    ??? question answer "Answer"
        \( Q = 11 \times 231 / 60 = 42.4 \) in³/s. \( v = 42.4 / 12.57 = 3.37 \) in/s. \( t = 24 / 3.37 = 7.1 \) s.

=== "SI (metric)"

    The same cylinder receives 40 L/min and has a stroke of 600 mm. Calculate the time of the extension.

    ??? question answer "Answer"
        \( Q = 666{,}700 \) mm³/s. \( v = 666{,}700 / 7{,}854 = 84.9 \) mm/s. \( t = 600 / 84.9 = 7.1 \) s.

Practice 4: Twice the flow rate
{ .q-title }

=== "US customary"

    The flow rate to the cylinder of the worked example doubles. The load stays at 6,000 lb. State the new speed of the extension, the pressure and the largest force.

    ??? question answer "Answer"
        The speed doubles to 15.7 in/s. The pressure stays at 1,222 psi, and the largest force stays at 12,270 lb. The load determines the pressure, and the flow rate determines only the speed.

=== "SI (metric)"

    The flow rate to the cylinder of the worked example doubles. The load stays at 27 kN. State the new speed of the extension, the pressure and the largest force.

    ??? question answer "Answer"
        The speed doubles to 428 mm/s. The pressure stays at 8.66 MPa, and the largest force stays at 54.6 kN. The load determines the pressure, and the flow rate determines only the speed.

Practice 5: The return flow rate
{ .q-title }

=== "US customary"

    A cylinder has a bore of 3 in and a rod diameter of 1.5 in. It retracts with 12 gpm at the rod end. Calculate the flow rate that leaves the cap end.

    ??? question answer "Answer"
        \( A_{cap} = 7.07 \) in², and \( A_{ring} = 7.07 - 1.77 = 5.30 \) in². \( Q_{out} = 12 \times 7.07 / 5.30 = 16.0 \) gpm.

=== "SI (metric)"

    A cylinder has a bore of 80 mm and a rod diameter of 40 mm. It retracts with 45 L/min at the rod end. Calculate the flow rate that leaves the cap end.

    ??? question answer "Answer"
        \( A_{cap} = 5{,}027 \) mm², and \( A_{ring} = 5{,}027 - 1{,}257 = 3{,}770 \) mm². \( Q_{out} = 45 \times 5{,}027 / 3{,}770 = 60 \) L/min.

Practice 6: The load of a loader
{ .q-title }

=== "US customary"

    A loader has two lift cylinders with a bore of 3 in, and the relief valve setting is 2,500 psi. In one position, \( a \) = 12 in, \( b \) = 72 in and \( c \) = 40 in. The arms and the bucket weigh 900 lb. Calculate the largest ideal load in the bucket.

    ??? question answer "Answer"
        \( F = 2 \times 2{,}500 \times 7.07 = 35{,}340 \) lb. \( W = (35{,}340 \times 12 - 900 \times 40) / 72 = 5{,}390 \) lb.

=== "SI (metric)"

    A loader has two lift cylinders with a bore of 80 mm, and the relief valve setting is 16 MPa. In one position, \( a \) = 350 mm, \( b \) = 1,900 mm and \( c \) = 1,100 mm. The arms and the bucket weigh 4 kN. Calculate the largest ideal load in the bucket.

    ??? question answer "Answer"
        \( F = 2 \times 16 \times 5{,}027 = 160{,}900 \) N, which is 160.9 kN. \( W = (160.9 \times 350 - 4 \times 1{,}100) / 1{,}900 = 27.3 \) kN.

Practice 7: A tandem cylinder
{ .q-title }

=== "US customary"

    A tandem cylinder has a bore of 3 in and a rod diameter of 1.5 in. The pressure is 2,000 psi. Calculate the ideal force of the extension, and compare it with one cylinder of the same bore.

    ??? question answer "Answer"
        \( A_{ext} = 7.07 + 5.30 = 12.37 \) in². \( F = 2{,}000 \times 12.37 = 24{,}740 \) lb. One cylinder produces \( 2{,}000 \times 7.07 = 14{,}140 \) lb. The tandem cylinder produces 1.75 times this force.

=== "SI (metric)"

    A tandem cylinder has a bore of 80 mm and a rod diameter of 40 mm. The pressure is 14 MPa. Calculate the ideal force of the extension, and compare it with one cylinder of the same bore.

    ??? question answer "Answer"
        \( A_{ext} = 5{,}027 + 3{,}770 = 8{,}797 \) mm². \( F = 14 \times 8{,}797 = 123{,}200 \) N, which is 123.2 kN. One cylinder produces \( 14 \times 5{,}027 = 70{,}400 \) N, which is 70.4 kN. The tandem cylinder produces 1.75 times this force.

Practice 8: A cylinder with spring return
{ .q-title }

=== "US customary"

    A single-acting cylinder with spring return has a bore of 2 in. The pressure is 1,500 psi, and the force of the spring at full stroke is 150 lb. Calculate the useful force at full stroke.

    ??? question answer "Answer"
        \( F = 1{,}500 \times 3.14 - 150 = 4{,}712 - 150 = 4{,}562 \) lb.

=== "SI (metric)"

    A single-acting cylinder with spring return has a bore of 50 mm. The pressure is 10 MPa, and the force of the spring at full stroke is 700 N. Calculate the useful force at full stroke.

    ??? question answer "Answer"
        \( F = 10 \times 1{,}963 - 700 = 19{,}630 - 700 = 18{,}930 \) N, which is 18.9 kN.

Practice 9: The last stage
{ .q-title }

=== "US customary"

    The telescopic cylinder of the example has a relief valve setting of 1,500 psi. State what happens during the extension with the load of 12,000 lb.

    ??? question answer "Answer"
        Stages 1 and 2 extend, because they require 611 psi and 955 psi. Stage 3 requires 1,698 psi, which is above the setting. The cylinder stalls after stage 2, and the flow of the pump passes through the relief valve.

=== "SI (metric)"

    The telescopic cylinder of the example has a relief valve setting of 10 MPa. State what happens during the extension with the load of 50 kN.

    ??? question answer "Answer"
        Stages 1 and 2 extend, because they require 4.07 MPa and 6.37 MPa. Stage 3 requires 11.3 MPa, which is above the setting. The cylinder stalls after stage 2, and the flow of the pump passes through the relief valve.

## Challenge problem

A loader raises its rated load, but the owner wants a faster lift. Two changes are proposed: (a) lift cylinders with a smaller bore, and (b) a pump with a larger flow rate. For each change, state what happens to the speed of the lift, to the largest load and to the engine power that is required. (c) The owner then proposes a higher relief valve setting, so that the loader lifts more. State what this changes and what it does not change, and name two risks. (d) Recommend one change, and give the reason.

??? question "What a good answer includes"
    - (a) A smaller bore has a smaller area. The speed increases, and the largest force decreases in the same proportion. The loader may no longer raise its rated load.
    - (b) A larger flow rate increases the speed and leaves the largest force the same. Hydraulic power is pressure multiplied by flow rate (Lesson 5.4), so the engine must deliver more power, and the lines, the DCV and the filter must suit the larger flow rate.
    - (c) A higher setting increases the largest force of the cylinders. It does not change the stability of the tractor or the strength of the arms, the pins, the hoses and the cylinders. The risks are a component that fails above its rated pressure and a tractor that tips. The setting of the manufacturer is not raised.
    - (d) A recommendation with a reason, for example a larger flow rate, if the engine has the power and the components suit the flow rate.


*[psi]: pounds per square inch
*[gpm]: gallons per minute
*[MPa]: megapascals
*[DCV]: directional control valve
*[SCV]: selective control valve
