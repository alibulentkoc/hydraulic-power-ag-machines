# Lesson 14.3 Uses, Size and Safety of Accumulators

<p class="lesson-path">Chapter 14. Loader Ride Control: Accumulators | Lesson 14.3 of 3</p>

A wheel loader descends a ramp, and its engine stalls. The pump stops with the engine. The service brakes of this loader are hydraulic, and the pedal only opens a valve: the force at the brakes is supplied by oil at pressure. The operator applies the brake, and the loader stops. Some days later, a mechanic must replace a hose of the same brake circuit.

The question for this lesson: how does a circuit supply oil at pressure after the pump has stopped, for how many brake applications, and how is such a circuit made safe before it is opened?

After this lesson, you will be able to:

- Name the valves of an accumulator circuit, and state the function of each.
- Explain the cut-in pressure and the cut-out pressure of an unloading valve.
- Describe the change of the pressure while an accumulator supplies a circuit without the pump.
- Calculate the number of operations that an accumulator supplies between two pressures.
- State six uses of accumulators, with an example of each.
- Select the gas volume of an accumulator for a required volume of oil.
- State the rules for work on a circuit with an accumulator.

The lesson builds on earlier lessons: stored energy and the release of pressure (Lesson 1.2); the check valve (Lesson 3.3); the relief valve and the unloading valve (Lessons 8.2 and 8.3); the accumulator as a gas spring (Lesson 14.1); and the gas law, the precharge pressure and the usable volume (Lesson 14.2).

## Apply the brake with the engine stopped

The animation shows a wheel with its brake at the left and the brake circuit at the right. The two parts move together.

<iframe class="interactive" src="interactive/brake-accumulator.html" title="A brake circuit with an accumulator: buttons for the engine (run, stop), the brake pedal (release, apply), the precharge pressure (correct, low) and the discharge valve (closed, open). Left: a wheel with a brake caliper, a brake pedal and a bar of the accumulator pressure with marks for the cut-out pressure, the cut-in pressure, the minimum pressure and the precharge pressure. Right: the circuit with a pump, a relief valve, an unloading valve, a check valve, an accumulator, a discharge valve, a brake valve and a brake cylinder. A table states the pressure and the oil of the accumulator, the state of the pump and the number of brake applications that remain"></iframe>

