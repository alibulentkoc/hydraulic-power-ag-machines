# Lesson 1.1 What Hydraulic Power Does on a Farm Machine

<p class="lesson-path">Chapter 1. Hydraulic Power and Safety | Lesson 1.1 of 2</p>

An operator moves a lever by hand, and a front-end loader lifts a round bale that weighs more than half a ton. No rod or cable connects the lever to the loader arms. How can a hand lever control a force of that size?

After this lesson, you will be able to:

- Identify the functions that hydraulic power performs on agricultural machines and on other mobile and industrial equipment.
- Trace the path of power from the prime mover to the load, and state the energy conversion at each component.
- Locate the pump, the directional control valve and the cylinder in a simple circuit diagram.
- Justify the choice of hydraulic power for some functions, and of a mechanical drive for others.

This is the first lesson of the book. It assumes no earlier knowledge of hydraulics.

## Start with a machine: the front-end loader

Operate the loader before you read further. No calculation is necessary at this stage. Move the lever and observe both the loader and the oil in its lines. The circuit diagram beside the loader represents the same system with standard symbols.

<iframe class="interactive" src="../ch10-loader-cylinders/interactive/loader.html" title="Front-end loader: a lever with Raise, Hold and Lower, sliders for engine speed and bucket load, a side view of the tractor and loader with its lift cylinder, a circuit diagram of the lift circuit with ISO symbols, and a table that states the pump flow, cylinder speed, lift time, cylinder force and the state of the relief valve"></iframe>

[Open the loader in a new tab](../ch10-loader-cylinders/interactive/loader.html){target="_blank" rel="noopener"}

1. Select **Raise**. Follow the high-pressure oil (red) from the pump to the lift cylinders.
2. Select **Hold**. Determine what keeps the bucket raised.
3. Select **Lower**. Determine where the oil that leaves the cylinders goes.
4. Increase the engine speed and select **Raise** again. Identify which quantities change and which do not.
5. Increase the load in steps until the loader no longer lifts it. Read the state of the relief valve at that point.

## What you just saw

The loader is a **hydraulic system**: a system that transmits power from one location to another by means of oil under pressure. The engine drives a pump, the pump forces oil through hoses and tubes, and the oil acts on the piston of a cylinder, which moves the load.

The oil is not a source of power. The engine supplies all of the power, and the oil transmits it, as a drive shaft or a belt does in a mechanical drive. The practical difference is that oil can be routed through a flexible hose to almost any point on the machine.

This explains the lever. The operator's hand does not lift the bale. It shifts a valve, and the valve directs the oil that carries the engine's power to the lift cylinders. The force at the lever is therefore small and independent of the load.

## From the engine to the load

Every hydraulic system has the same basic path of power. Figure 1.1-1 shows this path in two forms: in words, and with the symbols that appeared in the circuit diagram of the loader.

<figure markdown>
![Six boxes joined by arrows: engine, pump, hoses and tubes, control valve, cylinder, load. Below each box is its circuit symbol: a square with the letter M, a circle with a triangle, a line, three boxes with arrows, a rectangle with a piston and rod, and a weight. Mechanical power from the engine becomes hydraulic power at the pump and becomes mechanical power again at the cylinder.](assets/power-path.svg)
<figcaption>Figure 1.1-1. The path of power in a hydraulic system, in words and in ISO 1219-1 symbols (simplified). The pump changes the engine's mechanical power into hydraulic power. The cylinder changes it back into mechanical power at the load. <a href="assets/power-path.svg" target="_blank" rel="noopener">Open the drawing larger</a>.</figcaption>
</figure>

1. The **prime mover** is the machine that supplies mechanical energy to the system. In an internal combustion engine, the combustion of the fuel releases its chemical energy, and the engine converts part of that energy into mechanical energy at the crankshaft. An electric motor converts electrical energy into mechanical energy at its shaft.
2. The crankshaft of the engine, or the shaft of the electric motor, drives the pump shaft. The pump converts the mechanical energy into hydraulic energy: a flow of oil that can do work against pressure.
3. Hoses and tubes transmit the hydraulic energy to the point of use.
4. The directional control valve (DCV) directs the oil to the side of the actuator that the operator selects. This is the component that the lever shifts.
5. The **actuator** converts the hydraulic energy back into mechanical energy. A cylinder delivers it as a force with linear motion. A hydraulic motor delivers it as a torque with rotation.
6. The load moves.

