# Lesson 13.1 How a Hydraulic Motor Works

<p class="lesson-path">Chapter 13. The Auger and the Fan: Hydraulic Motors | Lesson 13.1 of 2</p>

**A practical question.** A hydraulic motor turns the unloading auger of a grain cart. After the cart is connected to another tractor, the auger turns backward. Nothing is broken. What happened? And why do some motors have a third, smaller hose?

## What you will be able to do

After this lesson, you will be able to:

- Explain how a hydraulic motor changes pressure and flow into rotation.
- Explain how a motor differs from a pump.
- Describe the motor types on agricultural machines and where each is used.
- Explain what sets the direction and the speed of a motor.
- Explain what a case drain is for.
- Explain why a motor is not a brake, and what happens when a turning load is stopped suddenly.
- Recognize the ISO symbols for motors.

## Before you start

This lesson uses these ideas:

- A pump moves oil in closed chambers. Its displacement is the volume in one turn (Lesson 5.2).
- Gear, vane and piston pumps (Lesson 5.3).
- Torque is a turning effort: a force multiplied by its distance from the center of the shaft (Lesson 5.5).
- A cylinder changes pressure into force (Lesson 10.2).

## A pump in reverse

A pump takes rotation from the engine and gives a flow of oil. A **hydraulic motor** does the opposite: it takes a flow of oil and gives rotation. A cylinder gives motion in a straight line over a limited stroke. A motor gives rotation with no limit.

Inside, a motor looks like a pump. Take an external gear motor:

1. Oil at high pressure enters at one port.
2. The oil cannot pass between the meshed gears, so it pushes on the teeth and turns the gears. It travels around the outside, between the teeth and the housing.
3. The oil leaves at low pressure at the other port.

The pressure pushes on the teeth, and the teeth are at a distance from the center of the shaft. A force at a distance is a torque. So in a motor:

- **Flow sets the speed.** Each turn of the shaft takes one displacement of oil. More flow gives more turns in each minute.
- **Pressure sets the torque.** A higher pressure pushes harder on the teeth.

This is the same rule as for a cylinder, where flow sets the speed and pressure sets the force.

<p class="table-caption">Table 13.1-1. A pump and a motor compared.</p>

| | Pump | Motor |
| --- | --- | --- |
| Takes in | Rotation: torque and speed from the engine | Oil: pressure and flow |
| Gives out | Oil: pressure and flow | Rotation: torque and speed |
| Direction | Usually turns one way only | Usually turns both ways |
| Ports | A large inlet at low pressure and a smaller outlet | Two equal ports. Either can be at high pressure |
| Must start under load? | No. It starts with the engine | Yes. It must give torque from a standstill |

Because of these differences, a pump does not always work well as a motor, even when the two look alike.

## Direction: the flow decides

A motor turns one way when the oil enters at port A and the other way when the oil enters at port B. The control valve chooses the direction. Swapping the two hoses does the same thing.

This answers the first part of the practical question. On the second tractor, the two hoses were connected to the couplers the other way around.

## Motor types

<p class="table-caption">Table 13.1-2. Hydraulic motor types on agricultural machines. The speed ranges are typical values.</p>

| Type | How it works | Speed and torque | Where you find it |
| --- | --- | --- | --- |
| External gear motor | Oil pushes the teeth of two gears that mesh side by side | High speed, low torque. Up to about 3,000 rpm | Fans, small conveyors, spinner discs |
| Internal gear motor (gerotor) | An inner gear turns and rolls inside an outer ring gear that has one more tooth. The output shaft turns once while the rotor rolls around several times | Low speed, high torque. About 10 to 800 rpm | Augers, conveyors, reels, planter drives, small wheel drives. The most common motor on implements |
| Vane motor | Oil pushes on vanes in a rotor | Medium speed and torque | Less common on farm machines |
| Axial piston motor | Oil pushes pistons against a tilted swashplate | High speed, high pressure, high efficiency. Fixed or variable | Hydrostatic drives, large fans |
| Radial piston motor | Pistons push outward on a cam ring | Very low speed, very high torque | Wheel drives of sprayers and harvesters |

The **internal gear motor** matters most for implements. It gives a high torque at a low speed, so it can turn an auger or a reel directly, with no gearbox. Catalogs and dealers often call this motor a gerotor motor or an orbital motor. These are names for the same kind of internal gear motor.

