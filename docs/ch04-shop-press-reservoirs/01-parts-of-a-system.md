# Lesson 4.1 The Parts of a Hydraulic System

<p class="lesson-path">Chapter 4. The Shop Press: Reservoirs | Lesson 4.1 of 2</p>

In the bottle jack of Chapter 3, the hand supplied the power, and the oil moved only during a stroke of the handle. A powered shop press replaces the hand and the pump plunger with an electric motor and a pump that run continuously. This change has three consequences. The oil from the pump needs a path at every moment, also when the cylinder does not move. The pressure needs a limit, because the electric motor does not stop when the load becomes too large. And the oil circulates continuously, so it must be stored, cooled and cleaned.

The question for this lesson: the pump of the press runs at a constant speed, so why does the pressure gauge indicate almost nothing while the ram moves down, and what determines the largest force that the press can produce?

After this lesson, you will be able to:

- Name the basic components of a powered hydraulic system, and state the function of each one.
- Trace the path of the oil when the cylinder of a press extends, stops and retracts.
- Explain why the pump produces flow and the resistance to that flow produces the pressure.
- Calculate the pressure that a pressing force requires, and the largest force that a press can produce.
- Identify the ISO 1219-1 symbol of each component, and read the three positions of a directional control valve (DCV).

The lesson builds on earlier lessons: the path of power from the prime mover to the load (Lesson 1.1); the oil pressure is the force divided by the area, \( p = F / A \) (Lesson 3.1); and the components of the bottle jack, which include a reservoir, a release valve and an overload relief valve (Lesson 3.2).

## Operate the press first

The animation shows a small shop press two times: as a drawing at the left, and as a circuit diagram with ISO 1219-1 symbols at the right. The two drawings move together. The press pushes a bushing into a housing. The electric motor and the pump run all the time.

<iframe class="interactive" src="interactive/basic-system.html" title="Powered shop press, as a simplified drawing and as an ISO circuit diagram: a lever with Press, Hold and Retract, sliders for the force that the part requires and for the relief valve setting, a button for a new part, and a table that states the pressure at the pump, the path of the pump flow, the force on the part, and the state of the cylinder and the relief valve"></iframe>

