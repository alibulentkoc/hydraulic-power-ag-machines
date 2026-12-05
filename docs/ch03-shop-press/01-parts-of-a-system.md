# Lesson 3.1 The Parts of a Hydraulic System

<p class="lesson-path">Chapter 3. The Shop Press: A Pump, a Relief Valve and the Oil | Lesson 3.1 of 4</p>

**A practical question.** A loader raises a bale and the operator lets the lever return to the center. The bale stays in the air, but the engine and the pump keep running. Where does the oil from the pump go now? And what happens if the operator tries to lift a load that is too heavy?

## What you will be able to do

After this lesson, you will be able to:

- Name the seven basic parts of a hydraulic system and state what each one does.
- Trace the path of the oil when a cylinder raises a load, holds it and lowers it.
- Explain what the relief valve does and name two conditions that make it open.
- Recognize the standard symbol for each basic part in a circuit diagram.

## Before you start

This lesson uses these ideas from Lesson 1.1:

- The path of power: engine, pump, lines, control valve, actuator, load.
- An **actuator** is a cylinder or a hydraulic motor.

One new term is needed. **Pressure** is how hard the oil pushes on each square inch of a surface. Its unit is pounds per square inch (psi) in US customary units and megapascals (MPa) in SI units. One megapascal is 10 bar. Lesson 2.1 explains pressure in detail.

!!! note "Units"
    This book gives examples in US customary units and in SI units. Select a tab to choose. The animations follow your choice. The two versions use different round numbers; one is not a conversion of the other.

## Seven basic parts

Almost every hydraulic system has these seven parts. Large machines have many more parts, but they are additions to this basic set.

<p class="table-caption">Table 3.1-1. The basic parts of a hydraulic system.</p>

| Part | What it does | What you may notice when it has a problem |
| --- | --- | --- |
| Reservoir (tank) | Stores the oil. Lets air and heat leave the oil | Low oil level; foamy oil |
| Pump | Pushes oil into the system. It makes flow | Slow functions; whining noise |
| Relief valve | Limits the pressure. Protects all the other parts | Low force (set too low or stuck open); very high pressure (stuck closed) |
| Directional control valve (DCV) | Sends oil to one side of the actuator or the other, or stops it | A load that drifts down; a function that does not respond |
| Actuator (cylinder or motor) | Changes hydraulic power into force and motion | Leaks at the rod; a load that drifts down |
| Lines (hoses, tubes, fittings) | Carry the oil between the parts | Leaks; worn or cracked hose covers |
| Filter | Removes dirt from the oil | Slow or noisy operation when it is blocked |

On a tractor, the valves that feed the rear couplers are directional control valves. Many manuals call them selective control valves (SCV). This book writes "tractor DCV (SCV)".

### The pump makes flow, not pressure

This is the most important idea in the lesson. The pump moves a volume of oil each minute. That is **flow**. The pump does not decide the pressure.

Pressure appears only when something resists the flow. A heavy load resists strongly, so the pressure rises until it is high enough to move the load. A light load needs only a low pressure. If nothing resists the flow, the pressure stays close to zero even with the pump running.

### The relief valve protects the system

Think about what happens if the oil has nowhere to go. The cylinder reaches the end of its stroke, or the load is too heavy to move. The pump still pushes oil into the line. The pressure rises very fast. Without protection, a hose bursts, a seal fails or the pump breaks.

The **relief valve** prevents this. Inside it, a spring holds a ball or a cone against a seat. When the pressure reaches the valve's **setting**, the oil pushes the ball off the seat. The pump flow then goes through the relief valve and back to the reservoir, and the pressure stops rising.

The relief valve is a safety part, not a working part. When it is open, all the pump's power turns into heat in the oil. An operator who holds a lever after the cylinder has reached the end of its stroke heats the oil and wastes fuel.

!!! warning "Safety: do not change a relief valve setting"
    The manufacturer chooses the relief valve setting to protect the hoses, the pump and the structure of the machine. Turning it up to get more force can burst a hose or break a part. Only trained people adjust relief valves, with a pressure gauge and the manufacturer's procedure.

## Symbols for the parts

Hydraulic circuits are drawn with standard symbols, so that a technician anywhere can read them. The international standard is ISO 1219-1. This book uses its symbols in all circuit diagrams.

