# Lesson 5.1 The Log Splitter: What the Pump Must Do

<p class="lesson-path">Chapter 5. The Log Splitter: Pumps | Lesson 5.1 of 5</p>

A log splitter pushes a wedge through a log, returns, and repeats this several hundred times in a day. Two things matter to its owner: the largest log that it can split, and the number of logs that it splits in an hour. The first depends on force, and the second depends on speed. Owners often expect a larger pump to give more force. This lesson shows what the pump of the machine actually determines.

The question for this lesson: why does the wedge move at the same speed in an easy log and in a hard log, and which component must change to make the splitter faster?

After this lesson, you will be able to:

- Trace the oil in the circuit of a log splitter when the wedge extends, stops and retracts.
- Explain why the speed of the wedge depends on the pump flow rate and not on the log.
- Calculate the time of one cycle from the pump flow rate and the dimensions of the cylinder.
- Calculate the hydraulic power that the pump transmits, and the power that the engine must supply.
- Determine the flow rate and the displacement of the pump that a required cycle time demands.
- Explain why most log splitters have a two-stage pump.

The lesson builds on Lesson 4.1: the components of a powered hydraulic system, the principle that the pump delivers a flow rate and the resistance produces the pressure, and the relief valve, which limits the pressure. Chapter 8 covers the relief valve in full.

## Split a log first

The animation shows a vertical log splitter at the left and its circuit diagram at the right. The two drawings share the same lever and move together.

<iframe class="interactive" src="interactive/splitter.html" title="Log splitter, as a simplified drawing and as a circuit diagram: a lever with Extend, Hold and Retract, sliders for the force that the log requires, the pump flow rate and the relief valve setting, a button for a new log, and a table that states the pressure at the pump, the force on the log, the time for one cycle, the hydraulic power of the pump and the state of the relief valve"></iframe>

