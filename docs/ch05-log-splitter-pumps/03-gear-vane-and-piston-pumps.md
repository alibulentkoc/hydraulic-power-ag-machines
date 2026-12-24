# Lesson 5.3 Gear, Vane and Piston Pumps

<p class="lesson-path">Chapter 5. The Log Splitter: Pumps | Lesson 5.3 of 5</p>

The pump of the shop press is an external gear pump. It has two gears, a housing and two bearings, and it costs less than the electric motor that drives it. The pump of a large tractor or a combine is an axial piston pump with nine pistons and an automatic control, and it costs many times more. Both are positive displacement pumps, and both obey \( Q = V_d \times N \). This lesson covers the three families of hydraulic pump, the way in which each one forms its chambers, and the reasons for selecting one or another.

After this lesson, you will be able to:

- Describe how an external gear pump, a vane pump and an axial piston pump move oil.
- Calculate the displacement of each type from its dimensions.
- State which types have a fixed displacement and which can have a variable displacement.
- Explain how the swashplate angle determines the flow rate of an axial piston pump.
- Explain the function of a pressure-compensated pump control.
- Compare the three families for pressure, efficiency, cost, noise and sensitivity to contamination.

The lesson builds on Lesson 5.2: a pump moves oil in chambers that increase in volume at the inlet and decrease in volume at the outlet; the displacement \( V_d \) is the volume for one revolution; and a fixed displacement pump changes its flow rate only with the shaft speed.

## Operate three pumps

The animation shows a section of each pump type at the left and its ISO symbol at the right. All three pumps have the same maximum displacement, so their flow rates can be compared.

<iframe class="interactive" src="interactive/pump-types.html" title="Gear, vane and piston pumps: buttons to choose the pump type, sliders for the shaft speed and the displacement setting, a moving section of the chosen pump, the ISO symbol of the pump with its prime mover and the reservoir, and a table that states the displacement and the flow rate"></iframe>

