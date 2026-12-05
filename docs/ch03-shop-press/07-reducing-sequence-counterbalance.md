# Lesson 3.7 Reducing, Sequence and Counterbalance Valves

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.7 of 11</p>

**A practical question.** A machine has one pump and three needs. A clamp must hold a part gently, with much less pressure than the rest of the system. A second cylinder must wait until the clamp is closed. And a heavy boom must come down smoothly, not fall. Each need is met by a pressure control valve. Which valve does which job?

## What you will be able to do

After this lesson, you will be able to:

- Explain what a pressure-reducing valve does, and how it differs from a relief valve.
- Explain how a sequence valve makes two cylinders move in order.
- Explain how a counterbalance valve holds and lowers a load that pulls along.
- Choose the setting of a counterbalance valve.
- Recognize the ISO symbols of these valves.

## Before you start

This lesson uses these ideas:

- The relief valve and its ISO symbol: normally closed, senses its inlet (Lesson 3.6).
- A load that pulls along, and meter-out control (Lesson 6.3).
- The pilot-operated check valve, which is open or closed (Lesson 6.7).
- \( F = p \times A \) (Lesson 2.1).

## One idea, four valves

All pressure control valves use the same idea: a pressure pushes against a spring. They differ in three things: which pressure they sense, if they are open or closed at rest, and where the oil goes after them.

<figure markdown>
![Four ISO symbols. Relief valve: normally closed, pilot line from the inlet, outlet to the reservoir. Pressure-reducing valve: normally open, pilot line from the outlet, with a drain line. Sequence valve: normally closed, pilot line from the inlet, outlet to a second actuator, with a drain line. Counterbalance valve: normally closed, pilot line from the inlet and a second pilot line from the other side of the actuator, with a check valve beside it.](assets/pressure-valve-symbols.svg)
<figcaption>Figure 3.7-1. ISO symbols of four pressure control valves. Simplified.</figcaption>
</figure>

<p class="table-caption">Table 3.7-1. Four pressure control valves.</p>

| Valve | At rest | Senses | What it does | Outlet goes to |
| --- | --- | --- | --- | --- |
| Relief | Closed | Its inlet | Limits the pressure of the system | The reservoir |
| Pressure-reducing | Open | Its outlet | Holds a lower pressure in one branch | The branch |
| Sequence | Closed | Its inlet | Opens a path to a second actuator when the pressure reaches its setting | The second actuator |
| Counterbalance | Closed | Its inlet, and a pilot line | Holds a load, and lets it down only under control | The control valve and the reservoir |

## The pressure-reducing valve

Some parts of a machine need less pressure than the rest: a clamp that must not crush, a brake or a clutch, or a pilot circuit.

A **pressure-reducing valve** is **normally open**. Oil passes through it into the branch. The valve senses the pressure at its **outlet**, in the branch. When that pressure reaches the setting, the valve closes far enough to hold it there.

- If the main pressure is below the setting, the valve is fully open and the branch has the main pressure.
- If the main pressure is above the setting, the branch stays at the setting.

A relief valve limits the pressure before it and sends oil to the reservoir. A reducing valve limits the pressure after it and sends oil to work. The difference between the main pressure and the branch pressure is lost as heat in the valve, but only for the small flow that the branch uses.

## The sequence valve

Two cylinders on one control valve move in the order of their loads: the one that needs less pressure moves first. If the order matters, that is not safe enough. A **sequence valve** makes the order certain.

The first cylinder is connected directly. The second cylinder is behind the sequence valve, which is normally closed and senses its inlet.

1. The first cylinder moves at the pressure that its load needs. This is below the setting, so the valve stays closed.
2. The first cylinder reaches its end, or its clamp closes. The pressure rises.
3. At the setting, the sequence valve opens. Oil flows to the second cylinder.
4. The first cylinder stays under at least the setting pressure while the second one works.

The setting must be above the pressure that the first cylinder needs to move, or the valve opens too early and both cylinders move together.

The spring side of a sequence valve has a **drain line** to the reservoir. Its outlet is under pressure, so leakage oil cannot leave through the outlet as it does in a relief valve.

## The counterbalance valve

A load that pulls along must be held back (Lesson 6.3). A pilot-operated check valve holds such a load, but it is either open or closed, so the load comes down in jerks. A **counterbalance valve** holds the load and also controls it on the way down.

