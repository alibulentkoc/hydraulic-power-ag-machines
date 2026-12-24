# Lesson 8.3 Pressure Reducing, Sequence, Counterbalance and Unloading Valves

<p class="lesson-path">Chapter 8. The Clamp and the Grinder: Pressure Control Valves | Lesson 8.3 of 3</p>

The grinding fixture of Lesson 8.1 now holds thick blades, and the shop has three new complaints. A thin aluminum cover is deformed in the clamp, because the clamp force increases to its largest value at the end of each cycle. A new, heavier grinding head does not lower at the speed of the feed: it runs ahead under its own weight and strikes the part. And the engine of the power unit is at its limit when the fixture and the press work one after the other.

The question for this lesson: which valve limits the pressure in one branch, which valve holds back a load that runs ahead, and which valve takes the load off a pump, and how does each one differ from the relief valve?

After this lesson, you will be able to:

- Explain how a pressure reducing valve works, and how it differs from a relief valve.
- Explain the construction of a sequence valve, and the function of its drain line.
- Explain how a counterbalance valve holds a load and controls its descent.
- Calculate the setting of a pressure reducing valve and of a counterbalance valve.
- Explain how an unloading valve takes the load off a pump, in a circuit with a two-stage pump.
- Identify the symbols of these valves.

The lesson builds on earlier lessons: the relief valve, its symbol and its balance of forces (Lesson 8.2); the sequence valve in the circuit of the fixture (Lesson 8.1); the check valve (Lesson 3.3); the force of a cylinder, \( F = p \times A \) (Lesson 3.1); the two-stage pump of the log splitter (Lesson 5.1); and the hydraulic power, \( P = p \times Q \) (Lesson 5.4).

## Operate three valves

The animation shows each valve as a section view in a small circuit. The ISO symbol of the selected valve is at the left.

<iframe class="interactive" src="interactive/pressure-valves.html" title="Pressure reducing, sequence and counterbalance valves: buttons that select the valve, a slider for the valve setting, controls that operate each circuit, the ISO symbol of the selected valve, a section view of the valve in its circuit, and tiles that state the pressures and the condition of the valve"></iframe>

