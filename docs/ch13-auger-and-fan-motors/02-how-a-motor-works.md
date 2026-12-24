# Lesson 13.2 How a Hydraulic Motor Works

<p class="lesson-path">Chapter 13. The Auger and the Fan: Hydraulic Motors | Lesson 13.2 of 3</p>

The two motors of the air cart of Lesson 13.1 do not have the same construction. The fan motor is a gear motor with two hoses and a third, smaller hose. The auger motor is a short, thick motor that is bolted directly to the auger, without a gearbox, and it turns at 400 rpm with a large torque. In a catalog, its name is "orbital motor".

The question for this lesson: how does a motor convert pressure into torque, why does one type of motor produce a large torque at a low speed, and what is the function of the third hose?

After this lesson, you will be able to:

- Explain how a gear motor converts the pressure of the oil into torque.
- State the differences between a pump and a motor of the same construction.
- Describe the three families of motors and the types within them, and select a type for an application.
- Explain why a geroller motor produces a large torque at a low speed.
- Identify the symbols of motors, and explain the function of a case drain.
- Explain the pressure peak during the stop of a motor, and why a motor is not a brake.
- Describe rotary actuators, and calculate the torque of a vane actuator.

The lesson builds on earlier lessons: the gear pump, the vane pump and the piston pump, and their displacement equations (Lesson 5.3); the float center of a DCV (Lesson 9.3); a relief valve limits a pressure (Lesson 8.2); and the speed and the pressure of a motor on the air cart (Lesson 13.1).

## Inside a gear motor

The animation shows a section through an external gear motor with the displacement of the fan motor of Lesson 13.1. The symbol of the motor is beside the section.

<iframe class="interactive" src="interactive/motor-direction.html" title="Inside an external gear motor: a lever of the directional control valve with forward, stop and reverse, a slider for the flow rate, a section view of the motor in motion with the oil colored by its pressure, the symbol of the motor, and a table that states the speed and the direction of the shaft"></iframe>