Table 1.1-1 summarizes these conversions. In each form, the power is the product of two quantities: one that measures effort and one that measures rate of motion.

<p class="table-caption">Table 1.1-1. Energy conversions in a hydraulic system, and the two quantities whose product is the power in each form.</p>

| Component | Energy that enters | Energy that leaves | Power is the product of |
| --- | --- | --- | --- |
| Internal combustion engine | Chemical (fuel), released by combustion | Mechanical, at the crankshaft | Torque and rotational speed |
| Electric motor | Electrical | Mechanical, at the motor shaft | Torque and rotational speed |
| Pump | Mechanical, at the pump shaft | Hydraulic | Pressure and flow rate |
| Cylinder | Hydraulic | Mechanical, at the rod | Force and linear velocity |
| Hydraulic motor | Hydraulic | Mechanical, at the motor shaft | Torque and rotational speed |

A machine has one of the two prime movers and one or more actuators. A tractor loader has an engine and cylinders. A truck liftgate has an electric motor, supplied by the 12 V battery, and a cylinder.

No conversion is complete. At each step, friction and internal leakage convert part of the energy into heat, so the mechanical power at the actuator is always less than the mechanical power at the pump shaft. This heat is the reason that the oil temperature rises when a machine works. Later chapters express these losses as the efficiency of each component.

It is not necessary to memorize the symbols at this point, because Lesson 4.1 explains each one. The habit to develop from the first lesson is this: on any machine, look for this path, and in any circuit diagram, look for the same path.

## Where you find hydraulics: from simple to complex

Hydraulic machines differ widely in complexity. The simplest have one cylinder and a hand pump. The most complex have many cylinders and motors that operate at the same time from one or more pumps. Table 1.1-2 arranges common machines in three levels of complexity. This book follows the same sequence, and each lesson adds one component or one concept to those already covered.

<p class="table-caption">Table 1.1-2. Hydraulic machines from simple to complex. Machines differ; these are common examples.</p>

| Level | Machine | Hydraulic job | Actuators | Pump driven by |
| --- | --- | --- | --- | --- |
| Simple | Bottle jack | Lift a vehicle or a machine | One cylinder | Hand |
| Simple | Shop press | Press a bearing into or out of a part | One cylinder | Hand, or a small electric motor |
| Simple | Log splitter | Push a log against a wedge | One cylinder | Small engine |
| Simple | Truck liftgate | Raise and lower the platform at the back of a truck | One or two cylinders | 12 V electric motor |
| Simple | Dump trailer or dump truck | Raise the bed | One telescopic cylinder | Tractor, or truck engine |
| Medium | Front-end loader | Lift the arms and tilt the bucket | Cylinders | Tractor engine |
| Medium | Tractor | Raise the three-point hitch; steer; supply oil to implements | Cylinders | Tractor engine |
| Medium | Forklift | Lift and tilt the mast; steer | Cylinders | Engine, or electric motor |
| Medium | Zero-turn mower | Drive each rear wheel at its own speed, which also steers the mower | Two hydraulic motors | Engine |
| Medium | Spreader truck | Move the conveyor belt; turn the spinner | Two hydraulic motors | Truck engine |
| Medium | Round baler, sprayer, planter | Open the tailgate; fold the booms or the toolbar; drive a fan | Cylinders; hydraulic motor | Tractor engine |
| Complex | Skid steer loader | Drive the wheels; lift and tilt; power attachments | Hydraulic motors; cylinders | Engine |
| Complex | Backhoe loader | Loader, backhoe, swing and stabilizers | Many cylinders | Engine |
| Complex | Excavator | Move the boom, the arm and the bucket; swing the cab; drive the tracks | Cylinders; hydraulic motors | Engine |
| Complex | Bulldozer or truck crane | Raise and tilt the blade; extend and raise the boom | Cylinders; hydraulic motors | Engine |
| Complex | Combine | Raise the header; drive the reel; steer; drive the wheels on many models | Cylinders; hydraulic motors | Engine |

The simple machines have the same path of power as the complex ones. A bottle jack has a pump, valves and a cylinder, as an excavator does. The difference lies in the number of components and in the number of functions that operate simultaneously.

The table also shows the two classes of actuator. Cylinders are linear actuators: they lift, fold, tilt, steer and press. Hydraulic motors are rotary actuators: they drive fans, reels, belts, spinners and wheels.

Check your understanding 1: Cylinder or motor?
{ .q-title }