## The ISO symbols

<figure markdown>
![Four ISO symbols. A pump: a circle with a filled triangle that points out. A motor that turns one way: a circle with a filled triangle that points in. A motor that turns both ways: a circle with two triangles that point in. A variable motor: a motor symbol with a long arrow across it.](assets/motor-symbols.svg)
<figcaption>Figure 13.1-1. ISO symbols for a pump and for hydraulic motors.</figcaption>
</figure>

In the symbol of a pump the triangle points **out** of the circle: energy leaves with the oil. In the symbol of a motor the triangle points **in**: energy arrives with the oil. A motor that turns both ways has two triangles.

## The case drain: the third hose

A little oil always leaks past the moving parts inside a motor and collects in the housing, which is also called the case. In many motors this oil goes to the low-pressure port through passages inside the motor.

Some motors have a separate small port for it, the **case drain**. A hose takes the leaked oil straight to the reservoir at almost no pressure. It protects the shaft seal, which cannot stand a high pressure.

This answers the second part of the practical question: the third, smaller hose is the case drain.

!!! warning "Connect the case drain first"
    A case drain line must go to the reservoir with no restriction. If it is left off, blocked or connected to a line under pressure, the pressure in the case rises and pushes the shaft seal out. Many case drain couplers are of a flat type that connects with no tools: connect this line before the two large hoses.

## Stopping a motor

A motor and its load have momentum. When the control valve closes both ports, the load keeps turning for a moment and drives the motor, which now acts as a pump. It pushes oil against a closed port, and the pressure there rises very fast. This pressure peak can burst a hose or break the motor shaft.

Circuits for motors that drive heavy loads have protection:

- A valve with a **motor center**. In its center position the two motor ports are connected to each other and to the reservoir, so the motor can coast to a stop.
- **Cross-port relief valves**. These open when the pressure at either port is too high and pass the oil to the other port.

A blocked motor does not hold a load in place for long. Oil leaks slowly past its internal clearances, and the shaft creeps. **A motor is not a brake.** A winch or a wheel drive that must hold a load has a separate mechanical brake.

## Rotary actuators: less than one turn

A **rotary actuator** turns through a limited angle, for example 90, 180 or 360 degrees, and gives a high torque. In one common design, a piston moves a toothed rack that turns a gear. Rotary actuators turn the spout of a forage harvester, swing a boom and rotate a bale grab.

## See it work

A control valve sends oil to an external gear motor. Predict first, then try each step.

<iframe class="interactive" src="interactive/motor-direction.html" title="Inside an external gear motor: a valve lever with forward, stop and reverse, a slider for the flow, a moving section view of the motor with the oil colored by pressure, and a table that states the speed and the direction of the shaft"></iframe>

