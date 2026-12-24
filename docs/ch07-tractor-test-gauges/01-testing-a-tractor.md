# Lesson 7.1 Testing a Tractor at the Remote Couplers

<p class="lesson-path">Chapter 7. Testing a Tractor: Gauges and Flow Meters | Lesson 7.1 of 3</p>

A tractor raises its loader more slowly than last year, and the cylinder of a dump trailer at the rear couplers is slow too. The owner suspects the pump, which is the most expensive component of the system. A neighbor suspects the relief valve. Nobody can see inside either one. A technician connects a flow tester to the remote couplers at the rear of the tractor, and fifteen minutes later the answer is on paper.

The question for this lesson: which measurements show whether the pump, the relief valve or a component after the couplers is at fault?

After this lesson, you will be able to:

- Explain why a pressure reading alone and a flow rate reading alone do not show the condition of a pump.
- Name the components of a flow tester, and describe its connection to the remote couplers.
- Describe the procedure of a flow test.
- Distinguish a pump in good condition, a worn pump and a relief valve that opens early on a chart of flow rate against pressure.
- Evaluate the data of a flow test against a specification.
- State what a test at the couplers does not show.

The lesson builds on earlier lessons: the pump produces the flow rate, and the resistance produces the pressure (Lesson 4.1); the relief valve limits the pressure (Lesson 4.1); the theoretical flow rate is \( Q = V_d \times N \) (Lesson 5.2); a worn pump delivers almost its full flow rate at low pressure and much less at high pressure, and the volumetric efficiency describes this (Lesson 5.5); and a pressure-compensated pump reduces its flow rate at its pressure setting (Lesson 5.3).

## Test three tractors

The animation shows the flow tester on the tractor at the left, with the chart of the recorded points under it. The circuit diagram of the test is at the right. Both show the same condition.

<iframe class="interactive" src="interactive/flow-test.html" title="A flow test at the remote couplers of a tractor: buttons for a tractor in good condition, a tractor with a worn pump and a tractor whose relief valve opens early, buttons for warm and cold oil, a slider for the load valve of the flow tester, a button that records a point, a drawing of the tester with its flow rate display, pressure gauge and load valve, a chart of flow rate against pressure, the circuit diagram of the test, and a table that states the flow rate, the pressure and the condition of the relief valve"></iframe>

