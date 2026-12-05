# Lesson 11.1 How a Flow Control Valve Sets the Speed

<p class="lesson-path">Chapter 11. The Scissor Lift Table: Flow Control Valves | Lesson 11.1 of 2</p>

**A practical question.** The wing of an implement folds too fast and slams into its stop. The owner fits a needle valve in the hose and closes it part of the way. The wing now folds gently when it is empty. With soil stuck on the wing, it folds much slower, and the oil runs hotter than before. Why does the speed change with the load, and where does the heat come from?

## What you will be able to do

After this lesson, you will be able to:

- Explain how a restriction limits flow.
- State how the flow through a restriction changes with the pressure difference across it.
- Describe a fixed orifice, a needle valve and a flow control valve with a check valve.
- Explain where the rest of the pump flow goes when a flow control valve limits the flow.
- Explain what a pressure-compensated flow control valve does.
- Calculate the heat that a flow control valve circuit makes.

## Before you start

This lesson uses these ideas:

- Flow sets the speed of an actuator (Lesson 5.3).
- The continuity equation: oil moves faster through a smaller area (Lesson 5.3).
- A fixed pump cannot reduce its flow. Flow through an open relief valve becomes heat (Lessons 4.1 and 5.1).
- Hydraulic power is \( P = p \times Q \).

## A restriction

A **restriction** is a small opening in a line. It is also called an **orifice**. Oil must speed up to pass through it, and this takes pressure. So the pressure after the restriction is lower than the pressure before it. The difference is the **pressure difference**, \( \Delta p \).

Two things set the flow through a restriction:

- **The size of the opening.** A larger opening passes more flow.
- **The pressure difference across it.** A larger pressure difference pushes more flow through.

The flow does not rise in proportion to the pressure difference. It rises with its **square root**:

\[
\frac{Q_2}{Q_1} = \sqrt{\frac{\Delta p_2}{\Delta p_1}}
\]

Four times the pressure difference gives twice the flow. One quarter of the pressure difference gives half the flow.

The pressure that is lost in a restriction does no work. It becomes heat: \( P = \Delta p \times Q \).

## Three simple valves

<figure markdown>
![Four ISO symbols. A fixed orifice: two arcs that narrow the line. A needle valve: the same with an arrow across it. A flow control valve with a check valve: a needle valve with a check valve beside it. A pressure-compensated flow control valve: a needle valve in a box with a small arrow on the flow line.](assets/flow-control-symbols.svg)
<figcaption>Figure 11.1-1. ISO symbols for flow control valves. The arrow across a symbol means "adjustable".</figcaption>
</figure>

<p class="table-caption">Table 11.1-1. Simple flow control valves.</p>

| Valve | What it is | Typical use |
| --- | --- | --- |
| Fixed orifice | A plate or a fitting with a small hole | A fixed limit on speed, for example in the port of a cylinder |
| Needle valve | A pointed stem that closes a hole as it is turned in | An adjustable limit on speed in both directions |
| Flow control valve with a check valve | A needle valve with a check valve beside it | A limit on speed in one direction and free flow in the other |

## Where the rest of the flow goes

A flow control valve does not make the pump give less oil. A fixed pump still gives its full flow. The valve only limits how much of it can pass.

Follow what happens when the valve is closed part of the way:

1. Less oil can pass the valve than the pump gives.
2. The pressure before the valve rises.
3. At the relief valve setting, the relief valve opens.
4. The valve passes the flow that the relief valve pressure can push through it. The rest of the pump flow goes through the relief valve.

So the pump works at the relief valve pressure the whole time, even with a light load. Two streams make heat: the oil through the relief valve, and the oil that loses pressure in the flow control valve. This answers the second part of the practical question.

!!! note "A flow control valve wastes power on purpose"
    With a fixed pump, a simple flow control valve sets the speed by turning the power that is not needed into heat. This is acceptable for small flows and for motions that last a short time. For a large flow or a long working time, a variable pump or a different circuit is better (Lesson 11.2 and Chapter 19).