[Open the animation in a new tab](interactive/brake-accumulator.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the engine in **Run**, select **Apply** and **Release** several times. Observe the pressure of the accumulator between the cut-in mark and the cut-out mark, and the state of the pump.
3. Find the valve that opens when the pump is unloaded, and the valve that then holds the pressure of the accumulator.
4. Select **Stop** for the engine. Apply and release the brake, and count the applications until the message states that the brake is too weak.
5. Continue until the pressure is zero. Record the last pressure before zero, and compare it with the precharge pressure.
6. Select **Run**, and observe the first seconds of the charge.
7. Select **Low** for the precharge pressure, wait until the pump is unloaded, and repeat step 4. Compare the two counts.
8. Select **Stop**, and then **Open** for the discharge valve. Read the message.

## The valves of an accumulator circuit

An accumulator is never connected to a circuit alone. Four valves belong to it.

<p class="table-caption">Table 14.3-1. The valves of an accumulator circuit.</p>

| Valve | Function |
| --- | --- |
| Check valve between the pump and the accumulator | It prevents the flow of oil from the accumulator back through the pump when the pump is unloaded or stopped |
| Unloading valve | It senses the pressure of the accumulator. At the cut-out pressure, it opens and returns the flow of the pump to the reservoir at low pressure. At the cut-in pressure, it closes, and the pump charges the accumulator again |
| Relief valve | It limits the pressure if the unloading valve fails. Its setting is above the cut-out pressure and at or below the maximum pressure of the accumulator |
| Discharge valve | It connects the accumulator to the reservoir, so that the oil pressure can be released before service |

The **cut-out pressure** is the maximum working pressure \( p_2 \) of Lesson 14.2. The **cut-in pressure** is lower. Between the two, the pump is unloaded and consumes little power, and the accumulator supplies the circuit. Without the unloading valve, a fixed displacement pump would deliver its whole flow rate through the relief valve as soon as the accumulator is full, and the power would become heat (Lesson 8.3). A pressure-compensated pump holds the pressure without an unloading valve (Lesson 5.3).

On many machines, the discharge valve opens automatically when the engine is stopped. A brake or steering circuit is an exception: its accumulator must remain charged after the engine stops, so it is discharged by a procedure of the manual, for example by a stated number of applications of the pedal.

## The pressure falls in steps, and then at once

With the pump stopped, each operation removes a volume of oil from the accumulator. The gas expands, and its pressure falls according to the gas law. Equal volumes cause steps of the pressure that become smaller.

When the last oil leaves, the bladder fills the whole vessel. The gas still has its precharge pressure, but it no longer acts on the oil. The pressure of the oil falls from the precharge pressure to zero within one operation. An accumulator does not become weak gradually to zero: it supplies a pressure above its precharge pressure, or no pressure.

Two conclusions follow for a brake circuit.

- The precharge pressure is selected slightly below the minimum pressure for the full brake force. All the oil that the accumulator delivers is then at a useful pressure.
- A pressure switch in the circuit operates a warning lamp before the pressure reaches the minimum. The operator stops the machine while brake applications remain.

A low precharge pressure reduces the number of applications, as Lesson 14.2 showed for the usable volume. In the animation, a precharge pressure of approximately one half of the correct value reduces the number from 14 to 7 (from 15 to 7).

## The uses of accumulators

<p class="table-caption">Table 14.3-2. Uses of accumulators.</p>

| Use | Function of the accumulator | Examples |
| --- | --- | --- |
| Emergency supply | It supplies oil at pressure after the pump or the engine has stopped | Brakes and steering of large machines |
| Supplement of the pump | It stores the flow of a small pump during the pauses of a cycle and delivers it together with the pump during a short, fast motion | Presses, clamps, machines with intermittent motions |
| Holding a pressure | It replaces the oil that leaks from a circuit, so that the pressure remains while the pump is unloaded | Clamps, pilot circuits of valves, clutches |
| Absorption of shocks and pulsation | It receives the oil of a pressure peak, or the pulsation of the flow rate of a pump | A valve that closes fast in a long line, a line next to a pump |
| Compensation of volume | It receives the oil that expands with the temperature in a closed volume | A closed line in the sun (Lesson 12.1) |
| Gas spring | It supports a load on a spring of gas | Loader ride control, the suspension of a sprayer boom or a tractor front axle, the float of a combine header |

The use determines the precharge pressure, the size and the type of process. An emergency supply is a slow or a fast discharge of a known volume. A gas spring moves in both directions about a mean pressure (Lesson 14.1).

The supplement of the pump permits a smaller pump. A machine that requires a large flow rate for 2 seconds in each 30 seconds does not require a pump for this flow rate. The pump is selected for the average flow rate, and the accumulator supplies the difference during the 2 seconds.

## The size of an accumulator

The gas volume \( V_0 \) follows from the volume of oil that the circuit requires between two pressures.

1. Determine the required volume of oil, \( \Delta V \): the volume of one operation multiplied by the number of operations, with a reserve.
2. Determine the maximum working pressure \( p_2 \) and the minimum working pressure \( p_1 \).
3. Select the precharge pressure \( p_0 \): approximately 90% of \( p_1 \) for the storage of energy (Lesson 14.2).
4. Calculate the gas volume with absolute pressures. For a slow discharge:

    \[
    V_0 = \frac{\Delta V}{p_0 \times \left( \dfrac{1}{p_1} - \dfrac{1}{p_2} \right)}
    \]

    For a fast discharge, the adiabatic equation of Lesson 14.2 applies, and the result is larger.

5. Select the next larger size of the catalog, and compare its maximum pressure with the relief valve setting.

## Work on a circuit with an accumulator

An accumulator contains energy after the engine is stopped. The oil pressure is released before any line is opened, and the release is confirmed.

1. Lower all loads to the ground, and stop the engine.
2. Discharge the oil of the accumulator with the procedure of the manual: the discharge valve, or the stated operations of a pedal or a lever.
3. Confirm with a pressure gauge that the oil pressure is zero. A discharge that is assumed is not a discharge that is confirmed.
4. Only then loosen a fitting, slowly, with eye protection (Lesson 1.2).
5. After the work, close the discharge valve, and check the precharge pressure if the accumulator was replaced.

!!! warning "Safety: the gas remains"
    After the oil is discharged, the accumulator still contains nitrogen at the precharge pressure. The gas valve is not removed, and the accumulator is not opened, before the gas is released with the charging equipment of the manufacturer. An accumulator is charged only with dry nitrogen. It is held by clamps for this purpose, and its gas valve has a protective cap: a vessel whose valve breaks off becomes a projectile. An accumulator is not welded, drilled or repaired by heat. In many regions, a pressure vessel of this kind is subject to an inspection by law.

## Worked example: the number of brake applications

=== "US customary"

    Given: the accumulator of the brake circuit has a gas volume of 58 in³ and a precharge pressure of 1,150 psi. The cut-out pressure is 2,300 psi. The brake requires at least 1,300 psi, and one application uses 1.5 in³. These are gauge pressures. The engine stops when the accumulator is at the cut-out pressure. The changes are slow.

    Find: the number of brake applications at or above the minimum pressure.

    Step 1: Absolute pressures.

    \[
    p_0 = 1{,}164.7\ \text{psi} \qquad p_1 = 1{,}314.7\ \text{psi} \qquad p_2 = 2{,}314.7\ \text{psi}
    \]

    Step 2: Gas volumes at the cut-out pressure and at the minimum pressure.

    \[
    V_2 = 58\ \text{in}^3 \times \frac{1{,}164.7}{2{,}314.7} = 29.2\ \text{in}^3 \qquad V_1 = 58\ \text{in}^3 \times \frac{1{,}164.7}{1{,}314.7} = 51.4\ \text{in}^3
    \]

    Step 3: Usable volume.

    \[
    \Delta V = 51.4 - 29.2 = 22.2\ \text{in}^3
    \]

    Step 4: Number of applications.

    \[
    \frac{22.2\ \text{in}^3}{1.5\ \text{in}^3} = 14.8
    \]

    The accumulator supplies 14 complete brake applications at or above 1,300 psi. A small quantity of oil then remains, and the pressure falls to zero after a few further applications.

=== "SI (metric)"

    Given: the accumulator of the brake circuit has a gas volume of 1 L and a precharge pressure of 8 MPa. The cut-out pressure is 16 MPa. The brake requires at least 9 MPa, and one application uses 25 mL. These are gauge pressures. The engine stops when the accumulator is at the cut-out pressure. The changes are slow.

    Find: the number of brake applications at or above the minimum pressure.

    Step 1: Absolute pressures.

    \[
    p_0 = 8.1\ \text{MPa} \qquad p_1 = 9.1\ \text{MPa} \qquad p_2 = 16.1\ \text{MPa}
    \]

    Step 2: Gas volumes at the cut-out pressure and at the minimum pressure.

    \[
    V_2 = 1{,}000\ \text{mL} \times \frac{8.1}{16.1} = 503\ \text{mL} \qquad V_1 = 1{,}000\ \text{mL} \times \frac{8.1}{9.1} = 890\ \text{mL}
    \]

    Step 3: Usable volume.

    \[
    \Delta V = 890 - 503 = 387\ \text{mL}
    \]

    Step 4: Number of applications.

    \[
    \frac{387\ \text{mL}}{25\ \text{mL}} = 15.5
    \]

    The accumulator supplies 15 complete brake applications at or above 9 MPa. A small quantity of oil then remains, and the pressure falls to zero after a few further applications.

If the engine stops when the accumulator is at the cut-in pressure and not at the cut-out pressure, the number is smaller. A design uses the cut-in pressure, because the moment of the failure is not known. These are example values. The number of applications that a brake circuit must supply is stated by the regulations for the machine.

## Back to the loader

The question was how a circuit supplies oil at pressure after the pump has stopped, for how many brake applications, and how such a circuit is made safe.

The accumulator contains oil that the pump delivered before it stopped, and a check valve holds this oil. The gas pushes it to the brake valve. Each application uses a volume of oil, and the pressure falls in steps to the precharge pressure, and then at once to zero. With the example values, 14 applications (15 applications) are available above the minimum pressure, and one half of this number with a precharge pressure that has become too low.

Before the mechanic opens the hose, the oil of the accumulator is discharged with the procedure of the manual, and a gauge confirms that the pressure is zero. The nitrogen remains in the accumulator.

## Check your understanding

Check your understanding 1: The check valve
{ .q-title }

The check valve between the pump and the accumulator of a brake circuit leaks. State the effect after the engine is stopped.

??? question answer "Answer"
    The oil of the accumulator flows back through the check valve, and through the unloading valve or the pump, to the reservoir. The accumulator loses its oil without a brake application, and after some time no application is available.

Check your understanding 2: Cut-in and cut-out
{ .q-title }

Why does an unloading valve have two pressures, and not one?

??? question answer "Answer"
    With a single pressure, the valve would open and close continuously as soon as a small quantity of oil leaves the accumulator. The difference between the cut-out pressure and the cut-in pressure gives the pump a long unloaded period, and the accumulator supplies the circuit during this time.

Check your understanding 3: At once to zero
{ .q-title }

An operator reports that the brake pedal operated normally many times with the engine stopped, and then had no effect "without any warning". Explain, and name the component that gives the warning.

??? question answer "Answer"
    The pressure of the oil is above the precharge pressure while the accumulator contains oil, and it falls to zero when the last oil leaves. The pressure switch with its warning lamp gives the warning before the minimum pressure is reached.

Check your understanding 4: The pressure gauge shows zero
{ .q-title }

After the discharge, the pressure gauge of the circuit shows zero. A mechanic concludes that the accumulator is empty and can be opened. Is this correct?

??? question answer "Answer"
    No. The gauge shows the pressure of the oil. The gas side still contains nitrogen at the precharge pressure. The accumulator is opened only after the gas has been released with the charging equipment.

## What to remember

- An accumulator circuit has a check valve, an unloading valve or a pressure-compensated pump, a relief valve and a discharge valve.
- The unloading valve unloads the pump at the cut-out pressure and loads it again at the cut-in pressure.
- Without the pump, the pressure falls in steps to the precharge pressure, and then at once to zero.
- The number of operations is the usable volume divided by the volume of one operation.
- Accumulators supply an emergency, supplement a pump, hold a pressure, absorb shocks and pulsation, compensate a change of volume, and act as gas springs.
- The gas volume is calculated from the required volume of oil, the two working pressures and the precharge pressure.
- Before a circuit is opened, the oil of the accumulator is discharged, and a gauge confirms zero pressure. The gas remains.
- An accumulator is charged only with dry nitrogen, and it is not opened, welded or drilled.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Which valve holds the oil in the accumulator when the pump is unloaded?**

- The relief valve
- The check valve
- The discharge valve

The check valve permits flow only from the pump to the accumulator.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. What happens at the cut-out pressure?**

- The unloading valve opens, and the pump is unloaded
- The relief valve opens
- The accumulator is discharged

At the cut-out pressure the accumulator is full, and the flow of the pump returns to the reservoir at low pressure.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. The last oil leaves an accumulator. What is the pressure of the oil?**

- The precharge pressure
- One half of the precharge pressure
- Zero

The gas fills the whole vessel and no longer acts on the oil.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A machine requires a large flow rate for 2 seconds in each 30 seconds. What does an accumulator permit?**

- A higher relief valve setting
- A smaller pump
- A smaller reservoir

The pump is selected for the average flow rate, and the accumulator supplies the peak.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. What is done before a hose of an accumulator circuit is loosened?**

- The engine is stopped, and the hose is loosened at once
- The gas valve is opened
- The oil is discharged, and a gauge confirms zero pressure

A stopped engine does not release the pressure of an accumulator.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**6. After the oil is discharged, what does the accumulator still contain?**

- Nitrogen at the precharge pressure
- Nothing
- Oil at the cut-in pressure

The gas remains until it is released through the gas valve with the charging equipment.
{: .why }
</div>

## Practice questions

Practice 1: A low precharge pressure
{ .q-title }

=== "US customary"

    Repeat the worked example with a precharge pressure of 600 psi.

    ??? question answer "Answer"
        The absolute precharge pressure is 614.7 psi. \( V_2 = 58 \times 614.7 / 2{,}314.7 = 15.4 \) in³. \( V_1 = 58 \times 614.7 / 1{,}314.7 = 27.1 \) in³. \( \Delta V = 11.7 \) in³, and \( 11.7 / 1.5 = 7.8 \): 7 applications.

=== "SI (metric)"

    Repeat the worked example with a precharge pressure of 4 MPa.

    ??? question answer "Answer"
        The absolute precharge pressure is 4.1 MPa. \( V_2 = 1{,}000 \times 4.1 / 16.1 = 255 \) mL. \( V_1 = 1{,}000 \times 4.1 / 9.1 = 451 \) mL. \( \Delta V = 196 \) mL, and \( 196 / 25 = 7.8 \): 7 applications.

Practice 2: The size for ten applications
{ .q-title }

=== "US customary"

    A brake circuit must supply 10 applications of 1.5 in³ between 2,300 psi and 1,300 psi, with a precharge pressure of 1,150 psi. Calculate the minimum gas volume for a slow discharge, and select from 30, 58 and 115 in³.

    ??? question answer "Answer"
        \( \Delta V = 15 \) in³. \( p_0 \times (1/p_1 - 1/p_2) = 1{,}164.7 \times (1/1{,}314.7 - 1/2{,}314.7) = 0.383 \). \( V_0 = 15 / 0.383 = 39.2 \) in³. The size is 58 in³.

=== "SI (metric)"

    A brake circuit must supply 10 applications of 25 mL between 16 MPa and 9 MPa, with a precharge pressure of 8 MPa. Calculate the minimum gas volume for a slow discharge, and select from 0.5, 1 and 2 L.

    ??? question answer "Answer"
        \( \Delta V = 250 \) mL. \( p_0 \times (1/p_1 - 1/p_2) = 8.1 \times (1/9.1 - 1/16.1) = 0.387 \). \( V_0 = 250 / 0.387 = 646 \) mL. The size is 1 L.

Practice 3: A smaller pump
{ .q-title }

=== "US customary"

    A press requires 3 gal of oil during 2 seconds, once in each 30 seconds. Calculate the flow rate during the 2 seconds, and the flow rate of a pump that charges an accumulator during the whole cycle.

    ??? question answer "Answer"
        During the 2 seconds: \( 3 / 2 = 1.5 \) gal/s, which is 90 gpm. For the whole cycle: \( 3 / 30 = 0.1 \) gal/s, which is 6 gpm.

=== "SI (metric)"

    A press requires 12 L of oil during 2 seconds, once in each 30 seconds. Calculate the flow rate during the 2 seconds, and the flow rate of a pump that charges an accumulator during the whole cycle.

    ??? question answer "Answer"
        During the 2 seconds: \( 12 / 2 = 6 \) L/s, which is 360 L/min. For the whole cycle: \( 12 / 30 = 0.4 \) L/s, which is 24 L/min.

Practice 4: The time of one charge
{ .q-title }

=== "US customary"

    With the values of the worked example, the cut-in pressure is 1,900 psi, and the pump delivers 1 gpm. Calculate the volume of oil between the cut-in pressure and the cut-out pressure, and the time of the charge.

    ??? question answer "Answer"
        \( \Delta V = 58 \times 1{,}164.7 \times (1/1{,}914.7 - 1/2{,}314.7) = 6.1 \) in³. The pump delivers \( 231 / 60 = 3.85 \) in³/s, so the time is \( 6.1 / 3.85 = 1.6 \) s.

=== "SI (metric)"

    With the values of the worked example, the cut-in pressure is 13 MPa, and the pump delivers 4 L/min. Calculate the volume of oil between the cut-in pressure and the cut-out pressure, and the time of the charge.

    ??? question answer "Answer"
        \( \Delta V = 1{,}000 \times 8.1 \times (1/13.1 - 1/16.1) = 115 \) mL. The pump delivers 66.7 mL/s, so the time is \( 115 / 66.7 = 1.7 \) s.

Practice 5: Name the use
{ .q-title }

Name the use of the accumulator in each case: (a) a combine header that follows the ground with a constant part of its weight on the lift cylinders, (b) a clamp that holds a part for 10 minutes with the pump unloaded, (c) the steering of a large tractor after the engine has stopped, (d) a small accumulator next to the outlet of a pump.

??? question answer "Answer"
    (a) A gas spring. (b) Holding a pressure: the accumulator replaces the oil that leaks. (c) An emergency supply. (d) The absorption of the pulsation of the pump.

Practice 6: The order of the steps
{ .q-title }

Place these steps in the correct order: loosen the fitting slowly; stop the engine; confirm zero pressure with a gauge; lower the load; discharge the oil of the accumulator.

??? question answer "Answer"
    Lower the load, stop the engine, discharge the oil of the accumulator, confirm zero pressure with a gauge, and loosen the fitting slowly.

## Challenge problem

The steering of a large tractor must remain operable after the engine has stopped, for three complete turns of the steering wheel. One turn uses 9 in³ (150 mL). The cut-in pressure of the unloading valve is 2,200 psi (15 MPa), the cut-out pressure is 2,600 psi (18 MPa), and the steering requires at least 1,500 psi (10 MPa). Select the precharge pressure, and calculate the minimum gas volume for a slow discharge. State which of the two pressures of the unloading valve you use as the starting pressure, and why.

??? question "What a good answer includes"
    - The required volume: 27 in³ (450 mL), with a statement that a reserve is added in practice.
    - The starting pressure is the cut-in pressure, 2,200 psi (15 MPa), because the engine can stop at the moment when the accumulator has its lowest charge.
    - The precharge pressure: approximately 90% of the absolute minimum pressure, 0.9 × 1,514.7 = 1,363 psi absolute, which is approximately 1,350 psi gauge (0.9 × 10.1 = 9.1 MPa absolute, which is 9.0 MPa gauge).
    - The factor \( p_0 \times (1/p_1 - 1/p_2) \) with 1,363, 1,514.7 and 2,214.7 psi is 0.284 (with 9.1, 10.1 and 15.1 MPa: 0.298).
    - The minimum gas volume: 27 / 0.284 = 95 in³ (450 / 0.298 = 1,510 mL). The next larger catalog size is selected.
    - A statement that a fast discharge and a real gas require a larger volume, and that the data of the manufacturer and the regulations for the machine apply.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
