# Lesson 10.1 The Front-End Loader: Cylinder Types and Parts

<p class="lesson-path">Chapter 10. The Front-End Loader: Cylinders | Lesson 10.1 of 4</p>

A tractor with a front-end loader pulls a dump trailer. Each lift cylinder of the loader has two hoses. The lift cylinder of the trailer has one. The loader can press its bucket into the ground with enough force to raise the front wheels of the tractor. The box of the trailer descends only under its own weight, and an empty box on a slope sometimes does not descend at all.

The question for this lesson: why does one cylinder have two hoses and the other one, and what is inside a cylinder that makes the difference?

After this lesson, you will be able to:

- Name the main parts of a hydraulic cylinder and state the function of each part.
- State the three dimensions that describe a cylinder: bore, rod diameter and stroke.
- Distinguish single-acting, double-acting, telescopic and double-rod cylinders, and identify the symbol of each type.
- Describe a tandem cylinder and a duplex cylinder, and state one use of each.
- Distinguish a static seal from a dynamic seal, and state the sign of a fault of each seal of a cylinder.
- Distinguish a fixed mount from a pivot mount, and state which mounts keep the force on the center line of the cylinder.
- Distinguish an external leak from an internal leak.
- Calculate the volume of oil that a cylinder requires.
- State the safe way to support a load that a cylinder holds.

The lesson builds on earlier lessons: the force of a cylinder is the pressure multiplied by the area of the piston (Lesson 3.1); the cap end and the rod end of a cylinder, and the DCV that extends, holds and retracts it (Lessons 4.1 and 9.2); the single-acting cylinder of the liftgate (Lesson 9.1); and the oil level of the reservoir falls by the volume of the rod that leaves a cylinder (Lesson 4.2).

## Operate the loader

The animation shows the loader of Lesson 1.1 again: the machine at the left and its circuit at the right. This time, observe the cylinders.

<iframe class="interactive" src="interactive/loader.html" title="A front-end loader: a lever with Raise, Hold and Lower, sliders for the engine speed and the load in the bucket, a drawing of the tractor loader with its lift cylinder, the circuit with an engine, a pump, a relief valve, a directional control valve, a filter and two lift cylinders in parallel, and a table that states the pressures and the flow rate"></iframe>

[Open the animation in a new tab](interactive/loader.html){target="_blank" rel="noopener"}

1. Select **Raise**. In the circuit, find the end of each lift cylinder that receives oil from the pump, and the end from which oil returns.
2. Count the lines to each cylinder, and state why a cylinder that the pump moves in both directions requires two.
3. Select **Hold** with the loader raised. Read which oil carries the load.
4. Select **Lower**. State which end of the cylinders now receives oil from the pump.
5. The loader has two lift cylinders, one at each side. State how the circuit shows that they share the oil and the load.

## What a cylinder does

A **hydraulic cylinder** converts the pressure and the flow rate of the oil into a force and a motion in a straight line. It is the most common actuator on agricultural machines. Cylinders raise loader arms and implements, fold toolbars, steer wheels and tip the boxes of trailers.

## The parts of a cylinder

<figure markdown>
![Section view of a double-acting cylinder. Labels name the mount, the cap, the cap-end port, the barrel, the piston with its seal, the rod, the rod-end port, the head, and the rod seal and wiper.](assets/cylinder-parts.svg)
<figcaption>Figure 10.1-1. The parts of a double-acting cylinder. Simplified, not to scale.</figcaption>
</figure>

<p class="table-caption">Table 10.1-1. The parts of a cylinder.</p>

| Part | Function | Sign of a fault |
| --- | --- | --- |
| Barrel | The tube that contains the oil. Its inside surface is smooth, so that the piston seal slides on it | A scored barrel damages the piston seal |
| Cap | Closes the end without a rod, the cap end | An oil leak at the weld or the seal |
| Head (gland) | Closes the end from which the rod leaves, the rod end, and guides the rod | An oil leak around the rod |
| Piston | Separates the two sides of the cylinder. The pressure acts on it | |
| Piston seal | Prevents oil from passing between the two sides | An internal leak: no oil outside, but the cylinder is slow under load, or the load drifts |
| Rod | Transmits the force from the piston to the machine. It is hard and smooth, usually chrome plated | A bent, scored or rusted rod destroys the rod seal |
| Rod seal | Keeps the oil in the cylinder where the rod leaves the head | An external leak: oil on the rod and on the ground |
| Wiper | Removes soil from the rod as it retracts | Particles enter, and they damage the rod seal and the oil (Lesson 6.1) |
| Ports | The openings for the hoses | |
| Mounts | Connect the cylinder to the machine, usually with pins, so that the cylinder can pivot | Worn pins and bushings: play, and a side load on the rod |

