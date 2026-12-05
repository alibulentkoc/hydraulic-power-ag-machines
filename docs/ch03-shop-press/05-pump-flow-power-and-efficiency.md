# Lesson 3.5 Pump Flow, Power and Efficiency

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.5 of 11</p>

**A practical question.** A loader works well in the morning. After an hour of work the oil is hot, and the loader raises a full bucket slowly. It still raises an empty bucket quickly. The engine speed is the same. What is wrong?

## What you will be able to do

After this lesson, you will be able to:

- Explain why the actual flow of a pump is lower than its theoretical flow.
- Name three things that increase the leakage inside a pump.
- Calculate the volumetric efficiency of a pump from a flow measurement.
- Calculate the torque and the power that a pump takes from the engine.
- Explain mechanical efficiency and overall efficiency.
- Read a chart of pump flow against pressure and use it to judge the condition of a pump.

## Before you start

This lesson uses these ideas:

- Theoretical flow: \( Q = V_d \times N \) (Lesson 3.3).
- Hydraulic power: \( P = p \times Q \), and efficiency as power out divided by power in (Lesson 4.4).
- Thin oil leaks more easily through small clearances (Lessons 3.9 and 3.10).

One new term is needed. **Torque** is a turning effort. It is a force multiplied by its distance from the center of the shaft. A force of 10 lb at the end of a wrench that is 1 ft long gives a torque of 10 lb-ft. In SI units, a force of 10 N at 1 m gives 10 N-m.

## Theoretical flow and actual flow

The moving parts of a pump need small clearances, or they would not turn. At the outlet the oil is at high pressure, and at the inlet it is at low pressure. So a little oil always leaks back through the clearances, from the outlet side to the inlet side. This oil never reaches the system.

\[
Q_\text{actual} = Q_\text{theoretical} - Q_\text{leakage}
\]

Three things increase the leakage:

- **Pressure.** A higher pressure pushes more oil through the same clearances.
- **Wear.** Wear makes the clearances larger.
- **Thin oil.** Hot oil, or oil of too low a viscosity grade, passes through the clearances more easily.

The shaft speed changes the leakage very little. At a low speed the theoretical flow is small, so the same leakage is a larger share of it.

## Volumetric efficiency

The **volumetric efficiency** states how much of the theoretical flow reaches the outlet:

\[
\eta_v = \frac{Q_\text{actual}}{Q_\text{theoretical}}
\]

The symbol \( \eta \) is the Greek letter eta. A new pump in good condition has a volumetric efficiency of about 90% or more at its working pressure. The value falls as the pump wears.

Volumetric efficiency is the best single measure of the condition of a pump. It is also easy to measure: you need the flow, the shaft speed and the displacement.

## Torque to turn the pump

The engine must turn the pump shaft against the pressure. Think about one turn of the shaft:

- The pump moves one displacement of oil, \( V_d \), against the pressure \( p \). The work on the oil is \( p \times V_d \).
- The shaft turns through one full circle, which is an angle of \( 2\pi \) radians. The work that a torque \( T \) does in one turn is \( T \times 2\pi \).

With no friction these are equal, so the **theoretical torque** is

\[
T_\text{theoretical} = \frac{p \times V_d}{2\pi}
\]

More pressure needs more torque. A larger pump needs more torque at the same pressure. The speed is not in this equation.

A real pump also has friction in its bearings, its seals and its sliding parts. The engine must supply the theoretical torque and the friction torque. The **mechanical efficiency** compares the two:

\[
\eta_m = \frac{T_\text{theoretical}}{T_\text{actual}}
\]

## Power in, power out and overall efficiency

The power that the engine gives to the pump shaft is the torque multiplied by the angular speed:

\[
P_\text{shaft} = T \times \omega
\]

The angular speed \( \omega \) (omega) is in radians per second. One turn is \( 2\pi \) radians and one minute is 60 seconds, so \( \omega = N \times 2\pi / 60 \) with \( N \) in rpm.

