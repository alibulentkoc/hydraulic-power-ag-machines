# Lesson 3.3 Holding the Load: The Check Valve

<p class="lesson-path">Chapter 3. The Bottle Jack: Pressure, Force and Check Valves | Lesson 3.3 of 3</p>

The operator of the bottle jack in Lesson 3.2 stops pumping and releases the handle. The load of 4,000 lb (20 kN) stays where it is, and no hand force is required. The component that makes this possible is a steel ball smaller than a pea, in the passage between the pump plunger and the ram. This lesson examines that component, the check valve, and it shows what happens to the load when the valve does not seal.

The question for this lesson: what holds 4,000 lb (20 kN) when no hand is on the handle, and why does a jack in poor condition still let the load move down?

After this lesson, you will be able to:

- Describe the construction of a check valve, and draw its ISO symbol in the correct direction.
- Calculate the cracking pressure of a check valve from the force of its spring and the area of its seat.
- Calculate the force that presses the ball onto the seat when the valve holds a load.
- State the function of each of the two check valves of a bottle jack.
- Calculate the drift speed of a load from the leakage and the cross-sectional area of the ram.

The lesson builds on Lessons 3.1 and 3.2: the oil pressure is the force divided by the area, \( p = F / A \); gauge pressure is measured from atmospheric pressure; oil is nearly incompressible; and trapped oil under the ram supports the load of a bottle jack.

## Test a check valve

The animation shows one check valve two times: as a section view at the left, and as its ISO 1219-1 symbol at the right. The two drawings move together. The valve has two ports, A and B, and you set the pressure at each of them.

<iframe class="interactive" src="interactive/check-valve.html" title="Check valve: sliders for the pressure at port A, the pressure at port B and the cracking pressure, a button that puts a particle on the seat, a section view of a ball check valve, the ISO symbol of the same valve that moves with it, and a table that states the forces on the ball and the state of the valve"></iframe>