[Open the animation in a new tab](interactive/pressure-valves.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With **Reducing** selected, change the pressure in the main system. Read the pressure in the branch and the clamp force.
3. Decrease the pressure in the main system below the valve setting. Read the pressure in the branch again.
4. Select **Sequence**, and select **Start**. Observe the spool, the order of the two cylinders and the pump pressure.
5. Select **Counterbalance**. With the setting above the load pressure, select **Lower**. Find the pilot line, and state where its pressure comes from.
6. Select **Hold**. Decrease the setting below the load pressure, and observe the load.
7. For each valve, compare the ISO symbol with the section view: find the spring, the pilot line and the drain line in both.

## One principle, five valves

In every pressure control valve, a pressure acts against a spring. The valves differ in three properties: the pressure that they sense, their normal condition (normally closed or normally open), and the place to which their outlet leads.

<figure markdown>
![Four symbols. Relief valve: normally closed, pilot line from the inlet, outlet to the reservoir. Pressure reducing valve: normally open, pilot line from the outlet, with a drain line. Sequence valve: normally closed, pilot line from the inlet, outlet to a second actuator, with a drain line. Counterbalance valve: normally closed, pilot line from the inlet and a second pilot line from the other side of the actuator, with a check valve beside it.](assets/pressure-valve-symbols.svg)
<figcaption>Figure 8.3-1. Symbols of four pressure control valves. Simplified.</figcaption>
</figure>

<p class="table-caption">Table 8.3-1. The properties of the pressure control valves.</p>

| Valve | Normal condition | Pressure that it senses | Outlet leads to | Drain line |
| --- | --- | --- | --- | --- |
| Relief valve | Closed | Its inlet | The reservoir | Not required |
| Pressure reducing valve | Open | Its outlet | A branch of the circuit | Required |
| Sequence valve | Closed | Its inlet | A second actuator | Required |
| Counterbalance valve | Closed | Its inlet, and a pilot line from the other side of the actuator | The DCV and the reservoir | According to the type |
| Unloading valve | Closed | Another line, through a remote pilot line | The reservoir | Not required |

The last column has one rule behind it. The chamber of the spring collects the oil that leaks past the spool. In a relief valve, this chamber is connected to the outlet inside the valve, because the outlet is at the pressure of the reservoir. When the outlet of a valve is under pressure, this connection is not possible: the pressure of the outlet would act on the spool together with the spring and change the setting. The spring chamber then has its own **drain line** to the reservoir. You saw it in the section views of the pressure reducing valve and the sequence valve.

## The pressure reducing valve

Some branches of a circuit require a lower pressure than the rest: a clamp that must not deform a part, a brake or a clutch, or a pilot circuit.

A **pressure reducing valve** is normally open. The oil passes through it into the branch. A pilot passage transmits the pressure at the outlet, in the branch, to the end of the spool, against the spring. When the pressure in the branch reaches the setting, the spool moves and narrows the passage, until the pressure in the branch stays at the setting.

- If the pressure of the main system is below the setting, the valve is completely open, and the branch has the pressure of the main system. You saw this in step 3.
- If the pressure of the main system is above the setting, the pressure in the branch stays at the setting.

A relief valve limits the pressure before itself and returns oil to the reservoir. A pressure reducing valve limits the pressure after itself, and its oil does work in the branch. The pressure difference across the valve is converted into heat, but only for the flow rate that the branch uses. A clamp cylinder that holds a part uses almost no flow rate, so the loss is small.

On the fixture, a pressure reducing valve in the line to the clamp cylinder solves the first complaint. The feed and the press continue to work at the pressure of the system, and the clamp force has an upper limit.

## The sequence valve, seen inside

Lesson 8.1 used the sequence valve in a circuit. Its construction resembles a relief valve: a spool or a poppet is held closed by a spring, and the pressure at the inlet acts against the spring through a pilot passage. Two details are different.

- The outlet leads to the second actuator and is under pressure while that actuator works. The spring chamber therefore has a drain line to the reservoir.
- A check valve in parallel permits the return flow. Many sequence valves contain this check valve in the same housing.

The rules for the setting are those of Lesson 8.1: above the pressure that moves the first actuator, sufficient for the required force of the first actuator, and clearly below the relief valve setting.

## The counterbalance valve

The heavier grinding head introduces a new kind of load. Until now, every load in this book acted against the motion of its cylinder, and the pump had to push. The weight of the grinding head acts in the direction of the motion when the head lowers. Such a load is an **overrunning load**. If nothing holds it back, it moves faster than the pump supplies oil. The pressure at the side of the cylinder that the pump supplies falls below atmospheric pressure, the oil there cavitates, and the motion is not controlled. A raised loader, a boom and a winch that lowers a load are further examples.

A **counterbalance valve** is installed in the line through which the oil leaves the cylinder when the load descends. It is normally closed, and it has a check valve in parallel. It works in three conditions.

- Raise: the oil passes through the check valve to the cylinder without restriction.
- Hold: the valve is closed and the check valve is closed, so the oil under the load is trapped. The valve holds the load as long as its setting is above the pressure that the load produces.
- Lower: the DCV supplies oil to the other side of the piston. A pilot line transmits the pressure of this side to the counterbalance valve, where it acts on a large area and helps to open the valve. The oil under the load leaves through the valve against a resistance. If the load starts to run ahead of the pump, the pressure at the supply side falls, the pilot pressure falls with it, and the valve closes further. The load descends only as fast as the pump supplies oil.

The valve therefore senses two pressures: the pressure of the load at its inlet, and the pilot pressure from the other side of the actuator. The first determines whether the load is held. The second opens the valve at a low pump pressure, so that the pump does not have to work against the full setting.

The pressure that the load produces is the force of the load divided by the area on which the trapped oil acts:

\[
p_\text{load} = \frac{F_\text{load}}{A}
\]

The setting is above this pressure for the largest load. A common guide is

\[
p_\text{setting} \approx 1.3 \times p_\text{load}
\]

With a lower setting, the load opens the valve and descends without a command. You saw this in step 6.

!!! warning "Safety: a counterbalance valve holds a load over persons"
    A counterbalance valve is mounted directly on the cylinder or the motor, so that a burst hose cannot release the load. Do not decrease its setting to make a load descend faster, and do not remove it. The line between the valve and the cylinder contains oil at the pressure of the load, also when the engine is stopped: lower the load to the ground or support it mechanically before this line is opened.

## The unloading valve

Lesson 8.2 described one way to take the load off a pump: the vent port of a pilot-operated relief valve. An **unloading valve** does this with a signal from another place in the circuit. It is normally closed. Its pilot line is not connected to its own inlet. It is a **remote pilot line** from another line. When the pressure in that line reaches the setting, the valve opens completely and returns the flow rate of its pump to the reservoir at a very low pressure. The pump continues to run, but it requires almost no power.

The two-stage pump of the log splitter contains an unloading valve. Lesson 5.1 called it "a valve inside the pump housing". Figure 8.3-2 shows the circuit.

<figure markdown>
![A circuit diagram. An engine drives a large pump and a small pump on one shaft. The outlet of the small pump leads directly to the pressure line. The outlet of the large pump leads through a check valve to the same pressure line. Before the check valve, a branch leads from the large pump through an unloading valve to the reservoir. A dashed pilot line connects the unloading valve with the pressure line after the check valve. A relief valve protects the pressure line.](assets/unloading-circuit.svg)
<figcaption>Figure 8.3-2. A two-stage pump with an unloading valve. Simplified.</figcaption>
</figure>

- At low pressure, the unloading valve is closed. The flow rate of the large pump passes the check valve and joins the flow rate of the small pump. The wedge moves fast.
- When the wedge meets the log, the pressure in the pressure line increases. At the setting of the unloading valve, for example 650 psi (4.5 MPa), the pilot pressure opens the valve. The large pump now delivers its flow rate to the reservoir at low pressure.
- The check valve closes, because the pressure after it is higher than the pressure before it. It keeps the oil of the small pump in the pressure line. The small pump alone works against the high pressure, up to the relief valve setting.

The unloading valve differs from a relief valve in its pilot line and in its pressure. A relief valve that is open holds its inlet at the setting, and the full hydraulic power is converted into heat. An unloading valve that is open holds its inlet at almost zero, because the pressure that opens it comes from another line. Almost no power is lost.

The same valve is used in circuits with an accumulator, where it unloads the pump when the accumulator is full. Chapter 14 treats accumulators. For the shop, a two-stage pump with an unloading valve answers the third complaint: the engine supplies a high flow rate or a high pressure, but not both at the same time.

## Pressure control valves on machines

<p class="table-caption">Table 8.3-2. Uses of the valves of this lesson. Examples.</p>

| Valve | Machine | Function |
| --- | --- | --- |
| Pressure reducing valve | Bale wrapper, bale clamp | Limits the clamp force, so that the bale or its film is not damaged |
| Pressure reducing valve | Tractor | Supplies clutches, brakes and pilot controls with a low pressure from the main pump |
| Sequence valve | Loader with a grapple | Closes the grapple before the bucket rolls back |
| Sequence valve | Bale squeeze | Clamps the bale before the lift starts |
| Counterbalance valve | Telehandler, crane, aerial work platform | Holds the boom and controls its descent |
| Counterbalance valve | Winch or wheel drive on a slope | Prevents the hydraulic motor from running ahead of the pump |
| Unloading valve | Log splitter with a two-stage pump | Unloads the large pump at high pressure |

### The bale squeeze

A bale squeeze on a loader clamps a round bale between two arms and then lifts it. One lever position does both in the correct order, because a sequence valve is in the line to the lift cylinders. The circuit is the circuit of the grinding fixture, on a machine of a different size. The drawing shows the machine from the front and its circuit, and both move together.

<iframe class="interactive" src="interactive/bale-squeeze.html" title="Bale squeeze: a lever with Grip and lift, Hold, and Lower and release, sliders for the setting of the sequence valve and the weight of the bale, a front view of the squeeze arms and the bale, the circuit with a pump, a relief valve, a directional control valve, a clamp cylinder, a sequence valve with a check valve and the lift cylinders, and tiles that state the pressure, the clamp force and the condition of the bale"></iframe>

[Open the bale squeeze in a new tab](interactive/bale-squeeze.html){target="_blank" rel="noopener"}

1. Select **Grip and lift**. In the circuit, follow the oil to the clamp cylinder first, and find the moment at which the sequence valve opens.
2. Increase the weight of the bale to its largest value, and repeat. Find the smallest setting that holds this bale.
3. Compare the circuit with the circuit of the grinding fixture in Lesson 8.1. Name the component of the fixture that corresponds to the lift cylinders.

The caution of Lesson 8.1 applies here as well: the sequence valve responds to pressure. It does not confirm that the arms hold a bale.

The [pressure control valves site](https://alibulentkoc.github.io/hydraulic-pressure-valves/){target="_blank" rel="noopener"} has moving section views of the pressure reducing, sequence, counterbalance and unloading valves, each with a pressure slider and gauges.

## Worked example: three settings on the fixture

=== "US customary"

    Part 1, the pressure reducing valve. The clamp cylinder has a bore of 1.5 in. The thin cover is deformed above a clamp force of 1,500 lb. The relief valve setting is 2,500 psi.

    Step 1: Clamp force without the valve. The area of the piston is \( \pi \times (1.5\ \text{in})^2 / 4 = 1.77 \) in².

    \[
    F = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 1.77\ \text{in}^2 = 4{,}420\ \text{lb}
    \]

    Step 2: Largest setting of the pressure reducing valve.

    \[
    p = \frac{F}{A} = \frac{1{,}500\ \text{lb}}{1.77\ \text{in}^2} = 850\ \text{psi}
    \]

    A setting of 800 psi limits the clamp force to \( 800 \times 1.77 = 1{,}420 \) lb. The sequence valve of Lesson 8.1 must then be set below 800 psi, or the pressure at the clamp cylinder never reaches its setting.

    Part 2, the counterbalance valve. The feed cylinder has a bore of 2 in and a rod diameter of 1 in. The grinding head weighs 900 lb and hangs on the rod, so the oil in the rod end carries it.

    Step 3: Area around the rod.

    \[
    A = \frac{\pi \times (2\ \text{in})^2}{4} - \frac{\pi \times (1\ \text{in})^2}{4} = 3.14 - 0.79 = 2.36\ \text{in}^2
    \]

    Step 4: Pressure that the load produces, and the setting.

    \[
    p_\text{load} = \frac{900\ \text{lb}}{2.36\ \text{in}^2} = 381\ \text{psi} \qquad p_\text{setting} \approx 1.3 \times 381 = 500\ \text{psi}
    \]

    Part 3, the unloading valve. A two-stage pump delivers 8 gpm from its large pump and 3 gpm from its small pump. The unloading valve is set at 650 psi, and the relief valve setting is 2,500 psi.

    Step 5: Hydraulic power directly before the unloading valve opens. Both pumps deliver \( 11 \times 231 / 60 = 42.4 \) in³/s at 650 psi.

    \[
    P = 650 \times 42.4 = 27{,}560\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{27{,}560}{6{,}600} = 4.2\ \text{hp}
    \]

    Step 6: Hydraulic power at the relief valve setting. Only the small pump works against the pressure: \( 3 \times 231 / 60 = 11.6 \) in³/s.

    \[
    P = 2{,}500 \times 11.6 = 29{,}000\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{29{,}000}{6{,}600} = 4.4\ \text{hp}
    \]

    Without the unloading valve, 11 gpm at 2,500 psi would require \( 2{,}500 \times 42.4 / 6{,}600 = 16.0 \) hp.

=== "SI (metric)"

    Part 1, the pressure reducing valve. The clamp cylinder has a bore of 40 mm. The thin cover is deformed above a clamp force of 6.7 kN. The relief valve setting is 17.5 MPa.

    Step 1: Clamp force without the valve. The area of the piston is \( \pi \times (40\ \text{mm})^2 / 4 = 1{,}257 \) mm².

    \[
    F = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 1{,}257\ \text{mm}^2 = 22{,}000\ \text{N} = 22\ \text{kN}
    \]

    Step 2: Largest setting of the pressure reducing valve.

    \[
    p = \frac{F}{A} = \frac{6{,}700\ \text{N}}{1{,}257\ \text{mm}^2} = 5.3\ \text{MPa}
    \]

    A setting of 5 MPa limits the clamp force to \( 5 \times 1{,}257 = 6{,}290 \) N, which is 6.3 kN. The sequence valve of Lesson 8.1 must then be set below 5 MPa, or the pressure at the clamp cylinder never reaches its setting.

    Part 2, the counterbalance valve. The feed cylinder has a bore of 50 mm and a rod diameter of 25 mm. The grinding head has a weight of 4 kN and hangs on the rod, so the oil in the rod end carries it.

    Step 3: Area around the rod.

    \[
    A = \frac{\pi \times (50\ \text{mm})^2}{4} - \frac{\pi \times (25\ \text{mm})^2}{4} = 1{,}963 - 491 = 1{,}473\ \text{mm}^2
    \]

    Step 4: Pressure that the load produces, and the setting.

    \[
    p_\text{load} = \frac{4{,}000\ \text{N}}{1{,}473\ \text{mm}^2} = 2.7\ \text{MPa} \qquad p_\text{setting} \approx 1.3 \times 2.7 = 3.5\ \text{MPa}
    \]

    Part 3, the unloading valve. A two-stage pump delivers 28 L/min from its large pump and 12 L/min from its small pump. The unloading valve is set at 4.5 MPa, and the relief valve setting is 17.5 MPa.

    Step 5: Hydraulic power directly before the unloading valve opens. Both pumps deliver \( 40 / 60{,}000 = 0.000667 \) m³/s at 4.5 MPa.

    \[
    P = 4{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 3{,}000\ \text{W} = 3.0\ \text{kW}
    \]

    Step 6: Hydraulic power at the relief valve setting. Only the small pump works against the pressure: \( 12 / 60{,}000 = 0.0002 \) m³/s.

    \[
    P = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.0002\ \frac{\text{m}^3}{\text{s}} = 3{,}500\ \text{W} = 3.5\ \text{kW}
    \]

    Without the unloading valve, 40 L/min at 17.5 MPa would require \( 17{,}500{,}000 \times 0.000667 = 11{,}700 \) W, which is 11.7 kW.

The example neglects friction and the losses in the valves. The factor of 1.3 is a common guide, and the pump values are those of the example in Lesson 5.1. For a real machine, the data of the valve manufacturer apply.

## Back to the fixture

The question was which valve limits the pressure in one branch, which valve holds back a load that runs ahead, which valve takes the load off a pump, and how each differs from the relief valve.

A pressure reducing valve in the line to the clamp cylinder limits the clamp force on the thin cover. It is normally open and senses its outlet, where the relief valve is closed and senses its inlet. A counterbalance valve at the rod end of the feed cylinder carries the heavy grinding head. It holds the head when the DCV is in its center position, and it lets the head descend only as fast as the pump supplies oil, because a pilot line from the other side of the cylinder controls it. An unloading valve in a two-stage pump returns the flow rate of the large pump to the reservoir at low pressure when the pressure line reaches its setting. Its pilot line comes from another line, so its own inlet falls to almost zero, where a relief valve would hold its inlet at the setting.

All five valves compare a pressure with a spring. A technician who knows the pressure that a valve senses, its normal condition and the destination of its outlet can identify it in a circuit diagram and predict what it does.

## Check your understanding

Check your understanding 1: Relief valve or pressure reducing valve
{ .q-title }

Which of the two valves is normally open, and which pressure does it sense? Give the reason.

??? question answer "Answer"
    The pressure reducing valve. It senses the pressure at its outlet. It must let oil into the branch until the branch reaches the setting, so it starts open. A relief valve is normally closed and senses its inlet.

Check your understanding 2: A boom that descends in Hold
{ .q-title }

After a heavier attachment is installed, a boom with a counterbalance valve descends slowly with the DCV in its center position. What is checked first?

??? question answer "Answer"
    The pressure that the new load produces, against the setting of the valve. The valve holds only if its setting is above the load pressure. The setting is then determined from a calculation or from the data of the manufacturer, and the heavier load can exceed the rating of the machine.

Check your understanding 3: The check valve of the two-stage pump
{ .q-title }

In Figure 8.3-2, the check valve is removed and replaced with a plain line. Describe what happens when the unloading valve opens.

??? question answer "Answer"
    The oil of the small pump also flows back through the plain line and the open unloading valve to the reservoir. The pressure in the pressure line falls, the unloading valve closes again, and the cycle repeats. The machine cannot build a high pressure.

## What to remember

- Every pressure control valve compares a pressure with a spring. The valves differ in the pressure that they sense, in their normal condition and in the destination of their outlet.
- A pressure reducing valve is normally open and senses its outlet. It limits the pressure in one branch.
- A sequence valve is normally closed and senses its inlet. Its outlet leads to a second actuator, so its spring chamber has a drain line.
- An overrunning load acts in the direction of the motion. A counterbalance valve holds it, and a pilot line from the other side of the actuator lets it descend only as fast as the pump supplies oil.
- The setting of a counterbalance valve is approximately 1.3 times the pressure that the largest load produces.
- An unloading valve is opened by a remote pilot line. It returns the flow rate of a pump to the reservoir at a very low pressure.
- In a two-stage pump, an unloading valve unloads the large pump at high pressure, and a check valve keeps the oil of the small pump in the pressure line.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which pressure control valve is normally open?**

- The relief valve
- The pressure reducing valve
- The sequence valve

It lets oil into the branch until the pressure at its outlet reaches the setting.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Why does a sequence valve have a drain line?**

- To cool the valve
- To return the main flow rate to the reservoir
- Its outlet is under pressure, so the leakage oil of the spring chamber cannot leave through the outlet

Pressure in the spring chamber would act together with the spring and change the setting.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. What is an overrunning load?**

- A load that acts in the direction of the motion
- A load that exceeds the relief valve setting
- A load that acts against the motion

Without a restraint, such a load moves faster than the pump supplies oil.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A load produces 1,000 psi (7 MPa) at a counterbalance valve. Which setting does the common guide give?**

- 700 psi (5 MPa)
- 1,300 psi (9 MPa)
- 3,000 psi (21 MPa)

The guide is approximately 1.3 times the pressure that the largest load produces.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. An unloading valve is open. What is the pressure at its inlet?**

- Its setting
- The relief valve setting
- Almost zero

A remote pilot line from another line holds it open, so its own inlet falls to a very low pressure.
{: .why }
</div>

## Practice questions

Practice 1: A pressure reducing valve
{ .q-title }

=== "US customary"

    A clamp cylinder with a bore of 2 in must not exceed a force of 2,500 lb. The system works at 2,000 psi. Calculate (a) the force without a pressure reducing valve and (b) the setting of the valve.

    ??? question answer "Answer"
        The area is 3.14 in². (a) \( 2{,}000 \times 3.14 = 6{,}280 \) lb. (b) \( 2{,}500 / 3.14 = 796 \) psi, so approximately 800 psi.

=== "SI (metric)"

    A clamp cylinder with a bore of 50 mm must not exceed a force of 11 kN. The system works at 14 MPa. Calculate (a) the force without a pressure reducing valve and (b) the setting of the valve.

    ??? question answer "Answer"
        The area is 1,963 mm². (a) \( 14 \times 1{,}963 = 27{,}500 \) N, which is 27.5 kN. (b) \( 11{,}000 / 1{,}963 = 5.6 \) MPa.

Practice 2: A counterbalance valve
{ .q-title }

=== "US customary"

    A boom cylinder with a bore of 3 in carries a load of 6,000 lb on its cap end. Calculate the pressure that the load produces and the setting of the counterbalance valve.

    ??? question answer "Answer"
        The area is 7.07 in². \( 6{,}000 / 7.07 = 849 \) psi. Setting: \( 1.3 \times 849 = 1{,}100 \) psi.

=== "SI (metric)"

    A boom cylinder with a bore of 80 mm carries a load of 27 kN on its cap end. Calculate the pressure that the load produces and the setting of the counterbalance valve.

    ??? question answer "Answer"
        The area is 5,027 mm². \( 27{,}000 / 5{,}027 = 5.4 \) MPa. Setting: \( 1.3 \times 5.4 = 7.0 \) MPa.

Practice 3: Heat in a pressure reducing valve
{ .q-title }

=== "US customary"

    A pressure reducing valve supplies a branch with 2 gpm at 600 psi from a system at 2,400 psi. Calculate the power that the valve converts into heat.

    ??? question answer "Answer"
        The pressure difference is 1,800 psi, and \( Q = 2 \times 231 / 60 = 7.7 \) in³/s. \( P = 1{,}800 \times 7.7 = 13{,}860\ \text{in} \cdot \text{lb/s} \), which is 2.1 hp.

=== "SI (metric)"

    A pressure reducing valve supplies a branch with 8 L/min at 4 MPa from a system at 16 MPa. Calculate the power that the valve converts into heat.

    ??? question answer "Answer"
        The pressure difference is 12 MPa, and \( Q = 8 / 60{,}000 = 0.000133 \) m³/s. \( P = 12{,}000{,}000 \times 0.000133 = 1{,}600 \) W, which is 1.6 kW.

Practice 4: Identify the valve
{ .q-title }

A symbol shows a square with an arrow beside the flow line, a spring, and a dashed pilot line that does not come from the inlet or the outlet of the valve but from another line of the circuit. The outlet leads to the reservoir. Name the valve.

??? question answer "Answer"
    An unloading valve. It is normally closed, a remote pilot line opens it, and its outlet leads to the reservoir.

Practice 5: Two settings that depend on each other
{ .q-title }

A fixture has a pressure reducing valve at 800 psi (5.5 MPa) in the line to its clamp cylinder, and a sequence valve that senses the pressure at the clamp cylinder. A technician sets the sequence valve to 1,000 psi (7 MPa). What does the operator observe?

??? question answer "Answer"
    The pressure at the clamp cylinder cannot exceed 800 psi (5.5 MPa), so it never reaches the setting of the sequence valve. The clamp closes, and the second cylinder does not move. The pressure of the system increases to the relief valve setting.

## Challenge problem

A manufacturer of a small crane for a service truck selects the valves of the boom circuit. The boom cylinder has a bore of 3.5 in (90 mm), and the largest load produces a force of 14,000 lb (62 kN) on its cap end. The relief valve setting is 3,000 psi (20 MPa). (a) Calculate the pressure that the largest load produces, and the setting of the counterbalance valve. (b) Explain why the valve is mounted on the cylinder and not at the DCV. (c) The pilot pressure acts on an area that is four times as large as the area on which the load pressure acts. Explain the benefit for the pump when the boom lowers an empty hook. (d) An operator complains that the boom lowers too slowly and asks for a lower setting. Give your answer, with the reason and with the component that does determine the lowering speed.

??? question "What a good answer includes"
    - (a) US customary: the area is 9.62 in², the load pressure is \( 14{,}000 / 9.62 = 1{,}455 \) psi, and the setting is \( 1.3 \times 1{,}455 = 1{,}900 \) psi. SI: the area is 6,362 mm², the load pressure is \( 62{,}000 / 6{,}362 = 9.7 \) MPa, and the setting is \( 1.3 \times 9.7 = 12.7 \) MPa.
    - (b) If a hose between the DCV and the cylinder bursts, a valve at the DCV cannot hold the load. A valve on the cylinder holds the trapped oil without any hose under the load.
    - (c) With a light load, the load pressure alone does not open the valve. The pilot pressure on the large area opens it at approximately one quarter of the remaining pressure, so the pump lowers the boom at a low pressure and little power is converted into heat.
    - (d) The setting is not decreased: below the load pressure, the valve no longer holds the largest load. The lowering speed is determined by the flow rate that the pump supplies to the other side of the cylinder, so the flow rate through the DCV is the value to change.


*[DCV]: directional control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
*[gpm]: gallons per minute
