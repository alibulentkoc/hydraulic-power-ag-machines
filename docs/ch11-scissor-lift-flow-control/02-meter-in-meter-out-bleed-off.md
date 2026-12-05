# Lesson 11.2 Meter-In, Meter-Out and Bleed-Off

<p class="lesson-path">Chapter 11. The Scissor Lift Table: Flow Control Valves | Lesson 11.2 of 2</p>

**A practical question.** A flow control valve in the line to a lift cylinder gives a smooth, slow lift. The owner expects the same valve to give a slow descent. But the heavy load comes down fast and in jerks, as if the valve were not there. Why does the valve control the lift and not the descent?

## What you will be able to do

After this lesson, you will be able to:

- Describe meter-in, meter-out and bleed-off flow control.
- Explain the difference between a load that pushes back and a load that pulls along.
- Choose a circuit for each kind of load.
- Explain why the pressure at the rod end can rise above the relief valve setting in a meter-out circuit, and calculate it.
- Compare the heat that the three circuits make.

## Before you start

This lesson uses these ideas:

- A flow control valve limits flow. With a fixed pump, the rest goes through the relief valve (Lesson 11.1).
- The cap-end area and the smaller rod-end area of a cylinder, and \( F = p \times A \) (Lesson 10.2).
- A check valve gives free flow in one direction (Lesson 3.3).

## Two kinds of load

- A load that **pushes back** acts against the motion. The cylinder must push it all the way. Lifting a weight and pressing a bale are examples. Engineers call it a resistive load.
- A load that **pulls along** acts in the direction of the motion. It tries to move the cylinder faster than the oil does. Lowering a weight and a wing that falls past its balance point are examples. Engineers call it an overrunning load.

Many machines have both in one cycle: the same boom is a load that pushes back on the way up and a load that pulls along on the way down.

## Three places for the valve

<figure markdown>
![Three small circuits, each with a pump and a relief valve. Meter-in: the flow control valve is in the line from the pump to the cylinder. Meter-out: the valve is in the line from the cylinder to the reservoir. Bleed-off: the valve is in a branch from the pump line to the reservoir.](assets/three-circuits.svg)
<figcaption>Figure 11.2-1. The three places for a flow control valve. Simplified.</figcaption>
</figure>

### Meter-in

The valve is in the line **to** the cylinder. It limits the oil that enters.

- It controls a load that pushes back.
- It does not control a load that pulls along. The load moves the piston faster than the oil arrives, the space behind the piston does not stay full, and nothing holds the piston back.
- The pump works at the relief valve pressure, so the circuit makes much heat.

### Meter-out

The valve is in the line **from** the cylinder. It limits the oil that leaves.

- The piston is held between two columns of oil, so it controls both kinds of load. This is the usual choice for a cylinder.
- The pump works at the relief valve pressure, so the circuit makes much heat.
- The pressure at the rod end can be higher than the pump pressure. This is called **pressure intensification**.

When a cylinder extends against a meter-out valve, the pump pressure acts on the large cap-end area. The oil at the rod end must push back with the same force on a smaller area, so its pressure is higher. A load that pulls along adds to it:

\[
p_\text{rod} = \frac{p_\text{cap} \times A_\text{cap} - F}{A_\text{ring}}
\]

Here \( F \) is the load: positive when it pushes back, negative when it pulls along.

!!! warning "The rod end can see more than the relief valve setting"
    The relief valve at the pump does not protect the rod end of a cylinder with a meter-out valve. With a load that pulls along, the pressure there can be almost twice the relief valve setting. The cylinder, the hose and the fittings at the rod end must be rated for it.

### Bleed-off

The valve is in a branch from the pump line to the reservoir. It lets part of the pump flow escape, and the rest goes to the cylinder.

- The pump works only at the pressure of the load, so the circuit makes little heat.
- It controls only a load that pushes back.
- The speed changes when the load changes, because leakage in the pump and the valve changes with the pressure. It is the least exact of the three.

<p class="table-caption">Table 11.2-1. The three circuits compared.</p>

| | Meter-in | Meter-out | Bleed-off |
| --- | --- | --- | --- |
| Place of the valve | In the line to the actuator | In the line from the actuator | In a branch from the pump line to the reservoir |
| Load that pushes back | Controlled | Controlled | Controlled |
| Load that pulls along | Not controlled | Controlled | Not controlled |
| Pump pressure | Relief valve setting | Relief valve setting | Load pressure only |
| Heat | High | High | Low |
| Watch for | A piston that runs ahead | Pressure intensification at the rod end | Speed that changes with the load |

