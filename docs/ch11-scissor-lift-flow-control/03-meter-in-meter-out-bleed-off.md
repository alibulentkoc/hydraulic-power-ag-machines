# Lesson 11.3 Meter-In, Meter-Out and Bleed-Off

<p class="lesson-path">Chapter 11. The Scissor Lift Table: Flow Control Valves | Lesson 11.3 of 3</p>

The lift table of this chapter has had a flow control valve at two positions. In the lowering line, the valve limits the oil that leaves the cylinder, and the descent is controlled. In the line from the pump, the valve limits the oil that enters the cylinder. The lift is slower, but the pump operates at the relief valve setting, and the oil heats. A mechanic proposes a third position: a branch from the pump line to the reservoir. The lift is then also slower, and the oil stays much cooler. On another machine in the shop, a flow control valve with a check valve is installed in the line to a lift cylinder. It controls the lift, and the load descends fast, as if the valve were not present.

The question for this lesson: at which positions in a circuit is a flow control valve installed, and which position suits which load?

After this lesson, you will be able to:

- Describe meter-in, meter-out and bleed-off flow control, and identify each in a circuit.
- Distinguish a load that opposes the motion from an overrunning load.
- Select a circuit for each kind of load.
- Calculate the pressure at the rod end in a meter-out circuit, and explain why it can exceed the relief valve setting.
- Compare the heat that the three circuits produce.
- Explain what the direction of a flow control valve with a check valve determines.

The lesson builds on earlier lessons: a flow control valve limits a flow rate, and with a fixed-displacement pump the rest passes through the relief valve (Lesson 11.2); the cap-end area and the smaller rod-end area of a cylinder (Lesson 10.2); an overrunning load and the counterbalance valve (Lesson 8.3); and the circuit of the lift table (Lesson 11.1).

## Operate the three circuits

The animation shows a double-acting cylinder that extends. The flow control valve has three possible positions, and the load has two possible directions.

<iframe class="interactive" src="interactive/metering-circuits.html" title="Meter-in, meter-out and bleed-off: a selection of the position of the valve, a selection of a load that opposes the motion or an overrunning load, a slider for the setting of the valve, a circuit with a pump, a relief valve, the flow control valve and a cylinder, and a table that states the speed, the pressures and the heat"></iframe>