<figure markdown>
![Chart of eight symbols: reservoir, pump with engine, relief valve, pressure gauge, directional control valve, cylinder, filter and line types.](assets/basic-symbols.svg)
<figcaption>Figure 3.1-1. Symbols for the basic parts, in the style of ISO 1219-1. <a href="assets/basic-symbols.svg" target="_blank" rel="noopener">Open the chart larger</a>.</figcaption>
</figure>

Four rules help you read any symbol:

- **A symbol shows what a part does, not what it looks like.** It also does not show the size of the part or where it is on the machine.
- **A valve is drawn with one box for each position.** The directional control valve here has three positions, so it has three boxes. The lines of the circuit connect to the box for the position the valve is in when nobody touches it. To read another position, imagine that the boxes slide until that box is at the lines.
- **Arrows inside a box show the flow paths. A short T shows a blocked port.**
- **Solid lines carry the working flow. Dashed lines are pilot lines:** they carry only a pressure signal. A dot shows that two lines are joined.

Look at the relief valve symbol. The arrow is set to one side of the flow line, which means the valve is normally closed. The dashed pilot line brings the inlet pressure to one side of the valve. The spring pushes on the other side. When the pressure overcomes the spring, the arrow lines up with the flow line and oil passes. The slanted arrow through the spring means the setting is adjustable.

## See it work

The first drawing shows the seven parts connected as a working system. The second drawing shows the same system as a circuit diagram with ISO symbols. Both move together. The pump runs all the time, as it does on a machine with a simple gear pump. Predict first, then try each step.

<iframe class="interactive" src="interactive/basic-system.html" title="Basic hydraulic system, as a simplified drawing and as an ISO circuit diagram: a lever with Raise, Hold and Lower, sliders for the load and the relief valve setting, and a table that states the pressure, the oil path, and the state of the cylinder and the relief valve"></iframe>