[Open the animation in a new tab](interactive/motor-direction.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With the lever in **Forward**, find the high-pressure port. Follow the oil around the outside of the gears.
3. Double the flow. Read the shaft speed.
4. Select **Reverse**. Find the high-pressure port and the direction of the shaft.
5. Select **Stop**. Read what holds the gears, and why this is not a brake.

The table and the tiles state the same results as text.

!!! example "Full simulation"
    The [hydraulic motors site](https://alibulentkoc.github.io/hydraulic-motors/){target="_blank" rel="noopener"} shows each motor type in a moving section or 3D view, with its symbol and a calculator: external gear, internal gear, vane, axial piston, bent-axis piston and radial piston.
    
    A second page shows [rotary actuators](https://alibulentkoc.github.io/hydraulic-motors/oscillators.html){target="_blank" rel="noopener"}, which turn through part of a revolution: vane, rack-and-pinion and helical types.

## Worked example: the speed of a motor

Each turn of the shaft takes one displacement of oil. So the theoretical speed is the flow divided by the displacement:

\[
N = \frac{Q}{V_d}
\]

This is the pump equation of Lesson 5.2, \( Q = V_d \times N \), solved for the speed.

=== "US customary"

    **Given:** an internal gear motor with a displacement of 8 in³/rev turns an auger. The tractor supplies 12 gpm.

    **Find:** the theoretical speed of the auger.

    **Step 1. Flow in cubic inches per minute.**

    \[
    Q = 12\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} = 2{,}772\ \frac{\text{in}^3}{\text{min}}
    \]

    **Step 2. Speed.**

    \[
    N = \frac{Q}{V_d} = \frac{2{,}772\ \text{in}^3/\text{min}}{8\ \text{in}^3/\text{rev}} = 347\ \text{rpm}
    \]

    **What the answer means:** the auger turns at about 350 rpm. To slow it down, reduce the flow with the tractor's flow control or choose a motor with a larger displacement.

=== "SI (metric)"

    **Given:** an internal gear motor with a displacement of 125 cm³/rev turns an auger. The tractor supplies 45 L/min.

    **Find:** the theoretical speed of the auger.

    **Step 1. Flow in cubic centimeters per minute.**

    \[
    Q = 45\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} = 45{,}000\ \frac{\text{cm}^3}{\text{min}}
    \]

    **Step 2. Speed.**

    \[
    N = \frac{Q}{V_d} = \frac{45{,}000\ \text{cm}^3/\text{min}}{125\ \text{cm}^3/\text{rev}} = 360\ \text{rpm}
    \]

    **What the answer means:** the auger turns at 360 rpm. To slow it down, reduce the flow with the tractor's flow control or choose a motor with a larger displacement.

**Assumptions:** this is the theoretical speed. A real motor turns a little slower, because some oil leaks past its moving parts. Lesson 13.2 covers this.

## Check your understanding

??? question "Check your understanding 1: Speed and load"
    A motor turns a conveyor at 200 rpm. The conveyor is loaded more heavily, and the flow stays the same. What happens to the speed and to the pressure?

    **Answer:** the speed stays almost the same. The pressure rises.

    **Why:** flow sets the speed, and the flow did not change. The heavier load needs more torque, and torque comes from pressure.

    **A common wrong answer** is "the motor slows down in proportion to the load." It slows only a little, from extra leakage, until the pressure reaches the relief valve setting. Then it stops.

??? question "Check your understanding 2: The symbol"
    A circuit diagram shows a circle with two filled triangles that point toward its center. What is it?

    **Answer:** a hydraulic motor that turns in both directions.

    **Why:** triangles that point in mean that energy arrives with the oil, so it is a motor. Two triangles mean two directions of flow.

??? question "Check your understanding 3: Holding a load"
    A hydraulic winch holds a load with its control valve closed. After some minutes the load has moved down a little. Is the motor faulty?

    **Answer:** not necessarily.

    **Why:** every motor leaks a little oil past its internal clearances, so a load can turn it slowly even with the ports blocked. A winch needs a mechanical brake to hold a load.

## On the farm

**Internal gear motors everywhere.** Look at the implements on a farm: the unloading auger of a grain cart, the conveyor of a bale wagon, the reel of a header, the fan and the seed meters of a planter. Most are turned by internal gear motors. Each motor is connected to a tractor DCV (SCV), and the tractor's flow control sets its speed.

**Motor position on the tractor valve.** Many tractor valves have a position or a setting for motors. With it, the motor can coast to a stop when the lever returns to the center. Use it for fans and other loads with a lot of momentum. A valve that blocks both ports stops a fan suddenly and can damage the motor.

**Fans turn one way.** A planter fan gives no useful air flow when it turns backward. If the planter does not hold its vacuum after it is connected, check that the two hoses are in the correct couplers before you look for a fault.

## Common mistakes

- **Expecting a heavier load to slow a motor in proportion.** Flow sets the speed. A heavier load raises the pressure.
- **Reading the symbols the wrong way.** The triangle of a pump points out. The triangle of a motor points in.
- **Leaving the case drain off or blocked.** The pressure in the case pushes out the shaft seal.
- **Using a motor to hold a load.** A motor creeps. A load that must stay in place needs a brake.
- **Stopping a heavy turning load with a valve that blocks both ports.** The pressure peak can break the motor. Use the motor position of the valve.

## Key points

- A hydraulic motor changes pressure and flow into rotation. It works like a pump in reverse.
- Flow sets the speed: \( N = Q / V_d \). Pressure sets the torque.
- The direction of the flow sets the direction of rotation. Swapped hoses reverse the motor.
- Internal gear motors give a high torque at a low speed and are the most common motors on implements.
- In ISO symbols, the triangle of a motor points in and the triangle of a pump points out.
- A case drain takes leaked oil to the reservoir at low pressure and protects the shaft seal.
- A motor is not a brake, and a turning load that is stopped suddenly makes a pressure peak.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What sets the speed of a hydraulic motor?**

- The pressure
- The flow and the displacement
- The load

Each turn takes one displacement of oil, so the speed is the flow divided by the displacement.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. The two hoses of a motor are swapped. What happens?**

- The motor turns the other way
- The motor turns faster
- The motor does not turn

The direction of the flow sets the direction of rotation.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. Which motor type turns an auger directly at a low speed with a high torque?**

- External gear motor
- Internal gear motor
- Centrifugal motor

An internal gear motor gives a high torque at a low speed, so it needs no gearbox.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What is the case drain for?**

- It supplies extra oil to the motor
- It takes leaked oil to the reservoir at low pressure
- It cools the load

Leaked oil collects in the case. The drain keeps the pressure there low and protects the shaft seal.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. In an ISO symbol, a circle has one filled triangle that points toward its center. What is it?**

- A pump
- A motor that turns one way
- A relief valve

A triangle that points in means that energy arrives with the oil: a motor. One triangle means one direction.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Speed"
    === "US customary"

        An external gear motor of 2.5 in³/rev receives 6 gpm. What is its theoretical speed?

        **Answer:** \( Q = 6 \times 231 = 1{,}386 \) in³/min. \( N = 1{,}386 / 2.5 = 554 \) rpm.

    === "SI (metric)"

        An external gear motor of 40 cm³/rev receives 25 L/min. What is its theoretical speed?

        **Answer:** \( Q = 25{,}000 \) cm³/min. \( N = 25{,}000 / 40 = 625 \) rpm.

??? question "Practice 2: Choose a motor type"
    Choose a motor type for each use: (a) the unloading auger of a grain cart at about 300 rpm, (b) the wheel drive of a self-propelled sprayer, (c) a small cooling fan at 2,500 rpm.

    **Answer:** (a) an internal gear motor, (b) a radial piston motor, or an axial piston motor with a gearbox, (c) an external gear motor.

??? question "Practice 3: Flow or pressure?"
    For each change at a motor, state if it mainly changes the speed or the pressure: (a) more flow from the tractor, (b) a heavier load, (c) a motor with a smaller displacement at the same flow and load.

    **Answer:** (a) the speed rises, (b) the pressure rises, (c) both: the speed rises and the pressure rises.

??? question "Practice 4: Pump or motor?"
    State if each sentence describes a pump or a motor: (a) the triangle in its symbol points in, (b) the engine turns it, (c) it must give torque from a standstill, (d) its inlet is larger than its outlet.

    **Answer:** (a) motor, (b) pump, (c) motor, (d) pump.

??? question "Practice 5: The case drain"
    A new motor with a case drain port is fitted. The owner puts a plug in the case drain port, because the old motor had only two hoses. What is likely to happen?

    **Answer:** the leaked oil cannot leave the case. The pressure in the case rises until it pushes out the shaft seal, and oil leaks at the shaft.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** the direction of the flow sets the direction of a motor. On the second tractor the two hoses were connected the other way around, so the oil entered at the other port and the auger turned backward. The third, smaller hose is the case drain, which takes leaked oil to the reservoir at low pressure and protects the shaft seal.

## Challenge problem

A farmer fits a hydraulic motor to turn a large fan on a grain dryer. The fan is heavy and takes a long time to stop. The motor is connected to a tractor DCV (SCV) that blocks both ports in its center position. After a few weeks the motor shaft breaks. Explain what happened each time the lever was returned to the center. Then give two ways to prevent it.

??? question "What a good answer includes"
    - The fan has a lot of momentum. When the ports are blocked, the fan drives the motor, and the motor acts as a pump.
    - The motor pushes oil against a closed port, so the pressure there rises very fast. The peak loads the shaft and the hoses.
    - Prevention: use the motor (float) position of the valve so that the fan can coast, or fit cross-port relief valves.
    - Also acceptable: slow the fan with the flow control before stopping.


*[psi]: pounds per square inch
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[DCV]: directional control valve
*[SCV]: selective control valve