[Open the animation in a new tab](interactive/metering-circuits.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With **Meter-in** and a load that **Opposes the motion**, change the setting of the valve. Read the speed and the pressure at the pump.
3. Select **Overrunning**. Read the condition of the cap end.
4. Select **Meter-out** with the same load. Read the pressure at the rod end, and compare it with the relief valve setting.
5. Select **Opposes the motion** with meter-out. Read the pressure at the rod end again.
6. Select **Bleed-off** with a load that opposes the motion. Compare the pressure at the pump and the heat with meter-in.

## Two kinds of load

- A load that **opposes the motion** acts against the direction in which the actuator moves. The actuator pushes it over the whole distance. A weight that is raised and a bale that is pressed are examples. It is also named a resistive load.
- An **overrunning load** acts in the direction of the motion. It moves the actuator faster than the oil arrives, if nothing restrains it. A weight that is lowered and a wing that has passed its point of balance are examples (Lesson 8.3).

Many machines have both in one cycle. The platform of the lift table opposes the motion during the lift, and it is an overrunning load during the descent.

## Three positions for the valve

<figure markdown>
![Three small circuits, each with a pump and a relief valve. Meter-in: the flow control valve is in the line from the pump to the cylinder. Meter-out: the valve is in the line from the cylinder to the reservoir. Bleed-off: the valve is in a branch from the pump line to the reservoir.](assets/three-circuits.svg)
<figcaption>Figure 11.3-1. The three positions of a flow control valve. Simplified.</figcaption>
</figure>

In a **meter-in** circuit, the valve is in the line to the actuator. It limits the oil that enters.

- It controls a load that opposes the motion.
- It does not control an overrunning load. The load moves the piston faster than the oil arrives, the space behind the piston does not stay full, and nothing restrains the piston.
- With a fixed-displacement pump, the pump operates at the relief valve setting, so the circuit produces much heat.

In a **meter-out** circuit, the valve is in the line from the actuator. It limits the oil that leaves.

- The piston is held between two columns of oil, so the circuit controls both kinds of load. It is the usual circuit for a cylinder.
- With a fixed-displacement pump, the pump operates at the relief valve setting, so the circuit produces much heat.
- The pressure at the outlet side of the cylinder can exceed the pressure of the pump.

In a **bleed-off** circuit, the valve is in a branch from the pump line to the reservoir. It returns a part of the flow of the pump to the reservoir, and the rest enters the actuator.

- The pump operates only at the pressure that the load requires, so the circuit produces little heat.
- It controls only a load that opposes the motion.
- The speed changes with the load. The leakage of the pump changes with the pressure, and with a needle valve the flow rate of the branch changes with the pressure as well. It is the least exact of the three.

<p class="table-caption">Table 11.3-1. The three circuits with a fixed-displacement pump.</p>

| | Meter-in | Meter-out | Bleed-off |
| --- | --- | --- | --- |
| Position of the valve | In the line to the actuator | In the line from the actuator | In a branch from the pump line to the reservoir |
| A load that opposes the motion | Controlled | Controlled | Controlled |
| An overrunning load | Not controlled | Controlled | Not controlled |
| Pressure at the pump | The relief valve setting | The relief valve setting | The pressure of the load |
| Heat | Large | Large | Small |
| Caution | The piston moves ahead of the oil | A high pressure at the outlet side | The speed changes with the load |

## The pressure at the rod end in a meter-out circuit

When a double-acting cylinder extends against a meter-out valve, the pressure of the pump acts on the large cap-end area. The oil of the rod end carries the resulting force on a smaller area, so its pressure is higher. An overrunning load adds to it. For a piston at constant speed, the forces balance.

\[
p_{rod} = \frac{p_{cap} \times A_{cap} - F}{A_{ring}}
\]

\( F \) is the load. It is positive when it opposes the motion and negative when it is overrunning. This rise of the pressure is named **pressure intensification**.

!!! warning "Safety: the rod end can be above the relief valve setting"
    The relief valve at the pump does not protect the rod end of a cylinder with a meter-out valve. With an overrunning load, the pressure there can be almost twice the relief valve setting. The cylinder, the hose and the fittings at the rod end must be rated for this pressure.

## A valve for one direction

A flow control valve usually has a check valve in parallel (Lesson 11.2). The oil passes the restriction in one direction and the check valve in the other. The direction in which the valve is installed determines whether it meters the oil in or out, and for which direction of the motion. An arrow on the body of the valve shows the controlled direction.

This explains the second machine of the opening. In the line to the cap end of its lift cylinder, the valve meters the oil in and controls the lift. During the descent, the oil leaves through the check valve, so nothing limits the speed. For a controlled descent, the valve must meter the oil out of the cap end: it is installed in the other direction, or a valve without a check valve is used.

## The three positions at the lift table

<p class="table-caption">Table 11.3-2. The flow control valve of the lift table at three positions.</p>

| Position | Circuit | Load | Result |
| --- | --- | --- | --- |
| In the lowering line | Meter-out | Overrunning | The descent is controlled. The valve converts the energy of the raised load into heat |
| In the line from the pump | Meter-in | Opposes the motion | The lift is slower. The pump operates at the relief valve setting, and most of its power becomes heat |
| In a branch from the pump line to the reservoir | Bleed-off | Opposes the motion | The lift is slower. The pump operates at the pressure of the load, and the heat is much smaller |

The heat of the two circuits for the slow lift can be compared with the values of Lesson 11.1. The pump delivers twice the flow rate that the slow lift requires, so one half of its flow does not enter the cylinder.

=== "US customary"

    Given: the pump delivers 2 gpm, and the cylinder receives 1 gpm, which is 3.85 in³/s. The relief valve setting is 2,500 psi. The pressure of the load is 1,524 psi at the lowest position.

    Meter-in: the pump delivers 7.7 in³/s at 2,500 psi, and the cylinder uses 3.85 in³/s at 1,524 psi.

    \[
    P_{heat} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 7.7\ \frac{\text{in}^3}{\text{s}} - 1{,}524\ \frac{\text{lb}}{\text{in}^2} \times 3.85\ \frac{\text{in}^3}{\text{s}} = 13{,}380\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 2.0\ \text{hp}
    \]

    Bleed-off: 3.85 in³/s returns to the reservoir at the pressure of the load.

    \[
    P_{heat} = 1{,}524\ \frac{\text{lb}}{\text{in}^2} \times 3.85\ \frac{\text{in}^3}{\text{s}} = 5{,}870\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 0.9\ \text{hp}
    \]

    At full height, the pressure of the load is 269 psi. The heat of the meter-in circuit increases to 2.8 hp, and the heat of the bleed-off circuit decreases to 0.16 hp.

=== "SI (metric)"

    Given: the pump delivers 8 L/min, and the cylinder receives 4 L/min, which is 66,670 mm³/s. The relief valve setting is 16 MPa. The pressure of the load is 9.74 MPa at the lowest position.

    Meter-in: the pump delivers 133,300 mm³/s at 16 MPa, and the cylinder uses 66,670 mm³/s at 9.74 MPa.

    \[
    P_{heat} = 16\ \frac{\text{N}}{\text{mm}^2} \times 133{,}300\ \frac{\text{mm}^3}{\text{s}} - 9.74\ \frac{\text{N}}{\text{mm}^2} \times 66{,}670\ \frac{\text{mm}^3}{\text{s}} = 1{,}484{,}000\ \frac{\text{N} \cdot \text{mm}}{\text{s}} = 1.48\ \text{kW}
    \]

    Bleed-off: 66,670 mm³/s returns to the reservoir at the pressure of the load.

    \[
    P_{heat} = 9.74\ \frac{\text{N}}{\text{mm}^2} \times 66{,}670\ \frac{\text{mm}^3}{\text{s}} = 649{,}000\ \frac{\text{N} \cdot \text{mm}}{\text{s}} = 0.65\ \text{kW}
    \]

    At full height, the pressure of the load is 1.72 MPa. The heat of the meter-in circuit increases to 2.0 kW, and the heat of the bleed-off circuit decreases to 0.11 kW.

The bleed-off circuit suits the lift of the table, because the load always opposes the motion and the speed is not required to be exact. It does not suit the descent, which is an overrunning load.

## Worked example: the pressure at the rod end with meter-out

A double-acting cylinder extends with a meter-out valve in the line from its rod end.

=== "US customary"

    Given: a bore of 2.5 in and a rod diameter of 1.25 in. The relief valve setting is 2,500 psi, and the pump operates at this pressure. The load is 5,000 lb.

    Find: the pressure at the rod end (a) when the load opposes the motion and (b) when the load is overrunning.

    Step 1: Areas.

    \[
    A_{cap} = \frac{\pi \times (2.5\ \text{in})^2}{4} = 4.91\ \text{in}^2 \qquad A_{ring} = 4.91\ \text{in}^2 - \frac{\pi \times (1.25\ \text{in})^2}{4} = 3.68\ \text{in}^2
    \]

    Step 2: Force of the pump pressure on the cap-end area.

    \[
    p_{cap} \times A_{cap} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.91\ \text{in}^2 = 12{,}270\ \text{lb}
    \]

    Step 3: The load opposes the motion. The oil of the rod end carries the difference.

    \[
    p_{rod} = \frac{12{,}270\ \text{lb} - 5{,}000\ \text{lb}}{3.68\ \text{in}^2} = 1{,}975\ \text{psi}
    \]

    Step 4: The load is overrunning. The oil of the rod end carries the sum.

    \[
    p_{rod} = \frac{12{,}270\ \text{lb} + 5{,}000\ \text{lb}}{3.68\ \text{in}^2} = 4{,}690\ \text{psi}
    \]

    With the overrunning load, the pressure at the rod end is 4,690 psi, which is almost twice the relief valve setting of 2,500 psi. A hose with a rating of 3,000 psi at the rod end is not safe in this circuit.

=== "SI (metric)"

    Given: a bore of 63 mm and a rod diameter of 32 mm. The relief valve setting is 17.5 MPa, and the pump operates at this pressure. The load is 22 kN.

    Find: the pressure at the rod end (a) when the load opposes the motion and (b) when the load is overrunning.

    Step 1: Areas.

    \[
    A_{cap} = \frac{\pi \times (63\ \text{mm})^2}{4} = 3{,}117\ \text{mm}^2 \qquad A_{ring} = 3{,}117\ \text{mm}^2 - \frac{\pi \times (32\ \text{mm})^2}{4} = 2{,}313\ \text{mm}^2
    \]

    Step 2: Force of the pump pressure on the cap-end area.

    \[
    p_{cap} \times A_{cap} = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 54{,}550\ \text{N}
    \]

    Step 3: The load opposes the motion. The oil of the rod end carries the difference.

    \[
    p_{rod} = \frac{54{,}550\ \text{N} - 22{,}000\ \text{N}}{2{,}313\ \text{mm}^2} = 14.1\ \text{MPa}
    \]

    Step 4: The load is overrunning. The oil of the rod end carries the sum.

    \[
    p_{rod} = \frac{54{,}550\ \text{N} + 22{,}000\ \text{N}}{2{,}313\ \text{mm}^2} = 33.1\ \text{MPa}
    \]

    With the overrunning load, the pressure at the rod end is 33.1 MPa, which is almost twice the relief valve setting of 17.5 MPa. A hose with a rating of 21 MPa at the rod end is not safe in this circuit.

These are ideal values. The piston moves at a constant speed, the pump operates at the relief valve setting, and friction is ignored.

## The three circuits on agricultural machines

- Folding wings: a wing that folds over its point of balance opposes the motion in the first half of its travel and is an overrunning load in the second half. The cylinders of folding wings therefore have orifices that meter the oil out.
- The three-point hitch and the header: the control for the rate of the descent restricts the oil that leaves the lift cylinders. It is a meter-out control of an overrunning load.
- Hydraulic motors: for a motor that always works against its load, for example a fan or a conveyor, meter-in or bleed-off is common. A motor that its load can drive, for example a winch that lowers a load, requires a meter-out control or a counterbalance valve (Lesson 8.3).

## Back to the lift table

The question was at which positions in a circuit a flow control valve is installed, and which position suits which load.

A flow control valve is installed in the line to the actuator (meter-in), in the line from the actuator (meter-out), or in a branch from the pump line to the reservoir (bleed-off). Meter-in and bleed-off control only a load that opposes the motion. Meter-out controls both kinds of load, and it is required for an overrunning load.

The descent of the table is an overrunning load, so its valve is in the lowering line and meters the oil out. For the slow lift, the load opposes the motion. The meter-in valve gives the slow lift with much heat, and the bleed-off valve gives it with little heat and a speed that is less exact. The valve of the second machine metered the oil in during the lift, and its check valve passed the oil freely during the descent.

## Check your understanding

Check your understanding 1: A boom that is lowered
{ .q-title }

The weight of a boom lowers it. Which circuit controls the speed: meter-in or meter-out?

??? question answer "Answer"
    Meter-out. The weight is an overrunning load. Only a valve that limits the oil that leaves the cylinder restrains the piston.

Check your understanding 2: The least heat
{ .q-title }

A fixed-displacement pump drives the motor of a conveyor, and the load always opposes the motion. The speed is not required to be exact. Which circuit produces the least heat?

??? question answer "Answer"
    Bleed-off. The pump operates only at the pressure of the load. With meter-in and meter-out, it operates at the relief valve setting.

Check your understanding 3: A pressure above the relief valve setting
{ .q-title }

A gauge at the rod end of a cylinder with a meter-out valve reads more than the relief valve setting. A student concludes that the relief valve is defective. Is this correct?

??? question answer "Answer"
    No. The pressure of the pump acts on the large cap-end area, and the oil of the rod end carries this force on a smaller area. Its pressure is higher than the pressure of the pump. This is pressure intensification, and it is not a fault.

Check your understanding 4: The lift table
{ .q-title }

The flow control valve of the lift table is in the lowering line. Name the circuit, and state why a valve in the pump line cannot control the descent.

??? question answer "Answer"
    Meter-out. During the descent, the pump is stopped, and no oil passes the pump line. The load is overrunning, so only a valve that limits the oil that leaves the cylinder controls it.

## What to remember

- A load opposes the motion, or it is overrunning. Many machines have both in one cycle.
- Meter-in limits the oil that enters the actuator. It controls only a load that opposes the motion.
- Meter-out limits the oil that leaves the actuator. It controls both kinds of load.
- Bleed-off returns a part of the flow of the pump to the reservoir. It produces the least heat, and it controls only a load that opposes the motion.
- In a meter-out circuit, the pressure at the rod end can exceed the relief valve setting: \( p_{rod} = (p_{cap} \times A_{cap} - F) / A_{ring} \).
- A flow control valve with a check valve controls one direction only. Its position and its direction determine its function.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Where is the flow control valve in a meter-out circuit?**

- In the line to the actuator
- In the line from the actuator
- In a branch from the pump line to the reservoir

Meter-out limits the oil that leaves the actuator.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. Which circuit controls an overrunning load?**

- Meter-in
- Meter-out
- Bleed-off

Only meter-out holds the piston between two columns of oil.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Which circuit produces the least heat with a fixed-displacement pump?**

- Meter-in
- Meter-out
- Bleed-off

With bleed-off, the pump operates only at the pressure of the load.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. In a meter-out circuit, the pressure at the rod end is higher than the pressure of the pump. Why?**

- The relief valve is defective
- The pressure of the pump acts on a larger area than the oil of the rod end
- The oil is too hot

The same force on the smaller rod-end area requires a higher pressure. An overrunning load adds to it.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A lift cylinder has a meter-in valve with a check valve. What limits the speed of the descent?**

- The same valve
- Nothing in this valve: the oil leaves through its check valve
- The relief valve

The check valve gives free flow in the other direction.
{: .why }
</div>

## Practice questions

Practice 1: Name the circuit
{ .q-title }

Name the circuit for each description: (a) the valve is in the line from the cylinder to the reservoir, (b) the valve is in a branch from the pump line to the reservoir, (c) the valve is in the line from the pump to the cylinder.

??? question answer "Answer"
    (a) Meter-out. (b) Bleed-off. (c) Meter-in.

Practice 2: The kind of load
{ .q-title }

State the kind of load in each case: (a) a loader raises a bale, (b) a loader lowers a bale, (c) a press compresses a bale, (d) a header is lowered to the ground.

??? question answer "Answer"
    (a) It opposes the motion. (b) Overrunning. (c) It opposes the motion. (d) Overrunning.

Practice 3: Select a circuit
{ .q-title }

Select a circuit for each case: (a) a heavy gate that a cylinder lowers, (b) the motor of a fan with a fixed-displacement pump, where the heat must be small, (c) a cylinder that feeds a saw against a constant resistance at an exact speed.

??? question answer "Answer"
    (a) Meter-out. (b) Bleed-off. (c) Meter-in or meter-out, with a pressure-compensated flow control valve.

Practice 4: The pressure at the rod end
{ .q-title }

=== "US customary"

    A cylinder with a bore of 3 in and a rod diameter of 1.5 in extends with a meter-out valve. The pump operates at 2,000 psi. An overrunning load of 4,000 lb acts on the rod. Calculate the pressure at the rod end.

    ??? question answer "Answer"
        \( A_{cap} = 7.07 \) in², and \( A_{ring} = 7.07 - 1.77 = 5.30 \) in². \( p_{rod} = (2{,}000 \times 7.07 + 4{,}000) / 5.30 = 3{,}420 \) psi.

=== "SI (metric)"

    A cylinder with a bore of 80 mm and a rod diameter of 40 mm extends with a meter-out valve. The pump operates at 14 MPa. An overrunning load of 18 kN acts on the rod. Calculate the pressure at the rod end.

    ??? question answer "Answer"
        \( A_{cap} = 5{,}027 \) mm², and \( A_{ring} = 5{,}027 - 1{,}257 = 3{,}770 \) mm². \( p_{rod} = (14 \times 5{,}027 + 18{,}000) / 3{,}770 = 23.4 \) MPa.

Practice 5: No load
{ .q-title }

=== "US customary"

    The cylinder of Practice 4 extends without a load. Calculate the pressure at the rod end.

    ??? question answer "Answer"
        \( p_{rod} = 2{,}000 \times 7.07 / 5.30 = 2{,}670 \) psi. It is above the pressure of the pump without any load.

=== "SI (metric)"

    The cylinder of Practice 4 extends without a load. Calculate the pressure at the rod end.

    ??? question answer "Answer"
        \( p_{rod} = 14 \times 5{,}027 / 3{,}770 = 18.7 \) MPa. It is above the pressure of the pump without any load.

Practice 6: The heat of two circuits
{ .q-title }

=== "US customary"

    A fixed-displacement pump delivers 8 gpm, and the relief valve setting is 2,000 psi. A cylinder requires 3 gpm at 600 psi, and its load opposes the motion. Calculate the heat (a) with a meter-in valve and (b) with a bleed-off valve.

    ??? question answer "Answer"
        8 gpm is 30.8 in³/s, 3 gpm is 11.55 in³/s, and 5 gpm is 19.25 in³/s. (a) \( 2{,}000 \times 30.8 - 600 \times 11.55 = 54{,}670 \) in lb/s, which is 8.3 hp. (b) \( 600 \times 19.25 = 11{,}550 \) in lb/s, which is 1.75 hp.

=== "SI (metric)"

    A fixed-displacement pump delivers 30 L/min, and the relief valve setting is 14 MPa. A cylinder requires 12 L/min at 4 MPa, and its load opposes the motion. Calculate the heat (a) with a meter-in valve and (b) with a bleed-off valve.

    ??? question answer "Answer"
        30 L/min is 500,000 mm³/s, 12 L/min is 200,000 mm³/s, and 18 L/min is 300,000 mm³/s. (a) \( 14 \times 500{,}000 - 4 \times 200{,}000 = 6{,}200{,}000 \) N mm/s, which is 6.2 kW. (b) \( 4 \times 300{,}000 = 1{,}200{,}000 \) N mm/s, which is 1.2 kW.

## Challenge problem

A cylinder with a bore of 4 in and a rod diameter of 2 in (100 mm and 50 mm) folds a wing. Beyond the point of balance, the wing pulls the rod with 6,000 lb (27 kN) while the cylinder extends. The pump operates at its relief valve setting of 2,250 psi (15.5 MPa), and a meter-out orifice controls the speed. (a) Calculate the pressure at the rod end. (b) The hose at the rod end has a rating of 3,000 psi (21 MPa). State whether it is safe. (c) Propose two changes, and state what each one changes. (d) State why a meter-in orifice is not a solution.

??? question "What a good answer includes"
    - (a) US customary: the cap-end area is 12.57 in², and the rod-end area is 9.42 in². The pressure at the rod end is \( (2{,}250 \times 12.57 + 6{,}000) / 9.42 = 3{,}640 \) psi. SI: the areas are 7,854 mm² and 5,890 mm², and the pressure is \( (15.5 \times 7{,}854 + 27{,}000) / 5{,}890 = 25.3 \) MPa.
    - (b) The pressure is above the rating of the hose, so the hose is not safe.
    - (c) A hose and fittings with a higher rating, which accept the pressure. A lower pressure in this circuit, for example with a pressure reducing valve (Lesson 8.3), which reduces the first term. A counterbalance valve in place of the orifice, which controls the overrunning load and limits the pressure.
    - (d) Beyond the point of balance, the wing is an overrunning load. A meter-in orifice limits only the oil that enters, so the wing falls faster than the oil arrives.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[kN]: kilonewtons
*[hp]: horsepower
*[kW]: kilowatts