A grain cart has an unloading auger that turns, and a spout that tilts up and down. Which actuator fits each job?

??? question answer "Answer"
    A hydraulic motor drives the auger, and a cylinder tilts the spout.

    The auger requires continuous rotation, which a motor provides. The spout moves through a limited stroke and then holds its position, which is the function of a cylinder.

## Why designers choose hydraulics, and when they do not

Hydraulic power has four principal advantages on a mobile machine.

- High power density. A small component produces a large force: a cylinder that one person can carry can lift more than a ton. Chapter 3 explains the principle.
- Flexible power transmission. A hose bends and moves with the machine, so power reaches locations that a shaft or a chain cannot reach easily, such as the end of a folding boom.
- Simple and smooth control. One lever controls the direction of motion, and the operator can start, stop, reverse and hold a load without a clutch or a gearbox.
- Built-in overload protection. The relief valve limits the system pressure. When the load exceeds the capacity of the system, the pressure stops rising and the components are not damaged. The last step with the loader demonstrated this, and Lesson 4.1 examines the valve.

It also has three disadvantages.

- Lower efficiency. Part of the input power is converted into heat. For a function that runs for long periods at constant speed, a mechanical drive usually has lower losses.
- Sensitivity to contamination. The system depends on clean oil and on seals in good condition, and most failures begin with contamination or leakage. Chapter 6 covers this subject.
- Hazards from oil under pressure. Lesson 1.2 covers safe working practice.

Designers therefore select hydraulic power where a machine requires large forces, flexible routing and simple control, and they select mechanical drives where efficiency at constant speed is the main requirement.

Check your understanding 2: Where does the power come from?
{ .q-title }

A student says: "The hydraulic pump is what gives the loader its power." Is this correct?

??? question answer "Answer"
    No. The engine supplies the power. The pump only converts the mechanical power of the engine into a flow of oil under pressure.

    The distinction has a practical consequence: a hydraulic system cannot deliver more power than the engine supplies to the pump. When a loader works slowly at low engine speed, the usual cause is the pump flow rate, which on many tractors decreases in proportion to the engine speed.

## Find the path on a real tractor

Examine a tractor with a front-end loader and locate each part of the path of power.

- The pump is usually inside the tractor housing or mounted on the engine, and it may not be visible.
- The directional control valve is connected to the loader control (often a joystick) near the operator's right hand.
- The hoses run from the valve along the loader arms. Each double-acting cylinder has two hoses.
- Two lift cylinders raise the arms, and one or two more cylinders tilt the bucket.

In normal operation, the load moves smoothly when the lever moves and stops when the lever returns to the center position. The common signs of a fault are a load that slowly drifts down, irregular motion, oil on the hoses or on the ground, and unusual noise from the pump. Later chapters relate each of these signs to its cause.

## What to remember

- A hydraulic system transmits power by means of oil under pressure. The prime mover supplies the power. The pump and the oil do not.
- The path of power is: prime mover, pump, lines, directional control valve, actuator, load. A circuit diagram shows the same path with symbols.
- The prime mover supplies mechanical energy: an internal combustion engine from the combustion of fuel, at its crankshaft, and an electric motor from electrical energy, at its shaft. The shaft of the prime mover drives the pump shaft. The pump converts mechanical energy into hydraulic energy. The cylinder or the hydraulic motor converts hydraulic energy back into mechanical energy.
- Mechanical power is torque times rotational speed, or force times linear velocity. Hydraulic power is pressure times flow rate.
- The lever shifts a valve. The oil transmits the force.
- A cylinder is a linear actuator, and a hydraulic motor is a rotary actuator.
- The advantages of hydraulic power are high power density, flexible routing, simple control and overload protection.
- The disadvantages are lower efficiency (losses appear as heat), sensitivity to contamination, and the hazards of oil under pressure.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which component is the source of the power in the lift circuit of a tractor loader?**

- The pump
- The engine
- The directional control valve

The engine is the prime mover. The pump converts the mechanical energy of the engine into hydraulic energy, and the oil transmits it.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which energy conversion takes place in the pump?**

- Hydraulic energy into mechanical energy
- Chemical energy into mechanical energy
- Mechanical energy into hydraulic energy

The pump shaft receives mechanical energy from the prime mover, and the pump delivers a flow of oil that can do work against pressure.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. Hydraulic power is the product of which two quantities?**

- Pressure and flow rate
- Force and linear velocity
- Torque and rotational speed