[Open the animation in a new tab](interactive/check-valve.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. The animation starts with a pressure at port B and zero pressure at port A. This is the delivery check valve of a jack that holds a load. Increase the pressure at port B and read the force that presses the ball onto the seat.
3. Increase the pressure at port A slowly until the valve opens. Compare the pressure at A with the pressure at B at that moment.
4. Set the largest cracking pressure and repeat step 3.
5. Set the pressure at port A to zero. Select **Put a particle on the seat** and observe both drawings.

## The parts of a check valve

A **check valve** permits flow in one direction and blocks flow in the opposite direction. Figure 3.3-1 shows the three parts that do this. The **seat** is the sharp circular edge at the end of the passage from port A. A hardened steel **ball** rests on the seat. A light **spring** presses the ball onto the seat. Many check valves have a cone instead of a ball. The cone is called a **poppet**, and the valve works in the same way.

<figure markdown>
![Top row: a ball check valve in section, closed. The pressure at port B is higher, and the oil at B and the spring press the ball onto the seat. Bottom row: the same valve open. The pressure at port A is higher by more than the cracking pressure, the ball is off the seat, and oil flows from A to B. Beside each section view is the ISO symbol, a ball in a V-shaped seat with a spring.](assets/check-valve.svg)
<figcaption>Figure 3.3-1. A ball check valve, closed and open, with its ISO symbol. Simplified drawing.</figcaption>
</figure>

The direction from A to B is the **free flow** direction. Oil at port A pushes the ball away from the seat and passes around it. Oil at port B pushes the ball toward the seat and cannot pass.

The ISO symbol shows the same parts. The ball is a circle, and the seat is a V. The point of the V is at the inlet for free flow, port A. The zigzag line behind the ball is the spring. A symbol without the zigzag line represents a check valve without a spring, which the flow alone opens and closes. To read the symbol, imagine the oil as it arrives: oil that comes from the point of the V pushes the ball out of the V, and oil that comes from the open side pushes the ball into the V.

## The force balance on the ball

Three forces act on the ball along the axis of the valve. The oil at port A acts on the area of the seat, \( A_s \), and pushes the ball away from the seat with the force \( p_A \times A_s \). The oil at port B pushes the ball toward the seat with the force \( p_B \times A_s \). The spring pushes the ball toward the seat with the force \( F_s \).

The valve opens when the force of the oil at port A exceeds the sum of the other two forces:

\[
p_A \times A_s > p_B \times A_s + F_s
\]

Divide by the area of the seat:

\[
p_A - p_B > \frac{F_s}{A_s}
\]

The term on the right is the **cracking pressure**, \( p_c \). It is the pressure difference from port A to port B at which the ball starts to leave the seat:

\[
p_c = \frac{F_s}{A_s}
\]

The valve responds to the difference between the two pressures, not to either pressure alone. The cracking pressure of a check valve is small, typically from approximately 5 psi (0.03 MPa) to approximately 65 psi (0.45 MPa), because the only purpose of the spring is to return the ball to the seat. While oil flows through the open valve, the pressure at port A stays higher than the pressure at port B by approximately the cracking pressure. This difference is a loss of energy, which is one reason that the spring is light.

When the pressure at port B is the higher one, the valve is closed, and the force that presses the ball onto the seat is

\[
F_\text{seat} = (p_B - p_A) \times A_s + F_s
\]

This result explains the prediction question. A larger load gives a larger pressure at port B and a larger force on the seat, so a check valve seals more tightly as the load increases. The ball touches the seat along a narrow circular line. The force is concentrated on this small contact area, the steel surfaces are pressed together, and almost no oil passes. A check valve in good condition is one of the tightest seals in a hydraulic system.

## The two check valves of the jack

Figure 3.2-1 has two check valves, and they have different functions.

The **delivery check valve** is between the pump plunger and the ram. Its free flow direction is from the plunger to the ram. During a downstroke the plunger raises the pressure at its port A above the pressure under the ram, and the oil passes. At all other times the pressure under the ram is the higher one, and the valve is closed. This valve holds the load. In the jack of Lesson 3.2, it holds 2,264 psi (15.9 MPa) each time the operator raises the handle.

The **suction check valve** is between the reservoir and the pump chamber. Its free flow direction is from the reservoir to the chamber. During an upstroke the plunger increases the volume of the pump chamber, and the pressure in the chamber falls below atmospheric pressure. The air in the reservoir is at atmospheric pressure, approximately 14.7 psi (101 kPa) absolute, and it pushes the oil through the suction check valve into the chamber. During a downstroke the pressure in the chamber is high, and the valve is closed, so the oil cannot return to the reservoir.

The pressure difference that opens the suction check valve can never be larger than atmospheric pressure. Its cracking pressure must therefore be much smaller than 14.7 psi (101 kPa). In many jacks this valve has a very light spring or no spring, and the ball returns to the seat under its own weight. If the cracking pressure is too large, or if the oil is cold and thick, the chamber does not fill completely, and each stroke lifts the load less than the calculation of Lesson 3.2 predicts.

## Load drift

Oil is nearly incompressible (Lesson 3.1). The ram can therefore descend only if oil leaves the space under it. The oil has four possible paths:

- Past the ball of the delivery check valve, into the pump chamber. A particle on the seat or a damaged seat causes this leak.
- Past the release valve, into the reservoir. The release valve also closes on a seat, and it leaks if the operator does not close it fully or if the seat is damaged.
- Past the overload relief valve, into the reservoir.
- Past the seal of the ram. Part of this oil appears on the outside of the ram, where the operator can see it.

The first three leaks are inside the jack. No oil appears outside, and the only sign is that the load moves down slowly. This slow movement of a loaded cylinder that internal leakage causes is called **drift**. Service manuals also call it cylinder drift or leak-down.

If the oil leaves at the leakage flow rate \( Q_\text{leak} \), the ram drifts down at the **drift speed**

\[
v_\text{drift} = \frac{Q_\text{leak}}{A_\text{ram}}
\]

where \( A_\text{ram} \) is the cross-sectional area of the ram. A leakage flow rate is a volume of oil per unit of time, for example in³/min or cm³/min. Chapters 4 and 5 use flow rate for the oil that a pump delivers. Here the same quantity describes a leak.

You saw the cause in step 5 of the animation. A particle of dirt on the seat holds the ball away from one side of the seat, and oil passes through the gap. A larger pressure pushes more oil through the same gap, so a damaged check valve leaks faster under a heavier load. Clean oil is therefore a requirement of every hydraulic system, including a jack. Chapter 6 covers contamination.

## Worked example: a delivery check valve under load

=== "US customary"

    Given: the jack of Lesson 3.2 holds 4,000 lb on a ram with a diameter of 1.5 in. The oil pressure under the ram is 2,264 psi, and the cross-sectional area of the ram is 1.767 in². The seat of the delivery check valve has a diameter of 0.25 in, and the spring pushes the ball with a force of 0.25 lb. The handle is at rest, so the pressure in the pump chamber is zero.

    Find: (a) the cracking pressure of the valve, (b) the force that presses the ball onto the seat, and (c) the drift speed and the drift in 30 minutes if a particle on the seat causes a leakage of 0.05 in³/min.

    Step 1: Area of the seat.

    \[
    A_s = \frac{\pi \times (0.25\ \text{in})^2}{4} = 0.0491\ \text{in}^2
    \]

    Step 2: Cracking pressure. The cracking pressure is the force of the spring divided by the area of the seat.

    \[
    p_c = \frac{F_s}{A_s} = \frac{0.25\ \text{lb}}{0.0491\ \text{in}^2} = 5.1\ \text{psi}
    \]

    Step 3: Force on the seat. Port B is under the ram, and port A is at the pump chamber.

    \[
    F_\text{seat} = (p_B - p_A) \times A_s + F_s = 2{,}264\ \frac{\text{lb}}{\text{in}^2} \times 0.0491\ \text{in}^2 + 0.25\ \text{lb} = 111\ \text{lb}
    \]

    Step 4: Drift speed. The drift speed of the ram is the leakage flow rate divided by the cross-sectional area of the ram.

    \[
    v_\text{drift} = \frac{Q_\text{leak}}{A_\text{ram}} = \frac{0.05\ \text{in}^3/\text{min}}{1.767\ \text{in}^2} = 0.028\ \frac{\text{in}}{\text{min}}
    \]

    Step 5: Drift in 30 minutes.

    \[
    0.028\ \frac{\text{in}}{\text{min}} \times 30\ \text{min} = 0.85\ \text{in}
    \]

    The spring contributes only 0.25 lb of the 111 lb on the seat. The load itself closes the valve. The leakage of 0.05 in³/min is approximately 16 drops of oil each minute, and it lowers the load by almost 1 in in half an hour.

=== "SI (metric)"

    Given: the jack of Lesson 3.2 holds 20 kN on a ram with a diameter of 40 mm. The oil pressure under the ram is 15.9 MPa, and the cross-sectional area of the ram is 1,257 mm², which is 12.57 cm². The seat of the delivery check valve has a diameter of 6 mm, and the spring pushes the ball with a force of 1 N. The handle is at rest, so the pressure in the pump chamber is zero.

    Find: (a) the cracking pressure of the valve, (b) the force that presses the ball onto the seat, and (c) the drift speed and the drift in 30 minutes if a particle on the seat causes a leakage of 0.8 cm³/min.

    Step 1: Area of the seat.

    \[
    A_s = \frac{\pi \times (6\ \text{mm})^2}{4} = 28.3\ \text{mm}^2
    \]

    Step 2: Cracking pressure. The cracking pressure is the force of the spring divided by the area of the seat.

    \[
    p_c = \frac{F_s}{A_s} = \frac{1\ \text{N}}{28.3\ \text{mm}^2} = 0.035\ \text{MPa} = 35\ \text{kPa}
    \]

    Step 3: Force on the seat. Port B is under the ram, and port A is at the pump chamber.

    \[
    F_\text{seat} = (p_B - p_A) \times A_s + F_s = 15.9\ \frac{\text{N}}{\text{mm}^2} \times 28.3\ \text{mm}^2 + 1\ \text{N} = 451\ \text{N}
    \]

    Step 4: Drift speed. The drift speed of the ram is the leakage flow rate divided by the cross-sectional area of the ram.

    \[
    v_\text{drift} = \frac{Q_\text{leak}}{A_\text{ram}} = \frac{0.8\ \text{cm}^3/\text{min}}{12.57\ \text{cm}^2} = 0.064\ \frac{\text{cm}}{\text{min}} = 0.64\ \frac{\text{mm}}{\text{min}}
    \]

    Step 5: Drift in 30 minutes.

    \[
    0.64\ \frac{\text{mm}}{\text{min}} \times 30\ \text{min} = 19\ \text{mm}
    \]

    The spring contributes only 1 N of the 451 N on the seat. The load itself closes the valve. The leakage of 0.8 cm³/min is approximately 16 drops of oil each minute, and it lowers the load by 19 mm in half an hour.

The seat diameter, the spring force and the leakage are example values. The count of drops assumes approximately 0.05 cm³ (0.003 in³) for each drop.

!!! warning "Safety: a jack that holds now may not hold in ten minutes"
    The operator cannot see a leak inside the jack, and a load that drifts down 1 in (25 mm) can trap a hand or shift a machine off the jack. After the lift, lower the machine onto stands or blocks that are rated for the load before anyone reaches or goes under it.

## Check your understanding

Check your understanding 1: Which pressure opens the valve?
{ .q-title }

The pressure at port B of a check valve is 1,500 psi (10 MPa). The cracking pressure is 5 psi (0.03 MPa). A student says that a pressure of 5 psi (0.03 MPa) at port A opens the valve. Is this correct?

??? question answer "Answer"
    No. The valve opens when the pressure at port A exceeds the pressure at port B by more than the cracking pressure. Port A needs more than 1,505 psi (10.03 MPa).

    The cracking pressure is a pressure difference across the valve. It is not the pressure at the inlet.

Check your understanding 2: The valve is installed in reverse
{ .q-title }

A mechanic assembles a jack with the delivery check valve reversed, so that its free flow direction is from the ram to the pump plunger. What does the operator observe?

??? question answer "Answer"
    The ram does not rise. During the downstroke the oil from the plunger pushes the ball onto the seat, so no oil reaches the ram, and the handle cannot be pushed down.

    With a load on the ram, the oil under the ram would also pass freely into the pump chamber and push the plunger up.

Check your understanding 3: No oil outside
{ .q-title }

A jack under a load drifts down 0.5 in (12 mm) in ten minutes. The outside of the jack is dry. Which leak paths are possible, and which path does the dry surface exclude?

??? question answer "Answer"
    The delivery check valve, the release valve and the overload relief valve are possible, because all three return the oil to the inside of the jack. A dry ram makes a leak at the ram seal less likely.

## Check valves in other machines

A check valve is the simplest valve in hydraulics, and almost every machine has several. Table 3.3-1 gives three that a student can find and touch.

<p class="table-caption">Table 3.3-1. Check valves on common machines. Typical values. Use the service manual for a real machine.</p>

| Machine | Location of the check valve | Function | Typical cracking pressure |
| --- | --- | --- | --- |
| Shop press, engine hoist, pallet jack | A suction check valve and a delivery check valve in the hand pump | The same two functions as in the bottle jack | A few psi (approximately 10 to 30 kPa) |
| Boom sprayer | A diaphragm check valve in each nozzle body | Closes when the pressure in the boom falls, so that the nozzles do not drip after the operator shuts off a boom section | Approximately 5 to 10 psi (35 to 70 kPa) |
| Tractor and implement | A poppet in each half of a quick coupler | Closes when the hose is disconnected, so that the oil stays in the hose and in the tractor and dirt stays out | Opened mechanically when the two halves are connected |

The quick coupler shows a practical consequence of the force balance. The oil in a disconnected implement hose is trapped behind the poppet. If the hose lies in the sun, the oil expands, the pressure in the hose increases, and this pressure holds the poppet on its seat with a large force. The operator then cannot push the coupler into the tractor by hand until the trapped pressure is released in the way that the operator's manual describes.

Later chapters add check valves that do more: a check valve that a pressure signal opens, so that a raised loader can be held and then lowered (Chapter 10), and check valves that are combined with other valves so that oil can bypass them in one direction.

## Back to the load on the jack

The question had two parts. The delivery check valve holds the load: the pressure under the ram presses its ball onto the seat, with a force of more than 100 lb (450 N) in the worked example, and a larger load closes it more tightly. The release valve and the seal of the ram complete the enclosure of the oil. The load moves down when one of these seals lets oil pass, most often because a particle is on a seat. The oil is nearly incompressible, so even a few drops per minute lower the ram by a distance that the operator can measure. For this reason a jack lifts a load, and stands or blocks hold it.

## What to remember

- A check valve permits flow in one direction only. A spring and the pressure at the outlet press a ball or a poppet onto a seat.
- In the ISO symbol, the point of the V is at the inlet for free flow.
- The valve opens when the pressure at the inlet exceeds the pressure at the outlet by more than the cracking pressure, \( p_c = F_s / A_s \).
- When the valve is closed, the force on the seat is \( F_\text{seat} = (p_B - p_A) \times A_s + F_s \). A larger load closes the valve more tightly.
- In a bottle jack, the delivery check valve holds the load, and the suction check valve lets atmospheric pressure fill the pump chamber.
- A load drifts down at the speed \( v_\text{drift} = Q_\text{leak} / A_\text{ram} \). A particle on a seat is a common cause, and the leak is inside the jack.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. In the ISO symbol of a check valve, where is the point of the V?**

- At the outlet for free flow
- At the inlet for free flow
- At the port with the higher pressure

Oil that arrives at the point of the V pushes the ball out of the V and passes.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The spring force of a check valve is doubled and the seat is the same. What happens to the cracking pressure?**

- It is one half
- It is the same
- It doubles

The cracking pressure is the force of the spring divided by the area of the seat.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. A closed check valve holds a load. The load pressure increases. What happens to the force on the seat?**

- It increases
- It stays the same
- It decreases

The oil at the outlet pushes the ball toward the seat with a force equal to the pressure multiplied by the area of the seat.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What pushes the oil from the reservoir into the pump chamber of a bottle jack during the upstroke?**

- The spring of the suction check valve
- Atmospheric pressure on the oil in the reservoir
- The pressure under the ram

The plunger lowers the pressure in the chamber below atmospheric pressure, and the atmosphere pushes the oil in.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The leakage past a check valve stays the same, and the ram is replaced by one with twice the cross-sectional area. What happens to the drift speed?**

- It doubles
- It is the same
- It is one half

The drift speed is the leakage flow rate divided by the cross-sectional area of the ram.
{: .why }
</div>

## Practice questions

Practice 1: Cracking pressure
{ .q-title }

=== "US customary"

    The seat of a check valve has a diameter of 0.375 in. The spring pushes the ball with a force of 1.1 lb. Find the cracking pressure.

    ??? question answer "Answer"
        \( A_s = \pi \times 0.375^2 / 4 = 0.110 \) in². \( p_c = 1.1 / 0.110 = 10 \) psi.

=== "SI (metric)"

    The seat of a check valve has a diameter of 10 mm. The spring pushes the ball with a force of 5.5 N. Find the cracking pressure.

    ??? question answer "Answer"
        \( A_s = \pi \times 10^2 / 4 = 78.5 \) mm². \( p_c = 5.5 / 78.5 = 0.070 \) MPa, which is 70 kPa.

Practice 2: Does the valve open?
{ .q-title }

=== "US customary"

    A check valve has a cracking pressure of 65 psi. The pressure at the outlet is 1,200 psi and the pressure at the inlet is 1,250 psi. (a) Is the valve open? (b) What inlet pressure opens it?

    ??? question answer "Answer"
        (a) No. The difference is 50 psi, which is less than 65 psi. (b) More than \( 1{,}200 + 65 = 1{,}265 \) psi.

=== "SI (metric)"

    A check valve has a cracking pressure of 0.45 MPa. The pressure at the outlet is 8 MPa and the pressure at the inlet is 8.3 MPa. (a) Is the valve open? (b) What inlet pressure opens it?

    ??? question answer "Answer"
        (a) No. The difference is 0.3 MPa, which is less than 0.45 MPa. (b) More than \( 8 + 0.45 = 8.45 \) MPa.

Practice 3: Leakage from a measured drift
{ .q-title }

=== "US customary"

    A jack with a ram diameter of 2 in holds a load. The load drifts down 0.5 in in 10 minutes. Find the leakage flow rate.

    ??? question answer "Answer"
        The drift speed is 0.05 in/min. \( A_\text{ram} = \pi \times 2^2 / 4 = 3.14 \) in². \( Q_\text{leak} = v_\text{drift} \times A_\text{ram} = 0.05 \times 3.14 = 0.16 \) in³/min.

=== "SI (metric)"

    A jack with a ram diameter of 50 mm holds a load. The load drifts down 12 mm in 10 minutes. Find the leakage flow rate.

    ??? question answer "Answer"
        The drift speed is 1.2 mm/min, which is 0.12 cm/min. \( A_\text{ram} = \pi \times 5^2 / 4 = 19.6 \) cm². \( Q_\text{leak} = v_\text{drift} \times A_\text{ram} = 0.12 \times 19.6 = 2.4 \) cm³/min.

Practice 4: The direction of the symbol
{ .q-title }

In the circuit of a bottle jack, toward which component does the point of the V of the delivery check valve face: the pump plunger or the ram? Explain.

??? question answer "Answer"
    Toward the pump plunger. The point of the V is at the inlet for free flow, and the oil must flow freely from the plunger to the ram. Oil that tries to return from the ram pushes the ball into the V and is blocked.

Practice 5: Good valve, damaged valve
{ .q-title }

A heavier load makes a check valve in good condition seal more tightly, but it makes a check valve with a particle on the seat leak faster. Explain both statements.

??? question answer "Answer"
    In a good valve the ball touches the seat on the complete circle, and a larger pressure presses the ball onto the seat with a larger force. With a particle on the seat, the ball cannot reach the seat on one side, and a gap stays open. The larger pressure cannot close the gap, and it pushes more oil through it.

## Challenge problem

The long ram of an engine hoist has a diameter of 1.25 in (32 mm) and carries a force of 3,000 lb (13.5 kN). The manufacturer permits a drift of the ram of not more than 0.25 in (6 mm) in 30 minutes. Find the oil pressure under the ram and the largest leakage flow rate that the manufacturer permits. Express the leakage as drops per minute, with approximately 0.003 in³ (0.05 cm³) for each drop. Then name the paths by which the oil can leave the space under the ram, and state which of them leave oil on the outside of the hoist.

??? question "What a good answer includes"
    - US customary: the cross-sectional area of the ram is 1.227 in², so the pressure is 3,000 / 1.227 = 2,445 psi. The permitted drift speed is 0.25 / 30 = 0.0083 in/min. The permitted leakage is 0.0083 × 1.227 = 0.010 in³/min, approximately 3 drops per minute.
    - SI: the cross-sectional area of the ram is 804 mm², which is 8.04 cm², so the pressure is 13,500 / 804 = 16.8 MPa. The permitted drift speed is 6 / 30 = 0.2 mm/min, which is 0.02 cm/min. The permitted leakage is 0.02 × 8.04 = 0.16 cm³/min, approximately 3 drops per minute.
    - The paths are the delivery check valve, the release valve, the overload relief valve and the seal of the ram. Only the seal of the ram leaves oil on the outside.
    - A leak of a few drops per minute past a seat is enough to exceed the limit. This is the reason that the seats and the oil must be clean.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
*[kPa]: kilopascals