## Why the speed changes with the load

The pressure after the valve is the pressure that the load needs. The pressure before the valve is the relief valve setting. So the pressure difference across the valve is

\[
\Delta p = p_\text{relief valve} - p_\text{load}
\]

A heavier load needs more pressure. This leaves a smaller pressure difference across the valve, so less oil passes and the actuator slows down. This answers the first part of the practical question: the soil on the wing raised the load pressure.

## The pressure-compensated flow control valve

A **pressure-compensated** flow control valve has a second part inside it, the compensator. The compensator is a small spool with a spring. It keeps the pressure difference across the adjustable opening at a fixed value. With a fixed pressure difference and a fixed opening, the flow is constant.

The speed then stays the same when the load changes, as long as the pressure before the valve is high enough. Use this valve where the speed must not change with the load: a seed conveyor, a spreader floor chain or a feed roll.

## See it work

A fixed pump supplies a cylinder through a flow control valve. Predict first, then try each step.

<iframe class="interactive" src="interactive/flow-control.html" title="A flow control valve sets the speed: sliders for the valve opening and the pressure that the load needs, buttons for a needle valve or a pressure-compensated valve, a cross section of the valve with its needle, seat and compensator spool, and tiles that state the flow, the speed and the heat"></iframe>

[Open the animation in a new tab](interactive/flow-control.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Read the flow to the cylinder and the flow through the relief valve. Add them.
3. Open the valve in steps until the relief valve closes. Read the pressure before the valve.
4. Return the opening to 20%. Raise the pressure that the load needs, and watch the speed.
5. Choose **Pressure-compensated** and change the load again. Compare.
6. Read the heat at a small opening and at a large opening.

The table and the tiles state the same results as text.

## Worked example: speed and heat with a needle valve

A fixed pump supplies a cylinder through a needle valve.

=== "US customary"

    **Given:** the pump gives 10 gpm. The relief valve is set at 2,500 psi. The load needs 1,000 psi. The needle valve is set so that 4 gpm passes. The cylinder has a bore of 2.5 in (area 4.909 in²).

    **Find:** (a) the speed of the cylinder, (b) the flow through the relief valve, (c) the heat, and (d) the flow if the load pressure rises to 2,000 psi.

    **Step 1. Speed.** The flow to the cylinder is \( 4 \times 231 / 60 = 15.4 \) in³/s.

    \[
    v = \frac{Q}{A} = \frac{15.4\ \text{in}^3/\text{s}}{4.909\ \text{in}^2} = 3.1\ \frac{\text{in}}{\text{s}}
    \]

    **Step 2. Flow through the relief valve.**

    \[
    10\ \text{gpm} - 4\ \text{gpm} = 6\ \text{gpm} = 23.1\ \frac{\text{in}^3}{\text{s}}
    \]

    **Step 3. Heat from the relief valve.** This oil falls from 2,500 psi to zero.

    \[
    P = 2{,}500\ \frac{\text{lb}}{\text{in}^2} \times 23.1\ \frac{\text{in}^3}{\text{s}} = 57{,}750\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 8.75\ \text{hp}
    \]

    **Step 4. Heat from the needle valve.** The pressure difference across it is \( 2{,}500 - 1{,}000 = 1{,}500 \) psi.

    \[
    P = 1{,}500\ \frac{\text{lb}}{\text{in}^2} \times 15.4\ \frac{\text{in}^3}{\text{s}} = 23{,}100\ \frac{\text{in} \cdot \text{lb}}{\text{s}} = 3.5\ \text{hp}
    \]

    **Step 5. Total heat and useful power.** The heat is \( 8.75 + 3.5 = 12.25 \) hp. The power that moves the load is \( 1{,}000 \times 15.4 / 6{,}600 = 2.3 \) hp.

    **Step 6. A heavier load.** The pressure difference falls from 1,500 psi to \( 2{,}500 - 2{,}000 = 500 \) psi.

    \[
    Q_2 = Q_1 \times \sqrt{\frac{\Delta p_2}{\Delta p_1}} = 4\ \text{gpm} \times \sqrt{\frac{500}{1{,}500}} = 2.3\ \text{gpm}
    \]

    **What the answer means:** the pump gives 14.6 hp to the oil. Only 2.3 hp moves the load, and 12.25 hp becomes heat. With the heavier load the cylinder gets 2.3 gpm in place of 4 gpm, so it moves at a little more than half the speed.

=== "SI (metric)"

    **Given:** the pump gives 40 L/min. The relief valve is set at 17.5 MPa. The load needs 7 MPa. The needle valve is set so that 15 L/min passes. The cylinder has a bore of 63 mm (area 3,117 mm²).

    **Find:** (a) the speed of the cylinder, (b) the flow through the relief valve, (c) the heat, and (d) the flow if the load pressure rises to 14 MPa.

    **Step 1. Speed.** The flow to the cylinder is \( 15 \times 1{,}000{,}000 / 60 = 250{,}000 \) mm³/s.

    \[
    v = \frac{Q}{A} = \frac{250{,}000\ \text{mm}^3/\text{s}}{3{,}117\ \text{mm}^2} = 80\ \frac{\text{mm}}{\text{s}}
    \]

    **Step 2. Flow through the relief valve.**

    \[
    40\ \text{L/min} - 15\ \text{L/min} = 25\ \text{L/min} = 0.000417\ \frac{\text{m}^3}{\text{s}}
    \]

    **Step 3. Heat from the relief valve.** This oil falls from 17.5 MPa to zero.

    \[
    P = 17{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.000417\ \frac{\text{m}^3}{\text{s}} = 7{,}290\ \text{W} = 7.3\ \text{kW}
    \]

    **Step 4. Heat from the needle valve.** The pressure difference across it is \( 17.5 - 7 = 10.5 \) MPa. The flow is \( 15 / 60{,}000 = 0.00025 \) m³/s.

    \[
    P = 10{,}500{,}000\ \frac{\text{N}}{\text{m}^2} \times 0.00025\ \frac{\text{m}^3}{\text{s}} = 2{,}625\ \text{W} = 2.6\ \text{kW}
    \]

    **Step 5. Total heat and useful power.** The heat is \( 7.3 + 2.6 = 9.9 \) kW. The power that moves the load is \( 7{,}000{,}000 \times 0.00025 = 1{,}750 \) W = 1.75 kW.

    **Step 6. A heavier load.** The pressure difference falls from 10.5 MPa to \( 17.5 - 14 = 3.5 \) MPa.

    \[
    Q_2 = Q_1 \times \sqrt{\frac{\Delta p_2}{\Delta p_1}} = 15\ \text{L/min} \times \sqrt{\frac{3.5}{10.5}} = 8.7\ \text{L/min}
    \]

    **What the answer means:** the pump gives 11.7 kW to the oil. Only 1.75 kW moves the load, and 9.9 kW becomes heat. With the heavier load the cylinder gets 8.7 L/min in place of 15 L/min, so it moves at a little more than half the speed.

**Assumptions:** the pump has a fixed displacement, and the relief valve holds its setting exactly. Friction and line losses are ignored.

??? info "Deeper look (optional): the orifice equation"
    Engineers calculate the flow through a sharp-edged orifice with

    \[
    Q = C_d \times A \times \sqrt{\frac{2 \times \Delta p}{\rho}}
    \]

    Here \( A \) is the area of the opening, \( \rho \) (rho) is the density of the oil, and \( C_d \) is the discharge coefficient, a number near 0.6 that allows for the narrowing of the jet. In SI units, with \( A \) in m², \( \Delta p \) in Pa and \( \rho \) in kg/m³ (about 870 for hydraulic oil), the flow is in m³/s. The square root in this equation is the reason for the ratio rule in this lesson. The viscosity is not in the equation, so the flow through a sharp-edged orifice changes little with the oil temperature.

## Check your understanding

??? question "Check your understanding 1: Where the flow goes"
    A fixed pump gives 10 gpm (40 L/min). A needle valve lets 3 gpm (12 L/min) pass to a motor. Where is the other oil, and at what pressure does the pump work?

    **Answer:** the other 7 gpm (28 L/min) goes through the relief valve. The pump works at the relief valve pressure.

    **Why:** a fixed pump cannot reduce its flow. The pressure rises until the relief valve opens.

??? question "Check your understanding 2: Four times the pressure difference"
    The pressure difference across a fixed orifice rises to four times its first value. How does the flow change?

    **Answer:** it doubles.

    **Why:** the flow follows the square root of the pressure difference, and the square root of 4 is 2.

    **A common wrong answer** is "four times the flow."

??? question "Check your understanding 3: Constant speed"
    A conveyor must run at the same speed when it is empty and when it is full. Which valve fits: a needle valve or a pressure-compensated flow control valve?

    **Answer:** the pressure-compensated valve.

    **Why:** it holds the pressure difference across its opening, so the flow does not change with the load.

## On the farm

**The flow control on a tractor remote.** Most tractor valves have a knob or a screen setting for the flow of each remote. It is a pressure-compensated flow control, so a motor or a cylinder keeps its speed when the load changes. Set it to what the implement needs.

**An orifice in a cylinder port.** Many implement cylinders have a small fixed orifice in a port fitting. It limits how fast a wing folds or a heavy part comes down. If such a fitting is replaced by a plain one, the motion can become dangerously fast.

**Heat as a sign.** A needle valve that is nearly closed on a fixed pump makes heat all the time. If a machine with an added needle valve runs hot, look at how far the valve is closed and for how long it works.

## Common mistakes

- **Thinking that the valve makes the pump give less oil.** A fixed pump gives its full flow. The rest goes through the relief valve.
- **Expecting the flow to follow the pressure difference in proportion.** It follows the square root: four times the pressure difference gives twice the flow.
- **Using a needle valve where the speed must not change with the load.** Use a pressure-compensated valve.
- **Forgetting the heat.** A valve that is nearly closed on a fixed pump turns most of the pump power into heat.
- **Replacing an orifice fitting with a plain fitting.** The motion can become dangerously fast.

## Key points

- A restriction limits flow. The oil loses pressure in it, and that power becomes heat.
- The flow through a restriction rises with the square root of the pressure difference.
- A needle valve is an adjustable restriction. A check valve beside it gives free flow in one direction.
- A flow control valve does not reduce the flow of a fixed pump. The rest goes through the relief valve at the relief valve pressure.
- With a needle valve, the speed falls when the load rises, because \( \Delta p = p_\text{relief valve} - p_\text{load} \) gets smaller.
- A pressure-compensated valve holds the flow, and so the speed, when the load changes.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. A needle valve limits the flow to a cylinder. The pump has a fixed displacement. Where does the rest of the pump flow go?**

- It stays in the pump
- Through the relief valve
- Into the cylinder

The pressure before the valve rises to the relief valve setting, and the relief valve opens.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. The pressure difference across an orifice rises to four times its first value. What happens to the flow?**

- It doubles
- It is four times larger
- It stays the same

The flow follows the square root of the pressure difference.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. With a needle valve and a fixed pump, the load gets heavier. What happens to the speed?**

- It rises
- It stays the same
- It falls

A heavier load leaves a smaller pressure difference across the valve, so less oil passes.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**4. Which valve keeps the speed the same when the load changes?**

- A fixed orifice
- A needle valve
- A pressure-compensated flow control valve

Its compensator holds the pressure difference across the opening.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**5. What happens to the pressure that oil loses in a restriction?**

- It becomes heat
- It is stored
- It returns to the pump

The lost power is the pressure difference multiplied by the flow.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Flow split"
    === "US customary"

        A fixed pump gives 12 gpm. A flow control valve passes 5 gpm to a cylinder. (a) What flow goes through the relief valve? (b) The relief valve is set at 2,000 psi. How much heat does that flow make?

        **Answer:** (a) 7 gpm. (b) \( 7 \times 231 / 60 = 26.95 \) in³/s. \( P = 2{,}000 \times 26.95 / 6{,}600 = 8.2 \) hp.

    === "SI (metric)"

        A fixed pump gives 45 L/min. A flow control valve passes 20 L/min to a cylinder. (a) What flow goes through the relief valve? (b) The relief valve is set at 14 MPa. How much heat does that flow make?

        **Answer:** (a) 25 L/min. (b) \( 25 / 60{,}000 = 0.000417 \) m³/s. \( P = 14{,}000{,}000 \times 0.000417 = 5{,}830 \) W = 5.8 kW.

??? question "Practice 2: The square root rule"
    A needle valve passes 6 gpm (24 L/min) with a pressure difference of 1,600 psi (11.2 MPa). The opening is not changed. What flow passes with a pressure difference of 400 psi (2.8 MPa)?

    **Answer:** the pressure difference is one quarter, so the flow is one half: 3 gpm (12 L/min).

??? question "Practice 3: Load and speed"
    === "US customary"

        The relief valve is set at 2,500 psi. A needle valve passes 5 gpm when the load needs 900 psi. What flow passes when the load needs 2,100 psi?

        **Answer:** the pressure difference falls from 1,600 psi to 400 psi. \( Q = 5 \times \sqrt{400 / 1{,}600} = 2.5 \) gpm.

    === "SI (metric)"

        The relief valve is set at 17.5 MPa. A needle valve passes 20 L/min when the load needs 5.5 MPa. What flow passes when the load needs 14.5 MPa?

        **Answer:** the pressure difference falls from 12 MPa to 3 MPa. \( Q = 20 \times \sqrt{3 / 12} = 10 \) L/min.

??? question "Practice 4: Name the valve"
    Name the valve for each description: (a) a fitting with a small hole, (b) an adjustable restriction that works in both directions, (c) an adjustable restriction with free flow in the other direction, (d) a valve that holds its flow when the load changes.

    **Answer:** (a) a fixed orifice, (b) a needle valve, (c) a flow control valve with a check valve, (d) a pressure-compensated flow control valve.

??? question "Practice 5: Fully open"
    A needle valve is opened so far that the full pump flow passes at a small pressure difference. (a) Does the relief valve open? (b) Does the valve control the speed?

    **Answer:** (a) no. (b) No. The cylinder gets the full pump flow, so the pump sets the speed.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** the needle valve passes a flow that depends on the pressure difference across it, which is the relief valve pressure minus the load pressure. Soil on the wing raises the load pressure, so less oil passes and the wing folds slower. The rest of the pump flow goes through the relief valve at full pressure, and that power heats the oil.

## Challenge problem

A fixed pump gives 15 gpm (57 L/min), and the relief valve is set at 2,500 psi (17.5 MPa). A flow control valve passes 3 gpm (11.4 L/min) to a small motor that needs 800 psi (5.6 MPa). Find the power that reaches the motor and the power that becomes heat. Then suggest two ways to waste less power.

??? question "What a good answer includes"
    - US customary: the pump power is 2,500 x 57.75 / 6,600 = 21.9 hp. The motor gets 800 x 11.55 / 6,600 = 1.4 hp. The heat is 21.9 - 1.4 = 20.5 hp.
    - SI: the pump power is 17,500,000 x 0.00095 = 16,600 W = 16.6 kW. The motor gets 5,600,000 x 0.00019 = 1,060 W = 1.1 kW. The heat is about 15.6 kW.
    - More than 90% of the power becomes heat.
    - Ways to waste less: a smaller pump for this motor, a bleed-off circuit, a variable displacement pump, or a priority flow divider that sends the rest of the flow to other work at low pressure.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[hp]: horsepower
*[kW]: kilowatts