The power that the pump gives to the oil is the hydraulic power, \( p \times Q_\text{actual} \). The **overall efficiency** is the power out divided by the power in:

\[
\eta_o = \frac{P_\text{hydraulic}}{P_\text{shaft}} = \eta_v \times \eta_m
\]

<figure markdown>
![A diagram of the power in a pump. Shaft power from the engine enters at the left. Most of it leaves at the right as hydraulic power. Two smaller arrows leave downward: heat from friction, which is the mechanical loss, and heat from leakage, which is the volumetric loss.](assets/pump-losses.svg)
<figcaption>Figure 3.5-1. Where the power goes in a pump. Both losses become heat in the oil.</figcaption>
</figure>

<p class="table-caption">Table 3.5-1. The three efficiencies of a pump.</p>

| Efficiency | Compares | Loss that it describes |
| --- | --- | --- |
| Volumetric, \( \eta_v \) | Actual flow with theoretical flow | Oil that leaks back inside the pump |
| Mechanical, \( \eta_m \) | Theoretical torque with actual torque | Friction |
| Overall, \( \eta_o = \eta_v \times \eta_m \) | Hydraulic power out with shaft power in | Both |

Lesson 4.4 used one "pump efficiency" of 85%. That was the overall efficiency.

## The flow and pressure chart

A manufacturer tests a pump at a constant speed and plots its flow against the pressure. For a positive displacement pump the line is almost level, and it falls a little to the right. The fall is the leakage.

The same chart shows the condition of a pump in service:

- A pump in good condition loses little flow between low pressure and its working pressure.
- A worn pump gives almost its full flow at low pressure, but its line falls steeply as the pressure rises.

This is why a worn pump can seem healthy with no load. To test a pump, a technician connects a **flow tester**: a flow meter, a pressure gauge and a valve that loads the pump. The technician reads the flow at low pressure and at the working pressure, at the same speed and with the oil at its working temperature.

!!! warning "Pump tests are for trained people"
    A flow test loads the pump to its full working pressure. The tester must be connected so that a relief valve still protects the pump, and the load valve must be opened before the engine starts. Follow the procedure of the machine manufacturer. The injection hazard of Lesson 1.2 applies to every connection.

## See it work

A fixed displacement pump works against a pressure that you set. The chart shows its flow, and the bars show where the shaft power goes. Predict first, then try each step.

<iframe class="interactive" src="interactive/pump-performance.html" title="Pump flow, power and efficiency: sliders for the shaft speed and the pressure, buttons for the pump condition, a checkbox for hot oil, a chart of flow against pressure with a point for the present pressure, four power bars, and a table that states the flow, the torque, the power and the efficiencies"></iframe>

