# Lesson 3.4 Gear, Vane and Piston Pumps

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.4 of 11</p>

**A practical question.** Two tractors have engines of similar power. On the older tractor, the pump sends its full flow through the valves all the time, even when no lever is moved. On the newer tractor, the pump gives almost no flow until a lever is moved. What kind of pump does each tractor have?

## What you will be able to do

After this lesson, you will be able to:

- Describe how a gear pump, a vane pump and a piston pump move oil.
- State which pump types have a fixed displacement and which can have a variable displacement.
- Explain how the swashplate angle changes the flow of a piston pump.
- Compare the three types for pressure, efficiency, cost and tolerance of dirty oil.
- Explain what a pressure-compensated pump does.

## Before you start

This lesson uses these ideas from Lesson 3.3:

- A pump moves oil in chambers that grow at the inlet and shrink at the outlet.
- Displacement is the volume moved in one turn. Flow is displacement multiplied by speed.
- A fixed displacement pump changes its flow only with speed.

The three pump types in this lesson differ in one thing: how they make the chambers.

## Gear pumps

An **external gear pump** has two gears that mesh inside a close-fitting housing. The engine turns one gear, the **drive gear**. It turns the other, the **driven gear**.

<figure markdown>
![A gear pump cut open. Two meshed gears sit in a housing. Blue oil enters at the left. Arrows show the oil carried around the outside of each gear, between the teeth and the housing. Red oil leaves at the right. Numbers 1, 2 and 3 mark the inlet, the path around the outside and the outlet.](assets/gear-pump.svg)
<figcaption>Figure 3.4-1. The path of the oil in an external gear pump. Simplified drawing.</figcaption>
</figure>

1. At the inlet, the teeth come out of mesh. The space between them opens and fills with oil.
2. The oil is carried around the **outside** of each gear, in the spaces between the teeth and the housing.
3. At the outlet, the teeth go into mesh again. They fill the spaces and push the oil out.

The oil does not pass through the middle. The meshed teeth form the seal between the outlet and the inlet.

A gear pump has few parts. It costs little, it tolerates oil that is not perfectly clean, and it works over a wide range of speeds. Its displacement is fixed. It is the most common pump on small and older tractors, on loaders and on implements.

Its weak point is wear. Oil leaks back through the small clearances at the tips and the sides of the gears. As the pump wears, the clearances grow and more oil leaks back (Lesson 3.5).

An **internal gear pump** puts a small gear inside a larger ring gear. One common form is called a gerotor. These pumps are compact and quiet. They are used as small supply pumps, for example the charge pump of a hydrostatic drive.

## Vane pumps

A **vane pump** has a round **rotor** that turns inside a **ring**. The rotor has slots, and a flat **vane** slides in each slot. The vanes move out until they touch the ring.

The rotor is not in the center of the ring. On one side the gap between the rotor and the ring is wide, and on the other side it is narrow. Each pair of vanes encloses a chamber. As the rotor turns, the chamber grows on the inlet side and shrinks on the outlet side.

A vane pump is quiet and gives a smooth flow. When the vane tips wear, the vanes slide out further and still seal. In some vane pumps the ring can move. A smaller offset between the rotor and the ring gives a smaller displacement, so these pumps are variable.

Vane pumps need cleaner oil than gear pumps, and their largest pressure is lower than that of piston pumps. They are common in factory machines and in power steering systems. They are less common in the main hydraulic system of agricultural machines.

## Piston pumps

An **axial piston pump** has a **cylinder block** with several pistons, usually 7 or 9, arranged in a circle around the shaft. The pistons lie parallel to the shaft. The cylinder block and its pistons turn with the shaft.

The end of each piston slides on a tilted plate, the **swashplate**. The swashplate does not turn. As a piston goes around, the tilt of the plate lets it move out of the block during half of the turn and pushes it back in during the other half. Each piston is a small copy of the one-piston pump in Lesson 3.3. A plate with two curved ports replaces the check valves: each chamber is open to the inlet while it grows and to the outlet while it shrinks.

**The swashplate angle sets the stroke.** A larger angle gives a longer stroke and a larger displacement. At an angle of zero, the plate is square to the shaft. The pistons turn with the block but do not move in and out, and the pump gives no flow. A control that changes the angle makes this a variable displacement pump.

