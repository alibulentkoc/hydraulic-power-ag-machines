# Lesson 9.1 The Truck Liftgate: A Valve with Two Positions

<p class="lesson-path">Chapter 9. The Liftgate: Directional Control Valves | Lesson 9.1 of 5</p>

A delivery truck has a liftgate at its rear. The driver holds the Raise button, an electric motor runs, and the platform lifts a pallet of 1,500 lb (700 kg) to the level of the bed. The driver releases the button. The motor stops, and the platform stays where it is. The driver holds the Lower button. The motor does not run, and the platform descends. One morning the platform does not stay: with both buttons released, it drifts to the ground within a few minutes.

The question for this lesson: what holds the platform when the pump is stopped, what lets it down without the pump, and why does a liftgate that held yesterday drift today?

After this lesson, you will be able to:

- Trace the path of the oil in a liftgate circuit while the platform rises, holds and lowers.
- Explain why a load can be held without a running pump.
- Describe a directional control valve with two ports and two positions, and read its symbol.
- State the meaning of "normally closed" for a solenoid valve.
- Calculate the pressure, the lifting time and the battery current of a liftgate.
- Name the two valves that can cause a liftgate to drift.

The lesson builds on earlier lessons: the bottle jack holds its load with a check valve and lowers it through a release valve (Lessons 3.2 and 3.3); the pump produces the flow rate, and the load determines the pressure (Lesson 4.1); the relief valve limits the pressure (Lessons 4.1 and 8.2); the hydraulic power is \( P = p \times Q \) (Lesson 5.4); and a particle on a seat causes internal leakage (Lessons 3.3 and 6.1).

## Operate the liftgate

The animation shows the rear of the truck at the left and the circuit of its power unit at the right. Both move together.

<iframe class="interactive" src="interactive/liftgate.html" title="A truck liftgate: buttons for Raise, Released and Lower, a slider for the load on the platform, buttons for a clean seat or a particle on the seat of the lowering valve, a side view of the truck with its lift arms, lift cylinder and platform, the circuit with an electric motor, a pump, a relief valve, a check valve, a single-acting lift cylinder and a lowering branch with a solenoid valve and an orifice, and a table that states the pressure, the condition of the motor and of the lowering valve, and the battery current"></iframe>

