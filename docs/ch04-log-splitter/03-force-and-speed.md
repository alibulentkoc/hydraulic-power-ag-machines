# Lesson 4.3 Cylinder Force and Speed

<p class="lesson-path">Chapter 4. The Log Splitter: Direction, Force and Speed | Lesson 4.3 of 4</p>

<!-- Sources: hydraulic-cylinders site; Fluid Power Systems Engineering Module 04 (force from pressure, speed from flow). -->

**A practical question.** You raise a full loader bucket. The bucket goes up slowly. When you lower it, it moves faster. With the engine at full speed the bucket rises faster. With a very heavy load it does not rise at all, and you hear a hiss from the hydraulic system. Why?

This lesson answers that question for one cylinder.

## What you will be able to do

After this lesson, you will be able to:

- Calculate the force a cylinder can give from the pressure and the piston area.
- Calculate the pressure a load needs, and tell if the cylinder will move or stall.
- Calculate the rod speed and stroke time from the pump flow.
- Explain why a double-acting cylinder retracts faster than it extends at the same flow.

## Before you start

This lesson uses these ideas from earlier lessons:

- **Pressure** is force divided by area, \( p = F / A \). Its unit is pounds per square inch (psi) in US customary units and megapascals (MPa) in SI units. (Lesson 2.1)
- **Flow rate** is the volume of oil the pump delivers each minute, in gallons per minute (gpm) or liters per minute (L/min). The pump makes flow. The load sets the pressure. (Lessons 3.1 and 3.3)
- **The relief valve** limits the pressure and protects the system. (Lesson 3.1)
- **Cylinder parts:** barrel, piston, rod, cap end, rod end and stroke. (Lesson 4.2)
- **Area of a circle:** \( A = \pi D^2 / 4 \), where \( D \) is the diameter.

!!! note "Units"
    This lesson gives every example in US customary units and in SI units. Select a tab to choose. The animation follows your choice. The two versions use different round numbers; one is not a conversion of the other.

## Two areas in one cylinder

A double-acting cylinder has a port at each end. Oil that enters the **cap-end port** pushes on the whole face of the piston. The rod extends.

Oil that enters the **rod-end port** pushes on the other side of the piston. The rod covers part of that side. The oil can push only on the ring around the rod. The rod retracts.

So the same cylinder has two different areas:

- **Cap-end area**, \( A_{cap} \): the full circle of the bore.
- **Rod-end area**, \( A_{ring} \): the bore circle minus the rod circle.

<figure markdown>
![Section view of a double-acting cylinder: end cap with the cap-end port, barrel, piston with seals, rod, head with rod seal and rod-end port. End views show the full circle of the cap-end area and the smaller ring of the rod-end area.](assets/cylinder-areas.svg)
<figcaption>Figure 4.3-1. Section view of a double-acting cylinder (simplified, not to scale). Oil at the cap end pushes on the full piston face. Oil at the rod end pushes only on the ring around the rod, so the rod-end area is smaller. The piston seals keep oil from passing between the two chambers. The rod seal keeps oil in where the rod leaves the cylinder, and the wiper keeps dirt out. <a href="assets/cylinder-areas.svg" target="_blank" rel="noopener">Open the drawing larger</a>.</figcaption>
</figure>

\[
A_{cap} = \frac{\pi D^2}{4} \qquad A_{ring} = \frac{\pi D^2}{4} - \frac{\pi d^2}{4}
\]

where \( D \) is the bore diameter and \( d \) is the rod diameter. With diameters in inches, the areas are in square inches (in²). With diameters in millimeters, they are in square millimeters (mm²).

## Force: pressure times the piston area

Oil pressure pushes equally on every square inch of the piston. The force on the rod is the pressure times the area the oil pushes on:

\[
F = p \times A
\]

- \( F \) is the force on the rod.
- \( p \) is the oil pressure in the cylinder.
- \( A \) is the area the oil pushes on: \( A_{cap} \) to extend, \( A_{ring} \) to retract.

<p class="table-caption">Table 4.3-1. Consistent units for force, pressure and area.</p>