Piston pumps reach the highest pressures and have the highest efficiency. Their parts fit very closely, so they cost more and they need clean oil. They are used on larger tractors, on combines and in hydrostatic drives.

Two other forms exist. In a **bent-axis** pump the cylinder block is set at an angle to the shaft. In a **radial piston** pump the pistons point outward from the shaft like the spokes of a wheel. Some older tractors use radial piston pumps.

### A pump that makes only the flow that is needed

A **pressure-compensated** pump is a variable displacement pump with an automatic control. The control watches the pressure at the outlet:

- When a function moves, the pressure is below the setting of the control. The swashplate stays at a large angle and the pump gives flow.
- When no function moves, the oil has nowhere to go and the pressure rises to the setting. The control lowers the swashplate angle to almost zero. The pump holds the pressure and gives only the small flow that covers leakage.

Compare this with a fixed displacement pump. A fixed pump always gives its full flow, and that flow must go somewhere: through the valves to the reservoir, or through the relief valve as heat. A pressure-compensated pump does not make the flow in the first place. It wastes less power and makes less heat.

A **load-sensing** pump goes one step further. It also lowers its pressure to a little above what the load needs. Chapter 13 compares these systems.

## The three types compared

<p class="table-caption">Table 3.4-1. Gear, vane and piston pumps compared. The numbers are typical values. They differ by design and manufacturer.</p>

| | External gear | Vane | Axial piston |
| --- | --- | --- | --- |
| Displacement | Fixed | Fixed or variable | Fixed or variable |
| Typical largest pressure | 3,000 to 3,600 psi (21 to 25 MPa) | 2,500 to 3,000 psi (17 to 21 MPa) | 5,000 to 6,000 psi (35 to 42 MPa) |
| Typical overall efficiency | 80 to 90% | 80 to 90% | 90 to 95% |
| Cost | Low | Medium | High |
| Tolerance of dirty oil | Best of the three | Medium | Lowest: needs clean oil |
| Noise | Loud | Quiet | Medium |
| Where you find it | Small and older tractors, loaders, implements, wood splitters | Power steering, factory machines | Larger tractors, combines, hydrostatic drives |

## See it work

Choose a pump type and follow one chamber from the inlet to the outlet. All three pumps have the same full displacement, so you can compare them. Predict first, then try each step.

<iframe class="interactive" src="interactive/pump-types.html" title="Gear, vane and piston pumps: buttons to choose the pump type, sliders for the shaft speed and the displacement setting, a moving cross section of the chosen pump, and a table that states the displacement and the flow"></iframe>

