# Lesson 5.5 Pump Efficiency: Leakage, Torque and a Pump Test

<p class="lesson-path">Chapter 5. The Log Splitter: Pumps | Lesson 5.5 of 5</p>

After six seasons, the owner of the log splitter notices a change. The wedge still approaches the log and returns at its normal speed. In a hard log, and most of all after an hour of work when the oil is hot, the wedge now moves much more slowly than it did when the machine was new. The engine speed is the same, and the machine still splits every log that it split before.

The question for this lesson: what has changed inside the pump, and how can a technician prove it with a measurement?

After this lesson, you will be able to:

- Explain why the actual flow rate of a pump is less than its theoretical flow rate.
- Calculate the volumetric efficiency of a pump from a measured flow rate.
- Calculate the torque that the shaft of a pump requires.
- Calculate the shaft power, the hydraulic power and the overall efficiency of a pump.
- Read a chart of flow rate against pressure, and recognize a worn pump on it.
- Describe a pump test with a flow tester.

The lesson builds on earlier lessons: the theoretical flow rate is \( Q = V_d \times N \) (Lesson 5.2); pumps have small internal clearances (Lesson 5.3); the hydraulic power is \( P = p \times Q \) (Lessons 5.1 and 5.4); and oil of low viscosity leaks through clearances more readily (Lesson 2.2).

## Load a pump and measure it

The animation shows a fixed displacement pump that works against a pressure that you set. The chart shows its flow rate, and the bars show where the shaft power goes. The table states the same values.

<iframe class="interactive" src="interactive/pump-performance.html" title="Pump flow rate, power and efficiency: sliders for the shaft speed and the pressure, buttons for the condition of the pump, a checkbox for hot oil, a chart of flow rate against pressure with a point for the present pressure, four power bars, and a table that states the flow rate, the torque, the power and the efficiencies"></iframe>