[Open the animation in a new tab](interactive/liftgate.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Raise (held)**. Follow the oil from the pump to the lift cylinder, and read the pressure and the battery current.
3. With the platform at half of its height, select **Released**. Find the two valves that are closed, and observe the color of the oil in the cylinder.
4. Select **Lower (held)**. Observe the symbol of the lowering valve, the condition of the motor and the path of the oil.
5. Lower the platform with the smallest load and with a large load. Compare the lowering speed.
6. Raise the platform until it stops at the level of the bed, and continue to hold the button. Read the message.
7. Increase the load until the platform no longer rises. Read the pressure.
8. Raise the platform to half of its height, release the button, and select **Particle on the seat**.

## The power unit

The hydraulic system of this liftgate is one compact assembly, the **power unit**, under the bed of the truck. It contains the following components.

- A 12 V electric motor, which the battery of the truck supplies. It runs only while the Raise button is held.
- A small gear pump on the shaft of the motor.
- A relief valve at the pump outlet.
- A check valve between the pump and the lift cylinder.
- A **lowering valve**: a solenoid valve in a branch from the cylinder line to the reservoir.
- An orifice in this branch, which limits the lowering speed.
- A reservoir of a few quarts (liters).

The lift cylinder is **single-acting**: oil acts on one side of its piston only, and the weight of the platform returns it, as in the bottle jack. A lift arm transmits the force of the cylinder to the platform.

This circuit is called "power up, gravity down". It is one common circuit for liftgates. Other liftgates have a double-acting cylinder and power in both directions.

## Raise, hold and lower

Raise: the Raise button closes the electrical circuit of the motor. The pump delivers oil through the check valve into the cylinder. The pressure is the pressure that the load requires: the force on the cylinder divided by the cross-sectional area of its piston. The lowering valve is closed.

Hold: the driver releases the button, and the motor stops. The pressure of the load now pushes the oil back toward the pump, and this closes the check valve. The lowering valve is closed as well. The oil in the cylinder has no path, and oil is almost incompressible, so the platform stays. The pump is not required to hold a load, and the battery supplies no current. This is the hold of the bottle jack in Lesson 3.3, with the same check valve.

Lower: the Lower button supplies current to the lowering valve, and the valve opens. The motor does not run. The weight of the platform and its load pushes the oil out of the cylinder, through the lowering valve and the orifice, to the reservoir. The lowering valve is the release valve of the bottle jack, operated by a push button.

In the bottle jack, a hand opened a screw. Here an electrical signal opens a valve. A valve that opens, closes or changes the path of the oil on a command is a **directional control valve (DCV)**. The lowering valve is the simplest DCV.

## The lowering valve: two ports and two positions

The lowering valve has two **ports**: one is connected to the cylinder line, and one to the reservoir. It has two **positions**: closed and open. Such a valve is called a 2-way, 2-position valve, written 2/2.

Two devices move it between its positions.

- A **solenoid** is a coil of wire around a steel plunger. When current passes through the coil, the coil becomes a magnet and pulls the plunger, and the plunger moves the valve element. A solenoid with current is called energized. Lesson 9.4 covers the solenoid.
- A **spring** returns the valve element when the current stops.

Without current, the spring holds the valve closed. The valve is therefore **normally closed**: its normal position, the position without a command, is the closed position. A broken wire or an empty battery leaves the valve closed, so an electrical fault cannot lower the platform. The designer selects the normal position of a valve for this reason.

The symbol follows the rules of Lesson 4.1.

- The symbol has one box for each position: two boxes.
- The box beside the spring is the normal position. In it, a short line with a crossbar at each port shows that both ports are blocked.
- The box beside the solenoid is the position with current. In it, an arrow connects the two ports.
- The lines of the circuit are drawn at the box of the normal position.
- The small rectangle with an oblique line at one end is the solenoid. The zigzag line at the other end is the spring.

To read the valve with current, slide the boxes in your mind until the box beside the solenoid is at the lines. The animation did this for you in step 4.

The DCV of the shop press in Lesson 4.1 has four ports and three positions, and a lever moves it. The principle is the same: one box for each position, and the lines at the normal position. Lessons 9.2 to 9.5 cover that valve, its center positions, and its operation by solenoids.

## Why this valve holds a load

The valve element of the lowering valve is a **poppet**: a cone that the spring presses onto a seat, as in a check valve. A poppet on a clean seat seals almost completely. The spool of the DCV in Lesson 6.1 is different. A spool slides in a bore with a small clearance, and a small quantity of oil always leaks through this clearance. A spool valve alone does not hold a load for hours.

A liftgate must hold its platform while the driver loads it, so both valves that hold the oil, the check valve and the lowering valve, are valves with a seat. Many machines that must hold a load add a valve with a seat for the same reason. Lesson 10.4 treats this for the loader.

A seat has one weakness. A particle between the poppet and the seat holds the valve open by a small amount, and the oil of the cylinder leaks through the gap. You produced this fault in step 8.

## The lowering speed and the orifice

During the lowering, no pump determines the flow rate. The load pushes the oil out, and without a resistance the platform would fall. The **orifice** is a small fixed opening in the lowering branch. It passes only a limited flow rate, and this flow rate determines the speed of the cylinder.

The flow rate through a fixed orifice increases with the pressure before it. A heavier load produces a higher pressure, so a loaded platform lowers faster than an empty one. You saw this in step 5. A valve that keeps the speed constant for every load is the subject of Chapter 11.

## The electrical side

The pump of a liftgate works for only a few seconds at a time, but it requires a large power for these seconds. At 12 V, a large power means a large current. The motor of this liftgate draws more than 100 A with a loaded platform, which is as much as the starter motor of a small engine. The push button cannot switch such a current. It switches a small current to a heavy relay, the motor start solenoid, and this relay connects the motor to the battery through thick cables.

The lowering valve draws only a few amperes. Lessons 9.4 and 9.5 treat coils, switches, relays and wiring.

!!! warning "Safety at a liftgate"
    Keep feet and hands away from the edge of the platform and from the gap between the platform and the bed. No person stands under a raised platform. Do not exceed the rated capacity that the manufacturer states on the liftgate, and place the load near the bed, not at the outer edge. Do not increase the relief valve setting to lift a heavier load: the arms, the pins and the frame of the truck are designed for the rated load. A platform that drifts is taken out of service until it is repaired.

## Worked example: the liftgate with a pallet

=== "US customary"

    Given: the pallet weighs 1,500 lb, and the platform weighs 300 lb. The lift arm doubles the force, so the force on the cylinder is twice the total weight. The cylinder has a bore of 2 in and a stroke of 24 in. The pump delivers 1.5 gpm, and the relief valve setting is 2,200 psi. The battery has 12 V, and the motor and the pump together have an efficiency of 55%.

    Find: (a) the pressure, (b) the time for the lift, (c) the battery current, and (d) the largest load.

    Step 1: Force on the cylinder.

    \[
    F = 2 \times (1{,}500\ \text{lb} + 300\ \text{lb}) = 3{,}600\ \text{lb}
    \]

    Step 2: Pressure. The area of the piston is \( \pi \times (2\ \text{in})^2 / 4 = 3.14 \) in².

    \[
    p = \frac{F}{A} = \frac{3{,}600\ \text{lb}}{3.14\ \text{in}^2} = 1{,}146\ \text{psi}
    \]

    Step 3: Time for the lift. The volume of the cylinder is \( 3.14\ \text{in}^2 \times 24\ \text{in} = 75.4 \) in³, and the pump flow rate is \( 1.5 \times 231 / 60 = 5.78 \) in³/s.

    \[
    t = \frac{V}{Q} = \frac{75.4\ \text{in}^3}{5.78\ \text{in}^3/\text{s}} = 13\ \text{s}
    \]

    Step 4: Hydraulic power and battery current. One horsepower is \( 6{,}600\ \text{in} \cdot \text{lb/s} \) and 746 W.

    \[
    P = 1{,}146\ \frac{\text{lb}}{\text{in}^2} \times 5.78\ \frac{\text{in}^3}{\text{s}} = 6{,}620\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{6{,}620}{6{,}600} \times 746\ \text{W} = 748\ \text{W}
    \]

    \[
    P_\text{electrical} = \frac{748\ \text{W}}{0.55} = 1{,}360\ \text{W} \qquad I = \frac{P_\text{electrical}}{V} = \frac{1{,}360\ \text{W}}{12\ \text{V}} = 113\ \text{A}
    \]

    Step 5: Largest load. At the relief valve setting, the force of the cylinder is \( 2{,}200 \times 3.14 = 6{,}910 \) lb. The arm halves it to 3,455 lb at the platform, and the platform itself weighs 300 lb.

    \[
    3{,}455\ \text{lb} - 300\ \text{lb} = 3{,}155\ \text{lb}
    \]

=== "SI (metric)"

    Given: the pallet has a mass of 700 kg, and the platform has a mass of 135 kg. The lift arm doubles the force, so the force on the cylinder is twice the total weight. The cylinder has a bore of 50 mm and a stroke of 600 mm. The pump delivers 6 L/min, and the relief valve setting is 15 MPa. The battery has 12 V, and the motor and the pump together have an efficiency of 55%.

    Find: (a) the pressure, (b) the time for the lift, (c) the battery current, and (d) the largest load.

    Step 1: Force on the cylinder. The weight is the mass multiplied by 9.81 m/s².

    \[
    F = 2 \times (700\ \text{kg} + 135\ \text{kg}) \times 9.81\ \frac{\text{m}}{\text{s}^2} = 16{,}380\ \text{N}
    \]

    Step 2: Pressure. The area of the piston is \( \pi \times (50\ \text{mm})^2 / 4 = 1{,}963 \) mm².

    \[
    p = \frac{F}{A} = \frac{16{,}380\ \text{N}}{1{,}963\ \text{mm}^2} = 8.3\ \text{MPa}
    \]

    Step 3: Time for the lift. The volume of the cylinder is \( 1{,}963\ \text{mm}^2 \times 600\ \text{mm} = 1{,}178{,}000 \) mm³, which is 1.18 L. The pump flow rate is \( 6 / 60 = 0.10 \) L/s.

    \[
    t = \frac{V}{Q} = \frac{1.18\ \text{L}}{0.10\ \text{L/s}} = 12\ \text{s}
    \]

    Step 4: Hydraulic power and battery current. The flow rate is 0.0001 m³/s.

    \[
    P = 8{,}300{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.0001\ \frac{\text{m}^3}{\text{s}} = 830\ \text{W}
    \]

    \[
    P_\text{electrical} = \frac{830\ \text{W}}{0.55} = 1{,}510\ \text{W} \qquad I = \frac{P_\text{electrical}}{V} = \frac{1{,}510\ \text{W}}{12\ \text{V}} = 126\ \text{A}
    \]

    Step 5: Largest load. At the relief valve setting, the force of the cylinder is \( 15 \times 1{,}963 = 29{,}450 \) N. The arm halves it to 14,720 N at the platform, which is the weight of \( 14{,}720 / 9.81 = 1{,}500 \) kg. The platform itself has 135 kg.

    \[
    1{,}500\ \text{kg} - 135\ \text{kg} = 1{,}365\ \text{kg}
    \]

The calculated largest load is an ideal value for the hydraulic system. The rated capacity of a real liftgate is lower. The manufacturer determines it from the strength of the arms, the pins and the truck frame, and it is the limit for the operator.

## Back to the liftgate that drifts

The question was what holds the platform when the pump is stopped, what lets it down without the pump, and why a liftgate that held yesterday drifts today.

Two closed valves hold the platform: the check valve toward the pump, and the lowering valve toward the reservoir. They trap the oil in the cylinder, and no power is required. The lowering valve lets the platform down: its solenoid opens a path to the reservoir, the load pushes the oil out, and an orifice limits the speed.

The platform drifts when one of the two valves no longer seals. A particle on the seat of the lowering valve, or of the check valve, is the usual cause, and both valves were tight until the particle arrived. Wear of a seat and an external leak at the cylinder or a hose have the same effect. The repair starts with the oil: its level and its condition, and the cleanliness rules of Lesson 6.1. The valve is then cleaned or replaced according to the instructions of the manufacturer.

## Check your understanding

Check your understanding 1: Hold without power
{ .q-title }

A student states that the battery must supply current while the platform holds a load. Correct this statement.

??? question answer "Answer"
    The motor is stopped and the solenoid is without current, so the battery supplies nothing. The check valve and the lowering valve are closed and trap the oil in the cylinder. A trapped liquid holds a load without power.

Check your understanding 2: A broken wire
{ .q-title }

The wire to the solenoid of the lowering valve breaks while the platform is raised. What happens when the driver holds the Lower button?

??? question answer "Answer"
    Nothing. Without current, the spring holds the valve in its normal position, which is closed. The platform stays up. A normally closed valve was selected so that an electrical fault cannot lower the platform.

Check your understanding 3: Read the symbol
{ .q-title }

In the symbol of the lowering valve, which box shows the valve without current, and how do you know?

??? question answer "Answer"
    The box beside the spring. The spring holds the valve in this position when no command acts, and the lines of the circuit are drawn at this box. It shows two blocked ports, so the valve is normally closed.

## What to remember

- In a "power up, gravity down" liftgate, the motor and the pump run only to raise the platform.
- A check valve and a closed lowering valve trap the oil in the cylinder. A load is held without a running pump and without power.
- A directional control valve opens, closes or changes the path of the oil on a command. The lowering valve is a DCV with two ports and two positions (2/2).
- A solenoid moves the valve when it is energized, and a spring returns it. The position without a command is the normal position.
- The symbol has one box for each position. The box beside the spring is the normal position, and the lines are drawn at it.
- A valve with a poppet on a seat seals almost completely. A spool valve always leaks slightly.
- A fixed orifice limits the lowering speed. A heavier load lowers faster.
- A particle on the seat of the lowering valve or of the check valve makes the platform drift.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. What holds the platform of the liftgate when both buttons are released?**

- The pump, which runs at low speed
- The relief valve
- The check valve and the closed lowering valve, which trap the oil

The motor and the pump are stopped. The oil in the cylinder has no path.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. A valve is described as 2/2. What do the two numbers state?**

- Two ports and two positions
- Two solenoids and two springs
- Two pumps and two cylinders

The first number is the number of ports, and the second is the number of positions.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The lowering valve is normally closed. What is its position when its solenoid has no current?**

- Open
- Closed
- Half open

The normal position is the position without a command. The spring holds the valve in it.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Which component determines the lowering speed of the platform?**

- The pump
- The orifice in the lowering branch
- The relief valve

The pump is stopped during the lowering. The orifice limits the flow rate that the load pushes out.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. Why does a liftgate use valves with a poppet on a seat to hold its load?**

- They are less expensive than all other valves
- They pass a larger flow rate
- A poppet on a seat seals almost completely, and a spool leaks through its clearance

A load that must be held for a long time requires valves with a seat.
{: .why }
</div>

## Practice questions

Practice 1: Pressure
{ .q-title }

=== "US customary"

    A liftgate of the kind in this lesson carries 2,000 lb on a platform of 350 lb. The lift arm doubles the force, and the cylinder has a bore of 2.5 in. Calculate the pressure.

    ??? question answer "Answer"
        \( F = 2 \times 2{,}350 = 4{,}700 \) lb. \( A = 4.91 \) in². \( p = 4{,}700 / 4.91 = 957 \) psi.

=== "SI (metric)"

    A liftgate of the kind in this lesson carries 900 kg on a platform of 160 kg. The lift arm doubles the force, and the cylinder has a bore of 63 mm. Calculate the pressure.

    ??? question answer "Answer"
        \( F = 2 \times 1{,}060 \times 9.81 = 20{,}800 \) N. \( A = 3{,}117 \) mm². \( p = 20{,}800 / 3{,}117 = 6.7 \) MPa.

Practice 2: Time for the lift
{ .q-title }

=== "US customary"

    The cylinder of Practice 1 has a stroke of 20 in, and the pump delivers 2 gpm. Calculate the time for the lift.

    ??? question answer "Answer"
        \( V = 4.91 \times 20 = 98.2 \) in³. \( Q = 2 \times 231 / 60 = 7.7 \) in³/s. \( t = 98.2 / 7.7 = 12.8 \) s.

=== "SI (metric)"

    The cylinder of Practice 1 has a stroke of 500 mm, and the pump delivers 7.5 L/min. Calculate the time for the lift.

    ??? question answer "Answer"
        \( V = 3{,}117 \times 500 = 1{,}558{,}500 \) mm³, which is 1.56 L. \( Q = 7.5 / 60 = 0.125 \) L/s. \( t = 1.56 / 0.125 = 12.5 \) s.

Practice 3: Battery current
{ .q-title }

=== "US customary"

    For Practices 1 and 2, calculate the battery current at 12 V with an efficiency of 55%.

    ??? question answer "Answer"
        \( P = 957 \times 7.7 = 7{,}370\ \text{in} \cdot \text{lb/s} \), which is \( 7{,}370 / 6{,}600 \times 746 = 833 \) W. \( 833 / 0.55 = 1{,}515 \) W, and \( 1{,}515 / 12 = 126 \) A.

=== "SI (metric)"

    For Practices 1 and 2, calculate the battery current at 12 V with an efficiency of 55%.

    ??? question answer "Answer"
        \( Q = 0.000125 \) m³/s. \( P = 6{,}700{,}000 \times 0.000125 = 838 \) W. \( 838 / 0.55 = 1{,}523 \) W, and \( 1{,}523 / 12 = 127 \) A.

Practice 4: Draw and name
{ .q-title }

A valve has two ports and two positions. A spring holds it open, and a solenoid closes it. (a) State its name in numbers and its normal position. (b) Describe its symbol. (c) State what the platform of a liftgate would do with this valve as its lowering valve when the battery is disconnected.

??? question answer "Answer"
    (a) A 2/2 valve, normally open. (b) Two boxes: the box beside the spring shows an arrow that connects the two ports, the box beside the solenoid shows two blocked ports, and the lines are drawn at the box beside the spring. (c) The valve opens, and a raised platform lowers. This is the reason for a normally closed valve at this place.

Practice 5: Which valve leaks?
{ .q-title }

A liftgate drifts down with both buttons released. A technician observes that the oil level in the reservoir rises while the platform drifts, and that the motor shaft does not turn. The technician then removes the return hose of the lowering branch from the reservoir and holds it over a container. Explain how this test distinguishes the two valves.

??? question answer "Answer"
    If oil comes from the hose of the lowering branch, the lowering valve leaks. If no oil comes from it, the oil returns through the check valve and the pump, so the check valve leaks. The test is made at low height, with the platform supported, and according to the instructions of the manufacturer.

## Challenge problem

A manufacturer offers the liftgate of this lesson for 24 V trucks as well. The hydraulic components stay the same. (a) Calculate the battery current for the pallet of the worked example at 24 V, with the same efficiency. (b) State one advantage of the lower current for the cables. (c) A customer complains that an empty platform lowers too slowly in winter. Explain the two causes, with reference to this lesson and to Lesson 2.2. (d) The customer proposes to drill the orifice to a larger diameter. State the hazard.

??? question "What a good answer includes"
    - (a) The electrical power is the same, 1,360 W (1,510 W in the SI example). At 24 V the current is \( 1{,}360 / 24 = 57 \) A (\( 1{,}510 / 24 = 63 \) A), which is one half.
    - (b) Thinner cables can be used, or the same cables lose less voltage and produce less heat.
    - (c) The empty platform produces a low pressure, so the flow rate through the fixed orifice is small. Cold oil has a high viscosity and passes the orifice, the valve and the lines more slowly.
    - (d) With a larger orifice, a loaded platform in summer lowers much faster than before. A platform that falls fast with a heavy load can injure a person and damage the load. The lowering speed must be checked with the rated load and warm oil, and a change of the orifice is a decision for the manufacturer.


*[DCV]: directional control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