| Quantity | US customary | SI |
| --- | --- | --- |
| Force \( F \) | lb | N (1 kN = 1,000 N) |
| Pressure \( p \) | psi, which is lb/in² | MPa, which is N/mm² (1 MPa = 10 bar) |
| Area \( A \) | in² | mm² |

Use one column only. Then the equation needs no conversion factor.

The same equation works the other way. A load needs a pressure to move it:

\[
p = \frac{F}{A}
\]

The pump does not choose the pressure. The pressure rises until it is high enough to move the load. A heavier load needs a higher pressure.

The **relief valve** limits the pressure. It opens at its setting and sends the pump flow back to the tank. If a load needs more pressure than the relief valve setting, the cylinder **stalls**: it does not move, and the oil goes over the relief valve. The hiss in the practical question is oil flowing through the relief valve. That energy turns into heat in the oil.

So the largest force that a cylinder can give is the relief valve setting times the cross-sectional area of its piston.

??? question "Check your understanding 1: The load doubles"
    === "US customary"

        A cylinder lifts a load at 1,000 psi. The load doubles. The pump flow does not change, and the relief valve is set at 2,500 psi. What happens to the pressure and to the rod speed?

        **Answer:** the pressure doubles to about 2,000 psi. The rod speed stays the same (in this simple model).

        **Why:** \( p = F / A \). The area does not change, so twice the force needs twice the pressure. 2,000 psi is below the 2,500 psi relief valve setting, so the cylinder still moves. Speed depends on flow and area, not on the load.

    === "SI (metric)"

        A cylinder lifts a load at 7 MPa. The load doubles. The pump flow does not change, and the relief valve is set at 17.5 MPa. What happens to the pressure and to the rod speed?

        **Answer:** the pressure doubles to about 14 MPa. The rod speed stays the same (in this simple model).

        **Why:** \( p = F / A \). The area does not change, so twice the force needs twice the pressure. 14 MPa is below the 17.5 MPa relief valve setting, so the cylinder still moves. Speed depends on flow and area, not on the load.

    **A common wrong answer** is "the rod moves at half speed." With a fixed-displacement pump, the flow stays nearly the same as the load increases. On a real machine, the speed can drop a little because leakage increases at higher pressure.

## Speed: pump flow rate divided by the piston area

The pump sends a volume of oil into the cylinder each second. The piston must move far enough to make room for that oil. A large area needs only a short movement to hold the same volume. A small area needs a longer movement.

\[
v = \frac{Q}{A}
\]

- \( v \) is the rod speed (in/s or mm/s).
- \( Q \) is the flow into the cylinder (in³/s or mm³/s).
- \( A \) is the area the oil fills (in² or mm²).

Pump flow is usually given as a volume per minute. Convert it to a volume per second before you use the equation.

=== "US customary"

    One US gallon is 231 in³, and one minute is 60 s:

    \[
    Q_{\,in^3/s} = Q_{\,gpm} \times \frac{231}{60}
    \]

=== "SI (metric)"

    One liter is 1,000,000 mm³, and one minute is 60 s:

    \[
    Q_{\,mm^3/s} = Q_{\,L/min} \times \frac{1{,}000{,}000}{60}
    \]

The time for a full stroke is the stroke length divided by the speed:

\[
t = \frac{L}{v}
\]

where \( L \) is the stroke (in or mm) and \( t \) is the time (s).

The same flow fills the smaller rod-end area faster. So **a double-acting cylinder retracts faster than it extends**, but it gives less force when it retracts.

??? question "Check your understanding 2: A bigger bore"
    Cylinder A has a 2 in bore (or 50 mm). Cylinder B has a 4 in bore (or 100 mm). Both get the same flow and both extend. Which one is faster, and by how much?

    **Answer:** cylinder A is 4 times faster.

    **Why:** the speed of the rod is the flow rate into the cylinder divided by the cross-sectional area of the piston, and this area grows with the square of the bore diameter. Twice the diameter gives \( 2^2 = 4 \) times the area, so one quarter of the speed.

    **A common wrong answer** is "2 times faster." That compares the diameters, not the areas.