[Open the animation in a new tab](interactive/pump-performance.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With a **New** pump, increase the pressure from zero to its largest value. Read the actual flow rate at both ends.
3. Select **Worn** and repeat. Then select **Badly worn**. This is the pump of the old log splitter.
4. With the worn pump at a high pressure, select **Hot, thin oil**. Read the flow rate and the heat from leakage.
5. Return to a new pump with oil at its normal temperature. Double the pressure and read the shaft torque. Then change the shaft speed and read the torque again.
6. With a worn pump at high pressure, reduce the shaft speed to its smallest value. Compare the volumetric efficiency with its value at high speed.

## Theoretical and actual flow rate

The moving parts of a pump require small clearances, or they could not move. The oil at the outlet is at high pressure, and the oil at the inlet is at low pressure, so a small quantity of oil always returns through the clearances from the outlet side to the inlet side. This internal leakage never reaches the system.

\[
Q_\text{actual} = Q_\text{theoretical} - Q_\text{leakage}
\]

Three conditions increase the internal leakage. A higher pressure forces more oil through the same clearances. Wear enlarges the clearances. And oil of low viscosity, which is hot oil or oil of an unsuitable grade, passes through the clearances more readily. The shaft speed has little effect on the leakage. At a low shaft speed the theoretical flow rate is small, so the same leakage is a larger part of it.

## Volumetric efficiency

The **volumetric efficiency** is the actual flow rate of a pump divided by its theoretical flow rate:

\[
\eta_v = \frac{Q_\text{actual}}{Q_\text{theoretical}}
\]

A new pump in good condition has a volumetric efficiency of approximately 90% or more at its operating pressure. The value decreases as the pump wears. The volumetric efficiency is the best single indication of the condition of a pump, and it is simple to measure: the measurement requires the flow rate, the shaft speed and the displacement.

## The torque at the pump shaft

The engine must rotate the pump shaft against the pressure. Consider one revolution of the shaft. The pump delivers one displacement of oil, \( V_d \), against the pressure \( p \), so the work on the oil is \( p \times V_d \). The shaft rotates through an angle of \( 2\pi \) radians, so the work of a torque \( T \) is \( T \times 2\pi \). Without friction the two are equal, and the **theoretical torque** is

\[
T_\text{theoretical} = \frac{p \times V_d}{2\pi}
\]

A higher pressure requires a larger torque, and a pump with a larger displacement requires a larger torque at the same pressure. The shaft speed does not appear in this equation.

A real pump also has friction in its bearings, its seals and its sliding parts. The engine must supply the theoretical torque and the friction torque. The **mechanical efficiency** is the theoretical torque divided by the actual torque:

\[
\eta_m = \frac{T_\text{theoretical}}{T_\text{actual}}
\]

## Shaft power, hydraulic power and overall efficiency

The mechanical power at the pump shaft is the torque multiplied by the angular speed of the shaft:

\[
P_\text{shaft} = T \times \omega
\]

The angular speed \( \omega \) is in radians per second. One revolution is \( 2\pi \) radians, and one minute is 60 seconds, so \( \omega = N \times 2\pi / 60 \) with the shaft speed \( N \) in rpm.

The power that the pump gives to the oil is the hydraulic power, \( p \times Q_\text{actual} \). The **overall efficiency** is the hydraulic power at the outlet divided by the mechanical power at the shaft, and it is the product of the two other efficiencies:

\[
\eta_o = \frac{P_\text{hydraulic}}{P_\text{shaft}} = \eta_v \times \eta_m
\]

<figure markdown>
![A diagram of the power in a pump. Shaft power from the engine enters at the left. Most of it leaves at the right as hydraulic power. Two smaller arrows leave downward: heat from friction, which is the mechanical loss, and heat from leakage, which is the volumetric loss.](assets/pump-losses.svg)
<figcaption>Figure 5.5-1. The power in a pump. Both losses are converted into heat in the oil.</figcaption>
</figure>

<p class="table-caption">Table 5.5-1. The three efficiencies of a pump.</p>

| Efficiency | Compares | Loss that it describes |
| --- | --- | --- |
| Volumetric, \( \eta_v \) | The actual flow rate with the theoretical flow rate | Oil that returns through the clearances inside the pump |
| Mechanical, \( \eta_m \) | The theoretical torque with the actual torque | Friction |
| Overall, \( \eta_o = \eta_v \times \eta_m \) | The hydraulic power at the outlet with the mechanical power at the shaft | Both |

Lesson 5.4 used one "efficiency of the pump" of 85%. That value was the overall efficiency.

## The chart of flow rate against pressure

A manufacturer tests a pump at a constant shaft speed and plots its flow rate against the pressure. For a positive displacement pump the line is almost horizontal, and it descends slightly toward higher pressure. The descent is the internal leakage.

The same chart shows the condition of a pump in service. A pump in good condition loses little flow rate between low pressure and its operating pressure. A worn pump delivers almost its full flow rate at low pressure, but its line descends steeply as the pressure increases. For this reason a worn pump can appear to be in good condition without load.

To test a pump, a technician connects a **flow tester**: a flow meter, a pressure gauge and a valve that loads the pump. The technician reads the flow rate at low pressure and at the operating pressure, at the same shaft speed and with the oil at its operating temperature. Chapter 7 covers these instruments.

!!! warning "Safety: a pump test is a task for trained persons"
    A flow test loads the pump to its full operating pressure. The tester must be connected in such a way that a relief valve still protects the pump, and the load valve must be open before the engine starts. Follow the procedure of the machine manufacturer. The injection hazard of Lesson 1.2 applies at every connection.

The [hydraulic dynamometer activity](https://alibulentkoc.github.io/hydraulic-dynamometer/){target="_blank" rel="noopener"} is a separate simulation that follows the power through a pump, a hose, a hydraulic motor and a brake. The torque of the pump and the torque of the motor are both measured, so the losses of each component can be determined at many operating points.

## Worked example: a test of the log splitter pump

A technician tests the pump of the old log splitter with a flow tester, with the oil at operating temperature.

=== "US customary"

    Given: the displacement is 0.71 in³/rev, and the shaft speed is 3,600 rpm. At 2,000 psi the flow meter indicates 9.4 gpm. The mechanical efficiency is 90%.

    Find: (a) the volumetric efficiency, (b) the hydraulic power, (c) the shaft torque, (d) the shaft power and (e) the overall efficiency.

    Step 1: Theoretical flow rate. It is the displacement of the pump multiplied by the rotational speed of the pump shaft.

    \[
    Q_\text{theoretical} = 0.71\ \frac{\text{in}^3}{\text{rev}} \times 3{,}600\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 11.1\ \text{gpm}
    \]

    Step 2: Volumetric efficiency.

    \[
    \eta_v = \frac{9.4\ \text{gpm}}{11.1\ \text{gpm}} = 0.85 = 85\%
    \]

    Step 3: Hydraulic power. The actual flow rate is \( 9.4 \times 231 / 60 = 36.2 \) in³/s.

    \[
    P_\text{hydraulic} = 2{,}000\ \frac{\text{lb}}{\text{in}^2} \times 36.2\ \frac{\text{in}^3}{\text{s}} = 72{,}400\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{72{,}400}{6{,}600} = 11.0\ \text{hp}
    \]

    Step 4: Theoretical torque.

    \[
    T_\text{theoretical} = \frac{p \times V_d}{2\pi} = \frac{2{,}000\ \text{lb/in}^2 \times 0.71\ \text{in}^3}{2\pi} = 226\ \text{in} \cdot \text{lb}
    \]

    Step 5: Actual torque.

    \[
    T_\text{actual} = \frac{226\ \text{in} \cdot \text{lb}}{0.90} = 251\ \text{in} \cdot \text{lb} = 20.9\ \text{lb} \cdot \text{ft}
    \]

    Step 6: Shaft power. The angular speed is \( \omega = 3{,}600 \times 2\pi / 60 = 377 \) rad/s.

    \[
    P_\text{shaft} = 251\ \text{in} \cdot \text{lb} \times 377\ \frac{\text{rad}}{\text{s}} = 94{,}600\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \qquad \frac{94{,}600}{6{,}600} = 14.3\ \text{hp}
    \]

    Step 7: Overall efficiency.

    \[
    \eta_o = \frac{11.0\ \text{hp}}{14.3\ \text{hp}} = 0.77 = 77\% \qquad \text{check: } 0.85 \times 0.90 = 0.77
    \]

    The pump delivers only 85% of its theoretical flow rate at 2,000 psi, so the wedge moves 15% more slowly in a hard log than the calculation of Lesson 5.1 predicts. Of the 14.3 hp at the shaft, 3.3 hp is converted into heat in the oil.

=== "SI (metric)"

    Given: the displacement is 11 cm³/rev, and the shaft speed is 3,600 rpm. At 14 MPa the flow meter indicates 33.7 L/min. The mechanical efficiency is 90%.

    Find: (a) the volumetric efficiency, (b) the hydraulic power, (c) the shaft torque, (d) the shaft power and (e) the overall efficiency.

    Step 1: Theoretical flow rate. It is the displacement of the pump multiplied by the rotational speed of the pump shaft.

    \[
    Q_\text{theoretical} = 11\ \frac{\text{cm}^3}{\text{rev}} \times 3{,}600\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 39.6\ \text{L/min}
    \]

    Step 2: Volumetric efficiency.

    \[
    \eta_v = \frac{33.7\ \text{L/min}}{39.6\ \text{L/min}} = 0.85 = 85\%
    \]

    Step 3: Hydraulic power. The actual flow rate is \( 33.7 / 60{,}000 = 0.000562 \) m³/s.

    \[
    P_\text{hydraulic} = 14{,}000{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000562\ \frac{\text{m}^3}{\text{s}} = 7{,}860\ \text{W} = 7.86\ \text{kW}
    \]

    Step 4: Theoretical torque. The displacement is 0.000011 m³/rev.

    \[
    T_\text{theoretical} = \frac{p \times V_d}{2\pi} = \frac{14{,}000{,}000\ \text{N/m}^2 \times 0.000011\ \text{m}^3}{2\pi} = 24.5\ \text{N} \cdot \text{m}
    \]

    Step 5: Actual torque.

    \[
    T_\text{actual} = \frac{24.5\ \text{N} \cdot \text{m}}{0.90} = 27.2\ \text{N} \cdot \text{m}
    \]

    Step 6: Shaft power. The angular speed is \( \omega = 3{,}600 \times 2\pi / 60 = 377 \) rad/s.

    \[
    P_\text{shaft} = 27.2\ \text{N} \cdot \text{m} \times 377\ \frac{\text{rad}}{\text{s}} = 10{,}260\ \text{W} = 10.3\ \text{kW}
    \]

    Step 7: Overall efficiency.

    \[
    \eta_o = \frac{7.86\ \text{kW}}{10.3\ \text{kW}} = 0.77 = 77\% \qquad \text{check: } 0.85 \times 0.90 = 0.77
    \]

    The pump delivers only 85% of its theoretical flow rate at 14 MPa, so the wedge moves 15% more slowly in a hard log than the calculation of Lesson 5.1 predicts. Of the 10.3 kW at the shaft, 2.4 kW is converted into heat in the oil.

The mechanical efficiency of 90% is an example value. A real test also measures the flow rate at low pressure, at the same shaft speed and oil temperature, for comparison.

## Back to the old log splitter

The question was what has changed inside the pump, and how a technician can prove it.

Six seasons of wear have enlarged the clearances inside the gear pump. At low pressure almost no oil returns through them, so the wedge approaches and returns at its normal speed. At high pressure, and with hot oil of low viscosity, a considerable part of the oil returns from the outlet side to the inlet side, so less oil reaches the cylinder and the wedge is slow in a hard log. The largest force is unchanged, because the relief valve setting and the cylinder are unchanged, so the machine still splits the same logs.

The proof is a flow test at the operating temperature: the flow rate at low pressure, and the flow rate at the operating pressure, at the same shaft speed. A large difference between the two shows that the pump is worn, and the ratio of the measured flow rate to the theoretical flow rate is the volumetric efficiency. The same slow motion under load can also come from internal leakage in the cylinder or the DCV, so the test must be made at the pump.

## Check your understanding

Check your understanding 1: Fast without load, slow with load
{ .q-title }

A loader raises an empty bucket quickly and a full bucket slowly, and the effect is stronger when the oil is hot. Explain, and name the efficiency that has decreased.

??? question answer "Answer"
    The internal leakage of the pump, or of another component, increases with the pressure and with the temperature of the oil. With an empty bucket the pressure is low and almost the full flow rate reaches the cylinders. With a full bucket the pressure is high and part of the oil returns through the clearances. The volumetric efficiency has decreased.

Check your understanding 2: Torque and speed
{ .q-title }

The pressure at the outlet of a fixed displacement pump is constant, and the shaft speed doubles. What happens to (a) the shaft torque and (b) the shaft power?

??? question answer "Answer"
    (a) The torque does not change, because \( T = p \times V_d / 2\pi \) contains no speed. (b) The power doubles, because \( P = T \times \omega \).

Check your understanding 3: A test at low pressure
{ .q-title }

A technician measures the flow rate of a pump with the load valve open, finds almost the theoretical value and concludes that the pump is in good condition. Is this conclusion justified?

??? question answer "Answer"
    No. At low pressure even a badly worn pump delivers almost its full flow rate. The pump must also be measured at its operating pressure, with the oil at operating temperature.

## What to remember

- The actual flow rate of a pump is its theoretical flow rate minus the internal leakage. The leakage increases with pressure, with wear and with oil of low viscosity.
- The volumetric efficiency is \( \eta_v = Q_\text{actual} / Q_\text{theoretical} \). It is the best indication of the condition of a pump.
- The theoretical torque at the shaft is \( T = p \times V_d / 2\pi \). The mechanical efficiency accounts for friction.
- The shaft power is \( P = T \times \omega \), and the hydraulic power is \( P = p \times Q_\text{actual} \).
- The overall efficiency is \( \eta_o = \eta_v \times \eta_m \). The losses are converted into heat in the oil.
- A worn pump delivers almost its full flow rate at low pressure and much less at high pressure. A flow test at the operating pressure and temperature shows this.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. A pump has a theoretical flow rate of 20 gpm (80 L/min) and delivers 17 gpm (68 L/min) at its operating pressure. What is its volumetric efficiency?**

- 118%
- 85%
- 15%

The volumetric efficiency is the actual flow rate divided by the theoretical flow rate.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which change does not increase the internal leakage of a pump noticeably?**

- A higher outlet pressure
- Hotter, thinner oil
- A higher shaft speed

The leakage depends on the pressure, the clearances and the viscosity. The shaft speed has little effect on it.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. The outlet pressure of a fixed displacement pump doubles. What happens to the theoretical shaft torque?**

- It doubles
- It stays the same
- It is four times as large

The theoretical torque is the pressure multiplied by the displacement, divided by \( 2\pi \).
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. A pump has a volumetric efficiency of 90% and a mechanical efficiency of 90%. What is its overall efficiency?**

- 90%
- 81%
- 180%

The overall efficiency is the product of the two: 0.90 × 0.90 = 0.81.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. How does a worn pump appear on a chart of flow rate against pressure?**

- Its line is lower by the same amount at every pressure
- Its line rises as the pressure increases
- Its line starts near the theoretical flow rate and descends steeply as the pressure increases

The internal leakage of a worn pump is small at low pressure and large at high pressure.
{: .why }
</div>

## Practice questions

Practice 1: Volumetric efficiency from a test
{ .q-title }

=== "US customary"

    A pump has a displacement of 1.5 in³/rev and rotates at 2,000 rpm. At 2,500 psi a flow meter indicates 12.0 gpm. Calculate (a) the theoretical flow rate and (b) the volumetric efficiency.

    ??? question answer "Answer"
        (a) \( 1.5 \times 2{,}000 / 231 = 13.0 \) gpm. (b) \( 12.0 / 13.0 = 0.92 \), which is 92%.

=== "SI (metric)"

    A pump has a displacement of 25 cm³/rev and rotates at 2,000 rpm. At 17.5 MPa a flow meter indicates 46 L/min. Calculate (a) the theoretical flow rate and (b) the volumetric efficiency.

    ??? question answer "Answer"
        (a) \( 25 \times 2{,}000 / 1{,}000 = 50 \) L/min. (b) \( 46 / 50 = 0.92 \), which is 92%.

Practice 2: Shaft torque
{ .q-title }

=== "US customary"

    A pump of 2.0 in³/rev works against 3,000 psi. Its mechanical efficiency is 92%. Calculate (a) the theoretical torque and (b) the actual torque, in \( \text{lb} \cdot \text{ft} \).

    ??? question answer "Answer"
        (a) \( 3{,}000 \times 2.0 / 2\pi = 955\ \text{in} \cdot \text{lb} \). (b) \( 955 / 0.92 = 1{,}038\ \text{in} \cdot \text{lb} \), which is \( 86.5\ \text{lb} \cdot \text{ft} \).

=== "SI (metric)"

    A pump of 32 cm³/rev works against 20 MPa. Its mechanical efficiency is 92%. Calculate (a) the theoretical torque and (b) the actual torque.

    ??? question answer "Answer"
        (a) \( 20{,}000{,}000 \times 0.000032 / 2\pi = 102\ \text{N} \cdot \text{m} \). (b) \( 102 / 0.92 = 111\ \text{N} \cdot \text{m} \).

Practice 3: Shaft power
{ .q-title }

=== "US customary"

    The pump of Practice 2 rotates at 1,800 rpm. Calculate the shaft power in horsepower.

    ??? question answer "Answer"
        \( \omega = 1{,}800 \times 2\pi / 60 = 188.5 \) rad/s. \( P = 1{,}038 \times 188.5 = 195{,}700\ \text{in} \cdot \text{lb/s} \), which is \( 195{,}700 / 6{,}600 = 29.6 \) hp.

=== "SI (metric)"

    The pump of Practice 2 rotates at 1,800 rpm. Calculate the shaft power in kilowatts.

    ??? question answer "Answer"
        \( \omega = 1{,}800 \times 2\pi / 60 = 188.5 \) rad/s. \( P = 111 \times 188.5 = 20{,}900 \) W, which is 20.9 kW.

Practice 4: Overall efficiency
{ .q-title }

A pump receives 30 hp (22 kW) at its shaft and delivers 25 hp (18.3 kW) of hydraulic power. (a) Calculate the overall efficiency. (b) State what becomes of the difference.

??? question answer "Answer"
    (a) \( 25 / 30 = 0.83 \) (\( 18.3 / 22 = 0.83 \)), which is 83%. (b) The difference of 5 hp (3.7 kW) is converted into heat in the oil, by friction and by internal leakage.

Practice 5: Two tests
{ .q-title }

A technician measures a pump at the same shaft speed and oil temperature. At 200 psi (1.4 MPa) the flow rate is 15.8 gpm (60 L/min). At 2,500 psi (17.5 MPa) it is 11.5 gpm (43.5 L/min). The theoretical flow rate is 16 gpm (60.5 L/min). Evaluate the condition of the pump.

??? question answer "Answer"
    At low pressure the pump delivers almost its theoretical flow rate. At the operating pressure the volumetric efficiency is \( 11.5 / 16 = 0.72 \), which is 72%. The large decrease with pressure shows large internal clearances. The pump is worn.

## Challenge problem

The owner of the old log splitter considers two repairs: a new pump of the same size, or an oil of a higher viscosity grade in the worn pump. The worn pump has a displacement of 0.71 in³/rev (11 cm³/rev) at 3,600 rpm, and at 2,000 psi (14 MPa) with hot oil its volumetric efficiency is 70%. (a) Calculate the actual flow rate of the worn pump at this pressure. (b) Calculate the hydraulic power that is lost through internal leakage at this pressure. (c) Explain why the thicker oil improves the flow rate under load, and name one disadvantage of this choice with reference to Chapter 2. (d) State which repair you recommend, and why.

??? question "What a good answer includes"
    - US customary: (a) the theoretical flow rate is 11.1 gpm, so the actual flow rate is 0.70 × 11.1 = 7.7 gpm. (b) The leakage is 3.3 gpm, which is 12.8 in³/s. The lost power is 2,000 × 12.8 = \( 25{,}600\ \text{in} \cdot \text{lb/s} \), which is 3.9 hp.
    - SI: (a) the theoretical flow rate is 39.6 L/min, so the actual flow rate is 0.70 × 39.6 = 27.7 L/min. (b) The leakage is 11.9 L/min, which is 0.000198 m³/s. The lost power is 14,000,000 × 0.000198 = 2,770 W, which is 2.8 kW.
    - (c) Oil of higher viscosity passes through the enlarged clearances less readily, so the internal leakage decreases. The disadvantage is at a cold start: the thicker oil may exceed the viscosity limit of the pump, so the pump does not fill and cavitates.
    - (d) A new pump. The thicker oil reduces the symptom, but the clearances continue to increase, the lost power continues to heat the oil, and the cold start becomes more difficult.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[DCV]: directional control valve