[Open the animation in a new tab](interactive/basic-system.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the lever in **Hold**, find the path of the pump flow in both drawings. Read the gauge.
3. Select **Press**. Read the gauge while the ram moves toward the bushing, and read it again after the ram touches the bushing.
4. Keep **Press** selected until the bushing is seated. Observe the gauge and the relief valve. In the circuit diagram, the arrow in the relief valve symbol moves onto the flow line.
5. Select **Retract**, then **Hold**. In the circuit diagram, observe which box of the DCV is at the lines in each position.
6. Select **New part**. Increase the force that the part requires in steps, and select **Press** each time. Find the force at which the ram stalls.

## From the jack to the press

Every component of the jack has a counterpart in the press. Table 4.1-1 compares the two machines.

<p class="table-caption">Table 4.1-1. The components of the bottle jack and their counterparts in a powered shop press.</p>

| Function | Bottle jack | Powered shop press |
| --- | --- | --- |
| Supply mechanical power | The hand, through the handle | An electric motor |
| Convert mechanical power into hydraulic power | The pump plunger with two check valves, one stroke at a time | A pump that delivers oil continuously |
| Direct the oil | The release valve, opened by hand to lower the load | A directional control valve (DCV) with three positions |
| Limit the pressure | The overload relief valve | The relief valve |
| Convert hydraulic power into force and motion | The ram, which the load pushes back | A double-acting cylinder, which the oil moves in both directions |
| Store the oil | The reservoir around the ram | A reservoir |
| Clean the oil | None | A filter in the return line |
| Indicate the pressure | None | A pressure gauge |

The same components appear in almost every hydraulic system. A loader, a log splitter and a combine add more valves and more actuators, but they are additions to this basic set.

## The basic components

<p class="table-caption">Table 4.1-2. The basic components of a powered hydraulic system.</p>

| Component | Function | Sign of a fault |
| --- | --- | --- |
| Reservoir | Stores the oil, and lets air and heat leave it | Low oil level; foam in the oil |
| Pump | Receives oil from the reservoir and delivers it to the system at a flow rate | Slow actuators; a whining noise |
| Relief valve | Limits the system pressure and protects all other components | Low force, if the setting is too low or the valve does not close; excessive pressure, if the valve does not open |
| Directional control valve (DCV) | Connects the pump to one side of the actuator or the other, or blocks the actuator | An actuator that does not respond; a loaded cylinder that drifts |
| Actuator (cylinder or hydraulic motor) | Converts hydraulic power into force and motion | Oil at the rod seal; a loaded cylinder that drifts |
| Lines (hoses, tubes and fittings) | Carry the oil between the components | Leaks; a worn or cracked hose cover |
| Filter | Removes particles from the oil | Slow or noisy operation, if the filter is blocked |

On a tractor, the valves that supply the rear couplers are directional control valves. Many manuals call them selective control valves (SCV). This book writes "tractor DCV (SCV)".

## The pump produces flow, and the resistance produces pressure

The pump of the press delivers a fixed volume of oil in each minute. This quantity is the **flow rate**. Its units are gallons per minute (gpm) and liters per minute (L/min). The pump does not determine the pressure.

The pressing stroke that you observed in step 3 has three phases, and the gauge indicates a different pressure in each one, although the pump delivers the same flow rate in all three.

During the approach, the ram moves toward the bushing and nothing resists it. The oil enters the cap end of the cylinder and moves the piston. The pressure is approximately zero.

During pressing, the bushing resists the ram with a force. The pressure in the cap end of the cylinder increases until the force of the oil on the piston equals this force, and no further. The pressure is the force that the part requires divided by the cross-sectional area of the piston:

\[
p = \frac{F_\text{part}}{A_\text{piston}}
\]

When the bushing is seated, the ram cannot move. The pump still delivers oil, and the oil has no place to go. The pressure increases rapidly until another component gives the oil a path.

The pressure in a hydraulic system is therefore a result of the resistance to the flow of the pump. A gauge that indicates a low pressure does not show that the pump is weak. It shows that the load is small.

## The relief valve limits the pressure

Without protection, the pressure at the end of the pressing stroke would increase until a hose bursts, a seal fails, the pump breaks or the electric motor stalls. The **relief valve** prevents this. It is connected between the pressure line and the reservoir. A spring holds a poppet on a seat, as in the overload relief valve of the jack. When the pressure reaches the **relief valve setting**, the oil lifts the poppet, the pump flow passes through the relief valve to the reservoir, and the pressure stops increasing. Lesson 8.2 examines this valve in detail.

The relief valve setting determines the largest force of the press. It is the relief valve setting multiplied by the cross-sectional area of the piston:

\[
F_\text{max} = p_\text{relief} \times A_\text{piston}
\]

A part that requires more force than this stalls the ram, as you found in step 6.

When the relief valve is open, the oil does no work on the part. All of the hydraulic power of the pump is converted into heat in the oil. An operator who keeps the lever in Press after the part is seated heats the oil and wastes energy. The relief valve is a protective component, and a well-designed circuit opens it as seldom as possible.

!!! warning "Safety: do not increase a relief valve setting to obtain more force"
    The manufacturer selects the relief valve setting to protect the hoses, the pump, the cylinder and the frame of the machine. A higher setting can burst a hose or break a component. Only trained persons adjust a relief valve, with a pressure gauge and the procedure of the manufacturer.

## The circuit diagram of the press

A circuit diagram represents each component with a standard symbol, so that a technician in any country can read it. The international standard for these symbols is ISO 1219. The circuit diagrams in this book use symbols in the style of this standard, simplified for teaching. Figure 4.1-1 shows the symbols of the press.

<figure markdown>
![Chart of eight symbols: reservoir, pump with electric motor, relief valve, pressure gauge, directional control valve, cylinder, filter and line types.](assets/basic-symbols.svg)
<figcaption>Figure 4.1-1. The symbols of the basic components, in the style of ISO 1219-1. <a href="assets/basic-symbols.svg" target="_blank" rel="noopener">Open the chart larger</a>.</figcaption>
</figure>

Four rules apply to every symbol.

A symbol represents the function of a component. It does not represent its shape, its size or its location on the machine. For this reason the cylinder of the press lies on its side in the circuit diagram, and the reservoir appears three times: each line that returns to the reservoir receives its own reservoir symbol.

A valve is drawn with one box for each of its positions. The DCV of the press has three positions and therefore three boxes. The lines of the circuit are drawn at the box of the position that the valve takes when nobody operates it. To read another position, imagine that the boxes slide until that box is at the lines. The animation does this when you move the lever.

Arrows in a box represent the flow paths in that position, and a short T represents a blocked port.

A solid line carries the working flow. A dashed line is a pilot line, which transmits only a pressure signal. A dot represents a connection between two lines.

The DCV has four ports. P is connected to the pump, T to the reservoir, and A and B to the two ends of the cylinder. In the press, its three positions do the following.

- Press: the DCV connects P to A, the cap end of the cylinder, and the oil pushes the piston and the ram toward the part. The oil in the rod end leaves through B and returns through T and the filter to the reservoir.
- Hold: the DCV blocks A and B, so the oil in the cylinder cannot leave and the ram stays in its position. The DCV connects P to T, so the pump flow returns to the reservoir at low pressure.
- Retract: the DCV connects P to B, the rod end of the cylinder, and connects A to T. The ram moves away from the part.

Other valves connect the ports in the center position in other ways. Chapter 9 compares them.

The relief valve symbol can be read with the same rules. The arrow in the box is beside the flow line, which shows that the valve is normally closed. The dashed pilot line brings the pressure of the inlet to one side of the box, and the spring acts on the other side. When the pressure overcomes the spring, the arrow moves in line with the ports and the oil passes. The oblique arrow through the spring shows that the setting is adjustable.

## Worked example: the pressure and the force of the press

=== "US customary"

    Given: the cylinder of the press has a bore of 2.5 in. The bushing requires a force of 6,000 lb. The relief valve setting is 2,500 psi.

    Find: (a) the pressure during the approach, (b) the pressure while the ram presses the bushing, and (c) the largest force of the press.

    Step 1: Pressure during the approach. Nothing resists the ram, so the pressure is approximately zero.

    Step 2: Cross-sectional area of the piston.

    \[
    A_\text{piston} = \frac{\pi \times (2.5\ \text{in})^2}{4} = 4.91\ \text{in}^2
    \]

    Step 3: Pressure during pressing. The pressure in the cap end of the cylinder is the force that the bushing requires divided by the cross-sectional area of the piston.

    \[
    p = \frac{F_\text{part}}{A_\text{piston}} = \frac{6{,}000\ \text{lb}}{4.91\ \text{in}^2} = 1{,}222\ \text{psi}
    \]

    This is less than the relief valve setting of 2,500 psi, so the relief valve stays closed and the ram presses the bushing.

    Step 4: Largest force. The largest force of the press is the relief valve setting multiplied by the cross-sectional area of the piston.

    \[
    F_\text{max} = p_\text{relief} \times A_\text{piston} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.91\ \text{in}^2 = 12{,}270\ \text{lb}
    \]

    The press produces approximately 6 tons. A part that requires more does not move, and the relief valve opens. The gauge in the animation indicates the same pressures.

=== "SI (metric)"

    Given: the cylinder of the press has a bore of 63 mm. The bushing requires a force of 27 kN, which is 27,000 N. The relief valve setting is 17.5 MPa (175 bar).

    Find: (a) the pressure during the approach, (b) the pressure while the ram presses the bushing, and (c) the largest force of the press.

    Step 1: Pressure during the approach. Nothing resists the ram, so the pressure is approximately zero.

    Step 2: Cross-sectional area of the piston.

    \[
    A_\text{piston} = \frac{\pi \times (63\ \text{mm})^2}{4} = 3{,}117\ \text{mm}^2
    \]

    Step 3: Pressure during pressing. The pressure in the cap end of the cylinder is the force that the bushing requires divided by the cross-sectional area of the piston.

    \[
    p = \frac{F_\text{part}}{A_\text{piston}} = \frac{27{,}000\ \text{N}}{3{,}117\ \text{mm}^2} = 8.66\ \text{MPa}
    \]

    This is less than the relief valve setting of 17.5 MPa, so the relief valve stays closed and the ram presses the bushing.

    Step 4: Largest force. The largest force of the press is the relief valve setting multiplied by the cross-sectional area of the piston.

    \[
    F_\text{max} = p_\text{relief} \times A_\text{piston} = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 54{,}550\ \text{N} = 54.6\ \text{kN}
    \]

    A part that requires more does not move, and the relief valve opens. The gauge in the animation indicates the same pressures.

The calculation neglects friction in the cylinder and pressure losses in the lines and the DCV. A real press produces a slightly smaller force. Lesson 10.2 treats the force and the speed of a cylinder in full.

## Check your understanding

Check your understanding 1: The lever is in Hold
{ .q-title }

The lever is in Hold after the ram has pressed the bushing halfway. The electric motor runs. A student states that the pump works hard to keep the ram on the part. Is this correct for the press of this lesson?

??? question answer "Answer"
    No. The pump flow returns through the DCV to the reservoir at a pressure of approximately zero, so the pump transmits almost no power.

    The DCV blocks ports A and B. The oil that is trapped in the cap end of the cylinder keeps the ram in its position. The pump does not supply this oil.

Check your understanding 2: Two conditions
{ .q-title }

State two conditions under which the relief valve of the press opens.

??? question answer "Answer"
    The part requires a pressure above the relief valve setting, so the ram stalls. Or the ram cannot move farther, because the part is seated or the piston is at the end of its stroke, while the lever stays in Press or Retract.

    In both cases the pump flow has no other path. A common incorrect answer is "whenever the pressure is high". The relief valve stays closed at every pressure below its setting.

Check your understanding 3: The same gauge, two readings
{ .q-title }

The gauge indicates approximately zero during the approach and 1,222 psi (8.66 MPa) during pressing. The pump and its speed did not change. What changed?

??? question answer "Answer"
    The resistance to the flow. During the approach nothing resists the ram. During pressing the bushing resists with a force, and the pressure is this force divided by the cross-sectional area of the piston.

## The same system on other machines

The basic set of this lesson is easy to find on other machines, although the components have different locations.

On a tractor, the reservoir is often the housing of the transmission and the rear axle, and the same oil lubricates the gears. The pump and the main relief valve are inside the tractor. The visible components are the levers, the rear couplers, the hoses and the cylinders of the implement.

On a log splitter, the engine, the pump, the reservoir, the DCV with its lever and the cylinder are all in view, and the relief valve is usually built into the body of the DCV. Chapter 5 uses this machine.

An open relief valve can be heard. When an operator keeps the lever of a loader or a three-point hitch in position after the cylinder has stopped, the sound of the engine changes, and a hiss or a squeal comes from the valve. This sound indicates that the power of the pump is converted into heat. The correct response is to release the lever.

## Back to the press

The question had two parts. The gauge indicates almost nothing while the ram approaches the part, because the pump only delivers a flow rate, and nothing resists it. The pressure appears when the ram touches the part, and it increases only to the force that the part requires divided by the cross-sectional area of the piston. The largest force of the press is not a property of the pump. It is the relief valve setting multiplied by the cross-sectional area of the piston: approximately 6 tons (54.6 kN) for the press of this lesson. A part that requires more stalls the ram, the relief valve opens, and the power of the pump is converted into heat.

## What to remember

- The basic components of a powered hydraulic system are the reservoir, the pump, the relief valve, the directional control valve (DCV), the actuator, the lines and the filter.
- The pump delivers a flow rate. The resistance to this flow produces the pressure: \( p = F_\text{part} / A_\text{piston} \) in a press.
- The DCV connects the pump to one end of the cylinder or the other, or blocks the cylinder.
- The relief valve limits the pressure. It opens when the load requires more than the relief valve setting, or when the actuator cannot move.
- The largest force of a cylinder is \( F_\text{max} = p_\text{relief} \times A_\text{piston} \).
- When the relief valve is open, the power of the pump is converted into heat.
- A circuit diagram uses ISO 1219-1 symbols. A symbol represents a function. A valve has one box for each position.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. The ram of the press moves toward the part and does not touch it yet. What does the gauge at the pump indicate?**

- The relief valve setting
- Approximately zero
- The pressure that the part requires

Nothing resists the ram, so the flow of the pump meets no resistance.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The ram presses a part. The part is replaced by one that requires twice the force. The pump is the same. What happens to the pressure during pressing?**

- It stays the same, because the pump is the same
- It is one half
- It doubles, up to the relief valve setting

The pressure is the force that the part requires divided by the cross-sectional area of the piston.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The lever of the press is in Hold. Where does the pump flow go?**

- Through the DCV to the reservoir, at low pressure
- Into the cap end of the cylinder
- Through the relief valve to the reservoir

In its center position, this DCV connects port P to port T and blocks ports A and B.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. The relief valve setting is increased by 20%, within the rating of the components. What happens to the largest force of the press?**

- It stays the same
- It increases by 20%
- It increases by 44%

The largest force is the relief valve setting multiplied by the cross-sectional area of the piston, so it changes in proportion to the setting.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. In a circuit diagram, a DCV is drawn with three boxes. What does each box represent?**

- One port of the valve
- One spool of the valve
- One position of the valve

A valve has one box for each position, and the lines are drawn at the box of the position that the valve takes when nobody operates it.
{: .why }
</div>

## Practice questions

Practice 1: Trace the oil
{ .q-title }

The lever is in Press and the ram presses the bushing. List, in order, the components that the oil passes from the reservoir to the cylinder. Then list the path of the oil that leaves the cylinder.

??? question answer "Answer"
    Reservoir, pump, pressure line, DCV (P to A), cap end of the cylinder. The oil in the rod end leaves through port B, passes through the DCV (B to T), the return line and the filter, and returns to the reservoir.

Practice 2: Three gauge readings
{ .q-title }

=== "US customary"

    The relief valve setting of a press is 2,500 psi. A part requires 1,800 psi. State the gauge reading (a) during the approach, (b) during pressing and (c) after the part is seated, with the lever still in Press.

    ??? question answer "Answer"
        (a) Approximately zero. (b) 1,800 psi. (c) 2,500 psi.

        While the ram moves, the pressure is only the value that the resistance requires. When the ram cannot move, the pressure increases to the relief valve setting.

=== "SI (metric)"

    The relief valve setting of a press is 17.5 MPa. A part requires 12 MPa. State the gauge reading (a) during the approach, (b) during pressing and (c) after the part is seated, with the lever still in Press.

    ??? question answer "Answer"
        (a) Approximately zero. (b) 12 MPa. (c) 17.5 MPa.

        While the ram moves, the pressure is only the value that the resistance requires. When the ram cannot move, the pressure increases to the relief valve setting.

Practice 3: Will the press do the job?
{ .q-title }

=== "US customary"

    A press has a cylinder with a bore of 3 in and a relief valve setting of 2,000 psi. A bearing requires 16,000 lb. (a) Calculate the pressure that the bearing requires. (b) Does the press move the bearing? (c) Calculate the largest force of the press.

    ??? question answer "Answer"
        (a) \( A = \pi \times 3^2 / 4 = 7.07 \) in², and \( p = 16{,}000 / 7.07 = 2{,}263 \) psi. (b) No. This exceeds 2,000 psi, so the relief valve opens and the ram stalls. (c) \( 2{,}000 \times 7.07 = 14{,}140 \) lb.

=== "SI (metric)"

    A press has a cylinder with a bore of 80 mm and a relief valve setting of 14 MPa. A bearing requires 75 kN. (a) Calculate the pressure that the bearing requires. (b) Does the press move the bearing? (c) Calculate the largest force of the press.

    ??? question answer "Answer"
        (a) \( A = \pi \times 80^2 / 4 = 5{,}027 \) mm², and \( p = 75{,}000 / 5{,}027 = 14.9 \) MPa. (b) No. This exceeds 14 MPa, so the relief valve opens and the ram stalls. (c) \( 14 \times 5{,}027 = 70{,}400 \) N, which is 70.4 kN.

Practice 4: Select a bore
{ .q-title }

=== "US customary"

    A press must produce 20,000 lb at a relief valve setting of 2,500 psi. Calculate the smallest cross-sectional area of the piston and the smallest bore.

    ??? question answer "Answer"
        \( A = F / p = 20{,}000 / 2{,}500 = 8.0 \) in². \( d = \sqrt{4 \times 8.0 / \pi} = 3.19 \) in. The next standard bore, 3.5 in, is selected.

=== "SI (metric)"

    A press must produce 90 kN at a relief valve setting of 17.5 MPa. Calculate the smallest cross-sectional area of the piston and the smallest bore.

    ??? question answer "Answer"
        \( A = F / p = 90{,}000 / 17.5 = 5{,}143 \) mm². \( d = \sqrt{4 \times 5{,}143 / \pi} = 80.9 \) mm. The next standard bore, 100 mm, is selected.

Practice 5: Read the symbol
{ .q-title }

In the circuit diagram of the press, the center box of the DCV has a line that connects P and T, and a short T at A and at B. State what this box means for the pump and for the cylinder.

??? question answer "Answer"
    With the DCV in its center position, the pump flow at P passes to the reservoir at T, at low pressure. Ports A and B are blocked, so the oil in the cylinder cannot leave, and the ram stays in its position.

Practice 6: A proposal to refuse
{ .q-title }

The owner of an old press wants more force and intends to tighten the adjusting screw of the relief valve. Give two reasons against this.

??? question answer "Answer"
    The hoses, the pump and the cylinder are rated for the original pressure, and a higher pressure can burst a hose or break a component. The frame of the press is designed for the original force. Without a pressure gauge, nobody knows the pressure that the new setting gives.

## Challenge problem

An operator reports: "The press pushes out small bearings, but it does not move this large one. The ram touches the bearing and stops, I hear a hiss, and the reservoir becomes hot." The cylinder has a bore of 3 in (80 mm), and the relief valve setting is 2,500 psi (17.5 MPa). (a) Explain what happens in the system, component by component. (b) Calculate the largest force of the press. (c) State what becomes of the hydraulic power of the pump while the operator keeps the lever in Press, and relate this to the hot reservoir. (d) State what the operator should do.

??? question "What a good answer includes"
    - (a) The bearing requires a pressure above the relief valve setting. The pressure reaches the setting, the relief valve opens, and the complete pump flow returns through it to the reservoir. The hiss is the oil in the relief valve. The ram does not move, so no work is done on the bearing.
    - (b) US customary: 2,500 × 7.07 = 17,700 lb. SI: 17.5 × 5,027 = 88,000 N, which is 88 kN.
    - (c) The oil that passes through the open relief valve does no work on the bearing. All of the hydraulic power of the pump is converted into heat in the oil, and the oil carries this heat to the reservoir.
    - (d) Release the lever. Compare the force that the bearing requires with the capacity of the press, and use a larger press. The relief valve setting must not be increased, because the components and the frame are designed for the original pressure.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[DCV]: directional control valve
*[SCV]: selective control valve
*[gpm]: gallons per minute