## One valve for one direction

A flow control valve usually has a check valve beside it (Lesson 11.1). The oil passes the restriction in one direction and goes freely through the check valve in the other. The way the valve is turned in the line decides if it meters in or meters out, and in which direction of travel. Each valve body has an arrow for the controlled direction.

This answers the practical question. In the line to the cap end of a lift cylinder, a valve that meters the oil **in** controls the lift. On the way down, the oil leaves through the check valve, so nothing limits the descent. To control the descent, the valve must meter the oil **out** of the cap end: turn it around, or use a valve that restricts in both directions.

## See it work

A cylinder extends. Choose the place of the flow control valve and the direction of the load. Predict first, then try each step.

<iframe class="interactive" src="interactive/metering-circuits.html" title="Meter-in, meter-out and bleed-off: buttons for the place of the valve and for a load that pushes back or pulls along, a slider for the valve setting, a circuit with a pump, a relief valve, the flow control valve and a cylinder, and tiles that state the speed and the pressures"></iframe>

[Open the animation in a new tab](interactive/metering-circuits.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With **Meter-in** and a load that **Pushes back**, change the valve setting. Read the speed and the pump pressure.
3. Choose **Pulls along**. Read what happens to the cap end.
4. Choose **Meter-out** with the same load. Read the rod-end pressure and compare it with the relief valve setting.
5. Choose **Pushes back** with meter-out. Read the rod-end pressure again.
6. Choose **Bleed-off** with a load that pushes back. Compare the pump pressure and the heat with meter-in.

The table and the tiles state the same results as text.

## Worked example: pressure at the rod end with meter-out

A cylinder extends with a meter-out valve in its rod-end line.

=== "US customary"

    **Given:** the bore is 2.5 in and the rod is 1.25 in. The relief valve is set at 2,500 psi, and the pump works at this pressure. The load is 5,000 lb.

    **Find:** the pressure at the rod end (a) when the load pushes back and (b) when the load pulls along.

    **Step 1. Areas.**

    \[
    A_\text{cap} = \frac{\pi \times (2.5\ \text{in})^2}{4} = 4.909\ \text{in}^2 \qquad A_\text{ring} = 4.909 - \frac{\pi \times (1.25\ \text{in})^2}{4} = 3.682\ \text{in}^2
    \]

    **Step 2. Force from the pump pressure on the cap end.**

    \[
    p_\text{cap} \times A_\text{cap} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.909\ \text{in}^2 = 12{,}270\ \text{lb}
    \]

    **Step 3. The load pushes back.** The rod-end oil carries the difference.

    \[
    p_\text{rod} = \frac{12{,}270\ \text{lb} - 5{,}000\ \text{lb}}{3.682\ \text{in}^2} = 1{,}975\ \text{psi}
    \]

    **Step 4. The load pulls along.** The rod-end oil carries the sum.

    \[
    p_\text{rod} = \frac{12{,}270\ \text{lb} + 5{,}000\ \text{lb}}{3.682\ \text{in}^2} = 4{,}690\ \text{psi}
    \]

    **What the answer means:** with the load that pulls along, the rod end is at 4,690 psi, almost twice the relief valve setting of 2,500 psi. A hose rated for 3,000 psi at the rod end is not safe in this circuit.

=== "SI (metric)"

    **Given:** the bore is 63 mm and the rod is 32 mm. The relief valve is set at 17.5 MPa (17.5 N/mm²), and the pump works at this pressure. The load is 22 kN.

    **Find:** the pressure at the rod end (a) when the load pushes back and (b) when the load pulls along.

    **Step 1. Areas.**

    \[
    A_\text{cap} = \frac{\pi \times (63\ \text{mm})^2}{4} = 3{,}117\ \text{mm}^2 \qquad A_\text{ring} = 3{,}117 - \frac{\pi \times (32\ \text{mm})^2}{4} = 2{,}313\ \text{mm}^2
    \]

    **Step 2. Force from the pump pressure on the cap end.**

    \[
    p_\text{cap} \times A_\text{cap} = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 54{,}550\ \text{N}
    \]

    **Step 3. The load pushes back.** The rod-end oil carries the difference.

    \[
    p_\text{rod} = \frac{54{,}550\ \text{N} - 22{,}000\ \text{N}}{2{,}313\ \text{mm}^2} = 14.1\ \text{MPa}
    \]

    **Step 4. The load pulls along.** The rod-end oil carries the sum.

    \[
    p_\text{rod} = \frac{54{,}550\ \text{N} + 22{,}000\ \text{N}}{2{,}313\ \text{mm}^2} = 33.1\ \text{MPa}
    \]

    **What the answer means:** with the load that pulls along, the rod end is at 33.1 MPa, almost twice the relief valve setting of 17.5 MPa. A hose rated for 21 MPa at the rod end is not safe in this circuit.

**Assumptions:** the piston moves at a steady speed, the pump works at the relief valve pressure, and friction is ignored.

## Check your understanding

??? question "Check your understanding 1: Lowering a boom"
    A boom is lowered by its own weight. Which circuit controls its speed: meter-in or meter-out?

    **Answer:** meter-out.

    **Why:** the weight pulls along. Only a valve that limits the oil that leaves the cylinder can hold the piston back.

??? question "Check your understanding 2: The coolest circuit"
    A fixed pump drives a conveyor motor, and the load always pushes back. The speed need not be exact. Which circuit makes the least heat?

    **Answer:** bleed-off.

    **Why:** the pump works only at the pressure of the load. In meter-in and meter-out it works at the relief valve pressure.

??? question "Check your understanding 3: Pressure above the relief valve setting"
    A gauge at the rod end of a cylinder with a meter-out valve reads more than the relief valve setting. A student says the relief valve must be faulty. Is that correct?

    **Answer:** no.

    **Why:** the pump pressure acts on the large cap-end area, and the rod-end oil carries that force on a smaller area. Its pressure is higher than the pump pressure. This is pressure intensification, not a fault.

## On the farm

**Folding wings.** A wing that folds over its balance point is a load that pushes back in the first half of its travel and a load that pulls along in the second half. Wing-fold cylinders therefore have orifices that meter the oil out.

**Lowering a three-point hitch or a header.** The "rate of drop" control restricts the oil that leaves the lift cylinders. It is meter-out control of a load that pulls along.

**Motors.** For a motor that always works against its load, such as a fan or a conveyor, meter-in or bleed-off is common. A motor that a load can drive, such as a winch that lowers, needs meter-out control or a counterbalance valve (Chapter 8).

## Common mistakes

- **Using meter-in for a load that pulls along.** The piston runs ahead of the oil. Use meter-out.
- **Fitting a flow control valve the wrong way around.** The check valve then passes the oil that you wanted to restrict.
- **Trusting the pump relief valve to protect the rod end in a meter-out circuit.** The rod-end pressure can be far above the relief valve setting.
- **Expecting an exact speed from bleed-off.** Its speed changes with the load.
- **Forgetting that a load can change direction in one stroke.** A wing that passes its balance point changes from pushing back to pulling along.

## Key points

- A load pushes back or pulls along. Many machines have both in one cycle.
- Meter-in limits the oil that enters. It controls only a load that pushes back.
- Meter-out limits the oil that leaves. It controls both kinds of load.
- Bleed-off sends part of the pump flow to the reservoir. It makes the least heat, and it controls only a load that pushes back.
- In a meter-out circuit, the rod-end pressure can be higher than the relief valve setting: \( p_\text{rod} = (p_\text{cap} \times A_\text{cap} - F) / A_\text{ring} \).
- A flow control valve with a check valve controls one direction only. Its place and its direction in the line decide what it does.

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
**2. Which circuit controls a load that pulls along?**

- Meter-in
- Meter-out
- Bleed-off

Only meter-out holds the piston between two columns of oil.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Which circuit makes the least heat with a fixed pump?**

- Meter-in
- Meter-out
- Bleed-off

In bleed-off the pump works only at the pressure of the load.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. In a meter-out circuit, the rod-end pressure is higher than the pump pressure. Why?**

- The relief valve is faulty
- The pump pressure acts on a larger area than the rod-end oil
- The oil is too hot

The same force on the smaller rod-end area needs a higher pressure. A load that pulls along adds to it.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A lift cylinder has a meter-in valve with a check valve. What limits the speed when the load comes down?**

- The same valve
- Nothing in this valve: the oil leaves through its check valve
- The relief valve

The check valve gives free flow in the other direction.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Name the circuit"
    Name the circuit for each description: (a) the valve is in the line from the cylinder to the reservoir, (b) the valve is in a branch from the pump line to the reservoir, (c) the valve is in the line from the pump to the cylinder.

    **Answer:** (a) meter-out, (b) bleed-off, (c) meter-in.

??? question "Practice 2: Kind of load"
    State if each load pushes back or pulls along: (a) a loader lifts a bale, (b) a loader lowers a bale, (c) a press compresses a bale, (d) a header is lowered to the ground.

    **Answer:** (a) pushes back, (b) pulls along, (c) pushes back, (d) pulls along.

??? question "Practice 3: Choose a circuit"
    Choose a circuit for each case: (a) a heavy gate that is lowered by a cylinder, (b) a fan motor on a fixed pump, where low heat matters most, (c) a cylinder that feeds a saw against a steady resistance, with an exact speed.

    **Answer:** (a) meter-out, (b) bleed-off, (c) meter-in, or meter-out, with a pressure-compensated valve.

??? question "Practice 4: Rod-end pressure"
    === "US customary"

        A cylinder with a bore of 3 in and a rod of 1.5 in extends with a meter-out valve. The pump works at 2,000 psi. A load of 4,000 lb pulls along. What is the pressure at the rod end?

        **Answer:** \( A_\text{cap} = 7.069 \) in². \( A_\text{ring} = 7.069 - 1.767 = 5.301 \) in². \( p_\text{rod} = (2{,}000 \times 7.069 + 4{,}000) / 5.301 = 3{,}420 \) psi.

    === "SI (metric)"

        A cylinder with a bore of 80 mm and a rod of 40 mm extends with a meter-out valve. The pump works at 14 MPa. A load of 18 kN pulls along. What is the pressure at the rod end?

        **Answer:** \( A_\text{cap} = 5{,}027 \) mm². \( A_\text{ring} = 5{,}027 - 1{,}257 = 3{,}770 \) mm². \( p_\text{rod} = (14 \times 5{,}027 + 18{,}000) / 3{,}770 = 23.4 \) MPa.

??? question "Practice 5: No load"
    === "US customary"

        The cylinder of Practice 4 extends with no load at all. What is the pressure at the rod end?

        **Answer:** \( p_\text{rod} = 2{,}000 \times 7.069 / 5.301 = 2{,}670 \) psi. It is above the pump pressure even with no load.

    === "SI (metric)"

        The cylinder of Practice 4 extends with no load at all. What is the pressure at the rod end?

        **Answer:** \( p_\text{rod} = 14 \times 5{,}027 / 3{,}770 = 18.7 \) MPa. It is above the pump pressure even with no load.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** on the way up, the valve meters the oil into the cylinder, and the load pushes back, so the lift is controlled. On the way down, the oil leaves through the check valve of the flow control valve, and the load pulls along, so nothing limits the speed. The descent needs a valve that meters the oil out of the cylinder.

## Challenge problem

A cylinder with a bore of 4 in and a rod of 2 in (100 mm and 50 mm) folds a wing. Past the balance point, the wing pulls on the rod with 6,000 lb (27 kN) while the cylinder extends. The pump works at its relief valve setting of 2,250 psi (15.5 MPa), and a meter-out orifice controls the speed. Find the pressure at the rod end. The rod-end hose is rated for 3,000 psi (21 MPa). State if it is safe, and suggest one change.

??? question "What a good answer includes"
    - US customary: the cap-end area is 12.57 in² and the rod-end area is 9.42 in². The rod-end pressure is (2,250 x 12.57 + 6,000) / 9.42 = 3,640 psi.
    - SI: the cap-end area is 7,854 mm² and the rod-end area is 5,890 mm². The rod-end pressure is (15.5 x 7,854 + 27,000) / 5,890 = 25.3 MPa.
    - The pressure is above the rating of the hose, so the hose is not safe.
    - A change: a hose and fittings with a higher rating, a lower pressure in this circuit (for example a pressure-reducing valve, Lesson 8.3), or a counterbalance valve in place of the orifice.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[kN]: kilonewtons