[Open the animation in a new tab](interactive/splitter.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Select **Extend**. Read the speed of the wedge and the pressure before the wedge touches the log, and read both again while the wedge is in the log.
3. Let the wedge reach the end of its stroke. Observe the relief valve in both drawings. Then select **Retract**, and compare the retract speed with the extend speed.
4. Select **New log**. Increase the force that the log requires to its largest value, and select **Extend**. Read the pressure, the hydraulic power and the state of the relief valve.
5. Return the force to a medium value. Double the pump flow rate, and read the time for one cycle and the hydraulic power.

The circuit is one specific, simplified circuit. Real log splitters differ in their details. Most have a DCV that returns from Retract to its center position automatically, and most have a two-stage pump, which this lesson explains.

## The machine and its circuit

The log splitter has the components of the shop press in Lesson 4.1, with an engine in place of the electric motor.

<p class="table-caption">Table 5.1-1. The components of the log splitter and what each one determines.</p>

| Component | Function | What it determines |
| --- | --- | --- |
| Engine | Supplies mechanical power to the pump shaft | The largest power of the machine |
| Pump | Delivers oil at a flow rate | The speed of the wedge and the time of one cycle |
| Relief valve | Opens when the pressure reaches its setting | The largest pressure, and with the cylinder the largest force |
| DCV with a lever | Connects the pump to the cap end or the rod end of the cylinder, or blocks the cylinder | The direction of the wedge |
| Cylinder | Converts the pressure into a force on the wedge | The force for a given pressure, and the volume of oil for one stroke |
| Reservoir and filter | Store, cool and clean the oil | The condition of the oil |

In the circuit diagram, follow the three positions of the DCV. In Extend, the DCV connects port P to port A, the cap end of the cylinder, and the oil from the rod end returns through port B to port T and the filter. In Hold, the DCV blocks ports A and B and connects P to T. In Retract, the DCV connects P to B and A to T.

## The log determines the pressure, and the pump determines the speed

In step 2 you observed that the speed of the wedge did not change when the wedge entered the log. Only the pressure changed.

The pump of the log splitter is a positive displacement pump. It delivers approximately the same volume of oil in each second at every pressure. This oil enters the cap end of the cylinder and moves the piston. The extend speed of the wedge is the pump flow rate divided by the cross-sectional area of the piston:

\[
v_\text{extend} = \frac{Q}{A_\text{piston}}
\]

No property of the log appears in this equation. A hard log increases the pressure to the force that the log requires divided by the cross-sectional area of the piston, \( p = F_\text{log} / A_\text{piston} \), as in the shop press. The wedge keeps its speed until the pressure reaches the relief valve setting. Then the relief valve opens, the oil passes through it to the reservoir, and the wedge stops. A log splitter therefore does not slow down in a hard log. It either continues at its speed, or it stalls.

During the retract stroke, the oil enters the rod end. The rod occupies part of this end, so the oil acts on the area of the piston minus the area of the rod, which is the annulus area. The same flow rate fills this smaller volume in less time:

\[
v_\text{retract} = \frac{Q}{A_\text{piston} - A_\text{rod}}
\]

## The time of one cycle

The volume of oil for one stroke is an area multiplied by the stroke \( s \). The time for the stroke is this volume divided by the pump flow rate.

\[
t_\text{extend} = \frac{A_\text{piston} \times s}{Q} \qquad t_\text{retract} = \frac{\left( A_\text{piston} - A_\text{rod} \right) \times s}{Q}
\]

The time of one cycle is the sum of the two. The cylinder is fixed by the force that the machine must produce, so the only way to shorten the cycle is a larger pump flow rate: a pump with a larger displacement, or a higher shaft speed. Twice the flow rate gives one half of the cycle time, as you found in step 5.

## The power that the engine must supply

A faster cycle has a price. The **hydraulic power** that a pump transmits is the pressure at its outlet multiplied by its flow rate:

\[
P = p \times Q
\]

=== "US customary"

    With the pressure in psi (lb/in²) and the flow rate in in³/s, the power is in \( \text{in} \cdot \text{lb/s} \). One horsepower is 550 \( \text{ft} \cdot \text{lb/s} \), which is 6,600 \( \text{in} \cdot \text{lb/s} \).

=== "SI (metric)"

    With the pressure in pascals (N/m²) and the flow rate in m³/s, the power is in watts. One megapascal is 1,000,000 Pa, and 1 L/min is 1/60,000 m³/s.

The power is largest when the pressure is at the relief valve setting. A pump that delivers twice the flow rate requires twice the power at the same pressure. The engine must supply this power, plus the losses in the pump (Lesson 5.5). If the engine cannot supply it, the engine slows down and stalls before the relief valve opens.

This is the central decision in the design of a log splitter. The force requires a high pressure. A short cycle requires a high flow rate. Both together require a large and expensive engine, although the high pressure is required only during the short part of the stroke in which the wedge is in a hard log.

## The two-stage pump

Most log splitters solve this problem with a **two-stage pump**. It is a gear pump with two sets of gears on one shaft, a large one and a small one, and a valve inside the pump housing.

- At low pressure, both sets deliver oil to the outlet. The flow rate is high, and the wedge approaches the log and returns quickly.
- When the pressure exceeds a set value, typically 400 to 900 psi (3 to 6 MPa), the valve returns the oil of the large set to the inlet at low pressure. Only the small set delivers oil to the cylinder. The flow rate is low, the wedge is slow, and the pressure can increase to the relief valve setting.

The engine never has to supply a high flow rate and a high pressure at the same time. The owner hears and sees the change: in a hard log the wedge slows to approximately one quarter of its speed and continues. This is the one case in which a log splitter does slow down in a hard log, and the cause is the pump, not the log.

A pump is specified by its two flow rates, for example "11 gpm two-stage". The value is the high flow rate at the rated engine speed.

## Worked example: a pump for a required cycle time

=== "US customary"

    Given: a log splitter has a cylinder with a bore of 4 in, a rod of 2 in and a stroke of 24 in. The relief valve setting is 2,500 psi. The cycle must not take longer than 13 s. The engine drives the pump at 3,600 rpm.

    Find: (a) the largest force on the wedge, (b) the pump flow rate that the cycle time requires, (c) the displacement of the pump, and (d) the hydraulic power at the relief valve setting.

    Step 1: Areas. The cross-sectional area of the piston is \( \pi \times 4^2 / 4 = 12.57 \) in². The area of the rod is \( \pi \times 2^2 / 4 = 3.14 \) in². The annulus area is \( 12.57 - 3.14 = 9.42 \) in².

    Step 2: Largest force. It is the relief valve setting multiplied by the cross-sectional area of the piston.

    \[
    F_\text{max} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 12.57\ \text{in}^2 = 31{,}400\ \text{lb}
    \]

    Step 3: Volume of oil for one cycle.

    \[
    V = 12.57\ \text{in}^2 \times 24\ \text{in} + 9.42\ \text{in}^2 \times 24\ \text{in} = 301.6 + 226.2 = 527.8\ \text{in}^3
    \]

    Step 4: Flow rate. The pump must deliver this volume in 13 s.

    \[
    Q = \frac{527.8\ \text{in}^3}{13\ \text{s}} = 40.6\ \frac{\text{in}^3}{\text{s}} \qquad 40.6\ \frac{\text{in}^3}{\text{s}} \times \frac{60\ \text{s}}{1\ \text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 10.5\ \text{gpm}
    \]

    The next standard pump delivers 11 gpm, which is 42.4 in³/s. The cycle then takes \( 527.8 / 42.4 = 12.5 \) s.

    Step 5: Displacement. The flow rate is the displacement of the pump multiplied by the rotational speed of the pump shaft, so the displacement is the flow rate divided by the shaft speed.

    \[
    V_d = \frac{11\ \text{gal/min} \times 231\ \text{in}^3/\text{gal}}{3{,}600\ \text{rev/min}} = 0.71\ \frac{\text{in}^3}{\text{rev}}
    \]

    Step 6: Hydraulic power at the relief valve setting.

    \[
    P = p \times Q = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 42.4\ \frac{\text{in}^3}{\text{s}} = 106{,}000\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{106{,}000}{6{,}600} = 16\ \text{hp}
    \]

    The machine produces approximately 15.7 tons and completes a cycle in 12.5 s. With a single-stage pump of 11 gpm it would require an engine of more than 16 hp. A two-stage pump that delivers 11 gpm up to 650 psi and 3 gpm above this pressure requires approximately 4.2 hp in the first stage (650 psi × 42.4 in³/s) and 4.4 hp in the second stage (2,500 psi × 11.6 in³/s). An engine of 6.5 hp is then sufficient.

=== "SI (metric)"

    Given: a log splitter has a cylinder with a bore of 100 mm, a rod of 50 mm and a stroke of 600 mm. The relief valve setting is 17.5 MPa. The cycle must not take longer than 13 s. The engine drives the pump at 3,600 rpm.

    Find: (a) the largest force on the wedge, (b) the pump flow rate that the cycle time requires, (c) the displacement of the pump, and (d) the hydraulic power at the relief valve setting.

    Step 1: Areas. The cross-sectional area of the piston is \( \pi \times 100^2 / 4 = 7{,}854 \) mm². The area of the rod is \( \pi \times 50^2 / 4 = 1{,}963 \) mm². The annulus area is \( 7{,}854 - 1{,}963 = 5{,}890 \) mm².

    Step 2: Largest force. It is the relief valve setting multiplied by the cross-sectional area of the piston.

    \[
    F_\text{max} = 17.5\ \frac{\text{N}}{\text{mm}^2} \times 7{,}854\ \text{mm}^2 = 137{,}400\ \text{N} = 137\ \text{kN}
    \]

    Step 3: Volume of oil for one cycle. In liters, with the areas in cm² and the stroke in cm:

    \[
    V = 78.54\ \text{cm}^2 \times 60\ \text{cm} + 58.90\ \text{cm}^2 \times 60\ \text{cm} = 4{,}712 + 3{,}534 = 8{,}246\ \text{cm}^3 = 8.25\ \text{L}
    \]

    Step 4: Flow rate. The pump must deliver this volume in 13 s.

    \[
    Q = \frac{8.25\ \text{L}}{13\ \text{s}} = 0.634\ \frac{\text{L}}{\text{s}} = 38.1\ \text{L/min}
    \]

    The next standard pump delivers 40 L/min, which is 0.667 L/s. The cycle then takes \( 8.25 / 0.667 = 12.4 \) s.

    Step 5: Displacement. The flow rate is the displacement of the pump multiplied by the rotational speed of the pump shaft, so the displacement is the flow rate divided by the shaft speed.

    \[
    V_d = \frac{40{,}000\ \text{cm}^3/\text{min}}{3{,}600\ \text{rev/min}} = 11.1\ \frac{\text{cm}^3}{\text{rev}}
    \]

    Step 6: Hydraulic power at the relief valve setting. The pressure is 17,500,000 Pa, and the flow rate is \( 40 / 60{,}000 = 0.000667 \) m³/s.

    \[
    P = p \times Q = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000667\ \frac{\text{m}^3}{\text{s}} = 11{,}700\ \text{W} = 11.7\ \text{kW}
    \]

    The machine produces 137 kN, which is approximately 14 metric tons of force, and completes a cycle in 12.4 s. With a single-stage pump of 40 L/min it would require an engine of more than 11.7 kW. A two-stage pump that delivers 40 L/min up to 4.5 MPa and 12 L/min above this pressure requires 3.0 kW in the first stage and 3.5 kW in the second stage. An engine of 5 kW is then sufficient.

The calculation neglects the losses in the pump, the lines and the DCV, and the time in which the operator handles the log. The values of the two-stage pump are an example.

## Back to the log splitter

The question was why the wedge moves at the same speed in an easy log and in a hard log, and which component must change to make the splitter faster.

The speed of the wedge is the pump flow rate divided by the cross-sectional area of the piston, and the log does not appear in this relation. The log determines the pressure, up to the relief valve setting. A faster splitter therefore requires a pump with a larger flow rate, not a higher pressure. The larger flow rate requires more power from the engine at the same pressure, and this is the reason that a log splitter has a two-stage pump: a high flow rate at low pressure for speed, and a low flow rate at high pressure for force.

A larger pump does not give more force. The force is limited by the relief valve setting and the cross-sectional area of the piston. The rest of this chapter examines the pump itself: how it produces its flow rate, the types of pump, and its power and efficiency.

## Check your understanding

Check your understanding 1: A larger pump
{ .q-title }

An owner replaces the 11 gpm (40 L/min) pump of a log splitter with a 22 gpm (80 L/min) pump on the same engine. The cylinder and the relief valve setting are unchanged. What changes: the largest force, the cycle time, or the power that the engine must supply at the relief valve setting?

??? question answer "Answer"
    The largest force does not change. The cycle time is one half. The power at the relief valve setting doubles, so the same engine may stall in a hard log.

Check your understanding 2: The wedge stops
{ .q-title }

The wedge enters a knotty log and stops. The engine continues to run, and a hiss comes from the valve. Describe the path of the oil, and state what becomes of the power of the pump.

??? question answer "Answer"
    The log requires a pressure above the relief valve setting. The relief valve is open, and the complete pump flow passes through it to the reservoir. The oil does no work on the log, so all of the hydraulic power is converted into heat in the oil.

Check your understanding 3: Extend and retract
{ .q-title }

The pump flow rate is the same in both directions. Why does the wedge retract faster than it extends?

??? question answer "Answer"
    During the retract stroke the oil acts on the annulus area, which is the area of the piston minus the area of the rod. The same flow rate fills this smaller volume in less time.

## What to remember

- In a log splitter, the cylinder and the relief valve setting determine the largest force. The pump determines the speed.
- The extend speed is the pump flow rate divided by the cross-sectional area of the piston. The log does not change it, until the relief valve opens and the wedge stops.
- The time of one cycle is the volume of oil for the extend stroke and the retract stroke, divided by the pump flow rate.
- The hydraulic power is the pressure multiplied by the flow rate, \( P = p \times Q \). It is largest at the relief valve setting.
- A two-stage pump delivers a high flow rate at low pressure and a low flow rate at high pressure, so a small engine gives both a short cycle and a large force.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. A log splitter with a single-stage pump splits a soft log and then a hard log. The relief valve stays closed. How do the wedge speeds compare?**

- The wedge is slower in the hard log
- The speeds are approximately the same
- The wedge is faster in the hard log

The speed is the pump flow rate divided by the cross-sectional area of the piston. The log changes the pressure.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which change makes a log splitter complete its cycle in less time?**

- A higher relief valve setting
- A cylinder with a larger bore
- A pump with a larger flow rate

The cycle time is the volume of oil for one cycle divided by the pump flow rate. A larger bore increases this volume and makes the cycle longer.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The pump flow rate doubles and the pressure stays the same. What happens to the hydraulic power?**

- It doubles
- It stays the same
- It is four times as large

The hydraulic power is the pressure multiplied by the flow rate.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What does a two-stage pump do when the pressure exceeds its set value?**

- It delivers a higher flow rate
- It delivers a lower flow rate, so the engine can supply the higher pressure
- It opens the relief valve

The large set of gears returns its oil to the inlet at low pressure, and only the small set supplies the cylinder.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. What determines the largest force of a log splitter?**

- The flow rate of the pump
- The power of the engine alone
- The relief valve setting and the cross-sectional area of the piston

The largest force is the relief valve setting multiplied by the cross-sectional area of the piston.
{: .why }
</div>

## Practice questions

Practice 1: Speed and cycle time
{ .q-title }

=== "US customary"

    A log splitter has a cylinder with a bore of 4.5 in, a rod of 2 in and a stroke of 24 in. The pump delivers 16 gpm. Calculate (a) the extend speed, (b) the retract speed and (c) the time of one cycle.

    ??? question answer "Answer"
        \( Q = 16 \times 231 / 60 = 61.6 \) in³/s. The piston area is 15.90 in², and the annulus area is \( 15.90 - 3.14 = 12.76 \) in². (a) \( 61.6 / 15.90 = 3.9 \) in/s. (b) \( 61.6 / 12.76 = 4.8 \) in/s. (c) \( 24 / 3.87 + 24 / 4.83 = 6.2 + 5.0 = 11.2 \) s.

=== "SI (metric)"

    A log splitter has a cylinder with a bore of 110 mm, a rod of 50 mm and a stroke of 600 mm. The pump delivers 60 L/min. Calculate (a) the extend speed, (b) the retract speed and (c) the time of one cycle.

    ??? question answer "Answer"
        \( Q = 60 / 60 = 1.0 \) L/s, which is 1,000 cm³/s. The piston area is 95.0 cm², and the annulus area is \( 95.0 - 19.6 = 75.4 \) cm². (a) \( 1{,}000 / 95.0 = 10.5 \) cm/s. (b) \( 1{,}000 / 75.4 = 13.3 \) cm/s. (c) \( 60 / 10.5 + 60 / 13.3 = 5.7 + 4.5 = 10.2 \) s.

Practice 2: Power at the relief valve setting
{ .q-title }

=== "US customary"

    A single-stage pump delivers 8 gpm, and the relief valve setting is 3,000 psi. Calculate the hydraulic power at this setting.

    ??? question answer "Answer"
        \( Q = 8 \times 231 / 60 = 30.8 \) in³/s. \( P = 3{,}000 \times 30.8 = 92{,}400\ \text{in} \cdot \text{lb/s} \). \( 92{,}400 / 6{,}600 = 14 \) hp.

=== "SI (metric)"

    A single-stage pump delivers 30 L/min, and the relief valve setting is 20 MPa. Calculate the hydraulic power at this setting.

    ??? question answer "Answer"
        \( Q = 30 / 60{,}000 = 0.0005 \) m³/s. \( P = 20{,}000{,}000 \times 0.0005 = 10{,}000 \) W, which is 10 kW.

Practice 3: A pump for a cycle time
{ .q-title }

=== "US customary"

    The cylinder of a log splitter requires 480 in³ of oil for one cycle. The cycle must take 10 s, and the engine drives the pump at 3,400 rpm. Calculate (a) the flow rate in gpm and (b) the displacement of the pump.

    ??? question answer "Answer"
        (a) \( 480 / 10 = 48 \) in³/s, which is \( 48 \times 60 / 231 = 12.5 \) gpm. (b) \( 12.5 \times 231 / 3{,}400 = 0.85 \) in³/rev.

=== "SI (metric)"

    The cylinder of a log splitter requires 7.5 L of oil for one cycle. The cycle must take 10 s, and the engine drives the pump at 3,400 rpm. Calculate (a) the flow rate in L/min and (b) the displacement of the pump.

    ??? question answer "Answer"
        (a) \( 7.5 / 10 = 0.75 \) L/s, which is 45 L/min. (b) \( 45{,}000 / 3{,}400 = 13.2 \) cm³/rev.

Practice 4: More force
{ .q-title }

An owner wants a log splitter to split larger logs. Name two changes that increase the largest force, and state the effect of each one on the cycle time with the same pump.

??? question answer "Answer"
    A cylinder with a larger bore increases the force at the same pressure. It requires more oil for each stroke, so the cycle takes longer. A higher relief valve setting increases the force without a change in the cycle time, but only within the pressure rating of every component, and it increases the power that the engine must supply.

Practice 5: Two-stage pump
{ .q-title }

The wedge of a log splitter with a two-stage pump moves quickly to the log, slows to approximately one quarter of its speed in a hard log, and returns quickly. Explain the three speeds.

??? question answer "Answer"
    The approach and the return take place at low pressure, so both sets of gears deliver oil and the flow rate is high. In the hard log the pressure exceeds the set value of the pump. The valve in the pump returns the oil of the large set to the inlet, and only the small set supplies the cylinder. The flow rate and the speed are approximately one quarter, and the engine can supply the high pressure.

## Challenge problem

A manufacturer designs a log splitter with a cylinder of 5 in bore, 2.5 in rod and 30 in stroke (125 mm, 63 mm and 750 mm) and a relief valve setting of 3,000 psi (20 MPa). The engine supplies 9 hp (6.7 kW) to the pump, and the losses are neglected. (a) Calculate the largest force. (b) Calculate the largest flow rate that the engine can supply at the relief valve setting, and the extend time at this flow rate. (c) The manufacturer selects a two-stage pump whose first stage operates up to 700 psi (5 MPa). Calculate the largest flow rate that the engine can supply in the first stage. (d) State in two sentences what the customer gains from the two-stage pump.

??? question "What a good answer includes"
    - US customary: (a) the piston area is 19.63 in², so the force is 3,000 × 19.63 = 58,900 lb. (b) 9 hp is \( 59{,}400\ \text{in} \cdot \text{lb/s} \), so \( Q = 59{,}400 / 3{,}000 = 19.8 \) in³/s, which is 5.1 gpm. The extend volume is 19.63 × 30 = 589 in³, so the extend time is 589 / 19.8 = 30 s. (c) \( Q = 59{,}400 / 700 = 84.9 \) in³/s, which is 22 gpm.
    - SI: (a) the piston area is 12,272 mm², so the force is 20 × 12,272 = 245,000 N, which is 245 kN. (b) \( Q = 6{,}700 / 20{,}000{,}000 = 0.000335 \) m³/s, which is 20.1 L/min. The extend volume is 122.7 cm² × 75 cm = 9,204 cm³, so the extend time is 9.2 L / 0.335 L/s = 27 s. (c) \( Q = 6{,}700 / 5{,}000{,}000 = 0.00134 \) m³/s, which is 80 L/min.
    - (d) With a single-stage pump the wedge would need approximately half a minute for each extend stroke. With the two-stage pump the wedge moves approximately four times as fast whenever the pressure is low, which is most of the cycle, and the full force is still available at the low flow rate.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[DCV]: directional control valve