[Open the animation in a new tab](interactive/flow-test.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With the tractor in **Good** condition and the load valve open, select **Record point**. Close the load valve in steps of 10%, and record a point at each step, until the relief valve opens.
3. Select **Worn pump** and repeat step 2. Compare the first point and the last point before the relief valve opens with those of step 2.
4. Select **Relief valve opens early** and repeat step 2. Read the pressure at which the flow rate decreases.
5. Select **Worn pump** and **Cold**. Repeat step 2, and compare the chart with the chart of step 3.
6. For each tractor, read the pressure with the load valve closed completely. Compare the three values.

## Why one instrument is not sufficient

A pressure gauge alone does not show the condition of a pump. You saw this in step 6. With the load valve closed, no oil passes the tester. The pump must only replace its own internal leakage, and even a badly worn pump can do this. The pressure increases to the relief valve setting, and the gauge indicates the same value for the good pump and for the worn pump. A gauge at a closed line tests the relief valve. It does not test the pump.

A flow meter alone does not show the condition of a pump either. With the load valve open, the pressure is low, the internal leakage is small, and the worn pump delivers almost its theoretical flow rate.

The condition of the pump appears only when the flow rate is measured while the pump works against pressure. This requires three components in one line: a flow meter, a pressure gauge and a valve that produces the pressure. Together they are the **flow tester** of Lesson 5.5.

## The flow tester and its connection

A flow tester has an inlet port and an outlet port, and the direction of flow is marked on it. Between the ports are:

- a **flow meter**, which indicates the flow rate;
- a **pressure gauge**, which indicates the pressure before the load valve;
- a **load valve**, which the technician closes by hand to produce a resistance;
- on most testers, a **thermometer** for the oil temperature.

Lessons 7.2 and 7.3 describe how these instruments work.

At the remote couplers, the inlet hose of the tester is connected to the coupler that supplies oil when the lever of the tractor DCV (SCV) is held, and the outlet hose is connected to the second coupler of the same valve, or to a separate return coupler that leads directly to the reservoir. The oil then flows from the pump through the tractor DCV (SCV) and the first coupler, through the tester, and back to the reservoir. The tester takes the place of the implement cylinder. The load valve takes the place of the load.

The relief valve of the tractor remains in the circuit between the pump and the tester, as the circuit diagram of the animation shows. It protects the pump when the load valve is closed.

!!! warning "Safety: a flow test is a task for trained persons"
    The test loads the system to its full pressure. Open the load valve completely before the engine is started and before the lever is operated. Connect the tester in the direction that is marked on it, with hoses and couplers that are rated for the system pressure. Do not close the load valve at a place in the circuit where no relief valve is between the pump and the tester. Do not hold the system at the relief valve setting: all of the hydraulic power is converted into heat. The injection hazard of Lesson 1.2 applies at every connection.

## The procedure of a flow test

The procedure of the manufacturer of the machine is the authority. Its usual steps are these.

1. Check the oil level, and look for leaks and damaged hoses.
2. Connect the tester, with its load valve open.
3. Run the engine, and bring the oil to its operating temperature. The load valve itself can warm the oil: partly closed, it converts hydraulic power into heat.
4. Set the engine to the speed that the manufacturer specifies, usually the rated speed. Hold this speed for all readings, because the flow rate is in proportion to it.
5. With the load valve open, read the flow rate. This is the flow rate at low pressure.
6. Close the load valve in steps. At each step, read the pressure and the flow rate, and record them.
7. Read the flow rate at the test pressure that the manufacturer specifies. This pressure is below the relief valve setting.
8. Close the load valve further until the flow rate decreases rapidly. The pressure at this point is the pressure at which the relief valve opens. Read it, and open the load valve at once.
9. Open the load valve, release the lever, stop the engine, and release the pressure before the tester is removed.

The oil temperature matters. Step 5 of the animation showed that cold oil leaks less through the clearances of the pump, so a test with cold oil can show a worn pump as acceptable.

## Reading the chart

The chart of flow rate against pressure is the chart of Lesson 5.5, measured on the machine. Three patterns answer the question of the owner.

<p class="table-caption">Table 7.1-1. The patterns of a flow test at the couplers.</p>

| Pattern on the chart | Conclusion |
| --- | --- |
| The flow rate is near the specified value at low pressure and decreases only slightly up to the test pressure. It decreases rapidly at the specified relief valve setting | The pump and the relief valve are in good condition. The fault is after the couplers, in the implement, its hoses or its couplers, or in another circuit of the tractor, such as the loader valve |
| The flow rate is near the specified value at low pressure and decreases steadily as the pressure increases. The relief valve setting is reached | The internal leakage is large. If the tester is connected directly after the pump, the pump is worn. At the couplers, the leakage can also be in the tractor DCV (SCV) |
| The flow rate is normal up to a pressure below the specified relief valve setting, and decreases rapidly at this pressure | The relief valve opens early: its setting is too low, its spring is weak or broken, or a particle holds it open. The pump is in good condition |
| The flow rate is low at all pressures, also with the load valve open | The pump does not fill (a blocked suction strainer, a low oil level, cold oil), the engine speed is low, or a flow control of the tractor DCV (SCV) limits the flow rate |

## What a test at the couplers does not show

The couplers are a convenient place for a test, and no line must be opened. The result has three limits.

The oil passes through the tractor DCV (SCV) and the couplers before it reaches the tester. The tester measures the pump together with these components. Many tractor DCVs (SCVs) have an adjustable flow control, which must be set to its largest flow rate for the test. If the result is poor, a second test with the tester directly after the pump separates the pump from the valve.

The test loads only one circuit. A slow loader with a normal result at the rear couplers points to the loader valve, the loader hoses or the loader cylinders.

Not every tractor has a fixed displacement pump. A tractor with a pressure-compensated pump (Lesson 5.3) holds a high pressure at the couplers and reduces its flow rate by itself as the load valve closes, so the pattern of a relief valve does not apply. Its test procedure and its specifications are different, and the service manual states them.

## Worked example: the data of a flow test

A technician tests the slow tractor of this lesson with warm oil at the rated engine speed.

=== "US customary"

    Given: the pump has a displacement of 1.85 in³/rev and rotates at 2,000 rpm at the rated engine speed. The manufacturer specifies a test pressure of 2,250 psi, a flow rate of at least 80% of the theoretical flow rate at this pressure, and a relief valve setting of 2,500 psi. The readings are:

    | Pressure (psi) | Flow rate (gpm) |
    | --- | --- |
    | 200 | 15.8 |
    | 1,000 | 14.1 |
    | 2,000 | 11.9 |
    | 2,250 | 11.3 |
    | 2,480 | Decreases rapidly |

    Find: (a) the theoretical flow rate, (b) the flow rate at the test pressure as a part of the theoretical flow rate, (c) the conclusion, and (d) the hydraulic power at the test pressure.

    Step 1: Theoretical flow rate. It is the displacement of the pump multiplied by the rotational speed of the pump shaft.

    \[
    Q_\text{theoretical} = 1.85\ \frac{\text{in}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 16.0\ \text{gpm}
    \]

    Step 2: Flow rate at the test pressure.

    \[
    \frac{11.3\ \text{gpm}}{16.0\ \text{gpm}} = 0.71 = 71\%
    \]

    Step 3: Conclusion. At 200 psi the pump delivers 15.8 gpm, which is 99% of the theoretical flow rate. At the test pressure it delivers 71%, which is below the specified 80%. The relief valve opens at 2,480 psi, which is at its specified setting. The internal leakage is too large, and the relief valve is in good condition.

    Step 4: Hydraulic power at the test pressure. The flow rate is \( 11.3 \times 231 / 60 = 43.5 \) in³/s.

    \[
    P = 2{,}250\ \frac{\text{lb}}{\text{in}^2} \times 43.5\ \frac{\text{in}^3}{\text{s}} = 97{,}900\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{97{,}900}{6{,}600} = 14.8\ \text{hp}
    \]

=== "SI (metric)"

    Given: the pump has a displacement of 30 cm³/rev and rotates at 2,000 rpm at the rated engine speed. The manufacturer specifies a test pressure of 16 MPa, a flow rate of at least 80% of the theoretical flow rate at this pressure, and a relief valve setting of 17.5 MPa. The readings are:

    | Pressure (MPa) | Flow rate (L/min) |
    | --- | --- |
    | 1.5 | 59.2 |
    | 7 | 53.0 |
    | 14 | 45.0 |
    | 16 | 42.6 |
    | 17.4 | Decreases rapidly |

    Find: (a) the theoretical flow rate, (b) the flow rate at the test pressure as a part of the theoretical flow rate, (c) the conclusion, and (d) the hydraulic power at the test pressure.

    Step 1: Theoretical flow rate. It is the displacement of the pump multiplied by the rotational speed of the pump shaft.

    \[
    Q_\text{theoretical} = 30\ \frac{\text{cm}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 60\ \text{L/min}
    \]

    Step 2: Flow rate at the test pressure.

    \[
    \frac{42.6\ \text{L/min}}{60\ \text{L/min}} = 0.71 = 71\%
    \]

    Step 3: Conclusion. At 1.5 MPa the pump delivers 59.2 L/min, which is 99% of the theoretical flow rate. At the test pressure it delivers 71%, which is below the specified 80%. The relief valve opens at 17.4 MPa, which is at its specified setting. The internal leakage is too large, and the relief valve is in good condition.

    Step 4: Hydraulic power at the test pressure. The flow rate is \( 42.6 / 60{,}000 = 0.00071 \) m³/s.

    \[
    P = 16{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.00071\ \frac{\text{m}^3}{\text{s}} = 11{,}360\ \text{W} = 11.4\ \text{kW}
    \]

The limit of 80% is an example. Each manufacturer states its own limit. Before the pump is replaced, a second test directly after the pump confirms that the leakage is in the pump and not in the tractor DCV (SCV).

## Back to the slow tractor

The question was which measurements show whether the pump, the relief valve or a component after the couplers is at fault.

The measurements are the flow rate and the pressure together, at several pressures, at a constant engine speed and with warm oil. A flow rate that decreases steadily with the pressure shows internal leakage, which is the sign of a worn pump. A flow rate that is normal and then decreases rapidly below the specified setting shows a relief valve that opens early. A normal chart shows that the fault is after the couplers or in another circuit.

On this tractor both symptoms were at different places, the loader and the rear couplers, so a common cause was probable. The test showed 71% of the theoretical flow rate at the test pressure. The owner was right, and now has the data to prove it. The neighbor would have replaced a relief valve that was in good condition.

## Check your understanding

Check your understanding 1: A gauge on a closed line
{ .q-title }

A mechanic connects a pressure gauge to a coupler, holds the lever and reads 2,500 psi (17.5 MPa), which is the specified relief valve setting. The mechanic concludes that the pump is in good condition. Is this conclusion justified?

??? question answer "Answer"
    No. With the line closed, the pump must only replace its internal leakage. A worn pump can do this, and the pressure still reaches the relief valve setting. The reading shows that the relief valve is correct. Only a flow rate under pressure shows the condition of the pump.

Check your understanding 2: The load valve before the start
{ .q-title }

Why must the load valve of a flow tester be open before the engine is started?

??? question answer "Answer"
    With a closed load valve, the pump starts against the full pressure, and at a place without a relief valve between the pump and the tester the pressure has no limit. With the load valve open, the pump starts at low pressure, and the technician increases the pressure in steps.

Check your understanding 3: A test with cold oil
{ .q-title }

A pump delivers 85% of its theoretical flow rate at the test pressure with oil at 50 °F (10 °C). The limit is 80%. Is the pump acceptable?

??? question answer "Answer"
    The test does not show it. Cold oil has a high viscosity and leaks less through the clearances. With oil at operating temperature the same pump delivers less, possibly below the limit. The test is repeated with warm oil.

## What to remember

- A pressure gauge on a closed line tests the relief valve. It does not test the pump.
- A flow meter at low pressure does not test the pump either. A worn pump delivers almost its full flow rate at low pressure.
- A flow tester has a flow meter, a pressure gauge and a load valve in one line. It measures the flow rate while the pump works against pressure.
- The test is made with warm oil, at a constant specified engine speed, and with the load valve open at the start.
- A flow rate that decreases steadily with the pressure shows internal leakage. A flow rate that decreases rapidly below the specified setting shows a relief valve that opens early.
- A test at the couplers includes the tractor DCV (SCV) and the couplers. A test directly after the pump separates them.
- The procedure and the specifications of the manufacturer are the authority.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. A gauge on a closed line indicates the specified relief valve setting. What does this show?**

- The pump is in good condition
- The relief valve opens at its specified setting
- The flow rate of the pump is correct

On a closed line, the pump must only replace its internal leakage. The reading tests the relief valve.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which three components does a flow tester have in one line?**

- A pump, a filter and a gauge
- A relief valve, a DCV and a flow meter
- A flow meter, a pressure gauge and a load valve

The load valve produces the pressure, and the two instruments measure the flow rate and the pressure.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. In a flow test, the flow rate decreases steadily from 16 gpm (60 L/min) at low pressure to 10 gpm (38 L/min) at the test pressure. What is the probable fault?**

- Large internal leakage: a worn pump
- A relief valve that opens early
- A blocked suction strainer

A steady decrease with the pressure is the sign of internal leakage.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Why is a flow test made with the oil at operating temperature?**

- Warm oil protects the flow meter
- Cold oil leaks less through the clearances, so a worn pump can appear acceptable
- The relief valve does not open with cold oil

The internal leakage depends on the viscosity of the oil.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The flow test at the rear couplers is normal, but the loader is slow. Where is the fault probably?**

- In the pump
- In the main relief valve
- In the loader circuit: its valve, its hoses or its cylinders

The test showed that the pump and the relief valve supply the normal flow rate and pressure.
{: .why }
</div>

## Practice questions

Practice 1: Evaluate a test
{ .q-title }

=== "US customary"

    A pump has a theoretical flow rate of 20 gpm at the test speed. At the test pressure of 2,000 psi the flow meter indicates 17.4 gpm. The limit is 80%. Evaluate the pump.

    ??? question answer "Answer"
        \( 17.4 / 20 = 0.87 \), which is 87%. This is above the limit of 80%. The pump is acceptable.

=== "SI (metric)"

    A pump has a theoretical flow rate of 75 L/min at the test speed. At the test pressure of 14 MPa the flow meter indicates 65 L/min. The limit is 80%. Evaluate the pump.

    ??? question answer "Answer"
        \( 65 / 75 = 0.87 \), which is 87%. This is above the limit of 80%. The pump is acceptable.

Practice 2: Name the fault
{ .q-title }

A flow test gives these results: almost the theoretical flow rate from low pressure up to 1,600 psi (11 MPa), and a rapid decrease at this pressure. The specified relief valve setting is 2,500 psi (17.5 MPa). Name the fault, and state three possible causes.

??? question answer "Answer"
    The relief valve opens early. Its setting is too low, its spring is weak or broken, or a particle holds it open.

Practice 3: The engine speed
{ .q-title }

=== "US customary"

    A technician tests a pump of 1.5 in³/rev. The tachometer is not correct: the pump rotates at 1,800 rpm, and the technician believes that it rotates at 2,000 rpm. At the test pressure the flow meter indicates 10.5 gpm. Calculate the volumetric efficiency that the technician reports, and the correct value.

    ??? question answer "Answer"
        Reported: the theoretical flow rate at 2,000 rpm is \( 1.5 \times 2{,}000 / 231 = 13.0 \) gpm, and \( 10.5 / 13.0 = 0.81 \). Correct: at 1,800 rpm it is \( 1.5 \times 1{,}800 / 231 = 11.7 \) gpm, and \( 10.5 / 11.7 = 0.90 \). The wrong speed makes a good pump appear worn.

=== "SI (metric)"

    A technician tests a pump of 25 cm³/rev. The tachometer is not correct: the pump rotates at 1,800 rpm, and the technician believes that it rotates at 2,000 rpm. At the test pressure the flow meter indicates 40 L/min. Calculate the volumetric efficiency that the technician reports, and the correct value.

    ??? question answer "Answer"
        Reported: the theoretical flow rate at 2,000 rpm is 50 L/min, and \( 40 / 50 = 0.80 \). Correct: at 1,800 rpm it is 45 L/min, and \( 40 / 45 = 0.89 \). The wrong speed makes a good pump appear worn.

Practice 4: Heat at the relief valve
{ .q-title }

=== "US customary"

    A technician holds the load valve closed for one minute. The pump delivers 14 gpm through the relief valve at 2,500 psi. Calculate the power that is converted into heat.

    ??? question answer "Answer"
        \( Q = 14 \times 231 / 60 = 53.9 \) in³/s. \( P = 2{,}500 \times 53.9 = 134{,}750\ \text{in} \cdot \text{lb/s} \), which is \( 134{,}750 / 6{,}600 = 20.4 \) hp.

=== "SI (metric)"

    A technician holds the load valve closed for one minute. The pump delivers 52 L/min through the relief valve at 17.5 MPa. Calculate the power that is converted into heat.

    ??? question answer "Answer"
        \( Q = 52 / 60{,}000 = 0.000867 \) m³/s. \( P = 17{,}500{,}000 \times 0.000867 = 15{,}170 \) W, which is 15.2 kW.

Practice 5: Two tests
{ .q-title }

A test at the rear couplers shows 68% of the theoretical flow rate at the test pressure. A second test with the tester directly after the pump shows 91%. Where is the leakage?

??? question answer "Answer"
    The pump is in good condition. The oil is lost between the pump and the couplers: internal leakage in the tractor DCV (SCV), or in another component that is connected to the same pressure line.

## Challenge problem

A technician has only a pressure gauge with a hose and a coupler, and no flow tester. The tractor has a fixed displacement pump, and its loader has two lift cylinders with a bore of 2.5 in (63 mm) and a stroke of 20 in (500 mm). (a) Describe a test with the gauge that checks the relief valve. (b) Describe a method to estimate the flow rate of the pump with the loader and a watch, and state the equation. (c) Explain why the method of (b) can show a worn pump only if the loader carries a heavy load. (d) State two reasons why this estimate is less reliable than a flow test.

??? question "What a good answer includes"
    - (a) Connect the gauge to a coupler, run the engine at the specified speed and hold the lever for a short time. The gauge indicates the pressure at which the relief valve opens. Compare it with the specification.
    - (b) Measure the time for a full lift. The flow rate is the volume of the cap ends of both cylinders divided by the time: \( Q = 2 \times A_\text{piston} \times s / t \).
    - (c) The internal leakage of a worn pump is large only at high pressure. With an empty bucket the pressure is low, and the worn pump delivers almost its full flow rate.
    - (d) The pressure changes during the lift and is not controlled, and the result includes the leakage of the loader valve and the cylinders. The time measurement by hand is also not exact, and the engine speed can decrease under load.


*[DCV]: directional control valve
*[SCV]: selective control valve
*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