[Open the animation in a new tab](interactive/pump-types.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Gear**. Follow one space between two teeth from the inlet to the outlet. Find the place where the two gears seal the outlet from the inlet.
3. Try to change the displacement setting of the gear pump, and read the note at the slider. Observe the ISO symbol.
4. Select **Vane**. Compare the volume of a chamber on the inlet side and on the outlet side.
5. Reduce the displacement setting to 0%. Observe the rotor and the ring, read the flow rate, and observe the ISO symbol.
6. Select **Piston**. Follow one piston through a full revolution.
7. Reduce the swashplate angle in steps to zero. Read the flow rate at each step.

## Gear pumps

An **external gear pump** has two gears that mesh in a housing with small clearances. The prime mover rotates the **drive gear**, and the drive gear rotates the **driven gear**.

<figure markdown>
![A gear pump in section. Two meshed gears are in a housing. Blue oil enters at the left. Arrows show the oil carried around the outside of each gear, between the teeth and the housing. Red oil leaves at the right. Numbers 1, 2 and 3 mark the inlet, the path around the outside and the outlet.](assets/gear-pump.svg)
<figcaption>Figure 5.3-1. The path of the oil in an external gear pump. Simplified drawing.</figcaption>
</figure>

1. At the inlet, the teeth leave the mesh. The space between them opens and fills with oil.
2. The oil travels around the outside of each gear, in the spaces between the teeth and the housing.
3. At the outlet, the teeth enter the mesh again. They fill the spaces and force the oil out.

The oil does not pass between the two gears. The meshed teeth form the seal between the outlet and the inlet.

The displacement of an external gear pump is approximately the volume of the ring between the outside diameter of the gears and the root diameter of the teeth, for the width of the gears:

\[
V_d = \frac{\pi}{4} \times \left( D_o^2 - D_r^2 \right) \times w
\]

where \( D_o \) is the outside diameter of the gears, \( D_r \) is the root diameter of the teeth and \( w \) is the width of the gears. All three are fixed dimensions, so the displacement of a gear pump is fixed.

A gear pump has few parts. It is inexpensive, it tolerates oil that is not perfectly clean, and it operates over a wide range of speeds. It is the most common pump on small power units, on small and older tractors, on loaders and on log splitters. Its limitation is internal leakage. Oil returns from the outlet to the inlet through the clearances at the tips and at the sides of the gears. These clearances increase with wear, and the leakage increases with them (Lesson 5.5). A gear pump is also the loudest of the three families.

An **internal gear pump** has a small gear that rotates inside a larger ring gear. In the crescent type, a fixed crescent-shaped part fills the space between the two gears and separates the inlet from the outlet. In the **gerotor** type, the inner gear has one tooth fewer than the outer ring, and no crescent is required. Internal gear pumps are compact and quiet. They are used as small supply pumps, for example as the charge pump of a hydrostatic drive.

## Vane pumps

A **vane pump** has a cylindrical **rotor** that rotates inside a **cam ring**. The rotor has radial slots, and a flat **vane** slides in each slot. Centrifugal force and oil pressure under the vanes hold their tips against the cam ring.

In the simplest design the rotor is not at the center of the cam ring. The distance between the two centers is the **eccentricity**. On one side the gap between the rotor and the cam ring is large, and on the other side it is small. Each pair of vanes encloses a chamber. While the rotor rotates, the chamber increases in volume on the inlet side and decreases in volume on the outlet side.

The displacement is approximately

\[
V_d = \frac{\pi}{2} \times \left( D_c + D_r \right) \times e \times w
\]

where \( D_c \) is the inside diameter of the cam ring, \( D_r \) is the diameter of the rotor, \( e \) is the eccentricity and \( w \) is the width of the rotor. In some vane pumps the cam ring can move. A smaller eccentricity gives a smaller displacement, and at zero eccentricity the displacement is zero. These pumps are variable displacement pumps.

This design is called an **unbalanced vane pump**, because the outlet pressure acts on one side of the rotor only and loads the shaft bearings. A **balanced vane pump** has an elliptical cam ring with two inlets and two outlets opposite each other. The pressure forces on the rotor cancel, so the pump can operate at a higher pressure and has a longer bearing life. Its displacement is fixed.

A vane pump is quiet, and its flow rate has little ripple. When the tips of the vanes wear, the vanes move farther out and still seal. Vane pumps require cleaner oil than gear pumps, and their pressure range is lower than that of piston pumps. They are common in industrial machines and in power steering systems, and less common in the main hydraulic system of agricultural machines.

## Piston pumps

An **axial piston pump** has a **cylinder block** with several pistons, usually 7 or 9, on a circle around the shaft. The pistons are parallel to the shaft. The cylinder block and its pistons rotate with the shaft.

The end of each piston slides on an inclined plate, the **swashplate**, which does not rotate. During one half of a revolution the inclination of the swashplate lets a piston move out of the cylinder block, and during the other half it pushes the piston back. Each piston is a small copy of the one-piston pump of Lesson 5.2. A **port plate** with two curved openings replaces the check valves: each chamber is open to the inlet while its volume increases and to the outlet while its volume decreases.

The stroke of each piston is the diameter of the piston circle multiplied by the tangent of the swashplate angle. The displacement is therefore

\[
V_d = n \times A_p \times D \times \tan\theta
\]

where \( n \) is the number of pistons, \( A_p \) is the cross-sectional area of one piston, \( D \) is the diameter of the circle on which the pistons are arranged and \( \theta \) is the swashplate angle.

The equation shows the most important property of this pump. A larger swashplate angle gives a longer stroke and a larger displacement. At an angle of zero, the swashplate is perpendicular to the shaft. The pistons rotate with the cylinder block but do not move in and out, and the pump delivers no oil. A control that changes the swashplate angle makes the pump a variable displacement pump. A swashplate that can incline to the opposite side reverses the direction of the flow without a change in the direction of rotation, which is the principle of the hydrostatic drive.

Piston pumps reach the highest pressures and have the highest efficiency. Their parts have very small clearances, so they are expensive and they require clean oil. They are used on larger tractors, on combines, on construction equipment and in hydrostatic drives.

Two other designs exist. In a **bent-axis pump** the cylinder block is at an angle to the drive shaft, and this angle determines the stroke. In a **radial piston pump** the pistons are perpendicular to the shaft, as the spokes of a wheel are, and an eccentric or a cam moves them. Some older tractors have radial piston pumps.

## A pump that delivers only the flow rate that the system uses

A fixed displacement pump always delivers its full flow rate. This oil needs a path at every moment. In the press, it returns through the DCV to the reservoir when the lever is in Hold, and it returns through the relief valve when the ram cannot move. In the second case all of the hydraulic power is converted into heat.

A **pressure-compensated pump** is a variable displacement pump with an automatic control. The control senses the pressure at the pump outlet.

- While an actuator moves, the outlet pressure is below the setting of the control. The swashplate stays at a large angle, and the pump delivers oil.
- When no actuator moves and the oil has no path, the outlet pressure increases to the setting. The control reduces the swashplate angle to almost zero. The pump maintains the pressure and delivers only the small flow rate that replaces the internal leakage.

A pressure-compensated pump does not produce the flow rate that the system cannot use. It converts less power into heat than a fixed displacement pump with a relief valve. In its standby condition the pressure is high and the flow rate is almost zero. This is the opposite of the fixed displacement pump of the press in Hold, where the flow rate is full and the pressure is almost zero.

A **load-sensing pump** has a second control. It also reduces its outlet pressure to a value slightly above the pressure that the load requires. Chapter 19 treats these systems.

In a circuit diagram, the oblique arrow across the pump symbol shows only that the displacement is variable. A small additional symbol at the pump shows the type of control.

## The three families compared

<p class="table-caption">Table 5.3-1. External gear, vane and axial piston pumps. The values are typical. They differ by design and by manufacturer.</p>

| | External gear | Vane | Axial piston |
| --- | --- | --- | --- |
| Displacement | Fixed | Fixed (balanced) or variable (unbalanced) | Fixed or variable |
| Typical maximum pressure | 3,000 to 3,600 psi (21 to 25 MPa) | 2,500 to 3,000 psi (17 to 21 MPa) | 5,000 to 6,000 psi (35 to 42 MPa) |
| Typical overall efficiency | 80 to 90% | 80 to 90% | 90 to 95% |
| Cost | Low | Medium | High |
| Sensitivity to contamination | Lowest of the three | Medium | Highest: requires clean oil |
| Noise | High | Low | Medium |
| Typical application | Small power units, small and older tractors, loaders, implements, log splitters | Power steering, industrial machines | Larger tractors, combines, construction equipment, hydrostatic drives |

## Worked example: an axial piston pump

=== "US customary"

    Given: an axial piston pump has 9 pistons with a diameter of 0.5 in on a piston circle with a diameter of 3 in. The maximum swashplate angle is 18 degrees. The shaft rotates at 2,000 rpm.

    Find: (a) the displacement at the maximum swashplate angle, (b) the theoretical flow rate at this angle, and (c) the swashplate angle at which the pump delivers 8 gpm.

    Step 1: Cross-sectional area of one piston.

    \[
    A_p = \frac{\pi \times (0.5\ \text{in})^2}{4} = 0.1963\ \text{in}^2
    \]

    Step 2: Displacement at 18 degrees. The displacement is the number of pistons multiplied by the area of one piston, by the diameter of the piston circle and by the tangent of the swashplate angle.

    \[
    V_d = n \times A_p \times D \times \tan\theta = 9 \times 0.1963\ \text{in}^2 \times 3\ \text{in} \times \tan 18^\circ = 1.72\ \frac{\text{in}^3}{\text{rev}}
    \]

    Step 3: Flow rate at 18 degrees.

    \[
    Q = V_d \times N = 1.72\ \frac{\text{in}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 14.9\ \text{gpm}
    \]

    Step 4: Displacement for 8 gpm.

    \[
    V_d = \frac{Q}{N} = \frac{8\ \text{gal/min} \times 231\ \text{in}^3/\text{gal}}{2{,}000\ \text{rev/min}} = 0.924\ \frac{\text{in}^3}{\text{rev}}
    \]

    Step 5: Swashplate angle for this displacement.

    \[
    \tan\theta = \frac{V_d}{n \times A_p \times D} = \frac{0.924}{9 \times 0.1963 \times 3} = 0.174 \qquad \theta = 9.9^\circ
    \]

    At 9.9 degrees the pump delivers only the 8 gpm that the system uses. A fixed displacement pump of 1.72 in³/rev would deliver 14.9 gpm at the same shaft speed, and the difference of 6.9 gpm would have to return to the reservoir through a valve, which converts power into heat.

=== "SI (metric)"

    Given: an axial piston pump has 9 pistons with a diameter of 12 mm on a piston circle with a diameter of 75 mm. The maximum swashplate angle is 18 degrees. The shaft rotates at 2,000 rpm.

    Find: (a) the displacement at the maximum swashplate angle, (b) the theoretical flow rate at this angle, and (c) the swashplate angle at which the pump delivers 30 L/min.

    Step 1: Cross-sectional area of one piston.

    \[
    A_p = \frac{\pi \times (12\ \text{mm})^2}{4} = 113.1\ \text{mm}^2
    \]

    Step 2: Displacement at 18 degrees. The displacement is the number of pistons multiplied by the area of one piston, by the diameter of the piston circle and by the tangent of the swashplate angle.

    \[
    V_d = n \times A_p \times D \times \tan\theta = 9 \times 113.1\ \text{mm}^2 \times 75\ \text{mm} \times \tan 18^\circ = 24{,}800\ \text{mm}^3 = 24.8\ \frac{\text{cm}^3}{\text{rev}}
    \]

    Step 3: Flow rate at 18 degrees.

    \[
    Q = V_d \times N = 24.8\ \frac{\text{cm}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 49.6\ \text{L/min}
    \]

    Step 4: Displacement for 30 L/min.

    \[
    V_d = \frac{Q}{N} = \frac{30{,}000\ \text{cm}^3/\text{min}}{2{,}000\ \text{rev/min}} = 15\ \frac{\text{cm}^3}{\text{rev}}
    \]

    Step 5: Swashplate angle for this displacement.

    \[
    \tan\theta = \frac{V_d}{n \times A_p \times D} = \frac{15{,}000\ \text{mm}^3}{9 \times 113.1\ \text{mm}^2 \times 75\ \text{mm}} = 0.196 \qquad \theta = 11.1^\circ
    \]

    At 11.1 degrees the pump delivers only the 30 L/min that the system uses. A fixed displacement pump of 24.8 cm³/rev would deliver 49.6 L/min at the same shaft speed, and the difference of 19.6 L/min would have to return to the reservoir through a valve, which converts power into heat.

These are theoretical flow rates, without internal leakage. In a real pump the control sets the swashplate angle automatically. The operator does not select an angle.

## Check your understanding

Check your understanding 1: The path through a gear pump
{ .q-title }

A student draws the oil passing between the two gears, through the center of an external gear pump. What is incorrect?

??? question answer "Answer"
    The oil travels around the outside of each gear, between the teeth and the housing.

    At the center the teeth are in mesh. They fill the spaces, so no oil can pass. The mesh is the seal that prevents the oil at the outlet from returning to the inlet.

Check your understanding 2: Zero angle
{ .q-title }

The swashplate of a variable displacement piston pump is at an angle of zero, and the engine runs. (a) What is the flow rate? (b) Does this condition damage the pump?

??? question answer "Answer"
    (a) Zero. (b) No. It is a normal operating condition of a variable displacement pump.

    The swashplate is perpendicular to the shaft, so the pistons do not move in and out, and the chambers do not change in volume.

Check your understanding 3: Standby
{ .q-title }

A fixed displacement pump and a pressure-compensated pump both operate while no actuator moves. Compare the outlet pressure and the flow rate of the two pumps.

??? question answer "Answer"
    The fixed displacement pump delivers its full flow rate. If the DCV gives this oil a path to the reservoir, the pressure is almost zero. The pressure-compensated pump holds its outlet pressure at the setting of its control and delivers almost no oil.

    In both cases the hydraulic power, which is the product of the pressure and the flow rate, is small. The fixed displacement pump converts a large power into heat only when its oil must pass through the relief valve.

## Pumps on machines

The shop press and the log splitter have a gear pump, because the machine is inexpensive, the oil is seldom changed and a variable flow rate is not required.

A large tractor supplies several remote valves, the three-point hitch and the steering at the same time, with flow rates that change continuously. It has a variable displacement axial piston pump with a pressure-compensated or load-sensing control. Many tractors have two or three pumps on one drive, for example a piston pump for the remote valves and the hitch, and a small gear pump for the steering or the transmission.

A combine or a self-propelled sprayer with a hydrostatic drive has a variable displacement piston pump that supplies the wheel motors. The drive lever of the operator changes the swashplate angle. A larger angle gives a larger flow rate and a higher ground speed. At an angle of zero the machine stops, and an angle to the opposite side reverses the flow and the direction of travel. Chapter 13 covers hydraulic motors.

## What to remember

- Gear, vane and piston pumps are positive displacement pumps. They differ in the way in which they form their chambers.
- In an external gear pump the oil travels around the outside of the gears, and the meshed teeth seal the center. \( V_d = \frac{\pi}{4} (D_o^2 - D_r^2) \times w \). The displacement is fixed.
- In a vane pump the chambers are between sliding vanes, and the eccentricity of the rotor in the cam ring determines the displacement. A balanced vane pump is fixed, and an unbalanced vane pump can be variable.
- In an axial piston pump the swashplate angle determines the stroke: \( V_d = n \times A_p \times D \times \tan\theta \). At an angle of zero the pump delivers no oil.
- A pressure-compensated pump reduces its own displacement when the outlet pressure reaches the setting of its control. At standby its pressure is high and its flow rate is almost zero.
- Gear pumps cost the least and are the least sensitive to contamination. Piston pumps reach the highest pressure and efficiency and require the cleanest oil.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. By which path does the oil pass through an external gear pump?**

- Between the two gears, through the center
- Around the outside of the gears, between the teeth and the housing
- Through the two shafts

The spaces between the teeth carry the oil around the outside. The meshed teeth seal the center.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The width of the gears of an external gear pump is doubled. The diameters are the same. What happens to the displacement?**

- It stays the same
- It increases by approximately 40%
- It doubles

The displacement is proportional to the width of the gears.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. What determines the displacement of a variable displacement axial piston pump during operation?**

- The swashplate angle
- The outlet pressure
- The shaft speed

A larger swashplate angle gives a longer piston stroke. The shaft speed changes the flow rate, not the displacement.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Which vane pump can have a variable displacement?**

- The balanced vane pump, with an elliptical cam ring
- The unbalanced vane pump, with a cam ring that can move
- Neither

The eccentricity between the rotor and the cam ring determines the displacement, and it can be changed only in the unbalanced design.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A pressure-compensated pump operates while no actuator moves. What does it deliver?**

- Its full flow rate at a pressure of almost zero
- Almost no oil, at the pressure setting of its control
- Its full flow rate at the pressure setting of its control

The control reduces the swashplate angle to almost zero when the outlet pressure reaches the setting.
{: .why }
</div>

## Practice questions

Practice 1: Displacement of a gear pump
{ .q-title }

=== "US customary"

    The gears of an external gear pump have an outside diameter of 3 in, a root diameter of 2 in and a width of 1 in. Calculate (a) the displacement and (b) the theoretical flow rate at 1,800 rpm.

    ??? question answer "Answer"
        (a) \( V_d = \frac{\pi}{4} \times (3^2 - 2^2) \times 1 = 3.93 \) in³/rev. (b) \( Q = 3.93 \times 1{,}800 / 231 = 30.6 \) gpm.

=== "SI (metric)"

    The gears of an external gear pump have an outside diameter of 75 mm, a root diameter of 50 mm and a width of 25 mm. Calculate (a) the displacement and (b) the theoretical flow rate at 1,800 rpm.

    ??? question answer "Answer"
        (a) \( V_d = \frac{\pi}{4} \times (75^2 - 50^2) \times 25 = 61{,}360 \) mm³, which is 61.4 cm³/rev. (b) \( Q = 61.4 \times 1{,}800 / 1{,}000 = 110 \) L/min.

Practice 2: Displacement of a vane pump
{ .q-title }

=== "US customary"

    A vane pump has a cam ring with an inside diameter of 3 in, a rotor with a diameter of 2.5 in and a width of 1.5 in. (a) What is the largest possible eccentricity? (b) Calculate the displacement at this eccentricity.

    ??? question answer "Answer"
        (a) \( e = (3 - 2.5) / 2 = 0.25 \) in. (b) \( V_d = \frac{\pi}{2} \times (3 + 2.5) \times 0.25 \times 1.5 = 3.24 \) in³/rev.

=== "SI (metric)"

    A vane pump has a cam ring with an inside diameter of 75 mm, a rotor with a diameter of 63 mm and a width of 40 mm. (a) What is the largest possible eccentricity? (b) Calculate the displacement at this eccentricity.

    ??? question answer "Answer"
        (a) \( e = (75 - 63) / 2 = 6 \) mm. (b) \( V_d = \frac{\pi}{2} \times (75 + 63) \times 6 \times 40 = 52{,}000 \) mm³, which is 52.0 cm³/rev.

Practice 3: Flow rate at a reduced setting
{ .q-title }

=== "US customary"

    A variable displacement pump has a maximum displacement of 2.8 in³/rev. Its control sets it to 60% of the maximum, and the shaft rotates at 1,800 rpm. Calculate the theoretical flow rate.

    ??? question answer "Answer"
        \( V_d = 0.60 \times 2.8 = 1.68 \) in³/rev. \( Q = 1.68 \times 1{,}800 / 231 = 13.1 \) gpm.

=== "SI (metric)"

    A variable displacement pump has a maximum displacement of 45 cm³/rev. Its control sets it to 60% of the maximum, and the shaft rotates at 1,800 rpm. Calculate the theoretical flow rate.

    ??? question answer "Answer"
        \( V_d = 0.60 \times 45 = 27 \) cm³/rev. \( Q = 27 \times 1{,}800 / 1{,}000 = 48.6 \) L/min.

Practice 4: Fixed or variable?
{ .q-title }

State for each pump whether its displacement is fixed or can be variable: (a) external gear pump, (b) gerotor pump, (c) balanced vane pump, (d) unbalanced vane pump, (e) axial piston pump with a swashplate.

??? question answer "Answer"
    (a) Fixed. (b) Fixed. (c) Fixed. (d) Can be variable. (e) Fixed or variable, depending on whether the swashplate angle can be changed.

Practice 5: Half the angle
{ .q-title }

The swashplate angle of an axial piston pump is reduced from 16 degrees to 8 degrees. Is the displacement exactly one half? Calculate the ratio.

??? question answer "Answer"
    \( \tan 8^\circ / \tan 16^\circ = 0.1405 / 0.2867 = 0.49 \). The displacement is 49% of its first value, which is slightly less than one half, because the displacement is proportional to the tangent of the angle and not to the angle.

Practice 6: Compare two pumps
{ .q-title }

State two advantages and two disadvantages of an axial piston pump in comparison with an external gear pump.

??? question answer "Answer"
    Advantages: a higher maximum pressure, a higher efficiency, and a displacement that can be variable. Disadvantages: a higher cost, and a higher sensitivity to contamination, so the oil must be cleaner.

## Challenge problem

Select a pump type for each machine, and give three reasons for each selection: (a) a log splitter with a small engine that is built at low cost, and (b) a large tractor that supplies several remote valves, a three-point hitch and the steering at the same time. For machine (b), the pump has 9 pistons with a diameter of 0.75 in (20 mm) on a piston circle of 4 in (100 mm), and it rotates at 2,200 rpm. Calculate the swashplate angle at which it delivers 30 gpm (115 L/min).

??? question "What a good answer includes"
    - (a) An external gear pump. It is inexpensive and simple, it tolerates oil that is not perfectly clean, and the log splitter does not require a variable flow rate.
    - (b) A variable displacement axial piston pump with a pressure-compensated or load-sensing control. It delivers only the flow rate that the actuators use, so it converts less power into heat. It operates at high pressure. It can supply several actuators whose flow rates change continuously. It requires clean oil and good filters.
    - US customary: the displacement is 30 × 231 / 2,200 = 3.15 in³/rev. The piston area is 0.442 in². tan θ = 3.15 / (9 × 0.442 × 4) = 0.198, so θ = 11.2 degrees.
    - SI: the displacement is 115,000 / 2,200 = 52.3 cm³/rev, which is 52,300 mm³/rev. The piston area is 314 mm². tan θ = 52,300 / (9 × 314 × 100) = 0.185, so θ = 10.5 degrees.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[DCV]: directional control valve