## Friction: the force that you can use

The equations in this lesson give the **theoretical** force. A real cylinder gives a little less, because the seals rub on the barrel and on the rod.

- **The loss is small.** A cylinder in good condition gives about 90 to 95% of its theoretical force. Use the manufacturer's value when you have it.
- **Starting takes more than moving.** Seals grip harder when the piston stands still. The pressure must rise a little above the value that the load needs before the piston starts to move.
- **Very slow motion can be jerky.** At a very low speed the piston can stick, jump forward and stick again. Cold, thick oil and dry seals make this worse.

When you choose a cylinder, do not size it so that the load needs the full relief valve pressure. Leave a margin for friction and for pressure losses in the hoses and the valves.

## See it work

Use the explorer to test the two equations. Predict first, then change one control at a time.

<iframe class="interactive" src="interactive/cylinder-explorer.html" title="Cylinder force and speed explorer: controls for bore, rod, stroke, pump flow, load, relief valve setting and direction, with a results table"></iframe>

[Open the explorer in a new tab](interactive/cylinder-explorer.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top of the explorer.
2. Keep the starting values and select **Extend**. Note the stroke time.
3. Select **Retract**. Compare the stroke time and the largest force.
4. Select **Extend** again and increase the load until the cylinder stalls. Note the pressure needed when it stalls.
5. Reset. Double the pump flow. What happens to the speed? What happens to the pressure?

The results table gives every value as text, so you do not need the animation to read the answers.

## Worked example: a loader lift cylinder

These are example values for teaching. They are not from a specific machine.

=== "US customary"

    **Given:**

    - Bore \( D \) = 2.5 in, rod \( d \) = 1.5 in, stroke \( L \) = 20 in.
    - The tractor DCV (SCV) sends \( Q \) = 10 gpm to the cylinder.
    - The relief valve is set at 2,500 psi.
    - The cylinder must push with \( F \) = 6,000 lb to raise the load.

    **Find:** (a) the pressure needed and whether the cylinder moves, (b) the largest force, (c) the extend speed and time, (d) the retract speed and time.

    <span class="step-label">Step 1. Areas.</span>

    \[
    A_{cap} = \frac{\pi (2.5\ \text{in})^2}{4} = 4.909\ \text{in}^2
    \]

    \[
    A_{rod} = \frac{\pi (1.5\ \text{in})^2}{4} = 1.767\ \text{in}^2 \qquad A_{ring} = 4.909 - 1.767 = 3.142\ \text{in}^2
    \]

    <span class="step-label">Step 2. Pressure needed to raise the load (extend).</span>

    \[
    p = \frac{F}{A_{cap}} = \frac{6{,}000\ \text{lb}}{4.909\ \text{in}^2} = 1{,}222\ \text{psi}
    \]

    1,222 psi is below the 2,500 psi relief valve setting. The cylinder moves.

    <span class="step-label">Step 3. Largest force (extend).</span>

    \[
    F_{max} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.909\ \text{in}^2 = 12{,}272\ \text{lb}
    \]

    This is the theoretical force at the relief valve setting. The real force is less, because of seal friction and pressure losses.

    <span class="step-label">Step 4. Convert the flow.</span>

    \[
    Q = 10\ \frac{\text{gal}}{\text{min}} \times 231\ \frac{\text{in}^3}{\text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 38.5\ \frac{\text{in}^3}{\text{s}}
    \]

    <span class="step-label">Step 5. Extend speed and time.</span>

    \[
    v_{ext} = \frac{38.5\ \text{in}^3/\text{s}}{4.909\ \text{in}^2} = 7.84\ \text{in/s} \qquad t_{ext} = \frac{20\ \text{in}}{7.84\ \text{in/s}} = 2.55\ \text{s}
    \]

    <span class="step-label">Step 6. Retract speed and time.</span>

    \[
    v_{ret} = \frac{38.5\ \text{in}^3/\text{s}}{3.142\ \text{in}^2} = 12.25\ \text{in/s} \qquad t_{ret} = \frac{20\ \text{in}}{12.25\ \text{in/s}} = 1.63\ \text{s}
    \]

    **What the answers mean:** the cylinder raises the 6,000 lb load in about 2.6 s, using about half of the available pressure. It could raise up to about 12,000 lb before the relief valve opens. It retracts about 1.56 times faster than it extends, which is the ratio of the two areas (4.909 / 3.142).

    **Assumptions:** no friction, no leakage, no pressure loss in the hoses and valve, and a load that stays the same over the stroke. On a real loader the linkage changes the force the cylinder needs as the bucket rises. Chapter 12 covers linkage geometry.

=== "SI (metric)"

    **Given:**

    - Bore \( D \) = 63 mm, rod \( d \) = 36 mm, stroke \( L \) = 500 mm.
    - The tractor DCV (SCV) sends \( Q \) = 40 L/min to the cylinder.
    - The relief valve is set at 17.5 MPa (175 bar).
    - The cylinder must push with \( F \) = 27 kN = 27,000 N to raise the load.

    **Find:** (a) the pressure needed and whether the cylinder moves, (b) the largest force, (c) the extend speed and time, (d) the retract speed and time.

    <span class="step-label">Step 1. Areas.</span>

    \[
    A_{cap} = \frac{\pi (63\ \text{mm})^2}{4} = 3{,}117\ \text{mm}^2
    \]

    \[
    A_{rod} = \frac{\pi (36\ \text{mm})^2}{4} = 1{,}018\ \text{mm}^2 \qquad A_{ring} = 3{,}117 - 1{,}018 = 2{,}099\ \text{mm}^2
    \]

    <span class="step-label">Step 2. Pressure needed to raise the load (extend).</span>

    \[
    p = \frac{F}{A_{cap}} = \frac{27{,}000\ \text{N}}{3{,}117\ \text{mm}^2} = 8.66\ \frac{\text{N}}{\text{mm}^2} = 8.66\ \text{MPa}
    \]

    8.66 MPa (about 87 bar) is below the 17.5 MPa relief valve setting. The cylinder moves.

    <span class="step-label">Step 3. Largest force (extend).</span>

    \[
    F_{max} = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 54{,}550\ \text{N} = 54.6\ \text{kN}
    \]

    This is the theoretical force at the relief valve setting. The real force is less, because of seal friction and pressure losses.

    <span class="step-label">Step 4. Convert the flow.</span>

    \[
    Q = 40\ \frac{\text{L}}{\text{min}} \times 1{,}000{,}000\ \frac{\text{mm}^3}{\text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 666{,}667\ \frac{\text{mm}^3}{\text{s}}
    \]

    <span class="step-label">Step 5. Extend speed and time.</span>

    \[
    v_{ext} = \frac{666{,}667\ \text{mm}^3/\text{s}}{3{,}117\ \text{mm}^2} = 213.9\ \text{mm/s} \qquad t_{ext} = \frac{500\ \text{mm}}{213.9\ \text{mm/s}} = 2.34\ \text{s}
    \]

    <span class="step-label">Step 6. Retract speed and time.</span>

    \[
    v_{ret} = \frac{666{,}667\ \text{mm}^3/\text{s}}{2{,}099\ \text{mm}^2} = 317.6\ \text{mm/s} \qquad t_{ret} = \frac{500\ \text{mm}}{317.6\ \text{mm/s}} = 1.57\ \text{s}
    \]

    **What the answers mean:** the cylinder raises the 27 kN load in about 2.3 s, using about half of the available pressure. It could raise up to about 54 kN before the relief valve opens. It retracts about 1.49 times faster than it extends, which is the ratio of the two areas (3,117 / 2,099).

    **Assumptions:** no friction, no leakage, no pressure loss in the hoses and valve, and a load that stays the same over the stroke. On a real loader the linkage changes the force the cylinder needs as the bucket rises. Chapter 12 covers linkage geometry.

??? info "Deeper look (optional): the return flow is not the same as the inlet flow"
    In a cylinder with one rod, the flow that leaves is different from the flow that enters. No oil is created or lost. The reason is the rod. When the rod retracts, it moves into the cylinder and takes up space that oil filled before. So the cylinder holds less oil at the end of the stroke, and that extra oil leaves through the cap-end port. When the rod extends, the opposite happens: the cylinder holds more oil at the end, so less oil leaves than enters.

    The piston moves at one speed, so each side moves a volume in proportion to its area:

    \[
    \frac{Q_{cap}}{A_{cap}} = \frac{Q_{rod\ end}}{A_{ring}} = v
    \]

    === "US customary"

        When the cylinder retracts, 10 gpm enters the rod end. The cap end is larger, so more oil leaves it:

        \[
        Q_{out} = Q_{in} \times \frac{A_{cap}}{A_{ring}} = 10\ \text{gpm} \times \frac{4.909}{3.142} = 15.6\ \text{gpm}
        \]

        The return hose and the valve must pass 15.6 gpm, not 10 gpm. The opposite happens when the cylinder extends: 10 gpm enters the cap end and only 6.4 gpm leaves the rod end.

    === "SI (metric)"

        When the cylinder retracts, 40 L/min enters the rod end. The cap end is larger, so more oil leaves it:

        \[
        Q_{out} = Q_{in} \times \frac{A_{cap}}{A_{ring}} = 40\ \text{L/min} \times \frac{3{,}117}{2{,}099} = 59.4\ \text{L/min}
        \]

        The return hose and the valve must pass 59.4 L/min, not 40 L/min. The opposite happens when the cylinder extends: 40 L/min enters the cap end and only 26.9 L/min leaves the rod end.

    Use the larger flow when you check the size of the return line with the method from Lesson 6.6.

??? question "Check your understanding 3: Will it lift?"
    === "US customary"

        Use the worked example cylinder. A heavier load needs 13,000 lb of cylinder force. What happens when the operator moves the lever to raise it?

        **Answer:** the cylinder stalls.

        **Why:** \( p = 13{,}000 / 4.909 = 2{,}648 \) psi. This is above the 2,500 psi relief valve setting. The relief valve opens, the pump flow goes back to the tank, and the oil heats up.

    === "SI (metric)"

        Use the worked example cylinder. A heavier load needs 58 kN of cylinder force. What happens when the operator moves the lever to raise it?

        **Answer:** the cylinder stalls.

        **Why:** \( p = 58{,}000 / 3{,}117 = 18.6 \) MPa. This is above the 17.5 MPa relief valve setting. The relief valve opens, the pump flow goes back to the tank, and the oil heats up.

    **A common wrong answer** is "it lifts, but slowly." In this simple model the cylinder gets all the flow below the relief valve setting and none above it. A real relief valve starts to open a little below its full setting, so a load close to the setting can move slowly while some oil goes over the relief valve. Chapter 9 explains this.

## On the farm

A front-end loader uses these ideas every time the operator moves the lever. Use the loader below to see each point in this section. Under the loader, the same system is shown as a circuit diagram with ISO symbols. Both move together.

<iframe class="interactive" src="interactive/loader.html" title="Front-end loader: a lever with Raise, Hold and Lower, sliders for engine speed and bucket load, a side view of the tractor and loader with its lift cylinder, a circuit diagram of the lift circuit with ISO symbols, and a table that states the pump flow, cylinder speed, lift time, cylinder force and the state of the relief valve"></iframe>

[Open the loader in a new tab](interactive/loader.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question.
2. Select **Raise** and time the lift. Watch the cylinder pressure change as the arm rises. In the circuit diagram, find the box of the DCV that is now at the lines, and follow the oil to the cap ends of both cylinders.
3. Lower the bucket. Set the engine speed to 2,400 rpm and raise it again. Compare the lift time and the pressure.
4. Lower the bucket. Increase the load until the loader stalls part of the way up. Then change the engine speed. Does it help? Watch the relief valve symbol when the loader stalls.

What to notice:

- **Raising the bucket** extends the lift cylinders on most loaders. The oil pushes on the cap-end area, which gives the most force.
- **Lowering the bucket** retracts the cylinders. The smaller ring area makes the rod move faster at the same flow. The weight of the loader also pushes the rod in, so the valve must control the lowering speed. Chapter 9 covers this kind of load, called an overrunning load.
- **Engine speed:** on tractors with a fixed-displacement pump, pump flow goes up with engine speed. More flow gives a faster lift. The force limit does not change, because the relief valve setting does not change.
- **Too heavy a load:** the bucket does not rise, and you may hear the relief valve. Do not hold the lever there. The oil heats quickly.
- **Two cylinders:** most loaders use two lift cylinders, one on each side of the tractor, that share the flow and the load. The side view shows the near one clearly and the far one faded behind it. The circuit diagram shows both. The loader above assumes they share equally. How the flow divides on a real machine depends on its circuit.
- **The arm changes the force.** The pressure changes during the lift, even with the same load. The arm and the cylinder change their angles, so the cylinders need a different force at each position. A load that rises from the ground can still stall higher up. Chapter 12 shows how to calculate this.

A loader that slowly drifts down with the lever in neutral can have leakage at a piston seal or in the valve. Chapters 4 and 9 cover how valves hold a load.

!!! warning "Safety: a raised load is stored energy"
    A raised bucket stays up only while oil is trapped in the cylinder. A hose or fitting failure, or a lever moved by mistake, can drop it.

    - Never work or stand under a raised loader or implement. Lower it to the ground, or use the mechanical support the manufacturer specifies.
    - Lower the load and relieve the pressure, as the operator's manual tells you, before you disconnect a hose.
    - Never feel for a leak with your hand. Oil from a pinhole at high pressure can go through the skin. This is a medical emergency.

    For actual service, follow the manufacturer's procedures and work under supervision.

## Common mistakes

- **Using the diameter where the area is needed.** Calculate the area first. Twice the diameter gives four times the area.
- **Using the cap-end area for retraction.** When the rod retracts, the oil pushes on the ring around the rod.
- **Expecting more flow to give more force.** Flow sets the speed. Pressure sets the force.
- **Mixing units.** Change gpm to in³/s or L/min to mm³/s before you divide by an area.
- **Treating the relief valve setting as the working pressure.** The load sets the pressure. The relief valve setting is only the upper limit.

## Key points

- The force of a cylinder is the oil pressure times the cross-sectional area of the piston that the oil pushes on: \( F = p A \). The load sets the pressure; the relief valve limits it.
- If the load needs more pressure than the relief valve setting, the cylinder stalls and the oil heats.
- The speed of the rod is the flow rate into the cylinder divided by the same piston area: \( v = Q / A \). Convert the pump flow to volume per second first: gpm to in³/s with 231 / 60, or L/min to mm³/s with 1,000,000 / 60.
- Use consistent units: lb, in² and psi, or N, mm² and MPa.
- A double-acting cylinder has two areas. It extends with more force and retracts with more speed.
- Area grows with the square of the diameter. Doubling the bore gives 4 times the force and one quarter of the speed.
- These are theoretical values. Friction, leakage and pressure losses make a real cylinder slower and weaker.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. The pressure stays the same and the bore is larger. What happens to the force?**

- It is larger
- It is the same
- It is smaller

Force is pressure multiplied by area, and a larger bore gives a larger area.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. The pump flow is the same in both directions. Which stroke of a double-acting cylinder is faster?**

- Extension
- Retraction
- Both are the same

The speed of the rod is the flow rate divided by the piston area that the oil pushes on. The rod-end area is smaller, so the rod retracts faster.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. A load needs more pressure than the relief valve setting. What happens?**

- The cylinder moves slowly
- The cylinder does not move and the relief valve opens
- The pump gives more flow

The pressure cannot rise above the relief valve setting, so the force is too small. The pump flow passes through the relief valve.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. The engine speed doubles, so the pump flow doubles. What changes at the cylinder?**

- The speed doubles and the largest force is the same
- The force doubles and the speed is the same
- Both double

Flow sets speed. The largest force depends on the relief valve setting and the area, which did not change.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. At the same pressure, in which direction does a double-acting cylinder give more force?**

- Extension
- Retraction
- Both are the same

In extension the oil pushes on the full piston face. In retraction it pushes only on the ring around the rod.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Which area?"
    A cylinder extends to raise the box of a dump trailer. Which area does the oil push on: the cap-end area or the rod-end ring?

    **Answer:** the cap-end area. When the rod extends, oil enters the cap end and pushes on the full piston face.

??? question "Practice 2: Log splitter force"
    === "US customary"

        A log splitter cylinder has a 4 in bore. The relief valve is set at 2,500 psi. What is the largest splitting force?

        **Answer:** about 31,400 lb.

        \( A = \pi (4)^2 / 4 = 12.57 \) in². \( F = 2{,}500 \times 12.57 = 31{,}416 \) lb.

    === "SI (metric)"

        A log splitter cylinder has a 100 mm bore. The relief valve is set at 17.5 MPa. What is the largest splitting force?

        **Answer:** about 137 kN.

        \( A = \pi (100)^2 / 4 = 7{,}854 \) mm². \( F = 17.5 \times 7{,}854 = 137{,}445 \) N.

    This is theoretical. Friction makes the real force a little lower.

??? question "Practice 3: Log splitter speed"
    === "US customary"

        The same cylinder gets 11 gpm and has a 24 in stroke. How long does a full extend stroke take?

        **Answer:** about 7.1 s.

        \( Q = 11 \times 231 / 60 = 42.35 \) in³/s. \( v = 42.35 / 12.57 = 3.37 \) in/s. \( t = 24 / 3.37 = 7.1 \) s.

    === "SI (metric)"

        The same cylinder gets 40 L/min and has a 600 mm stroke. How long does a full extend stroke take?

        **Answer:** about 7.1 s.

        \( Q = 40 \times 1{,}000{,}000 / 60 = 666{,}667 \) mm³/s. \( v = 666{,}667 / 7{,}854 = 84.9 \) mm/s. \( t = 600 / 84.9 = 7.1 \) s.

??? question "Practice 4: Predict"
    === "US customary"

        The operator doubles the pump flow to the worked example cylinder. The load stays at 6,000 lb. Predict the new extend speed, the pressure, and the largest force.

        **Answer:** the speed doubles to about 15.7 in/s (stroke time about 1.3 s). The pressure stays at about 1,222 psi. The largest force stays at about 12,270 lb.

    === "SI (metric)"

        The operator doubles the pump flow to the worked example cylinder. The load stays at 27 kN. Predict the new extend speed, the pressure, and the largest force.

        **Answer:** the speed doubles to about 428 mm/s (stroke time about 1.2 s). The pressure stays at about 8.66 MPa. The largest force stays at about 54.6 kN.

    **Why:** speed depends on flow. Pressure depends on load and area. The largest force depends on the relief valve setting and area. Only the flow changed.

    **A common wrong answer** is "the pressure doubles too." More flow does not mean more pressure. The load sets the pressure.

??? question "Practice 5: Explain"
    A student says: "A bigger cylinder is always better, because it gives more force." Give one reason this is not true.

    **Answer:** at the same pump flow, a bigger bore moves more slowly. Doubling the bore gives 4 times the force, but one quarter of the speed. A bigger cylinder also costs more and weighs more. Choose the smallest cylinder that gives enough force at the relief valve setting, with a safety margin.

## Challenge problem

A loader lifts its rated load, but the owner wants it to rise faster. Two changes are proposed: (a) cylinders with a smaller bore, and (b) a pump with more flow. For each change, explain what happens to the speed, to the largest load that the loader can lift, and to the engine power that is needed. State which change you recommend and why.

??? question "What a good answer includes"
    - (a) A smaller bore gives a smaller area: the speed rises, but the largest force falls in the same proportion. The loader may no longer lift its rated load.
    - (b) More flow raises the speed and leaves the largest force the same.
    - More flow at the same pressure needs more engine power, because power is pressure multiplied by flow. The hoses and valves must also suit the higher flow.
    - A recommendation with a reason, for example: more pump flow, if the engine has the power and the lines are large enough.


*[psi]: pounds per square inch
*[gpm]: gallons per minute
*[MPa]: megapascals
*[DCV]: directional control valve
*[SCV]: selective control valve