Three dimensions describe the size of a cylinder.

- The **bore** is the inside diameter of the barrel, which is also the diameter of the piston.
- The **rod diameter**.
- The **stroke** is the distance that the rod travels between its two end positions.

=== "US customary"

    Cylinders for agricultural machines are often named by bore and stroke in inches. A "3 x 8" cylinder has a bore of 3 in and a stroke of 8 in. The rod diameter is stated separately, for example 1-1/4 in.

=== "SI (metric)"

    Cylinders are named by bore, rod diameter and stroke in millimeters. An 80/40 x 200 cylinder has a bore of 80 mm, a rod diameter of 40 mm and a stroke of 200 mm.

The bore and the rod diameter determine the force and the speed, which Lesson 10.2 treats. The rod diameter and the length determine the load at which the rod buckles, which Lesson 10.3 treats.

## Seals: static and dynamic

A cylinder has two kinds of seal.

- A **static seal** is between two parts that do not move in relation to each other, for example the barrel and the cap. It is compressed once, when the cylinder is assembled. O-rings and gaskets are typical static seals.
- A **dynamic seal** is between two surfaces that slide on each other, for example the rod and the head, or the piston and the barrel. It holds the pressure during the motion, it resists wear, and it leaves only a thin film of oil. U-cup seals, V-ring packings, piston rings and wipers are typical dynamic seals.

The test is the relative motion of the two surfaces, not the motion of the seal. The O-ring between the piston and the rod travels the whole stroke, but it is a static seal: the piston and the rod move together.

<p class="table-caption">Table 10.1-2. The seals of a double-acting cylinder.</p>

| Seal | Kind | Seals between | Function | Sign of a fault |
| --- | --- | --- | --- | --- |
| Wiper | Dynamic | The rod and the outer end of the head | Removes soil, dust and water from the rod as it retracts. It does not hold pressure | Particles enter. They score the rod and destroy the rod seal |
| Rod seal | Dynamic | The rod and the head | Keeps the oil at pressure in the rod end | An external leak: oil drops from the rod at the head, and dust adheres to the rod |
| Rod packing | Dynamic | The rod and the head | A set of V-rings behind the rod seal on some cylinders. The pressure presses the lips of the rings against the rod | A leak at the rod, mainly at high pressure, and play of the rod in the head |
| Head O-ring | Static | The barrel and the head | Seals the joint of the barrel and the head | An external leak at this joint. On a tie-rod cylinder, often after the tie rods have loosened |
| Cap O-ring | Static | The barrel and the cap | Seals the joint of the barrel and the cap | An external leak at this joint |
| Piston seals | Dynamic | The piston and the barrel | Prevent oil from passing from one side of the piston to the other | An internal leak: no oil outside, but the cylinder is slow, the oil heats, and the load drifts |
| O-ring of the piston and the rod | Static | The piston and the rod | Seals the joint of the piston and the rod | An internal leak with the same signs as worn piston seals |