[Open the animation in a new tab](interactive/motor-direction.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the lever in **Forward**, find the port at high pressure. Follow the oil around the outside of the two gears.
3. Find the place where the oil cannot pass from the side at high pressure to the side at low pressure.
4. Move the slider to the highest flow rate. Read the shaft speed.
5. Select **Reverse**. Find the port at high pressure and the direction of the shaft.
6. Select **Stop**. Read what holds the gears, and why the motor is not a brake.

## How the pressure produces torque

An external gear motor has two meshed gears in a housing with a close fit. One gear is on the output shaft.

1. Oil at high pressure enters at one port and acts on the teeth that face this port.
2. The oil cannot pass between the meshed teeth at the center. It can leave only around the outside, in the spaces between the teeth and the housing.
3. At each gear, the pressure acts on tooth surfaces at a distance from the center of the shaft. A force at a distance from the center is a torque.
4. The gears turn, carry the oil around the outside, and release it at low pressure at the other port.

The same principle applies to every motor: a pressure difference acts on a surface that can move only around a shaft. In a gear motor the surface is a tooth, in a vane motor it is a vane, and in a piston motor it is a piston.

The two rules of Lesson 13.1 follow from this construction. Each revolution carries a fixed volume of oil from one port to the other, so the flow rate determines the speed. The pressure difference acts on a fixed area at a fixed distance, so the pressure determines the torque. The displacement equations for pumps in Lesson 5.3 apply to motors of the same construction.

If the oil enters at the other port, it acts on the other side of the teeth, and the shaft turns in the opposite direction. A DCV reverses a motor in this way, and exchanged hoses have the same effect.

## A pump and a motor compared

A motor is the reverse of a pump, and many motors have almost the same parts as a pump of the same type. The requirements differ.

<p class="table-caption">Table 13.2-1. A pump and a motor compared.</p>

| Property | Pump | Motor |
| --- | --- | --- |
| Input | Rotation: torque and speed from an engine or an electric motor | Oil: pressure and flow rate |
| Output | Oil: pressure and flow rate | Rotation: torque and speed |
| Direction | Usually one direction | Usually both directions |
| Ports | A large inlet at low pressure and a smaller outlet | Two equal ports. Each can be at high pressure |
| Start | Without load, with the engine | Under load: the motor must produce torque from a standstill |
| Speed | Close to the speed of the engine | From almost zero to the maximum |

Because of these differences, a pump does not always operate correctly as a motor, although the two appear similar. A shaft seal that is designed for the low pressure of a pump inlet, for example, fails when that port is at high pressure.

## The types of motor

Motors belong to three families: gear motors, vane motors and piston motors. The families are the same as for pumps.

<p class="table-caption">Table 13.2-2. Types of hydraulic motor. The speed ranges are typical values. The data sheet of the manufacturer applies.</p>

| Type | Principle | Properties | Typical use |
| --- | --- | --- | --- |
| External gear motor | Two meshed gears side by side. The oil acts on the teeth and travels around the outside | High speed and small torque: approximately 500 to 3,000 rpm and above. Low cost, tolerant of contamination. Poor at very low speed | Fans, small conveyors, spinner discs |
| Internal gear motor | A pinion turns inside a ring gear with internal teeth. A crescent separates the two sides | Quieter and smoother than an external gear motor | Industrial machines |
| Gerotor motor | An inner rotor with N lobes turns inside an outer rotor with N + 1 lobes. Both turn | Compact, medium speed | Small drives. The basis of the geroller motor |
| Geroller motor (orbital motor) | The outer ring is fixed and carries rollers. The inner rotor orbits and turns slowly | Low speed and large torque: approximately 10 to 800 rpm. No gearbox is required | Augers, conveyors, reels, planter and seeder drives, small wheel drives. The most common motor on implements |
| Unbalanced vane motor | A rotor with vanes is off-center in a round ring | Smooth. The side load on the bearings limits the pressure | Medium-speed industrial drives |
| Balanced vane motor | The rotor is centered in an oval ring, with two opposite zones of pressure | The side forces cancel, so a higher pressure is possible. Fixed displacement | Industrial drives, fan drives on mobile machines |
| Axial piston motor (swashplate) | Pistons in a block that rotates act on an inclined swashplate | High pressure, high speed, the highest efficiency. Fixed or variable displacement. Requires clean oil and a case drain | Hydrostatic drives, large fans |
| Bent-axis piston motor | The cylinder block is inclined to the shaft, and the pistons act on a flange of the shaft | Large starting torque and high efficiency. Longer than a swashplate motor | Travel drives, winches, hydrostatic transmissions |
| Radial piston motor | Pistons act toward the center on an eccentric, or outward on a cam ring | Very low speed and very large torque | Wheel drives of sprayers and harvesters, winches |

The [hydraulic motors site](https://alibulentkoc.github.io/hydraulic-motors/index.html){target="_blank" rel="noopener"} shows each of these types in a moving section view and in a view in three dimensions, with its symbol and a calculator for its displacement.

1. Open the [external gear motor](https://alibulentkoc.github.io/hydraulic-motors/index.html#external-gear){target="_blank" rel="noopener"}. Compare it with the animation of this lesson. In the calculator, read the displacement for the given gear dimensions.
2. Open the [balanced vane motor](https://alibulentkoc.github.io/hydraulic-motors/index.html#balanced-vane){target="_blank" rel="noopener"}. Find the two zones of high pressure, and state why the side forces on the shaft cancel.
3. Open the [variable axial piston motor](https://alibulentkoc.github.io/hydraulic-motors/index.html#axial-variable){target="_blank" rel="noopener"}. Reduce the angle of the swashplate. State the change of the displacement, and from Lesson 13.1 the change of the speed and of the torque for the same flow rate and pressure.
4. Open the [radial piston motor](https://alibulentkoc.github.io/hydraulic-motors/index.html#radial-piston){target="_blank" rel="noopener"}. Find the pistons that are at high pressure, and state how they turn the eccentric.

## The geroller motor: a large torque at a low speed

The auger motor of the air cart is a geroller motor. Catalogs and dealers name it an orbital motor.

In a gerotor motor, an inner rotor with N lobes turns inside an outer rotor with N + 1 lobes. The spaces between the lobes are chambers. On one side they increase in volume and receive oil at high pressure, and on the other side they decrease and deliver the oil to the outlet.

A geroller motor is a gerotor with one change: the outer ring is fixed, and its lobes are rollers. The inner rotor, the star, can no longer turn about a fixed center. The pressure moves its center on a small circle around the center of the motor: the star orbits. Each orbit turns the star back by one tooth. A star with 6 teeth in a ring with 7 rollers makes 6 orbits for one revolution of the output shaft. A short shaft with splines at both ends connects the star to the output shaft.

During each orbit, all 7 chambers fill and empty once. For one revolution of the output shaft, the chambers fill \( 6 \times 7 = 42 \) times. The displacement for one revolution of the shaft is therefore large for the size of the motor. From Lesson 13.1, a large displacement gives a low speed and a large torque. The geroller motor has the effect of a small motor with a built-in reduction of 6 to 1, without a gearbox.

Open the [geroller motor](https://alibulentkoc.github.io/hydraulic-motors/index.html#geroller){target="_blank" rel="noopener"} on the motors site. Observe the center of the star on its circle, and count the orbits for one revolution of the shaft.

## The symbols

<figure markdown>
![Five symbols. A pump: a circle with a solid triangle that points out. A motor for one direction: a circle with a solid triangle that points in. A motor for both directions: a circle with two triangles that point in. A variable displacement motor: a motor symbol with a long arrow across it. A motor with a case drain: a motor symbol with a dashed line from the circle to a reservoir symbol.](assets/motor-symbols.svg)
<figcaption>Figure 13.2-1. Symbols for a pump and for hydraulic motors, in the style of ISO 1219.</figcaption>
</figure>

In the symbol of a pump, the triangle points out of the circle: the power leaves with the oil. In the symbol of a motor, the triangle points into the circle: the power arrives with the oil. A motor for both directions has two triangles. A long arrow across the circle shows a variable displacement, as for a pump. A dashed line from the circle to a reservoir symbol is a case drain.

## The case drain: the third hose

A small quantity of oil always leaks past the moving parts inside a motor. It collects in the housing, which is also named the case. In many gear and geroller motors, passages inside the motor return this oil to the port at low pressure.

Other motors have a separate small port for it, the **case drain**. A hose returns the leaked oil directly to the reservoir at almost no pressure. The case drain protects the shaft seal, which does not withstand a high pressure. Piston motors always have a case drain. A motor whose outlet line can be at pressure also requires one, for example a motor in series with a second motor.

The third hose of the fan motor is its case drain.

!!! warning "The case drain is connected first"
    A case drain line returns to the reservoir without a restriction. If it is not connected, blocked or connected to a line at pressure, the pressure in the case rises and pushes the shaft seal out. On an implement, the coupler of the case drain is connected before the two large hoses, and it is disconnected last.

## The stop of a motor

A motor and its load have kinetic energy. When the DCV blocks both ports, the load continues to turn for a moment and drives the motor, which now acts as a pump. It delivers oil into a blocked line. The pressure there rises sharply. It can exceed the relief valve setting, because the relief valve of the system is on the other side of the DCV. This pressure peak can burst a hose or break the shaft of the motor. At the other port, the pressure falls, and the oil cavitates.

Circuits for motors with loads of large inertia have a protection.

- A **check valve between the ports**, as at the fan motor of Lesson 13.1. It returns the oil from the outlet to the inlet, and the load coasts to a stop. It protects a motor for one direction.
- A **float center** in the DCV (Lesson 9.3). In the center position, both ports of the motor are connected to the reservoir, and the motor coasts. Many tractor DCVs (SCVs) have a position or a setting for motors with this function.
- **Cross-port relief valves**. Two small relief valves are connected between the two ports, one for each direction. When the pressure at one port exceeds their setting, the valve passes the oil to the other port. The load stops quickly, but with a limited pressure. They protect a motor for both directions.

A motor with blocked ports does not hold a load in its position for long. Oil leaks slowly through its internal clearances, and the shaft turns slowly. A motor is not a brake. A winch or a wheel drive that must hold a load has a separate mechanical brake.

## Rotary actuators: less than one revolution

A **rotary actuator** turns through a limited angle and produces a large torque. It is also named an oscillator. It turns the spout of a forage harvester, swings a boom, turns a bale grab and opens a gate under a hopper.

<p class="table-caption">Table 13.2-3. Types of rotary actuator.</p>

| Type | Principle | Angle | Properties |
| --- | --- | --- | --- |
| Single-vane actuator | One vane on the shaft swings between the two sides of a fixed stop | Up to approximately 280° | Simple. Leakage past the vane seals permits a slow drift under load |
| Double-vane actuator | Two vanes and two stops, 180° apart | Approximately 100° | Twice the torque of a single vane of the same size. The side forces cancel |
| Rack-and-pinion actuator | Two pistons move a rack, and the rack turns a pinion on the shaft | Any angle, also above 360° | A precise angle. A small free motion between the teeth |
| Helical actuator | A piston moves along the barrel, and helical splines turn the shaft | Typically 180° to 360° | A large torque in a slim housing. Almost no leakage, so it holds its position |

The torque of a vane actuator follows from the force on the vane and the distance of its center from the shaft. For a vane of length \( L \) between the hub radius \( R_r \) and the tip radius \( R_v \), the area is \( (R_v - R_r) \times L \), and its center is at the radius \( (R_v + R_r) / 2 \). With \( n \) vanes:

\[
T = n \times \Delta p \times \frac{L}{2} \times \left( R_v^2 - R_r^2 \right)
\]

For a rack-and-pinion actuator, the torque is the force of the piston multiplied by the pitch radius of the pinion: \( T = \Delta p \times A \times r \).

Open the [rotary actuators page](https://alibulentkoc.github.io/hydraulic-motors/oscillators.html){target="_blank" rel="noopener"} of the motors site. Select each of the four types, observe its motion in the section view, and compare the calculator of the single-vane actuator with the equation above.

## Worked example: the displacement of the fan motor

=== "US customary"

    Given: an external gear motor has gears with an outside diameter of 1.75 in, a root diameter of 1.35 in and a width of 1.0 in. It receives 16 gpm, and the pressure difference across it is 1,700 psi.

    Find: (a) the displacement, (b) the ideal speed and (c) the ideal torque.

    Step 1: Displacement, with the equation for an external gear unit of Lesson 5.3.

    \[
    V_d = \frac{\pi}{4} \times \left( D_o^2 - D_r^2 \right) \times w = \frac{\pi}{4} \times \left( (1.75\ \text{in})^2 - (1.35\ \text{in})^2 \right) \times 1.0\ \text{in} = 0.974\ \frac{\text{in}^3}{\text{rev}}
    \]

    Step 2: Flow rate as a volume per minute, and the speed.

    \[
    Q = 16\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} = 3{,}696\ \frac{\text{in}^3}{\text{min}} \qquad N = \frac{3{,}696\ \text{in}^3/\text{min}}{0.974\ \text{in}^3/\text{rev}} = 3{,}790\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Torque.

    \[
    T = \frac{\Delta p \times V_d}{2\pi} = \frac{1{,}700\ \text{lb/in}^2 \times 0.974\ \text{in}^3}{2\pi} = 264\ \text{in} \cdot \text{lb}
    \]

    The motor has a displacement of approximately 1.0 in³/rev. It turns at approximately 3,800 rpm and produces 264 in lb.

=== "SI (metric)"

    Given: an external gear motor has gears with an outside diameter of 45 mm, a root diameter of 35 mm and a width of 25 mm. It receives 64 L/min, and the pressure difference across it is 14 MPa.

    Find: (a) the displacement, (b) the ideal speed and (c) the ideal torque.

    Step 1: Displacement, with the equation for an external gear unit of Lesson 5.3.

    \[
    V_d = \frac{\pi}{4} \times \left( D_o^2 - D_r^2 \right) \times w = \frac{\pi}{4} \times \left( (45\ \text{mm})^2 - (35\ \text{mm})^2 \right) \times 25\ \text{mm} = 15{,}700\ \text{mm}^3 = 15.7\ \frac{\text{cm}^3}{\text{rev}}
    \]

    Step 2: Flow rate as a volume per minute, and the speed.

    \[
    Q = 64\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} = 64{,}000\ \frac{\text{cm}^3}{\text{min}} \qquad N = \frac{64{,}000\ \text{cm}^3/\text{min}}{15.7\ \text{cm}^3/\text{rev}} = 4{,}080\ \frac{\text{rev}}{\text{min}}
    \]

    Step 3: Torque, with the displacement in cubic meters.

    \[
    T = \frac{\Delta p \times V_d}{2\pi} = \frac{14{,}000{,}000\ \text{N/m}^2 \times 0.0000157\ \text{m}^3}{2\pi} = 35.0\ \text{N} \cdot \text{m}
    \]

    The motor has a displacement of approximately 16 cm³/rev. It turns at approximately 4,100 rpm and produces 35 N m.

The displacement equation is an approximation for gear units, and the dimensions are example values. The displacement of a real motor is read from its data sheet. The speed and the torque are ideal values (Lesson 13.3).

## Back to the air cart

The question was how a motor converts pressure into torque, why one type produces a large torque at a low speed, and what the function of the third hose is.

In every motor, a pressure difference acts on a surface that can move only around a shaft: a tooth, a vane or a piston. The force on this surface at its distance from the center is the torque.

The auger motor is a geroller motor. Its star orbits inside a fixed ring of rollers, and the chambers fill 42 times for one revolution of the shaft. The displacement for one revolution is therefore large, and the motor turns the auger directly at a low speed with a large torque.

The third hose of the fan motor is the case drain. It returns the oil that leaks inside the motor to the reservoir at low pressure, and it protects the shaft seal.

## Check your understanding

Check your understanding 1: The seal at the center
{ .q-title }

In an external gear motor, the oil at high pressure does not pass directly between the two gears to the outlet. What prevents it, and what would the effect of wear at this place be?

??? question answer "Answer"
    The meshed teeth at the center form a seal. If the teeth or the side plates are worn, oil passes from the inlet to the outlet without turning the gears. The motor is slower at the same flow rate, and the effect is larger at a high pressure.

Check your understanding 2: The symbol
{ .q-title }

A circuit shows a circle with two solid triangles that point toward its center, and a dashed line from the circle to a reservoir symbol. Name the component.

??? question answer "Answer"
    A hydraulic motor for both directions with a case drain.

Check your understanding 3: The load that is held
{ .q-title }

A hydraulic winch holds a load with its DCV in a closed center position. After some minutes, the load has descended slightly. Is the motor defective?

??? question answer "Answer"
    Not necessarily. Every motor leaks through its internal clearances, so a load turns it slowly with blocked ports. A winch requires a mechanical brake to hold a load.

Check your understanding 4: Without a gearbox
{ .q-title }

Why can a geroller motor drive an auger at 300 rpm directly, while an external gear motor of the same size requires a gearbox?

??? question answer "Answer"
    The chambers of the geroller motor fill many times for one revolution of its shaft, so its displacement for one revolution is several times as large. At the same flow rate and pressure, it turns more slowly and produces more torque. An external gear motor is also poor at a very low speed, because its leakage is then a large part of the flow rate.

## What to remember

- In every motor, a pressure difference acts on a surface that can move only around a shaft. The result is a torque.
- A motor is the reverse of a pump, but it turns in both directions, has two equal ports, and starts under load.
- The three families are gear motors, vane motors and piston motors.
- An external gear motor is for a high speed and a small torque. A geroller motor is for a low speed and a large torque, without a gearbox. Piston motors have the highest pressure and efficiency.
- In a symbol, the triangle of a motor points into the circle. A dashed line to a reservoir symbol is a case drain.
- A case drain returns leaked oil to the reservoir at low pressure and protects the shaft seal. It is connected first.
- A load that is stopped suddenly produces a pressure peak. A check valve, a float center or cross-port relief valves limit it.
- A motor is not a brake.
- A rotary actuator turns through a limited angle. The types are vane, rack-and-pinion and helical.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Where does the oil travel in an external gear motor?**

- Between the meshed teeth at the center
- Around the outside, between the teeth and the housing
- Through the center of the shaft

The meshed teeth seal the center, so the oil travels around the outside.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. The two hoses of a motor are exchanged. What happens?**

- The motor turns in the opposite direction
- The motor turns faster
- The motor produces more torque

The oil enters at the other port and acts on the other side of the teeth.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Which motor drives an auger directly at a low speed with a large torque?**

- An external gear motor
- A geroller motor
- A balanced vane motor

The displacement of a geroller motor is large for its size, so it turns slowly with a large torque.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What is the function of a case drain?**

- It supplies additional oil to the motor
- It returns leaked oil to the reservoir at low pressure
- It cools the load

The leaked oil collects in the case. The drain keeps the pressure there low and protects the shaft seal.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. A DCV blocks both ports of a motor that drives a heavy fan. What happens at the outlet port of the motor?**

- The pressure falls to zero
- The pressure remains the same
- The pressure rises sharply

The fan drives the motor as a pump, and the motor delivers oil into a blocked line.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. Which rotary actuator holds its position best?**

- The helical actuator
- The single-vane actuator
- The double-vane actuator

A helical actuator has piston seals with almost no leakage. A vane actuator leaks past its vane seals.
{: .why }
</div>

## Practice questions

Practice 1: Select a type of motor
{ .q-title }

Select a type of motor for each application: (a) the unloading auger of a grain cart at approximately 300 rpm, (b) the wheel drive of a self-propelled sprayer, (c) a small cooling fan at 2,500 rpm, (d) the variable drive of a combine.

??? question answer "Answer"
    (a) A geroller motor. (b) A radial piston motor, or an axial piston motor with a gearbox. (c) An external gear motor. (d) A variable axial piston motor.

Practice 2: A pump or a motor
{ .q-title }

State whether each sentence describes a pump or a motor: (a) the triangle in its symbol points in, (b) an engine turns it, (c) it must produce torque from a standstill, (d) its inlet is larger than its outlet.

??? question answer "Answer"
    (a) A motor. (b) A pump. (c) A motor. (d) A pump.

Practice 3: The orbits of a geroller motor
{ .q-title }

A geroller motor has a star with 8 teeth in a ring with 9 rollers. (a) How many orbits does the star make for one revolution of the output shaft? (b) How many times do chambers fill for one revolution?

??? question answer "Answer"
    (a) 8 orbits. (b) \( 8 \times 9 = 72 \) times.

Practice 4: The case drain
{ .q-title }

A new motor with a case drain port is installed. The owner closes the case drain port with a plug, because the old motor had only two hoses. State the probable result.

??? question answer "Answer"
    The leaked oil cannot leave the case. The pressure in the case rises until it pushes the shaft seal out, and oil leaks at the shaft.

Practice 5: The torque of a vane actuator
{ .q-title }

=== "US customary"

    A single-vane actuator has a vane with a length of 4 in, a tip radius of 2.5 in and a hub radius of 1 in. The pressure difference is 1,500 psi. Calculate the torque.

    ??? question answer "Answer"
        \( T = 1 \times 1{,}500 \times (4 / 2) \times (2.5^2 - 1^2) = 15{,}750 \) in lb.

=== "SI (metric)"

    A single-vane actuator has a vane with a length of 100 mm, a tip radius of 60 mm and a hub radius of 25 mm. The pressure difference is 10 MPa. Calculate the torque.

    ??? question answer "Answer"
        \( T = 1 \times 10 \times (100 / 2) \times (60^2 - 25^2) = 1{,}487{,}500 \) N mm, which is 1,490 N m.

Practice 6: The displacement of a gear motor
{ .q-title }

=== "US customary"

    An external gear motor has gears with an outside diameter of 2.5 in, a root diameter of 1.9 in and a width of 1.25 in. Calculate the displacement, and the ideal speed at 15 gpm.

    ??? question answer "Answer"
        \( V_d = \frac{\pi}{4} \times (2.5^2 - 1.9^2) \times 1.25 = 2.59 \) in³/rev. \( N = 15 \times 231 / 2.59 = 1{,}340 \) rpm.

=== "SI (metric)"

    An external gear motor has gears with an outside diameter of 60 mm, a root diameter of 46 mm and a width of 30 mm. Calculate the displacement, and the ideal speed at 50 L/min.

    ??? question answer "Answer"
        \( V_d = \frac{\pi}{4} \times (60^2 - 46^2) \times 30 = 34{,}960 \) mm³, which is 35.0 cm³/rev. \( N = 50{,}000 / 35.0 = 1{,}430 \) rpm.

## Challenge problem

A hydraulic motor drives a large fan on a grain dryer. The fan is heavy and requires a long time to stop. The motor is connected to a tractor DCV (SCV) that blocks both ports in its center position. After some weeks, the shaft of the motor breaks. Explain the events each time the lever was returned to the center position. Then give two methods that prevent the failure, and state for each whether it suits a motor for one direction or for both.

??? question "What a good answer includes"
    - The fan has a large kinetic energy. With blocked ports, the fan drives the motor, and the motor acts as a pump.
    - The motor delivers oil into a blocked line, so the pressure there rises sharply, above the relief valve setting, because the relief valve is on the other side of the DCV. The peak loads the shaft and the hoses at each stop, and the shaft fails by fatigue.
    - Prevention 1: a check valve between the ports, or the float position of the DCV, so that the fan coasts. The check valve suits a motor for one direction.
    - Prevention 2: cross-port relief valves, which limit the pressure in both directions.
    - Also correct: reduce the flow rate before the stop, so that the fan is slower when the DCV closes.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[DCV]: directional control valve
*[SCV]: selective control valve