Pressure and flow rate describe hydraulic power. The other two pairs describe mechanical power: at a cylinder rod and at a shaft.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. A truck liftgate has an electric motor, a pump and a cylinder. In which order is the energy converted?**

- Mechanical, electrical, hydraulic, mechanical
- Electrical, hydraulic, mechanical, hydraulic
- Electrical, mechanical, hydraulic, mechanical

The electric motor converts electrical energy into mechanical energy at its shaft, the pump converts it into hydraulic energy, and the cylinder converts it back into mechanical energy at the rod.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A function runs for many hours at constant speed and constant load. Which drive usually has the lower losses?**

- A hydraulic drive
- A mechanical drive
- The two are always equal

Each energy conversion in a hydraulic system has a loss that appears as heat. A gear or belt drive has fewer conversions.
{: .why }
</div>

## Practice questions

Practice 1: Trace the path of power
{ .q-title }

The reel of a combine is driven by a hydraulic motor. Trace the path of power from the fuel tank to the reel, and state the energy conversion at each component.

??? question answer "Answer"
    Combustion of the fuel releases chemical energy, and the engine converts part of it into mechanical energy at the crankshaft. The crankshaft drives the pump shaft, and the pump converts the mechanical energy into hydraulic energy. The lines transmit the oil, and a valve directs it to the hydraulic motor. The motor converts the hydraulic energy into mechanical energy at its shaft, as a torque with rotation, and the shaft turns the reel.

Practice 2: Select the actuator
{ .q-title }

Select the actuator for each function and give the reason: (a) raise a combine header, (b) drive the centrifugal pump of a sprayer, (c) fold the marker arm of a planter, (d) drive the rear wheels of a zero-turn mower.

??? question answer "Answer"
    (a) and (c): a cylinder, because the motion is linear, has a limited stroke and must hold a position. (b) and (d): a hydraulic motor, because the function requires continuous rotation.

Practice 3: Where did the power go?
{ .q-title }

The engine of a small loader supplies 20 hp (15 kW) to the pump shaft. The lift cylinders deliver 15 hp (11 kW) to the load. What fraction of the input power does not reach the load, and what becomes of it?

??? question answer "Answer"
    The loss is 5 hp of 20 hp, or about 4 kW of 15 kW. This is about 25% of the input power. Friction and internal leakage in the pump, the lines, the valves and the cylinders convert it into heat, which raises the oil temperature.

Practice 4: Justify the design
{ .q-title }

The main drive from the engine to the rear wheels of most tractors uses gears. The loader on the same tractor uses hydraulic power. Justify each choice.

??? question answer "Answer"
    The wheel drive runs for long periods at steady load, so the high efficiency of gears reduces fuel consumption. The loader requires large forces at the end of moving arms and simple control from one lever, and it works for short periods. Power density, flexible routing and simple control are more important there than efficiency.

    Some machines do drive their wheels hydraulically, for example skid steer loaders, zero-turn mowers and many combines. In these machines, continuous control of speed and direction justifies the additional losses.

Practice 5: One statement, two errors
{ .q-title }

A classmate writes: "The pump creates the pressure, and the pressure lifts the load." Identify what is imprecise in each half of the sentence.

??? question answer "Answer"
    The pump delivers a flow of oil. The pressure rises only as far as the load requires, so the load determines the pressure (Chapter 3 develops this point). Pressure alone lifts nothing: the pressure acts on the area of the piston and produces a force, and the flow of oil into the cylinder produces the motion.

## Challenge problem

Select one machine from Table 1.1-2 at the medium or complex level. For one of its hydraulic functions, (a) trace the path of power from the prime mover to the load and state the energy conversion at each component, (b) name the two quantities whose product is the power at the pump shaft, in the lines and at the actuator, and (c) give one reason for the use of hydraulic power for this function and one disadvantage of that choice.

??? question "What a good answer includes"
    - A specific function, for example "the lift arms of a skid steer loader rise".
    - The path in order: prime mover, pump, lines, directional control valve, actuator, load, with the conversion at the prime mover, at the pump and at the actuator.
    - The power variables: torque and rotational speed at the pump shaft, pressure and flow rate in the lines, and force and linear velocity (cylinder) or torque and rotational speed (motor) at the actuator.
    - A reason that fits the machine: power density, routing through a pivot, simple control or overload protection.
    - A disadvantage: losses that appear as heat, sensitivity to contamination, leakage, or the hazards of oil under pressure.
