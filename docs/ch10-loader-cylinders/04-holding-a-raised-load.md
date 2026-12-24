# Lesson 10.4 Holding a Raised Load: Pilot-Operated Check Valves

<p class="lesson-path">Chapter 10. The Front-End Loader: Cylinders | Lesson 10.4 of 4</p>

A front-end loader is parked with the bucket raised and the lever in Hold. One hour later, the bucket is on the ground. No oil is on the ground, and no hose has failed. A telehandler at the same farm holds a pallet at full height for hours and does not move.

The question for this lesson: where did the oil of the loader cylinders go, and what holds the load of the telehandler?

After this lesson, you will be able to:

- Explain why a spool valve does not hold a load without drift.
- Calculate the speed of the drift from the leakage and the area of the piston.
- Describe the operation of a check valve and of a pilot-operated check valve, and identify their symbols.
- Calculate the pilot pressure that opens a pilot-operated check valve.
- Explain why a load-holding valve is mounted on the cylinder.
- Explain what a leak at the piston seal changes in a cylinder with blocked ports.
- Describe a test that finds the cause of a drift.

The lesson builds on earlier lessons: a check valve seals with a ball or a poppet on a seat and permits flow in one direction (Lesson 3.3); a spool has no seals and fits its bore with a clearance of a few micrometers (Lessons 6.1 and 9.2); a center position with A and B blocked traps the oil of the cylinder, and a float center connects A and B to the reservoir (Lesson 9.3); the counterbalance valve controls an overrunning load (Lesson 8.3); and the speed of a rod is the flow rate divided by the area (Lesson 10.2).

## Hold the load

The animation shows a cylinder with a raised load, a DCV, and the place for a holding valve at the cylinder. In Hold, the clock runs fast: one second on the screen is one minute.

<iframe class="interactive" src="interactive/load-holding.html" title="Holding a load: a selection of the spool only or a pilot-operated check valve, a lever with Raise, Hold and Lower, a slider for the leakage past the spool, a drawing of an upright cylinder with a load, the holding valve and the directional control valve, and a table that states the speed of the drift and the time for a given drift"></iframe>