The valve is in the line under the load. It is normally closed, and it has a check valve beside it.

- **Raise:** oil passes freely through the check valve to the cylinder.
- **Hold:** the valve is closed. The load is held, as long as the setting is above the pressure that the load makes.
- **Lower:** the control valve sends oil to the other side of the piston. A pilot line takes that pressure to the counterbalance valve and helps to open it. The oil under the piston leaves through the valve against a resistance. If the load starts to run ahead, the pilot pressure falls and the valve closes a little. The load comes down only as fast as the pump supplies oil.

**The setting.** The pressure that the load makes under the piston is \( p_\text{load} = F / A \). Set the valve above it. A common rule is

\[
p_\text{setting} = 1.3 \times p_\text{load}
\]

for the heaviest load. With a lower setting, the load pushes the valve open and comes down by itself.

!!! warning "A counterbalance valve is a safety part"
    Like a load-holding check valve, a counterbalance valve is mounted on the cylinder or the motor. Do not turn its setting down to make a load come down faster, and do not remove it. The line between the valve and the cylinder holds the full pressure of the load: lower the load to the ground before you open it.

## See it work

Choose a valve, change its setting and operate the circuit. Predict first, then try each step.

<iframe class="interactive" src="interactive/pressure-valves.html" title="Three more pressure valves: buttons for a reducing, sequence or counterbalance valve, a slider for the valve setting, controls to operate each circuit, a cross section of the valve in its circuit, and tiles that state the pressures and what the valve does"></iframe>