[Open the system in a new tab](interactive/basic-system.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With the lever in **Hold**, find where the pump flow goes. Read the gauge.
3. Select **Raise**. Follow the red line in both drawings. In the circuit diagram, see which box of the DCV is now at the lines. Read the gauge while the load rises.
4. Keep **Raise** selected until the piston reaches the top. Watch the gauge and the relief valve. In the circuit diagram, the arrow in the relief valve symbol moves onto the flow line.
5. Select **Lower**, then **Hold**.
6. Increase the load in steps and select **Raise** each time. Find the load at which the cylinder no longer moves.

The table under the drawings states the same results as text.

In the circuit diagram the cylinder lies on its side, and the reservoir appears three times. This is normal. A circuit diagram shows connections, not positions, and each line that returns to the reservoir gets its own reservoir symbol.

### What the three lever positions do

- **Raise:** the DCV connects the pump to the bottom of the cylinder (port A). The oil pushes the piston up. Oil above the piston leaves through port B and returns to the reservoir through the filter.
- **Hold:** the DCV blocks both cylinder ports. The oil under the piston cannot leave, so the load stays up. In this valve, the pump flow passes straight through the valve to the reservoir at low pressure.
- **Lower:** the DCV connects the pump to the top of the cylinder (port B). The oil under the piston returns to the reservoir.

The valve in this drawing is one common type. Other valve and pump types behave differently in Hold. Chapters 4 and 13 compare them.

## Worked example: will the relief valve open?

You do not need a calculation to use this system, but one simple comparison explains the result of step 6.

**Equation:** pressure is force divided by area.

\[
p = \frac{F}{A}
\]

where \( p \) is the pressure, \( F \) is the force and \( A \) is the area the oil pushes on. Use lb, in² and psi together, or N, mm² and MPa together.

=== "US customary"

    **Given:** the oil pushes on a piston with an area of 4.91 in². The load is 6,000 lb. The relief valve is set at 2,500 psi.

    **Find:** the pressure needed to raise the load, and whether the relief valve opens.

    **Calculation:**

    \[
    p = \frac{6{,}000\ \text{lb}}{4.91\ \text{in}^2} = 1{,}222\ \text{psi}
    \]

    **What the answer means:** the load needs about 1,220 psi. This is below the 2,500 psi setting, so the relief valve stays closed and the load rises. The gauge in the drawing shows the same value.

    The largest load this cylinder can raise is the one that needs 2,500 psi:

    \[
    F = p \times A = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 4.91\ \text{in}^2 = 12{,}275\ \text{lb}
    \]

    A heavier load does not move. The relief valve opens instead.

=== "SI (metric)"

    **Given:** the oil pushes on a piston with an area of 3,117 mm². The load is 27 kN, which is 27,000 N. The relief valve is set at 17.5 MPa (175 bar).

    **Find:** the pressure needed to raise the load, and whether the relief valve opens.

    **Calculation:**

    \[
    p = \frac{27{,}000\ \text{N}}{3{,}117\ \text{mm}^2} = 8.66\ \frac{\text{N}}{\text{mm}^2} = 8.66\ \text{MPa}
    \]

    **What the answer means:** the load needs about 8.7 MPa (87 bar). This is below the 17.5 MPa setting, so the relief valve stays closed and the load rises. The gauge in the drawing shows the same value.

    The largest load this cylinder can raise is the one that needs 17.5 MPa:

    \[
    F = p \times A = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 3{,}117\ \text{mm}^2 = 54{,}550\ \text{N} = 54.6\ \text{kN}
    \]

    A heavier load does not move. The relief valve opens instead.

**Assumptions:** no friction and no pressure loss in the lines. A real system lifts a little less. Lesson 4.3 covers cylinder force and speed in full.

??? question "Check your understanding 1: Lever in Hold"
    The lever is in Hold and the load stays up. A student says the pump must be working hard to hold the load. Is this correct for the system in the drawing?

    **Answer:** no. The pump is doing almost no work. Its flow returns to the reservoir at low pressure.

    **Why:** the load is held by oil trapped in the cylinder, behind the blocked ports of the DCV. The trapped oil is at high pressure, but the pump does not supply it.

??? question "Check your understanding 2: When does the relief valve open?"
    Name two conditions in which the relief valve opens.

    **Answer:** (1) the load needs more pressure than the relief valve setting, so the cylinder cannot move. (2) The piston reaches the end of its stroke while the lever is still in Raise or Lower.

    **Why:** in both cases the pump flow has no other path. The pressure rises to the setting and the valve opens.

    **A common wrong answer** is "whenever the pressure is high." The valve stays closed at any pressure below its setting.

## On the farm

On a tractor, the reservoir is often the transmission and rear axle housing, and the same oil lubricates the gears. The pump and the main relief valve are inside the tractor. The parts you can see are the levers, the rear couplers, the hoses and the cylinders on the implement.

You can hear a relief valve. When an operator holds the three-point hitch or loader lever after the cylinder has stopped, the engine sound changes and there is often a hiss or squeal. That sound means power is turning into heat. Release the lever.

A cylinder that slowly drifts down in Hold points to oil that is leaking past a seal in the cylinder or past the DCV. Chapter 9 shows the valves that hold a load securely.

## Common mistakes

- **Saying that the pump makes pressure.** The pump makes flow. The load sets the pressure.
- **Thinking that the pump holds a raised load.** Trapped oil behind the valve holds it.
- **Raising the relief valve setting to lift more.** The setting protects the hoses, the pump and the structure.
- **Holding the lever after the cylinder has stopped.** The relief valve opens and the power becomes heat.
- **Reading a symbol as a picture of the part.** A symbol shows what a part does, not what it looks like.

## Key points

- The seven basic parts are the reservoir, pump, relief valve, directional control valve, actuator, lines and filter.
- The pump makes flow. The load sets the pressure.
- The DCV sends oil to raise, hold or lower the load.
- The relief valve limits the pressure. It opens when the load is too heavy or when the actuator reaches the end of its stroke.
- When the relief valve is open, the pump's power turns into heat.
- Circuit diagrams use ISO 1219-1 symbols. A symbol shows what a part does. A valve has one box for each position.
- Do not change a relief valve setting to get more force.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What does the pump make?**

- Pressure
- Flow
- Force

The pump moves a volume of oil each minute. Pressure appears only when something resists the flow.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. What sets the pressure in the system?**

- The pump
- The engine speed
- The load

The pressure rises until it is high enough to move the load, up to the relief valve setting.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. In the system of this lesson, the lever is in Hold. Where does the pump flow go?**

- Into the cylinder
- Through the valve to the reservoir at low pressure
- Through the relief valve

This valve lets the pump flow pass straight to the reservoir in its center position.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. When does the relief valve open?**

- When the load is too heavy or the cylinder reaches the end of its stroke
- Each time the lever is moved
- When the oil is cold

In both cases the oil has nowhere to go and the pressure rises to the relief valve setting.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. The relief valve is open. What happens to the pump's power?**

- It lifts the load faster
- It becomes heat in the oil
- It returns to the engine

Oil that passes the relief valve does no work, so all its power becomes heat.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Match the part to its job"
    Which part (a) stores the oil, (b) limits the pressure, (c) chooses the direction of the cylinder, (d) removes dirt?

    **Answer:** (a) reservoir, (b) relief valve, (c) directional control valve, (d) filter.

??? question "Practice 2: Trace the oil"
    The lever is in Raise and the load is rising. List, in order, the parts the oil passes through from the reservoir until it returns to the reservoir.

    **Answer:** reservoir, pump, pressure line, DCV (P to A), bottom of the cylinder. At the same time, the oil above the piston leaves through port B, passes through the DCV (B to T), the return line and the filter, and returns to the reservoir.

??? question "Practice 3: Predict"
    === "US customary"

        The relief valve is set at 2,500 psi. A load needs 1,800 psi to rise. The operator selects Raise. (a) What does the gauge show while the load rises? (b) What does it show after the piston reaches the top, if the lever stays in Raise?

        **Answer:** (a) about 1,800 psi. (b) 2,500 psi.

    === "SI (metric)"

        The relief valve is set at 17.5 MPa. A load needs 12 MPa to rise. The operator selects Raise. (a) What does the gauge show while the load rises? (b) What does it show after the piston reaches the top, if the lever stays in Raise?

        **Answer:** (a) about 12 MPa. (b) 17.5 MPa.

    **Why:** while the load moves, the pressure is only what the load needs. At the end of the stroke the oil has nowhere to go, so the pressure rises to the relief valve setting.

??? question "Practice 4: Calculate"
    === "US customary"

        A cylinder has a piston area of 7 in². The relief valve is set at 2,000 psi. Can the cylinder raise a load of 16,000 lb?

        **Answer:** no.

        \( p = 16{,}000 / 7 = 2{,}286 \) psi. This is above 2,000 psi, so the relief valve opens and the load does not move. The largest load is \( 2{,}000 \times 7 = 14{,}000 \) lb, without friction.

    === "SI (metric)"

        A cylinder has a piston area of 4,500 mm². The relief valve is set at 14 MPa. Can the cylinder raise a load of 70 kN?

        **Answer:** no.

        \( p = 70{,}000 / 4{,}500 = 15.6 \) MPa. This is above 14 MPa, so the relief valve opens and the load does not move. The largest load is \( 14 \times 4{,}500 = 63{,}000 \) N = 63 kN, without friction.

??? question "Practice 5: Read the symbol"
    In the circuit diagram, the center box of the DCV shows a line that joins P and T, and a short T at A and at B. What does this box tell you?

    **Answer:** with the valve in its center position (Hold), the pump flow at P passes to the reservoir at T. Ports A and B are blocked, so the oil in the cylinder is trapped and the load is held.

??? question "Practice 6: Explain"
    A neighbor wants more lifting force from an old loader and plans to tighten the relief valve adjusting screw. Give two reasons not to do this.

    **Answer:** (1) the hoses, pump and cylinders are rated for the original pressure, and a higher pressure can burst a hose or break a part. (2) The loader frame and the tractor's front axle are designed for the original force. Without a pressure gauge, nobody knows what pressure the new setting gives.

## Challenge problem

An operator reports: "The loader lifts an empty bucket, but it does not lift a full bucket of wet soil. I hear a hiss when I try." Explain what happens in the system, part by part. Then state what should be checked, and explain why turning up the relief valve is the wrong repair.

??? question "What a good answer includes"
    - The full bucket needs more pressure than the relief valve setting allows.
    - The pressure reaches the setting, the relief valve opens, and the pump flow returns to the reservoir. The hiss is the oil in the relief valve.
    - All the pump's power becomes heat while the lever is held.
    - Check the load against the rated capacity of the loader. A trained person can check the relief valve setting with a gauge.
    - A higher setting can burst a hose or break a part, because the machine was designed for the original pressure.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[DCV]: directional control valve
*[SCV]: selective control valve