[Open the animation in a new tab](interactive/pump-performance.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With a **New** pump, move the pressure from zero to its largest value. Read the actual flow at both ends.
3. Choose **Worn** and repeat. Then choose **Badly worn**.
4. With the worn pump at a high pressure, select **Hot, thin oil**. Read the flow and the heat from leakage.
5. Return to a new pump with oil at its normal temperature. Double the pressure and read the shaft torque. Then change the speed and read the torque again.
6. Lower the shaft speed to its smallest value with a worn pump at high pressure. Compare the volumetric efficiency with the value at high speed.

The table beside the drawing states the same results as text.

!!! example "Full simulation"
    The [hydraulic dynamometer activity](https://alibulentkoc.github.io/hydraulic-dynamometer/){target="_blank" rel="noopener"} follows the power through a pump, a hose, a hydraulic motor and a brake. The torque of the pump and of the motor are both measured, so you can find the losses of each part at many operating points.

## Worked example: a pump test

A technician tests the pump of a tractor with a flow tester.

=== "US customary"

    **Given:** the displacement is 1.5 in³/rev. The shaft speed is 2,000 rpm. At 2,500 psi the flow meter reads 12.0 gpm. The mechanical efficiency is 92%.

    **Find:** (a) the volumetric efficiency, (b) the hydraulic power, (c) the shaft torque, (d) the shaft power and (e) the overall efficiency.

    **Step 1. Theoretical flow.**

    \[
    Q_\text{theoretical} = 1.5\ \frac{\text{in}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{gal}}{231\ \text{in}^3} = 13.0\ \text{gpm}
    \]

    **Step 2. Volumetric efficiency.**

    \[
    \eta_v = \frac{12.0\ \text{gpm}}{13.0\ \text{gpm}} = 0.924 = 92.4\%
    \]

    **Step 3. Hydraulic power.** Change the actual flow to in³/s, multiply by the pressure, and change to horsepower.

    \[
    Q = 12.0\ \frac{\text{gal}}{\text{min}} \times \frac{231\ \text{in}^3}{1\ \text{gal}} \times \frac{1\ \text{min}}{60\ \text{s}} = 46.2\ \frac{\text{in}^3}{\text{s}}
    \]

    \[
    P_\text{hydraulic} = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 46.2\ \frac{\text{in}^3}{\text{s}} = 115{,}500\ \frac{\text{in} \cdot \text{lb}}{\text{s}} \times \frac{1\ \text{hp}}{6{,}600\ \text{in} \cdot \text{lb/s}} = 17.5\ \text{hp}
    \]

    **Step 4. Theoretical torque.**

    \[
    T_\text{theoretical} = \frac{p \times V_d}{2\pi} = \frac{2{,}500\ \text{lb/in}^2 \times 1.5\ \text{in}^3}{2\pi} = 597\ \text{in} \cdot \text{lb}
    \]

    **Step 5. Actual torque.**

    \[
    T_\text{actual} = \frac{597\ \text{in} \cdot \text{lb}}{0.92} = 649\ \text{in} \cdot \text{lb} = 54.1\ \text{lb} \cdot \text{ft}
    \]

    **Step 6. Shaft power.** First the angular speed:

    \[
    \omega = 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{2\pi\ \text{rad}}{1\ \text{rev}} \times \frac{1\ \text{min}}{60\ \text{s}} = 209.4\ \frac{\text{rad}}{\text{s}}
    \]

    \[
    P_\text{shaft} = 649\ \text{in} \cdot \text{lb} \times 209.4\ \frac{\text{rad}}{\text{s}} = 135{,}900\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 20.6\ \text{hp}
    \]

    **Step 7. Overall efficiency.**

    \[
    \eta_o = \frac{17.5\ \text{hp}}{20.6\ \text{hp}} = 0.85 = 85\%
    \]

    **Check:** \( \eta_v \times \eta_m = 0.924 \times 0.92 = 0.85 \). The two results agree.

    **What the answer means:** the pump takes 20.6 hp from the engine and gives 17.5 hp to the oil. About 3 hp becomes heat. One gallon per minute of the theoretical flow leaks back inside the pump at this pressure.

=== "SI (metric)"

    **Given:** the displacement is 25 cm³/rev. The shaft speed is 2,000 rpm. At 17.5 MPa (175 bar) the flow meter reads 46 L/min. The mechanical efficiency is 92%.

    **Find:** (a) the volumetric efficiency, (b) the hydraulic power, (c) the shaft torque, (d) the shaft power and (e) the overall efficiency.

    **Step 1. Theoretical flow.**

    \[
    Q_\text{theoretical} = 25\ \frac{\text{cm}^3}{\text{rev}} \times 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{1\ \text{L}}{1{,}000\ \text{cm}^3} = 50\ \text{L/min}
    \]

    **Step 2. Volumetric efficiency.**

    \[
    \eta_v = \frac{46\ \text{L/min}}{50\ \text{L/min}} = 0.92 = 92\%
    \]

    **Step 3. Hydraulic power.** Change the actual flow to m³/s and multiply by the pressure in pascals.

    \[
    Q = 46\ \frac{\text{L}}{\text{min}} \times \frac{1\ \text{m}^3}{1{,}000\ \text{L}} \times \frac{1\ \text{min}}{60\ \text{s}} = 0.000767\ \frac{\text{m}^3}{\text{s}}
    \]

    \[
    P_\text{hydraulic} = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000767\ \frac{\text{m}^3}{\text{s}} = 13{,}420\ \text{W} = 13.4\ \text{kW}
    \]

    **Step 4. Theoretical torque.** The displacement is 25 cm³ = 0.000025 m³.

    \[
    T_\text{theoretical} = \frac{p \times V_d}{2\pi} = \frac{17{,}500{,}000\ \text{N/m}^2 \times 0.000025\ \text{m}^3}{2\pi} = 69.6\ \text{N} \cdot \text{m}
    \]

    **Step 5. Actual torque.**

    \[
    T_\text{actual} = \frac{69.6\ \text{N} \cdot \text{m}}{0.92} = 75.7\ \text{N} \cdot \text{m}
    \]

    **Step 6. Shaft power.** First the angular speed:

    \[
    \omega = 2{,}000\ \frac{\text{rev}}{\text{min}} \times \frac{2\pi\ \text{rad}}{1\ \text{rev}} \times \frac{1\ \text{min}}{60\ \text{s}} = 209.4\ \frac{\text{rad}}{\text{s}}
    \]

    \[
    P_\text{shaft} = 75.7\ \text{N} \cdot \text{m} \times 209.4\ \frac{\text{rad}}{\text{s}} = 15{,}850\ \text{W} = 15.9\ \text{kW}
    \]

    **Step 7. Overall efficiency.**

    \[
    \eta_o = \frac{13.4\ \text{kW}}{15.9\ \text{kW}} = 0.85 = 85\%
    \]

    **Check:** \( \eta_v \times \eta_m = 0.92 \times 0.92 = 0.85 \). The two results agree.

    **What the answer means:** the pump takes 15.9 kW from the engine and gives 13.4 kW to the oil. About 2.4 kW becomes heat. Four liters per minute of the theoretical flow leak back inside the pump at this pressure.

**Assumptions:** the speed, the pressure and the oil temperature are steady during the test. The mechanical efficiency of 92% is an example value. A radian has no unit of its own, so a torque multiplied by rad/s gives a power directly: in-lb/s or N-m/s.

## Check your understanding

??? question "Check your understanding 1: Full flow with no load"
    A pump is tested with the outlet open to the reservoir, at almost zero pressure. It gives its full theoretical flow. Does this show that the pump is in good condition?

    **Answer:** no.

    **Why:** leakage inside the pump needs pressure to push it. At zero pressure even a badly worn pump gives almost its full flow. The pump must be tested at its working pressure.

??? question "Check your understanding 2: Speed and torque"
    The pressure stays the same and the shaft speed doubles. What happens to (a) the torque and (b) the shaft power?

    **Answer:** (a) the torque stays the same. (b) The power doubles.

    **Why:** the torque depends on the pressure and the displacement, not on the speed. Power is torque multiplied by speed.

    **A common wrong answer** is "the torque doubles." The pressure sets the torque. The speed sets the flow.

??? question "Check your understanding 3: Where the lost power goes"
    A pump has an overall efficiency of 85%. Where does the other 15% of the shaft power go?

    **Answer:** it becomes heat in the oil and in the pump.

    **Why:** oil that leaks from high pressure to low pressure does no work, and friction does no useful work. Both turn power into heat.

## On the farm

**The answer to the practical question.** The pump is worn. In the morning the oil is cool and thick, and little of it leaks through the worn clearances. When the oil is hot and thin, much more leaks back. The leakage also needs pressure: a full bucket means high pressure and much leakage, and an empty bucket means low pressure and little leakage. So the loader is slow only when the oil is hot and the load is heavy. A flow test at working pressure and temperature confirms it. A leak inside a cylinder or a valve can give similar signs, so test before you replace the pump.

**Wear makes heat, and heat makes wear.** The leakage inside a worn pump becomes heat. Hotter oil is thinner and leaks more. A badly worn pump can overheat a system that was cool when it was new.

**Pump size and engine power.** A larger pump gives more flow, but it also needs more torque at the same pressure. A pump that is too large for the engine can slow or stall the engine when a function reaches high pressure.

## Common mistakes

- **Testing a pump with no load.** A worn pump gives almost its full flow at low pressure.
- **Expecting the speed to change the torque.** Pressure and displacement set the torque. Speed sets the flow.
- **Using rpm in the power equation.** Change the speed to radians per second first.
- **Multiplying where you should divide.** The shaft power is the hydraulic power divided by the overall efficiency.
- **Replacing the pump before testing.** A leak in a cylinder or a valve gives similar signs.

## Key points

- Oil leaks back through the clearances inside a pump. The actual flow is lower than the theoretical flow.
- Leakage grows with pressure, with wear and with thin oil.
- Volumetric efficiency: \( \eta_v = Q_\text{actual} / Q_\text{theoretical} \). It shows the condition of the pump.
- Theoretical torque: \( T = p \times V_d / (2\pi) \). Pressure sets the torque. Speed sets the flow.
- Shaft power: \( P = T \times \omega \), with \( \omega = N \times 2\pi / 60 \).
- Overall efficiency: \( \eta_o = \eta_v \times \eta_m \) = hydraulic power out divided by shaft power in.
- A worn pump looks healthy at low pressure. Test it at working pressure and temperature.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Why is the actual flow of a pump lower than its theoretical flow?**

- Oil leaks back inside the pump
- The oil is compressed to half its volume
- The relief valve is always open

A little oil passes through the clearances from the outlet side to the inlet side.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. Which of these increases the leakage inside a pump?**

- A lower pressure
- Cold, thick oil
- Wear

Leakage grows with pressure, with wear and with thin oil.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. How do you calculate the volumetric efficiency?**

- Actual flow divided by theoretical flow
- Theoretical flow divided by actual flow
- Pressure multiplied by flow

It is the share of the theoretical flow that reaches the outlet.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What sets the torque that turns a pump?**

- The shaft speed
- The pressure and the displacement
- The oil level

T = p x V_d / (2 pi). The speed is not in this equation.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. A pump has a volumetric efficiency of 90% and a mechanical efficiency of 90%. What is its overall efficiency?**

- 90%
- 81%
- 180%

Multiply the two: 0.90 x 0.90 = 0.81.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Volumetric efficiency"
    === "US customary"

        A pump of 2.0 in³/rev turns at 1,800 rpm. At its working pressure it gives 14.2 gpm. What is its volumetric efficiency?

        **Answer:** \( Q_\text{theoretical} = 2.0 \times 1{,}800 / 231 = 15.6 \) gpm. \( \eta_v = 14.2 / 15.6 = 0.91 = 91\% \).

    === "SI (metric)"

        A pump of 32 cm³/rev turns at 1,800 rpm. At its working pressure it gives 52 L/min. What is its volumetric efficiency?

        **Answer:** \( Q_\text{theoretical} = 32 \times 1{,}800 / 1{,}000 = 57.6 \) L/min. \( \eta_v = 52 / 57.6 = 0.90 = 90\% \).

??? question "Practice 2: Theoretical torque"
    === "US customary"

        A pump of 1.0 in³/rev works against 2,000 psi. What is the theoretical torque in in-lb and in lb-ft?

        **Answer:** \( T = 2{,}000 \times 1.0 / (2\pi) = 318 \) in-lb. \( 318 / 12 = 26.5 \) lb-ft.

    === "SI (metric)"

        A pump of 16 cm³/rev works against 14 MPa. What is the theoretical torque in N-m?

        **Answer:** \( V_d = 0.000016 \) m³. \( T = 14{,}000{,}000 \times 0.000016 / (2\pi) = 35.7 \) N-m.

??? question "Practice 3: Engine power"
    === "US customary"

        A pump gives 10 gpm at 2,000 psi. Its overall efficiency is 82%. What power does it take from the engine?

        **Answer:** \( Q = 10 \times 231 / 60 = 38.5 \) in³/s. \( P_\text{hydraulic} = 2{,}000 \times 38.5 / 6{,}600 = 11.7 \) hp. \( P_\text{shaft} = 11.7 / 0.82 = 14.2 \) hp.

    === "SI (metric)"

        A pump gives 40 L/min at 14 MPa. Its overall efficiency is 82%. What power does it take from the engine?

        **Answer:** \( Q = 40 / 60{,}000 = 0.000667 \) m³/s. \( P_\text{hydraulic} = 14{,}000{,}000 \times 0.000667 = 9{,}330 \) W = 9.3 kW. \( P_\text{shaft} = 9.3 / 0.82 = 11.4 \) kW.

??? question "Practice 4: Read a pump test"
    === "US customary"

        A pump is tested at a constant speed with hot oil. It gives 11.5 gpm at 200 psi and 8.6 gpm at 2,500 psi. (a) What share of the low-pressure flow remains at 2,500 psi? (b) What does this show?

        **Answer:** (a) \( 8.6 / 11.5 = 0.75 = 75\% \). (b) One quarter of the flow leaks back inside the pump at working pressure. The pump is badly worn.

    === "SI (metric)"

        A pump is tested at a constant speed with hot oil. It gives 44 L/min at 1.5 MPa and 33 L/min at 17.5 MPa. (a) What share of the low-pressure flow remains at 17.5 MPa? (b) What does this show?

        **Answer:** (a) \( 33 / 44 = 0.75 = 75\% \). (b) One quarter of the flow leaks back inside the pump at working pressure. The pump is badly worn.

??? question "Practice 5: Overall efficiency"
    A pump has a volumetric efficiency of 90% and a mechanical efficiency of 93%. What is its overall efficiency?

    **Answer:** \( 0.90 \times 0.93 = 0.837 \), about 84%.

??? question "Practice 6: Three causes"
    Name three things that increase the leakage inside a pump, and state which of them an operator can change during a working day.

    **Answer:** higher pressure, wear and thin oil. The operator can lower the pressure by carrying a lighter load, and can keep the oil from overheating: keep the oil cooler clean and do not hold a lever against the relief valve. Wear can only be repaired.

??? question "Practice 7: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** the pump is worn, so oil leaks back through its clearances. The leakage is largest when the oil is hot and thin and the pressure is high, which is the case with a full bucket after an hour of work. With cool oil or a light load the leakage is small, and the loader seems normal.

## Challenge problem

A pump has a displacement of 2.0 in³/rev (32 cm³/rev) and turns at 2,200 rpm. A flow test with hot oil gives 18.1 gpm at 300 psi and 15.2 gpm at 2,500 psi (68 L/min at 2 MPa and 57 L/min at 17.5 MPa). The shop repairs a pump when its volumetric efficiency at working pressure is below 85%. Find the volumetric efficiency at each pressure and decide.

??? question "What a good answer includes"
    - US customary: the theoretical flow is 2.0 x 2,200 / 231 = 19.0 gpm. At 300 psi: 18.1 / 19.0 = 95%. At 2,500 psi: 15.2 / 19.0 = 80%.
    - SI: the theoretical flow is 32 x 2,200 / 1,000 = 70.4 L/min. At 2 MPa: 68 / 70.4 = 97%. At 17.5 MPa: 57 / 70.4 = 81%.
    - The pump looks healthy at low pressure but is below 85% at working pressure, so it needs repair.
    - A note that the test must be at working temperature, and that a cylinder or valve leak should be ruled out.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[hp]: horsepower
*[kW]: kilowatts