[Open the animation in a new tab](interactive/pressure-valves.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With **Reducing**, change the pressure in the main system. Read the branch pressure and the clamp force.
3. Lower the main pressure below the valve setting. Read the branch pressure again.
4. Choose **Sequence** and select **Start**. Watch the order of the two cylinders and the pump pressure.
5. Select **Reset**, lower the setting below the pressure that the first cylinder needs, and select **Start** again.
6. Choose **Counterbalance**. With the setting above the load pressure, select **Lower**.
7. Select **Hold**, then lower the setting below the load pressure.

The table and the tiles state the same results as text.

!!! example "Full simulation"
    The [pressure control valves site](https://alibulentkoc.github.io/hydraulic-pressure-valves/){target="_blank" rel="noopener"} has moving cross sections of the pressure-reducing, sequence, counterbalance and unloading valves. Each valve has a pressure slider, gauges, a pressure trace, the farm applications of Table 3.7-2, a calculator and a quiz.

## Worked example: two settings

=== "US customary"

    **Part 1: a counterbalance valve.** A boom cylinder with a bore of 3 in holds a load of 6,000 lb on its cap end.

    **Step 1. Pressure from the load.** The area is \( \pi \times (3\ \text{in})^2 / 4 = 7.07 \) in².

    \[
    p_\text{load} = \frac{F}{A} = \frac{6{,}000\ \text{lb}}{7.07\ \text{in}^2} = 849\ \text{psi}
    \]

    **Step 2. Setting.**

    \[
    p_\text{setting} = 1.3 \times 849\ \text{psi} = 1{,}100\ \text{psi}
    \]

    **Part 2: a reducing valve.** A clamp cylinder with a bore of 2 in must not push harder than about 2,500 lb. The main system works at 2,000 psi.

    **Step 3. Force without the valve.** The area is \( \pi \times (2\ \text{in})^2 / 4 = 3.14 \) in².

    \[
    F = p \times A = 2{,}000\ \frac{\text{lb}}{\text{in}^2} \times 3.14\ \text{in}^2 = 6{,}280\ \text{lb}
    \]

    **Step 4. Setting of the reducing valve.**

    \[
    p = \frac{F}{A} = \frac{2{,}500\ \text{lb}}{3.14\ \text{in}^2} = 796\ \text{psi}
    \]

    **What the answer means:** set the counterbalance valve at about 1,100 psi, so that the load cannot open it. Set the reducing valve at about 800 psi: the clamp then pushes with 2,500 lb while the rest of the system works at 2,000 psi.

=== "SI (metric)"

    **Part 1: a counterbalance valve.** A boom cylinder with a bore of 80 mm holds a load of 27 kN on its cap end.

    **Step 1. Pressure from the load.** The area is \( \pi \times (80\ \text{mm})^2 / 4 = 5{,}027 \) mm².

    \[
    p_\text{load} = \frac{F}{A} = \frac{27{,}000\ \text{N}}{5{,}027\ \text{mm}^2} = 5.37\ \text{MPa}
    \]

    **Step 2. Setting.**

    \[
    p_\text{setting} = 1.3 \times 5.37\ \text{MPa} = 7.0\ \text{MPa}
    \]

    **Part 2: a reducing valve.** A clamp cylinder with a bore of 50 mm must not push harder than about 11 kN. The main system works at 14 MPa.

    **Step 3. Force without the valve.** The area is \( \pi \times (50\ \text{mm})^2 / 4 = 1{,}963 \) mm².

    \[
    F = p \times A = 14\ \frac{\text{N}}{\text{mm}^2} \times 1{,}963\ \text{mm}^2 = 27{,}500\ \text{N} = 27.5\ \text{kN}
    \]

    **Step 4. Setting of the reducing valve.**

    \[
    p = \frac{F}{A} = \frac{11{,}000\ \text{N}}{1{,}963\ \text{mm}^2} = 5.6\ \text{MPa}
    \]

    **What the answer means:** set the counterbalance valve at about 7 MPa, so that the load cannot open it. Set the reducing valve at about 5.6 MPa: the clamp then pushes with 11 kN while the rest of the system works at 14 MPa.

**Assumptions:** friction is ignored, and the rod side of the boom cylinder is at zero pressure when it holds. The factor of 1.3 is a common rule. Use the valve manufacturer's instructions for a real machine.

## Check your understanding

??? question "Check your understanding 1: Relief valve or reducing valve?"
    Which valve is open at rest, and which pressure does it sense?

    **Answer:** the pressure-reducing valve. It senses the pressure at its outlet.

    **Why:** it must let oil into the branch until the branch reaches the setting. A relief valve is closed at rest and senses its inlet.

??? question "Check your understanding 2: Both cylinders move together"
    In a sequence circuit, the second cylinder starts to move at the same time as the first. Name the most likely cause.

    **Answer:** the setting of the sequence valve is not above the pressure that the first cylinder needs to move.

    **Why:** the valve opens as soon as its inlet reaches the setting. If the first cylinder needs that pressure only to move, the valve is open from the start.

??? question "Check your understanding 3: A boom that drifts down"
    After a heavier attachment is fitted, a boom with a counterbalance valve drifts down slowly in Hold. What should be checked first?

    **Answer:** the pressure that the new load makes, against the setting of the valve.

    **Why:** the valve holds only if its setting is above the load pressure. A heavier load can be above the old setting.

    **A common wrong answer** is "turn the setting up until it holds." The setting must come from a calculation or the manufacturer's data, and the heavier load may be beyond what the machine is rated for.

## On the farm

**The answer to the practical question.** The gentle clamp gets a pressure-reducing valve. The cylinder that must wait gets a sequence valve. The heavy boom gets a counterbalance valve.

**Where you find them.** A bale wrapper or a bale grab uses a reducing valve so that the clamp does not crush the bale. Many tractors use reducing valves to supply clutches, brakes and pilot controls from the main pump. A front-end loader with a grapple can use a sequence valve so that the grapple closes before the bucket rolls back. Telehandlers and cranes have counterbalance valves on their boom cylinders.

**Unloading valves.** One more valve of this family is the unloading valve. It senses a pressure somewhere else in the circuit and, when that pressure is reached, sends the full pump flow to the reservoir at low pressure. Systems with an accumulator and two-pump wood splitters use it. Chapter 13 shows such a circuit.

### A complete machine: the bale squeeze

A bale squeeze on a loader grips a round bale between two arms and then lifts it. One lever position does both, in the right order, because a sequence valve is in the line to the lift cylinders. The drawing shows the machine from the front and its circuit with ISO symbols. Both move together.

<iframe class="interactive" src="interactive/bale-squeeze.html" title="Bale squeeze: a lever with Grip and lift, Hold, and Lower and release, sliders for the setting of the sequence valve and the weight of the bale, a front view of the squeeze arms and the bale, the circuit with a pump, relief valve, directional control valve, clamp cylinder, sequence valve with check valve and lift cylinders, and tiles that state the pressure, the clamp force and what happens to the bale"></iframe>

[Open the bale squeeze in a new tab](interactive/bale-squeeze.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question.
2. Select **Grip and lift**. In the circuit, follow the oil to the clamp cylinder first. Find the moment at which the sequence valve opens.
3. Select **Lower and release**. Find the path of the oil from the lift cylinders around the sequence valve.
4. Select **Reset**. Lower the setting of the sequence valve until the bale slips. Compare the clamp force with the force that is needed.
5. Choose a heavier bale. Find the lowest setting that still holds it.
6. Leave the lever at **Grip and lift** when the carriage is at the top. Read what the relief valve does.

### Pressure control valves on farm machines

These are real uses of the three valves on agricultural and forestry machines.

<p class="table-caption">Table 3.7-2. Pressure control valves on farm machines. Typical values. Use the service manual for a real machine.</p>

| Valve | Machine | What it does | Typical value |
| --- | --- | --- | --- |
| Reducing | Tractors: supply of the transmission, the PTO clutch and the brakes | Clutch packs and brake pistons need a moderate, steady pressure. The valve takes oil from the main system and holds it at that level, whatever the implements do. | Often 200 to 300 psi (1.4 to 2 MPa) |
| Reducing | Planters: hydraulic downforce of the row units | Sets the pressure in the downforce cylinders of every row. The tractor system works at full pressure. | Force on a row = pressure × piston area |
| Reducing | Loaders and combines: pilot supply for joysticks | Joysticks and pilot-operated valves need a low, clean pilot pressure from the main pump. | About 300 to 500 psi (2 to 3.5 MPa) |
| Sequence | Folding planters and cultivators: lift, then fold | The lift cylinders move first. When they reach their end, the valve opens to the wing-fold cylinders. The wings do not fold with the openers in the ground. | About 100 to 200 psi (0.7 to 1.4 MPa) above the lift pressure |
| Sequence | Bale handlers: clamp, then lift | The arms grip the bale first. When the clamp pressure is reached, the lift circuit starts, so the bale is not dropped. | The setting fixes the smallest clamp force |
| Sequence | Grapple saws: grip the log, then cut | The grapple closes and builds pressure before the saw feeds. The log does not roll during the cut. | Set below the relief valve of the circuit |
| Counterbalance | Telehandlers: boom lift and telescope | Holds the boom when the joystick is released, and lowers a heavy bale or pallet smoothly. If a hose bursts, the load stays up. | About 1.3 × the highest load pressure |
| Counterbalance | Timber cranes and loader cranes | Each function lowers a load that pulls along. The valve lets the oil out under control, so the boom cannot run away. | Pilot ratio: commonly 3:1 to 8:1 |
| Counterbalance | Hydraulic winches and other motor drives | Stops the load from driving the motor faster than the pump supplies oil. | Set above the highest holding pressure |

## Common mistakes

- **Using a relief valve where a reducing valve is needed.** A relief valve limits the pressure of the whole system. A reducing valve limits the pressure of one branch only.
- **Forgetting the drain line.** Reducing and sequence valves have pressure at their outlet. The spring chamber needs its own drain line to the reservoir, or the setting is wrong.
- **Setting a sequence valve below the pressure of the first actuator.** The valve then opens at once, and both actuators move together.
- **Setting a counterbalance valve below the load pressure.** The load pushes the valve open and comes down with no command. Set it at about 1.3 times the load pressure.
- **Mounting a counterbalance valve far from the actuator.** A hose between the valve and the actuator can burst, and the load then falls. Mount the valve on the actuator.

## Key points

- Pressure control valves balance a pressure against a spring. They differ in what they sense, in their rest position, and in where their outlet goes.
- A relief valve is normally closed, senses its inlet and limits the system pressure.
- A pressure-reducing valve is normally open, senses its outlet and holds a lower pressure in a branch.
- A sequence valve is normally closed. It opens a path to a second actuator when the pressure reaches its setting, so two actuators move in a fixed order.
- A counterbalance valve holds a load that pulls along and lets it down under control. Set it at about 1.3 times the pressure that the load makes.
- Counterbalance valves are safety parts. They are mounted on the actuator.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which pressure control valve is normally open?**

- Relief valve
- Pressure-reducing valve
- Sequence valve
- Counterbalance valve

The reducing valve is open at rest. It closes as the pressure at its outlet reaches the setting.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**2. What does a pressure-reducing valve sense?**

- Its inlet pressure
- Its outlet pressure
- The pump flow
- The load on the cylinder

Its pilot line comes from the outlet, so it holds the pressure in the branch after it.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. In a sequence circuit, when does the second cylinder start?**

- At the same time as the first
- When the pressure reaches the setting of the sequence valve
- When the pump stops
- When the relief valve opens

The first cylinder reaches its end, the pressure rises, and the sequence valve opens.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. A load makes 1,000 psi (7 MPa) under a piston. What is a common setting for the counterbalance valve?**

- 500 psi (3.5 MPa)
- 1,000 psi (7 MPa)
- 1,300 psi (9 MPa)
- 3,000 psi (21 MPa)

About 1.3 times the load pressure. Lower lets the load fall. Much higher wastes power when the load is lowered.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Why does a counterbalance valve have a check valve beside it?**

- To filter the oil
- To let oil pass freely when the load is raised
- To limit the pump pressure
- To drain the spring chamber

The check valve gives free flow to the actuator. The counterbalance valve controls only the flow that comes back.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Name the valve"
    Name the valve for each job: (a) limit the pressure of the whole system, (b) give one branch a lower pressure, (c) make cylinder B wait for cylinder A, (d) keep a heavy load from running ahead when it is lowered.

    **Answer:** (a) relief valve, (b) pressure-reducing valve, (c) sequence valve, (d) counterbalance valve.

??? question "Practice 2: Branch pressure"
    A reducing valve is set at 600 psi (4 MPa). What is the branch pressure when the main system is at (a) 1,800 psi (12 MPa) and (b) 400 psi (2.8 MPa)?

    **Answer:** (a) 600 psi (4 MPa): the valve holds the setting. (b) 400 psi (2.8 MPa): the valve is fully open, and the branch follows the main pressure.

??? question "Practice 3: Counterbalance setting"
    === "US customary"

        A cylinder with a bore of 4 in holds 10,000 lb on its cap end. What setting does the 1.3 rule give?

        **Answer:** \( A = 12.57 \) in². \( p_\text{load} = 10{,}000 / 12.57 = 796 \) psi. \( 1.3 \times 796 = 1{,}035 \) psi.

    === "SI (metric)"

        A cylinder with a bore of 100 mm holds 45 kN on its cap end. What setting does the 1.3 rule give?

        **Answer:** \( A = 7{,}854 \) mm². \( p_\text{load} = 45{,}000 / 7{,}854 = 5.73 \) MPa. \( 1.3 \times 5.73 = 7.4 \) MPa.

??? question "Practice 4: Sequence setting"
    In a clamp-and-drill circuit, the clamp cylinder needs 400 psi (2.8 MPa) to move, and it must clamp with at least 1,000 psi (7 MPa) before the drill cylinder moves. Which setting of the sequence valve fits: 300 psi (2 MPa), 1,000 psi (7 MPa) or 3,500 psi (24 MPa), if the relief valve is set at 2,500 psi (17.5 MPa)?

    **Answer:** 1,000 psi (7 MPa). The lowest value opens the valve before the clamp has closed. The highest value is above the relief valve setting, so the valve would never open.

??? question "Practice 5: Drain line"
    Why does a sequence valve need a separate drain line, when a relief valve does not?

    **Answer:** the outlet of a relief valve goes to the reservoir, so leakage from the spring side can leave through the outlet. The outlet of a sequence valve is under pressure, so the spring side needs its own line to the reservoir.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** a pressure-reducing valve gives the clamp a lower pressure than the rest of the system. A sequence valve keeps the second cylinder closed off until the pressure shows that the clamp has closed. A counterbalance valve under the boom holds it and lets it down only as fast as the pump supplies oil.

## Challenge problem

A sprayer boom section is lifted by a cylinder. The section pulls the cylinder down by its weight. The machine also has a small clamp that must not get more than 800 psi (5.5 MPa), and the system works at 2,500 psi (17.5 MPa). Choose a pressure control valve for each job and say where you would put it. State the setting rule for each.

??? question "What a good answer includes"
    - Boom cylinder: a counterbalance valve with a check valve, mounted on the cylinder, on the side that holds the load.
    - Its setting: about 1.3 times the pressure that the load makes.
    - Clamp: a pressure-reducing valve in the branch to the clamp, set at the clamp limit, with a drain line.
    - The main relief valve stays at the system setting. The other valves do not replace it.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