The [seals page of the hydraulic cylinders site](https://alibulentkoc.github.io/hydraulic-cylinders/seals.html){target="_blank" rel="noopener"} shows these seals in a moving section view and in a view in three dimensions.

1. Select each seal in the list, and read the two parts between which it seals.
2. Observe the marks on the rod as they pass the rod seal, and the piston seals as they pass the marks on the barrel. This sliding motion makes a seal dynamic.
3. Under "Make a seal fail", select **Worn piston seals**, and then **Worn rod seal**. State where the oil goes in each case.
4. Select **Missing rod wiper**, and state what enters the cylinder.
5. Select **Start quiz**, and answer the five questions.

## Four types of cylinder

The animation shows each type as a section view, with its symbol at the right.

<iframe class="interactive" src="interactive/cylinder-types.html" title="Cylinder types: buttons that select a double-acting, single-acting, telescopic or double-rod cylinder, a valve lever with Extend, Hold and Retract, a moving section view with the oil colored by pressure, the symbol of the selected cylinder, and a table that states how the cylinder extends and retracts"></iframe>

[Open the animation in a new tab](interactive/cylinder-types.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the **Double-acting** cylinder, select **Extend**. Find the port at which oil enters and the port at which oil leaves.
3. Select **Hold** before the rod reaches its end. Read what holds the load.
4. Select **Retract**. Compare the speed with the speed of the extension.
5. Select **Single-acting**. Extend it, and then retract it. State what pushes the oil out.
6. Select **Telescopic**, and extend it completely. Observe the order in which the stages move.
7. Select **Double-rod**. Move it in both directions, and compare the speeds.
8. For each type, compare the symbol with the section view.

A **single-acting** cylinder has one port. The pressure of the oil extends the rod. To retract it, the valve opens the port to the reservoir, and the weight of the load pushes the oil out. Some small cylinders have a spring for the return. In such a cylinder, the spring opposes the oil, so the useful force decreases as the spring is compressed. The pump cannot retract a single-acting cylinder, and without a load the rod stays extended. The side of the piston without oil has a small vent, so that air can enter and leave.

A **double-acting** cylinder has a port at each end. The pressure of the oil moves the rod in both directions: it extends with pressure at the cap end and retracts with pressure at the rod end. It can push and pull. This is the most common type. The two sides of its piston have different areas, because the rod covers a part of one side.

A **telescopic** cylinder has several tubes, the **stages**, one inside another. It gives a long stroke from a short cylinder: the stroke can be several times the retracted length. The largest stage extends first. Each smaller stage follows when the stage before it reaches its stop. A smaller stage has a smaller area, so it moves faster at the same flow rate, and it requires a higher pressure for the same load. The pressure therefore rises in a step each time a smaller stage starts, and the relief valve setting must be sufficient for the smallest stage. Each stage has its own seals. Most telescopic cylinders are single-acting.

A **double-rod** cylinder has a rod at each side of the piston. The two sides of the piston have the same area, so the cylinder has the same speed and the same force in both directions. A steering system requires this property.

<p class="table-caption">Table 10.1-3. Types of cylinder and their uses.</p>

| Type | Ports | Extended by | Retracted by | Typical use |
| --- | --- | --- | --- | --- |
| Single-acting | 1 | The pressure of the oil | The load, or a spring | Lift cylinders of implements, some three-point hitches, jacks, liftgates |
| Double-acting | 2 | The pressure of the oil | The pressure of the oil | Loaders, folding toolbars, most implement cylinders |
| Telescopic | 1 on most | The pressure of the oil, stage by stage | The load | Dump trailers and tipping boxes |
| Double-rod | 2 | The pressure of the oil | The pressure of the oil | Power steering |

<figure markdown>
![Four cylinder symbols. Single-acting: a rectangle with a piston and a rod, and one port line. Double-acting: the same with two port lines. Double-rod: a rod at both sides of the piston. Telescopic: a rectangle for the barrel and three smaller rectangles in a row for the stages, with one port line.](assets/cylinder-symbols.svg)
<figcaption>Figure 10.1-2. Symbols of four types of cylinder. Simplified. In the symbol of the telescopic cylinder, each smaller rectangle is one stage.</figcaption>
</figure>

## Further types: tandem and duplex

Two further types combine two cylinders on one center line.

A **tandem cylinder** has two pistons on one common rod, each in its own barrel. The oil acts on both pistons at the same time. The force is almost twice the force of one cylinder with the same bore, because the second piston adds its area. A tandem cylinder is used where a large force is required and the space does not permit a larger bore, for example in a narrow machine frame. It is long, and it requires approximately twice the flow rate for the same speed. The rod passes through the head between the two barrels, and this head has its own rod seal.

A **duplex cylinder** has two cylinders on one center line with separate rods. The rod of the rear cylinder pushes the piston of the front cylinder. With the rear cylinder extended, the front rod is at an intermediate position that the shorter stroke of the rear cylinder determines. With the front cylinder extended, the rod is at its full stroke. The cylinder therefore has three fixed positions: retracted, intermediate and full. It is used where a part must stop at two defined distances without a sensor. The two rods are not connected, so the rear rod can only push.

The [hydraulic cylinders site](https://alibulentkoc.github.io/hydraulic-cylinders/index.html){target="_blank" rel="noopener"} shows each type in a moving section view and in a view in three dimensions, with its symbol and a calculator.

1. Open the [tandem cylinder](https://alibulentkoc.github.io/hydraulic-cylinders/index.html#tandem){target="_blank" rel="noopener"}. Count the ports, and find the two areas on which the oil acts during the extension.
2. Open the [duplex cylinder](https://alibulentkoc.github.io/hydraulic-cylinders/index.html#duplex){target="_blank" rel="noopener"}. Find the port that gives the intermediate position and the port that gives the full stroke.
3. Open the [telescopic cylinder](https://alibulentkoc.github.io/hydraulic-cylinders/index.html#telescoping){target="_blank" rel="noopener"}. Read the pressure that each stage requires and the speed of each stage in the calculator.
4. Open the [single-acting cylinder with spring return](https://alibulentkoc.github.io/hydraulic-cylinders/index.html#spring-return){target="_blank" rel="noopener"}. Compare the force of the spring at full stroke with the useful force.

## Construction and cushions

Most cylinders on agricultural machines are **welded** cylinders: the cap is welded to the barrel, and threads or a retaining ring hold the head. They are compact and strong. A **tie-rod** cylinder has a cap and a head that four long bolts hold against the barrel. It is simple to take apart, and it is common on industrial machines and on some implements.

A piston that reaches the end of its stroke at full speed strikes the cap or the head. The moving parts and the load stop within a very short distance, so the force is very large, and mounts and welds crack in time. Some cylinders therefore have a **cushion** at one end or at both ends. Near the end of the stroke, a plug on the piston closes the main path of the oil that leaves the cylinder, and the remaining oil must pass a small opening. The piston decelerates over the last part of the stroke, and the force is much smaller. Most simple cylinders on agricultural machines have no cushions. The operator then provides the soft stop: the speed is reduced before the end of the stroke.

## Mounts

The mount determines the path of the force from the cylinder to the machine. A cylinder is designed for a force along its center line only. A side load bends the rod and wears the seals and the head at one side.

- A **fixed mount** holds the cylinder rigidly. The cylinder pushes and pulls in a straight line, and the load must be guided on this line.
- A **pivot mount** permits the cylinder to turn. The load moves on an arc, and the cylinder turns with it, so the force stays on the center line.

<p class="table-caption">Table 10.1-4. Mounts of cylinders.</p>

| Mount | Kind | Force on the center line? | Suitable for | Caution |
| --- | --- | --- | --- | --- |
| Lug (foot) mount: lugs on the two ends, bolted to a surface parallel to the cylinder | Fixed | No. The bolts are below the center line | A guided load on a straight line, where a flat surface is available | The offset produces a moment that tips the cylinder. Keys or dowels carry the shear force, not the bolts |
| Flange mount: a plate on one end, bolted to a surface at a right angle to the cylinder | Fixed | Yes | Large loads on a straight line. A flange at the cap end for a push load, a flange at the rod end for a pull load | A flange at the wrong end loads the bolts in tension |
| Flush side mount: the ends rest on the surface and are bolted from below | Fixed | No. The offset is smaller than with lugs | Compact machines with a guided load | Keys or shear pins carry the thrust |
| Extended tie rods: the tie rods pass through a plate and are held by nuts | Fixed | Yes | A simple mount of low cost, mainly for push loads | The nuts also hold the cylinder together, so their torque is checked. Not for very large loads |
| Clevis mount: a fork and a pin at the cap end, and an eye or a clevis at the rod end | Pivot | Yes, through the pins | Loads that move on an arc: loader arms, tipping boxes, booms, gates | The cylinder turns in one plane only. A long cylinder that pushes is checked for buckling (Lesson 10.3) |
| Trunnion mount: two pins at the sides of the head, the cap or the barrel, in bearings | Pivot | Yes, through the trunnions | Motion on an arc, and long cylinders. A trunnion at the middle balances the weight | The pins carry the whole load in shear. The bearings must be in line and lubricated |

For a mount with an offset, the moment on the mount is the force of the cylinder multiplied by the distance \( h \) between the center line and the mounting surface.

\[
M = F \times h
\]

The bolts and the keys carry this moment in addition to the thrust. A flange mount and extended tie rods surround the center line, so \( h \) = 0, and no moment results.

Almost all cylinders on agricultural machines have pivot mounts, because the parts that they move turn about pins: the arms of a loader, the wing of a toolbar, the box of a trailer. The lift cylinders of the loader have a pin at each end.

The [mounting page of the hydraulic cylinders site](https://alibulentkoc.github.io/hydraulic-cylinders/mounting.html){target="_blank" rel="noopener"} shows the six mounts in three dimensions with the forces as arrows.

1. Select the **Lug (foot) mount**, and switch the force arrows on. Find the offset between the force of the rod and the bolts.
2. Select the **Flange mount**, and state why it has no moment.
3. Select the **Clevis mount**. Observe how the cylinder turns as the lever moves on its arc.
4. Select "What if the pivot were locked?". State what happens to the rod, and why a cylinder that moves a lever requires a pivot mount.
5. Read the torque on the lever in the calculator at three positions of the stroke.

## External and internal leaks

A cylinder can leak in two ways.

- An **external leak** passes the rod seal. Oil is visible on the rod, on the head and on the ground. A thin film of oil on the rod is normal. Drops are not.
- An **internal leak** passes the piston seals or the O-ring between the piston and the rod, from one side of the piston to the other. No oil appears outside. The cylinder is slow under load, because a part of the flow rate passes the piston, and a load can drift.

A load that drifts with the lever in Hold can result from a piston seal that leaks or from a DCV that leaks (Lesson 6.1). A test is required to distinguish the two, and Lesson 10.4 returns to this question.

!!! warning "Safety: do not work under a load that only a cylinder holds"
    Trapped oil holds a raised loader, implement or trailer box. If a hose fails, a fitting is loosened or a valve leaks, the load descends. Before work under a raised part, lower it to the ground, or install the mechanical lock or support that the manufacturer supplies. Lower all implements before a hose is disconnected, and move the levers with the engine stopped to release trapped pressure.

## Worked example: the oil that a cylinder requires

=== "US customary"

    Given: a 3 x 8 cylinder with a rod diameter of 1.25 in. The bore is 3 in, and the stroke is 8 in.

    Find: (a) the volume of oil that enters the cap end during a complete extension, in gallons, and (b) the volume by which the oil in the reservoir decreases.

    Step 1: Area of the piston.

    \[
    A = \frac{\pi \times D^2}{4} = \frac{\pi \times (3\ \text{in})^2}{4} = 7.07\ \text{in}^2
    \]

    Step 2: Volume that enters the cap end.

    \[
    V = A \times s = 7.07\ \text{in}^2 \times 8\ \text{in} = 56.5\ \text{in}^3 \qquad 56.5\ \text{in}^3 \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 0.24\ \text{gal}
    \]

    Step 3: Decrease of the oil in the reservoir. While oil enters the cap end, oil returns from the rod end. The difference is the volume of the rod that leaves the cylinder (Lesson 4.2). The area of the rod is \( \pi \times (1.25\ \text{in})^2 / 4 = 1.23 \) in².

    \[
    \Delta V = 1.23\ \text{in}^2 \times 8\ \text{in} = 9.8\ \text{in}^3 = 0.04\ \text{gal}
    \]

=== "SI (metric)"

    Given: an 80/40 x 200 cylinder. The bore is 80 mm, the rod diameter is 40 mm, and the stroke is 200 mm.

    Find: (a) the volume of oil that enters the cap end during a complete extension, in liters, and (b) the volume by which the oil in the reservoir decreases.

    Step 1: Area of the piston.

    \[
    A = \frac{\pi \times D^2}{4} = \frac{\pi \times (80\ \text{mm})^2}{4} = 5{,}027\ \text{mm}^2
    \]

    Step 2: Volume that enters the cap end.

    \[
    V = A \times s = 5{,}027\ \text{mm}^2 \times 200\ \text{mm} = 1{,}005{,}000\ \text{mm}^3 \qquad 1{,}005{,}000\ \text{mm}^3 \times \frac{1\ \text{L}}{1{,}000{,}000\ \text{mm}^3} = 1.0\ \text{L}
    \]

    Step 3: Decrease of the oil in the reservoir. While oil enters the cap end, oil returns from the rod end. The difference is the volume of the rod that leaves the cylinder (Lesson 4.2). The area of the rod is \( \pi \times (40\ \text{mm})^2 / 4 = 1{,}257 \) mm².

    \[
    \Delta V = 1{,}257\ \text{mm}^2 \times 200\ \text{mm} = 251{,}000\ \text{mm}^3 = 0.25\ \text{L}
    \]

For a double-acting cylinder, the reservoir supplies only the volume of the rod. A single-acting cylinder is different: no oil returns while it extends, so the reservoir supplies its whole volume. A large telescopic cylinder of a dump trailer can require several gallons (tens of liters), and all of it comes from the reservoir of the tractor. The oil level of the tractor is therefore checked before such a trailer is used.

## Back to the loader and the trailer

The question was why one cylinder has two hoses and the other one, and what is inside a cylinder that makes the difference.

The lift cylinders of the loader are double-acting. Each has a piston with a seal and a port at each end, so the pressure of the oil acts on either side. Two hoses are required, and the pump moves the rod in both directions. The loader therefore pulls its bucket down with the same cylinders that raise it, and it can raise the front of the tractor.

The cylinder of the trailer is single-acting and telescopic. Oil enters through its one hose and extends the stages, and the same hose returns the oil when the valve opens it to the reservoir. Only the weight of the box pushes the oil out. An empty box on a slope produces little force along the cylinder, so it descends slowly or not at all.

## Check your understanding

Check your understanding 1: One hose
{ .q-title }

A cylinder on an implement has one hose. A small plug with a hole is in its second port. Name the type of cylinder and the function of the plug.

??? question answer "Answer"
    A single-acting cylinder. The plug is a vent. Only one side of the piston has oil, and air must enter and leave the other side as the piston moves. The vent passes the air and keeps soil out.

Check your understanding 2: No oil outside
{ .q-title }

A loader cylinder shows no oil outside, but the loader is slow with a heavy load. Which seal is a possible cause?

??? question answer "Answer"
    The piston seal. An internal leak lets oil pass from the side at high pressure to the other side, and no oil leaves the cylinder. A worn pump or a DCV that leaks gives similar signs, so a test is made before parts are replaced. A rod seal that leaks puts oil on the outside.

Check your understanding 3: Steering
{ .q-title }

Why does a steering system often have a double-rod cylinder?

??? question answer "Answer"
    Both sides of its piston have the same area. The wheels turn to the left and to the right with the same speed and the same force for the same movement of the steering wheel.

Check your understanding 4: Static or dynamic
{ .q-title }

State whether each seal is static or dynamic, and give the reason: (a) the rod seal, (b) the O-ring between the barrel and the cap, (c) the O-ring between the piston and the rod.

??? question answer "Answer"
    (a) Dynamic: the rod slides through it. (b) Static: the barrel and the cap do not move in relation to each other. (c) Static: the seal travels with the piston, but the piston and the rod move together, so the two surfaces do not slide.

## What to remember

- A cylinder converts pressure and flow rate into a force and a motion in a straight line.
- Its main parts are the barrel, the cap, the head, the piston with its seal, the rod with its seal and wiper, the ports and the mounts.
- Bore, rod diameter and stroke describe its size.
- A single-acting cylinder has one port. The oil extends it, and the load or a spring retracts it.
- A double-acting cylinder has two ports. The oil moves it in both directions.
- A telescopic cylinder has several stages and a long stroke. The largest stage moves first, and the pressure rises with each smaller stage.
- A double-rod cylinder has equal areas at both sides. A tandem cylinder has almost twice the force for the same bore. A duplex cylinder has three fixed positions.
- A static seal is between parts that do not move in relation to each other. A dynamic seal is between surfaces that slide.
- A fixed mount suits a guided load on a straight line. A pivot mount suits a load that moves on an arc. A mount with an offset produces a moment.
- An external leak passes the rod seal and is visible. An internal leak passes the piston seal and is not.
- A cylinder is loaded along its center line only. A side load damages it.
- No person works under a load that only a cylinder holds.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which part prevents oil from passing from one side of the piston to the other?**

- The rod seal
- The piston seal
- The wiper

A piston seal that leaks causes an internal leak.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. What retracts a single-acting cylinder?**

- The load, or a spring
- The pressure of the pump at the rod end
- The relief valve

It has oil at one side of the piston only. The valve opens the port to the reservoir, and the load pushes the oil out.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. A cylinder is named 3 x 10. What do the numbers state?**

- A rod diameter of 3 in and a bore of 10 in
- Three stages and a stroke of 10 in
- A bore of 3 in and a stroke of 10 in

The name states the bore and the stroke. The rod diameter is stated separately.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. In a telescopic cylinder, which stage extends first?**

- The smallest stage
- The largest stage
- All stages together

The largest stage has the largest area, so it moves at the lowest pressure.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. Oil is visible on the rod and on the ground under a cylinder. Which seal leaks?**

- The piston seal
- The seal of the cap
- The rod seal

An external leak at the rod passes the rod seal.
{: .why }
</div>

## Practice questions

Practice 1: Name the type
{ .q-title }

Name the type of cylinder for each description: (a) two ports and one rod, (b) one port, and the load retracts it, (c) several stages, (d) the same area at both sides of the piston.

??? question answer "Answer"
    (a) Double-acting. (b) Single-acting. (c) Telescopic. (d) Double-rod.

Practice 2: The volume of a cylinder
{ .q-title }

=== "US customary"

    A cylinder has a bore of 4 in and a stroke of 16 in. Calculate the volume of oil that enters the cap end during a complete extension, in gallons.

    ??? question answer "Answer"
        \( A = 12.57 \) in². \( V = 12.57 \times 16 = 201 \) in³, which is \( 201 / 231 = 0.87 \) gal.

=== "SI (metric)"

    A cylinder has a bore of 100 mm and a stroke of 400 mm. Calculate the volume of oil that enters the cap end during a complete extension, in liters.

    ??? question answer "Answer"
        \( A = 7{,}854 \) mm². \( V = 7{,}854 \times 400 = 3{,}142{,}000 \) mm³, which is 3.1 L.

Practice 3: Two loader cylinders
{ .q-title }

=== "US customary"

    A loader has two lift cylinders with a bore of 2.5 in, a rod diameter of 1.5 in and a stroke of 20 in. Calculate (a) the volume that enters the cap ends during a complete lift and (b) the decrease of the oil in the reservoir.

    ??? question answer "Answer"
        (a) \( 2 \times 4.91 \times 20 = 196 \) in³, which is 0.85 gal. (b) The area of one rod is 1.77 in², so \( 2 \times 1.77 \times 20 = 70.7 \) in³, which is 0.31 gal.

=== "SI (metric)"

    A loader has two lift cylinders with a bore of 63 mm, a rod diameter of 40 mm and a stroke of 500 mm. Calculate (a) the volume that enters the cap ends during a complete lift and (b) the decrease of the oil in the reservoir.

    ??? question answer "Answer"
        (a) \( 2 \times 3{,}117 \times 500 = 3{,}117{,}000 \) mm³, which is 3.1 L. (b) The area of one rod is 1,257 mm², so \( 2 \times 1{,}257 \times 500 = 1{,}257{,}000 \) mm³, which is 1.3 L.

Practice 4: A dump trailer
{ .q-title }

=== "US customary"

    The single-acting telescopic cylinder of a dump trailer requires 3.5 gal for a complete extension. The reservoir of the tractor holds 12 gal, and the lowest permitted level is 9 gal. State whether the trailer can be raised completely, and what the operator does.

    ??? question answer "Answer"
        The oil in the reservoir decreases to \( 12 - 3.5 = 8.5 \) gal, which is below the lowest permitted level. The operator adds oil to the level that the manual states for use with a large single-acting cylinder, or does not raise the box completely.

=== "SI (metric)"

    The single-acting telescopic cylinder of a dump trailer requires 13 L for a complete extension. The reservoir of the tractor holds 45 L, and the lowest permitted level is 34 L. State whether the trailer can be raised completely, and what the operator does.

    ??? question answer "Answer"
        The oil in the reservoir decreases to \( 45 - 13 = 32 \) L, which is below the lowest permitted level. The operator adds oil to the level that the manual states for use with a large single-acting cylinder, or does not raise the box completely.

Practice 5: A side load
{ .q-title }

The pins of a loader cylinder are worn, and the cylinder no longer pivots freely. Name two parts of the cylinder that this damages, and explain.

??? question answer "Answer"
    The rod and the rod seal, and also the head. The force is no longer on the center line of the rod, so a side load bends the rod and presses it against one side of the head. The seal and the guide wear at this side, and an external leak follows.

Practice 6: The moment on a lug mount
{ .q-title }

=== "US customary"

    A cylinder on a lug mount pushes with 10,000 lb. The center line is 2 in above the mounting surface. Calculate the moment on the mount, and state how a flange mount changes it.

    ??? question answer "Answer"
        \( M = 10{,}000\ \text{lb} \times 2\ \text{in} = 20{,}000\ \text{in} \cdot \text{lb} \). A flange mount surrounds the center line, so the offset is zero, and no moment results.

=== "SI (metric)"

    A cylinder on a lug mount pushes with 45 kN. The center line is 50 mm above the mounting surface. Calculate the moment on the mount, and state how a flange mount changes it.

    ??? question answer "Answer"
        \( M = 45\ \text{kN} \times 0.050\ \text{m} = 2.25\ \text{kN} \cdot \text{m} \). A flange mount surrounds the center line, so the offset is zero, and no moment results.

Practice 7: Select a mount
{ .q-title }

Select a mount for each use, and give the reason: (a) a cylinder that raises the arm of a loader, (b) a press cylinder that pushes a guided plate straight down with a large force, (c) a long cylinder that tips a platform.

??? question answer "Answer"
    (a) A clevis mount at each end, because the arm moves on an arc. (b) A flange mount at the cap end, because the load is guided, the force is large, and the flange keeps the force on the center line. (c) A trunnion mount or a clevis mount, because the platform moves on an arc. A trunnion near the middle balances the weight of a long cylinder.

Practice 8: Three positions
{ .q-title }

A gate on a conveyor must stop at three positions: closed, half open and fully open. No position sensor is available. Name a type of cylinder for this, and explain how it gives the half-open position.

??? question answer "Answer"
    A duplex cylinder. The rear cylinder has the shorter stroke. When it extends, its rod pushes the front piston by this stroke, which is the half-open position. When the front cylinder extends, the gate opens completely.

## Challenge problem

A farm has a tractor with a three-point hitch, a front-end loader, a dump trailer and a tractor with power steering. (a) For each of the four, name the type of cylinder that you expect and give one reason. (b) The operator reports that the empty box of the dump trailer does not descend on a slope when the lever is in Lower. Explain, and state why a double-acting cylinder would behave differently. (c) The operator also reports that the raised loader drifts down within ten minutes, and no oil is visible. Name two components that can cause this, and state why the fault cannot be assigned to one of them without a test. (d) State the rule for work under the raised box of the trailer.

??? question "What a good answer includes"
    - (a) Three-point hitch: often single-acting, because the weight of the implement lowers it. Loader: double-acting, because it must also push down. Dump trailer: single-acting telescopic, for a long stroke from a short cylinder. Steering: double-rod, for equal speed and force in both directions.
    - (b) Only the weight of the box pushes the oil out of a single-acting cylinder. On a slope, an empty box produces too little force along the cylinder. In a double-acting cylinder, the pump retracts the rod.
    - (c) The piston seals of the lift cylinders, and the spool of the DCV. Both are internal leaks without oil outside, and both let the trapped oil leave the cap ends.
    - (d) The box is supported with the mechanical prop of the manufacturer before any person is under it. Trapped oil alone does not make a raised load safe.


*[DCV]: directional control valve