[Open the animation in a new tab](interactive/pump-types.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Choose **Gear**. Follow one tooth space from the inlet to the outlet. Find the place where the two gears seal.
3. Try to change the displacement setting of the gear pump. Read the note on the slider.
4. Choose **Vane**. Compare the size of a chamber on the inlet side and on the outlet side.
5. Lower the displacement setting to 0%. Look at the rotor and the ring, and read the flow.
6. Choose **Piston**. Watch one piston for a full turn.
7. Lower the swashplate angle in steps to zero. Read the flow at each step.

The table beside the drawing states the same results as text.

## Worked example: setting a variable pump

A variable displacement piston pump supplies one hydraulic motor.

=== "US customary"

    **Given:** the full displacement of the pump is 2.5 in³/rev. The shaft turns at 2,000 rpm. The motor needs 8 gpm.

    **Find:** (a) the displacement that gives 8 gpm, (b) this displacement as a percentage of full, and (c) the flow of a fixed pump of 2.5 in³/rev at the same speed.

    **Step 1. The flow in cubic inches per minute.**

    \[
    Q = 8\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} = 1{,}848\ \frac{\text{in}^3}{\text{min}}
    \]

    **Step 2. The displacement.** Rearrange \( Q = V_d \times N \):

    \[
    V_d = \frac{Q}{N} = \frac{1{,}848\ \text{in}^3/\text{min}}{2{,}000\ \text{rev}/\text{min}} = 0.924\ \frac{\text{in}^3}{\text{rev}}
    \]

    **Step 3. Percentage of full displacement.**

    \[
    \frac{0.924}{2.5} = 0.37 = 37\%
    \]

    **Step 4. The fixed pump.**

    \[
    Q = 2.5\ \frac{\text{in}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 21.6\ \text{gpm}
    \]

    **What the answer means:** the variable pump runs at 37% of its full displacement and makes only the 8 gpm that the motor uses. A fixed pump of the same size gives 21.6 gpm. The other 13.6 gpm must return to the reservoir through a valve, and that takes power and makes heat.

=== "SI (metric)"

    **Given:** the full displacement of the pump is 45 cm³/rev. The shaft turns at 2,000 rpm. The motor needs 30 L/min.

    **Find:** (a) the displacement that gives 30 L/min, (b) this displacement as a percentage of full, and (c) the flow of a fixed pump of 45 cm³/rev at the same speed.

    **Step 1. The flow in cubic centimeters per minute.**

    \[
    Q = 30\ \frac{\text{L}}{\text{min}} \times \frac{1{,}000\ \text{cm}^3}{1\ \text{L}} = 30{,}000\ \frac{\text{cm}^3}{\text{min}}
    \]

    **Step 2. The displacement.** Rearrange \( Q = V_d \times N \):

    \[
    V_d = \frac{Q}{N} = \frac{30{,}000\ \text{cm}^3/\text{min}}{2{,}000\ \text{rev}/\text{min}} = 15\ \frac{\text{cm}^3}{\text{rev}}
    \]

    **Step 3. Percentage of full displacement.**

    \[
    \frac{15}{45} = 0.33 = 33\%
    \]

    **Step 4. The fixed pump.**

    \[
    Q = 45\ \frac{\text{cm}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 90\ \text{L/min}
    \]

    **What the answer means:** the variable pump runs at 33% of its full displacement and makes only the 30 L/min that the motor uses. A fixed pump of the same size gives 90 L/min. The other 60 L/min must return to the reservoir through a valve, and that takes power and makes heat.

**Assumptions:** these are theoretical flows, with no leakage inside the pump. The control of a real pump sets the swashplate angle automatically. The operator does not set a percentage.

## Check your understanding

??? question "Check your understanding 1: The path through a gear pump"
    A student draws the oil passing between the two gears, through the middle of a gear pump. What is wrong?

    **Answer:** the oil travels around the outside of each gear, between the teeth and the housing.

    **Why:** in the middle the teeth are in mesh. They fill the spaces, so no oil can pass. This mesh is the seal that keeps the high-pressure oil at the outlet from going back to the inlet.

??? question "Check your understanding 2: Zero angle"
    The swashplate of a piston pump is at an angle of zero and the engine runs. (a) What is the flow? (b) Is the pump damaged by this?

    **Answer:** (a) zero. (b) No. This is a normal condition for a variable pump.

    **Why:** with the plate square to the shaft, the pistons do not move in and out, so the chambers do not change size.

??? question "Check your understanding 3: Choose a pump"
    A wood splitter needs a low-cost pump. The machine works outdoors, and its oil is changed rarely. Which pump type fits best?

    **Answer:** a gear pump.

    **Why:** it costs the least and tolerates oil that is not perfectly clean. A splitter does not need variable flow or very high pressure.

## On the farm

**The answer to the practical question.** The older tractor has a fixed displacement pump, usually a gear pump, in an **open-center** system. The pump always gives its full flow. When no lever is moved, the flow passes through the centers of the valves to the reservoir at low pressure. The newer tractor has a variable displacement piston pump with a pressure-compensated or load-sensing control, in a **closed-center** system. When no lever is moved, the valves block the flow and the pump lowers its displacement to almost zero. Chapter 13 compares the two systems.

**The drive lever of a combine.** A combine or a self-propelled sprayer with a hydrostatic drive has a variable piston pump that supplies the wheel motors. The drive lever changes the swashplate angle. A larger angle gives more flow and a higher ground speed. At zero angle the machine stops. Tilting the plate the other way reverses the flow, and the machine moves backward. Chapter 7 covers hydraulic motors.

**More than one pump.** Many tractors have two or three pumps on one drive: for example, a piston pump for the remote valves and the hitch, and a small gear pump for steering or for the transmission.

## Common mistakes

- **Drawing the oil through the middle of a gear pump.** It travels around the outside. The meshed teeth seal the middle.
- **Thinking that a variable pump with no flow is broken.** At zero displacement it turns and gives no flow. This is normal.
- **Choosing a piston pump for a dirty, low-cost machine.** Piston pumps need clean oil and cost more.
- **Thinking that a pressure-compensated pump waits at low pressure.** At standby its pressure is high and its flow is almost zero.
- **Mixing up fixed and variable.** Gear pumps are fixed. Vane and piston pumps can be variable.

## Key points

- Gear, vane and piston pumps all move oil in chambers. They differ in how they make the chambers.
- In an external gear pump the oil travels around the outside of the gears. The meshed teeth seal the middle.
- In a vane pump the chambers lie between sliding vanes. The rotor is off center in the ring.
- In an axial piston pump the swashplate angle sets the stroke of the pistons, and so the displacement.
- Gear pumps are fixed. Vane and piston pumps can be variable.
- A pressure-compensated pump lowers its own flow when the system does not use it. This saves power and reduces heat.
- Gear pumps cost least and tolerate dirt best. Piston pumps reach the highest pressure and efficiency and need the cleanest oil.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which way does the oil travel through an external gear pump?**

- Between the two gears, through the middle
- Around the outside of the gears
- Through the shafts

The spaces between the teeth carry the oil around the outside. The mesh seals the middle.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. What sets the displacement of an axial piston pump?**

- The swashplate angle
- The number of ports
- The oil temperature

A larger angle gives a longer piston stroke.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. Which pump type tolerates oil that is not perfectly clean best?**

- Gear pump
- Vane pump
- Piston pump

A gear pump has few parts and larger clearances.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. The swashplate angle is zero and the shaft turns. What is the flow?**

- Full flow
- Half flow
- No flow

The pistons do not move in and out, so no oil is moved.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A pressure-compensated pump runs with no lever moved. What does it give?**

- Full flow at low pressure
- Almost no flow at high pressure
- Full flow at high pressure

It holds the pressure at its setting and gives only the flow that covers leakage.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Name the pump"
    Name the pump type for each description: (a) pistons slide on a tilted plate, (b) two toothed wheels turn in a housing, (c) flat blades slide in slots in a rotor.

    **Answer:** (a) axial piston pump, (b) external gear pump, (c) vane pump.

??? question "Practice 2: Fixed or variable?"
    Which of these pumps can have a variable displacement: external gear, vane, axial piston?

    **Answer:** the vane pump and the axial piston pump. The external gear pump has a fixed displacement.

??? question "Practice 3: Flow at a part setting"
    === "US customary"

        A variable pump has a full displacement of 2.8 in³/rev. Its control sets it to 60% of full, and the shaft turns at 1,800 rpm. What is the theoretical flow?

        **Answer:** \( V_d = 0.60 \times 2.8 = 1.68 \) in³/rev. \( Q = 1.68 \times 1{,}800 / 231 = 13.1 \) gpm.

    === "SI (metric)"

        A variable pump has a full displacement of 45 cm³/rev. Its control sets it to 60% of full, and the shaft turns at 1,800 rpm. What is the theoretical flow?

        **Answer:** \( V_d = 0.60 \times 45 = 27 \) cm³/rev. \( Q = 27 \times 1{,}800 / 1{,}000 = 48.6 \) L/min.

??? question "Practice 4: Where the seal is"
    In an external gear pump, what keeps the oil at the outlet from going straight back to the inlet?

    **Answer:** the meshed teeth in the middle of the pump, together with the close fit between the gears and the housing.

??? question "Practice 5: Standby"
    A tractor with a pressure-compensated pump runs with no lever moved. Describe (a) the pressure at the pump outlet and (b) the flow.

    **Answer:** (a) the pressure is high: it is at the setting of the pump control. (b) The flow is almost zero. The pump gives only enough oil to cover leakage.

??? question "Practice 6: Compare"
    Give one advantage and one disadvantage of a piston pump compared with a gear pump.

    **Answer:** advantages: higher pressure, higher efficiency, and the displacement can be variable. Disadvantages: higher cost, and it needs cleaner oil.

## Challenge problem

Choose a pump type for each machine and give three reasons for each choice: (a) a wood splitter with a small engine, built at low cost, and (b) a large tractor that supplies several remote valves, a hitch and the steering at the same time.

??? question "What a good answer includes"
    - (a) A gear pump: low cost, tolerant of oil that is not perfectly clean, simple, and the splitter needs no variable flow.
    - (b) A variable displacement piston pump with a pressure-compensated or load-sensing control.
    - Reasons for (b): it makes only the flow that is used, so it wastes less power and makes less heat; it works at high pressure; it can supply several actuators that need different flows.
    - A note that (b) needs clean oil and good filters.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