[Open the animation in a new tab](interactive/load-holding.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With **The spool only**, observe the load in **Hold** for ten minutes of clock time. Read the drift.
3. Select **Raise** to return the load to the top, and then **Hold**. Double the leakage, and read the speed of the drift.
4. Select **A pilot-operated check valve**. Observe the load in **Hold**.
5. Change the leakage past the spool, and state whether it still has an effect.
6. Select **Lower**. Find what opens the check valve.

## A spool blocks a port, but it does not seal it

In the center position, the lands of the spool cover the grooves of the ports. A land fits the bore with a clearance, and nothing presses it against a seat. The pressure of the load pushes a small flow rate through the clearance, past the land, to the reservoir groove.

Each volume of oil that leaves the cap end permits the piston to move. This slow motion of a loaded cylinder is the **drift**. Its speed is the leakage divided by the area of the piston.

\[
v_{drift} = \frac{Q_{leak}}{A}
\]

The leakage is small, so the drift is slow. It increases with the pressure of the load, with the temperature of the oil, because hot oil has a lower viscosity, and with the wear of the spool and the bore. A small drift is normal for a spool valve, and the manufacturer states a limit for it.

This answers the first part of the question. The oil of the loader cylinders passed the spool inside the DCV and returned to the reservoir.

## The check valve

A check valve permits flow in one direction only. A light spring presses a ball or a cone, the **poppet**, against a **seat**.

- Oil from the inlet lifts the poppet from the seat and passes. This is the free-flow direction.
- Oil from the other side presses the poppet onto the seat. A higher pressure presses it harder, so the valve seals better.

A poppet on its seat seals with metal on metal along a line, without a clearance. Its leakage is almost zero. This is the difference from a spool.

<figure markdown>
![At the left, a section view of a check valve: a spring presses a ball on a seat. Beside it is the symbol, a ball inside a V. At the right, a section view of a pilot-operated check valve: a small pilot piston can push the ball from the seat. Beside it is the symbol with a dashed pilot line.](assets/check-valves.svg)
<figcaption>Figure 10.4-1. A check valve and a pilot-operated check valve, each as a section view with its symbol. In the symbol, the ball is inside the V of the seat. Oil that arrives at the point of the V moves the ball away and passes. Oil from the other side presses the ball into the V. Simplified.</figcaption>
</figure>

A check valve in the line to the cap end holds the load. It also prevents the descent, because the oil cannot return.

## The pilot-operated check valve

A **pilot-operated check valve** is a check valve with a small piston, the pilot piston, in line with the poppet. A **pilot line** connects this piston to another line of the circuit.

- Raise: the oil flows to the cylinder in the free-flow direction.
- Hold: the pressure of the load presses the poppet onto its seat. The load does not drift.
- Lower: the DCV directs oil from the pump to the rod end. The pilot line transmits this pressure to the pilot piston, which pushes the poppet from its seat. The oil of the cap end leaves through the open valve.

The pilot piston has a larger area than the seat. The **pilot ratio** is the area of the pilot piston divided by the area of the seat. A common ratio is 3 to 1. The pilot piston opens the valve when its force exceeds the force of the load pressure on the poppet.

\[
p_{pilot} = \frac{p_{load}}{\text{pilot ratio}}
\]

Three facts apply to a real circuit.

- The center position of the DCV: the pilot pressure must decrease to zero in the center position, or the check valve does not close. The DCV therefore connects A and B to the reservoir in its center position, as a float center does. With a closed center, trapped pressure in the pilot line can hold the check valve open.
- The pressure at the rod end: during the descent, the pilot pressure also acts on the rod-end area of the piston. It pushes in the same direction as the load, so the pressure in the cap end increases, and the pilot pressure that is required is higher than the simple equation states.
- An overrunning load: a pilot-operated check valve is open or closed. When the load pulls the cylinder, the pressure at the rod end decreases, the valve closes, the pressure rises, and the valve opens again. The load descends in steps. A counterbalance valve lowers such a load smoothly (Lesson 8.3).

The [pressure control valves site](https://alibulentkoc.github.io/hydraulic-pressure-valves/){target="_blank" rel="noopener"} shows a check valve and a pilot-operated check valve in moving section views, with a slider for the pressure, gauges, a calculator and a quiz.

## The valve is mounted on the cylinder

!!! warning "Safety: a load-holding valve belongs on the cylinder"
    A load-holding valve is mounted directly at the port of the cylinder, or inside the cylinder, with steel between the valve and the cylinder. If a hose fails, the valve still holds the load. A valve at the other end of a hose does not protect against a failure of this hose. A load-holding valve is not removed or bypassed. A fitting between the valve and a loaded cylinder is not loosened: the oil there is at the full pressure of the load.

Machines that raise persons, or that carry loads above persons, have these valves: aerial work platforms, telehandlers and the stabilizer legs of cranes. This answers the second part of the question. The boom cylinder of the telehandler has a load-holding valve at its port, and a poppet on a seat holds the pallet.

## A leak at the piston seal

Lesson 10.1 named the piston seal as a second place of an internal leak. Its effect depends on the type of cylinder.

In a **single-acting cylinder**, the side of the piston without oil is open to the air through the vent. Oil that passes the piston seal leaves the pressure side, so the load drifts.

In a **double-acting cylinder** with both ports blocked, the oil that passes the piston seal enters the rod end, which is also closed. The rod end accepts less oil than the cap end displaces, because of the rod. The piston therefore moves only a short distance, until the pressure is the same at both sides. The load is then carried by the difference of the two areas, which is the area of the rod.

\[
p = \frac{F}{A_{cap} - A_{ring}} = \frac{F}{A_{rod}}
\]

=== "US customary"

    A cylinder with a bore of 3 in and a rod diameter of 1.5 in carries 5,000 lb. With a good piston seal, the pressure in the cap end is \( 5{,}000 / 7.07 = 707 \) psi. With a piston seal that leaks and both ports blocked, the pressure at both sides is \( 5{,}000 / 1.77 = 2{,}830 \) psi, which is 4 times as high.

=== "SI (metric)"

    A cylinder with a bore of 80 mm and a rod diameter of 40 mm carries 22 kN. With a good piston seal, the pressure in the cap end is \( 22{,}000 / 5{,}027 = 4.38 \) MPa. With a piston seal that leaks and both ports blocked, the pressure at both sides is \( 22{,}000 / 1{,}257 = 17.5 \) MPa, which is 4 times as high.

Two consequences follow. First, a piston seal that leaks does not alone let a double-acting cylinder descend. The oil must also leave the cylinder, past the spool of the DCV or through another leak. The drift is then faster, because the higher pressure increases the leakage, and because only the area of the rod carries the load. Second, the pressure in the cylinder, the hoses and the holding valve can exceed the pressure that the load alone produces, and it acts on the rod seal as well.

## Finding the cause of a drift

A drift without an external leak has three possible causes: the spool of the DCV, a load-holding valve that does not seal, or the piston seal. The manual of the machine states the test and the limit. The usual steps are these.

1. Measure the drift. Raise the rated load, stop the engine, and measure the motion of the rod in a stated time. Compare the result with the limit in the manual. Warm oil is used, because the leakage depends on the viscosity.
2. Lower the load to the ground, and release the pressure before any line is opened.
3. Test the piston seal. Retract or extend the cylinder completely, so that the piston is at the end of its stroke. Disconnect the line of the end without pressure, and collect the oil from this port in a container. Apply pressure to the other end. A continuous flow from the open port shows a piston seal that leaks.
4. If the piston seal is good, the DCV or the load-holding valve is the cause. On a machine with couplers, the cylinder is disconnected from the DCV with the load supported, and the test is repeated.

No person is under the load during these tests, and the load rests on a mechanical support whenever a line is open.

## Worked example: the speed of the drift and the pilot pressure

A cylinder holds a load with the DCV in its center position.

=== "US customary"

    Given: a bore of 3 in. The load on the cylinder is 5,000 lb. The leakage past the spool at this load is 1.5 in³/min. A pilot-operated check valve with a pilot ratio of 3 to 1 is available.

    Find: (a) the speed of the drift with the spool only, (b) the drift in 10 min, and (c) the pilot pressure that opens the check valve.

    Step 1: Area of the piston.

    \[
    A = \frac{\pi \times (3\ \text{in})^2}{4} = 7.07\ \text{in}^2
    \]

    Step 2: Speed of the drift.

    \[
    v_{drift} = \frac{Q_{leak}}{A} = \frac{1.5\ \text{in}^3/\text{min}}{7.07\ \text{in}^2} = 0.21\ \text{in/min}
    \]

    Step 3: Drift in 10 min.

    \[
    0.21\ \frac{\text{in}}{\text{min}} \times 10\ \text{min} = 2.1\ \text{in}
    \]

    Step 4: Pressure of the load.

    \[
    p_{load} = \frac{F}{A} = \frac{5{,}000\ \text{lb}}{7.07\ \text{in}^2} = 707\ \text{psi}
    \]

    Step 5: Pilot pressure.

    \[
    p_{pilot} = \frac{707\ \text{psi}}{3} = 236\ \text{psi}
    \]

    With the spool only, the rod moves 2.1 in in 10 min. With the check valve, it does not move, and a pilot pressure of approximately 240 psi opens the valve for the descent.

=== "SI (metric)"

    Given: a bore of 80 mm. The load on the cylinder is 22 kN. The leakage past the spool at this load is 25 cm³/min. A pilot-operated check valve with a pilot ratio of 3 to 1 is available.

    Find: (a) the speed of the drift with the spool only, (b) the drift in 10 min, and (c) the pilot pressure that opens the check valve.

    Step 1: Area of the piston.

    \[
    A = \frac{\pi \times (80\ \text{mm})^2}{4} = 5{,}027\ \text{mm}^2 = 50.27\ \text{cm}^2
    \]

    Step 2: Speed of the drift.

    \[
    v_{drift} = \frac{Q_{leak}}{A} = \frac{25\ \text{cm}^3/\text{min}}{50.27\ \text{cm}^2} = 0.50\ \text{cm/min} = 5.0\ \text{mm/min}
    \]

    Step 3: Drift in 10 min.

    \[
    5.0\ \frac{\text{mm}}{\text{min}} \times 10\ \text{min} = 50\ \text{mm}
    \]

    Step 4: Pressure of the load.

    \[
    p_{load} = \frac{F}{A} = \frac{22{,}000\ \text{N}}{5{,}027\ \text{mm}^2} = 4.38\ \text{MPa}
    \]

    Step 5: Pilot pressure.

    \[
    p_{pilot} = \frac{4.38\ \text{MPa}}{3} = 1.46\ \text{MPa}
    \]

    With the spool only, the rod moves 50 mm in 10 min. With the check valve, it does not move, and a pilot pressure of approximately 1.5 MPa opens the valve for the descent.

These are ideal values with example data. The leakage is assumed constant, and the pressure at the rod end is assumed zero. On a loader, the bucket moves several times as far as the rod, because of the lever of the arms (Lesson 10.2).

## Check valves on agricultural machines

<p class="table-caption">Table 10.4-1. Check valves on agricultural machines. The values are approximate. The manual of the machine states the values for a real machine.</p>

| Machine | Valve | Function | Approximate value |
| --- | --- | --- | --- |
| Sprayers and folding tillage implements | Pilot-operated check valves on the wing-fold cylinders | Trap the oil in the cylinders. The folded wings stay in position on the road, also when the tractor DCV (SCV) leaks or a coupler is disconnected | Opens in the free-flow direction at 30 to 50 psi (0.2 to 0.35 MPa). Pilot ratio 3 to 1 or 4 to 1 |
| Three-point hitch | Two pilot-operated check valves in one block on a hydraulic top link | The top link keeps its length under a push load and a pull load | |
| Boom sprayers | A diaphragm check valve in each nozzle body | Closes when the pressure of the boom decreases, so the nozzles do not drip after a section is switched off | Opens at 5 to 10 psi (35 to 70 kPa) |
| Tractor DCVs (SCVs) and loader valves | A load check valve in each valve section | Prevents a short descent of a raised load when the lever is moved, before the pressure of the pump exceeds the pressure of the load | Opens at a few psi |

## Back to the loader and the telehandler

The question was where the oil of the loader cylinders went, and what holds the load of the telehandler.

The spool of the loader valve blocks the ports with a clearance and without a seal. The pressure of the load pushed oil past the spool to the reservoir, inside the valve, so no oil appeared outside. The bucket moved several times as far as the rods. A small part of the oil can also have passed the piston seals.

The telehandler has a load-holding valve at the port of its boom cylinder. A poppet on a seat holds the oil, and it also holds if a hose fails.

A loader, a header or an implement on the three-point hitch is therefore lowered to the ground before the operator leaves the machine, and the mechanical lock is installed before work under a raised part.

## Check your understanding

Check your understanding 1: Oil that disappears
{ .q-title }

A raised load drifts slowly with the lever in Hold. No oil appears outside. Name the places at which the oil can pass.

??? question answer "Answer"
    Past the spool of the DCV to the reservoir, past a load-holding valve that does not seal, and past the piston seal inside the cylinder. All are internal leaks.

Check your understanding 2: A check valve alone
{ .q-title }

Why is a check valve without a pilot piston not sufficient to hold the lift cylinder of a loader?

??? question answer "Answer"
    It holds the load, but the oil cannot return, so the load cannot be lowered. A pilot-operated check valve is opened by the pressure in the other line when the operator selects Lower.

Check your understanding 3: The valve at the wrong end
{ .q-title }

A pilot-operated check valve is installed at the DCV, with 10 ft (3 m) of hose between it and the cylinder. The hose fails. Does the valve hold the load?

??? question answer "Answer"
    No. The oil leaves through the hose, between the valve and the cylinder. Only a valve at the port of the cylinder protects against a failure of the hose.

Check your understanding 4: The center position
{ .q-title }

A pilot-operated check valve is installed with a DCV that has a closed center. After a descent, the lever returns to Hold, and the load continues to descend for a moment. Explain.

??? question answer "Answer"
    The closed center traps the pressure in the line to the rod end, and the pilot line is connected to this line. The pilot piston keeps the check valve open until this pressure has decreased by leakage. A center position that connects A and B to the reservoir releases the pilot pressure at once.

## What to remember

- A spool blocks a port with a clearance, not with a seal. A held load drifts slowly.
- The speed of the drift is the leakage divided by the area of the piston.
- A check valve seals with a poppet on a seat, with almost no leakage.
- A pilot-operated check valve holds the load until the pilot pressure pushes the poppet from its seat.
- The pilot pressure is the pressure of the load divided by the pilot ratio, for a rod end without pressure.
- The DCV connects A and B to the reservoir in its center position, so that the check valve closes.
- A load-holding valve is mounted on the cylinder, so that it holds if a hose fails.
- With both ports blocked, a leak at the piston seal raises the pressure to the load divided by the area of the rod.
- A machine is parked with its load on the ground.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Why does a load drift when a spool valve holds it?**

- Oil leaks past the spool
- The pump turns in reverse
- The relief valve opens

The lands of the spool have a clearance and no seal.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The leakage doubles, and the cylinder is the same. What happens to the speed of the drift?**

- It is one half
- It is the same
- It doubles

The speed of the drift is the leakage divided by the area of the piston.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. How does a check valve seal?**

- A land covers a groove
- A poppet is pressed onto a seat
- A spring blocks the oil

The pressure presses the poppet onto its seat, so the leakage is almost zero.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What opens a pilot-operated check valve for the descent of the load?**

- The weight of the load
- The pilot pressure from the other line
- The centering spring

The pilot piston pushes the poppet from its seat.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. Where is a load-holding valve mounted?**

- At the pump
- At the DCV
- At the port of the cylinder

At the cylinder, it holds the load if a hose fails.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. A double-acting cylinder has both ports blocked, and its piston seal leaks. What happens to the pressure in the cylinder?**

- It rises, because only the area of the rod carries the load
- It decreases to zero
- It does not change

The pressure becomes the same at both sides, and the load divided by the area of the rod is higher than the load divided by the cap-end area.
{: .why }
</div>

## Practice questions

Practice 1: The speed of the drift
{ .q-title }

=== "US customary"

    A cylinder with a bore of 4 in holds a load. The leakage past the spool is 2 in³/min. Calculate the speed of the drift.

    ??? question answer "Answer"
        \( A = 12.57 \) in². \( v = 2 / 12.57 = 0.16 \) in/min.

=== "SI (metric)"

    A cylinder with a bore of 100 mm holds a load. The leakage past the spool is 30 cm³/min. Calculate the speed of the drift.

    ??? question answer "Answer"
        \( A = 78.5 \) cm². \( v = 30 / 78.5 = 0.38 \) cm/min, which is 3.8 mm/min.

Practice 2: The pilot pressure
{ .q-title }

=== "US customary"

    The pressure of a load on a pilot-operated check valve is 1,800 psi, and the pilot ratio is 4 to 1. Calculate the pilot pressure that opens the valve.

    ??? question answer "Answer"
        \( 1{,}800 / 4 = 450 \) psi.

=== "SI (metric)"

    The pressure of a load on a pilot-operated check valve is 12 MPa, and the pilot ratio is 4 to 1. Calculate the pilot pressure that opens the valve.

    ??? question answer "Answer"
        \( 12 / 4 = 3 \) MPa.

Practice 3: A faster drift
{ .q-title }

Name three conditions that increase the drift with a spool valve.

??? question answer "Answer"
    A larger load, which increases the pressure. Hot oil, which has a lower viscosity. Wear of the spool or of its bore, which increases the clearance.

Practice 4: The free-flow direction
{ .q-title }

In which direction does the check valve of a lift cylinder pass oil freely: to the cylinder or from the cylinder?

??? question answer "Answer"
    To the cylinder, so that the load can be raised. The valve closes against flow from the cylinder.

Practice 5: The permitted leakage
{ .q-title }

=== "US customary"

    A cylinder with a bore of 3 in must not drift more than 0.5 in in 10 min. Calculate the largest permitted leakage.

    ??? question answer "Answer"
        The speed limit is 0.05 in/min. \( Q = v \times A = 0.05 \times 7.07 = 0.35 \) in³/min.

=== "SI (metric)"

    A cylinder with a bore of 80 mm must not drift more than 10 mm in 10 min. Calculate the largest permitted leakage.

    ??? question answer "Answer"
        The speed limit is 1 mm/min, which is 0.1 cm/min. \( Q = v \times A = 0.1 \times 50.27 = 5.0 \) cm³/min.

Practice 6: A piston seal that leaks
{ .q-title }

=== "US customary"

    A double-acting cylinder with a bore of 4 in and a rod diameter of 2 in carries 8,000 lb. Both ports are blocked without leakage. Calculate the pressure in the cap end (a) with a good piston seal and (b) with a piston seal that leaks.

    ??? question answer "Answer"
        (a) \( 8{,}000 / 12.57 = 637 \) psi. (b) The area of the rod is 3.14 in², so \( 8{,}000 / 3.14 = 2{,}546 \) psi at both sides of the piston.

=== "SI (metric)"

    A double-acting cylinder with a bore of 100 mm and a rod diameter of 50 mm carries 36 kN. Both ports are blocked without leakage. Calculate the pressure in the cap end (a) with a good piston seal and (b) with a piston seal that leaks.

    ??? question answer "Answer"
        (a) \( 36{,}000 / 7{,}854 = 4.58 \) MPa. (b) The area of the rod is 1,963 mm², so \( 36{,}000 / 1{,}963 = 18.3 \) MPa at both sides of the piston.

## Challenge problem

The boom cylinder of a telehandler has a bore of 5 in (125 mm) and carries 20,000 lb (90 kN). The leakage past the spool of its DCV at this load is 3 in³/min (50 cm³/min). (a) Calculate the speed of the drift with the spool only, and the drift in 30 min. (b) Calculate the pilot pressure for a pilot-operated check valve with a ratio of 3 to 1. (c) Explain why this machine has the valve on the cylinder. (d) The load on the boom pulls the cylinder during the descent. State the problem of a pilot-operated check valve in this case, and name the valve that solves it.

??? question "What a good answer includes"
    - (a) US customary: \( A \) = 19.63 in². The speed is 3 / 19.63 = 0.15 in/min, which is 4.6 in in 30 min. SI: \( A \) = 122.7 cm². The speed is 50 / 122.7 = 0.41 cm/min, which is 122 mm in 30 min.
    - (b) US customary: the pressure of the load is 20,000 / 19.63 = 1,019 psi, and the pilot pressure is 340 psi. SI: the pressure of the load is 90,000 / 12,272 = 7.33 MPa, and the pilot pressure is 2.44 MPa.
    - (c) The boom carries loads above persons and far from the machine. A small drift at the cylinder is a large motion at the end of the boom. With the valve on the cylinder, the boom holds if a hose fails.
    - (d) The load is overrunning. The check valve opens and closes repeatedly, and the boom descends in steps. A counterbalance valve at the cylinder meters the oil that leaves and lowers the load smoothly (Lesson 8.3).


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
*[kPa]: kilopascals
*[DCV]: directional control valve
*[SCV]: selective control valve
