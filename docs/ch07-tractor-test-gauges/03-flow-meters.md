# Lesson 7.3 Flow Meters

<p class="lesson-path">Chapter 7. Testing a Tractor: Gauges and Flow Meters | Lesson 7.3 of 3</p>

In the flow test of Lesson 7.1, the display of the tester showed 11.3 gpm (42.6 L/min) at the test pressure, and this one number decided that the pump is worn. The oil was inside a steel housing at 2,250 psi (16 MPa). Nobody saw it, and no container was filled.

The question for this lesson: how does a flow meter measure the flow rate of oil in a closed line under pressure, which type fits which measurement, and where in the circuit must it be connected?

After this lesson, you will be able to:

- Explain how a turbine flow meter, a gear flow meter and a variable-area flow meter work.
- Calculate a flow rate from the pulse frequency of a turbine flow meter.
- Calculate a flow rate from a measured volume and a time.
- Select a type of flow meter for a measurement.
- State where a flow meter is connected, and what it does and does not measure at that place.
- Use the drain flow rate of a pump or a hydraulic motor as a sign of wear.

The lesson builds on earlier lessons: the flow rate is a volume in a unit of time, and \( Q = A \times v \) (Lessons 5.1 and 5.4); the internal leakage of a pump, and the drain line that carries it to the reservoir (Lessons 5.5 and 4.2); the viscosity of oil changes with temperature (Lesson 2.2); and the flow tester (Lesson 7.1).

## What the flow meter of the tester measures

This lesson uses the animation of Lesson 7.1 again, with attention to the flow meter and its place in the circuit.

<iframe class="interactive" src="interactive/flow-test.html" title="A flow test at the remote couplers of a tractor: buttons for the condition of the tractor and for warm and cold oil, a slider for the load valve of the flow tester, a drawing of the tester with its flow rate display, pressure gauge and load valve, a chart of flow rate against pressure, the circuit diagram of the test with the flow meter in the line, and a table that states the flow rate, the pressure and the condition of the relief valve"></iframe>

[Open the animation in a new tab](interactive/flow-test.html){target="_blank" rel="noopener"}

1. In the circuit diagram, find the symbol of the flow meter and the symbol of the gauge. State the difference in the way that the two are connected to the line.
2. With the tractor in **Good** condition, close the load valve until the relief valve opens. Read the flow rate at the tester.
3. Close the load valve completely. Read the flow rate at the tester, and state where the oil of the pump goes.
4. Decide from steps 2 and 3: does the flow meter indicate the flow rate of the pump in every condition?

## Three ways to measure a flow rate

Figure 7.3-1 shows the two types of flow meter that are most common on mobile hydraulic systems.

<figure markdown>
![Left: a turbine flow meter in section. A rotor with oblique blades is on a shaft in the center of the bore, between two supports that also straighten the flow. A magnetic pickup in the housing above the rotor gives one electrical pulse each time a blade passes. Right: a variable-area flow meter in section. A piston with a sharp-edged opening surrounds a tapered cone and is held by a spring. An indicator outside the housing follows the piston along a scale.](assets/flow-meters.svg)
<figcaption>Figure 7.3-1. A turbine flow meter and a variable-area flow meter. Simplified.</figcaption>
</figure>

### The turbine flow meter

A **turbine flow meter** has a small rotor with oblique blades in the center of the line. The oil turns the rotor, and the rotational speed of the rotor is in proportion to the velocity of the oil, and therefore to the flow rate. A magnetic pickup in the housing gives one electrical pulse each time a blade passes. An electronic display counts the pulses in each second and converts the frequency into a flow rate.

The manufacturer states the number of pulses for a unit of volume. This value is the **K-factor** of the meter. The flow rate is the pulse frequency divided by the K-factor:

\[
Q = \frac{f}{K}
\]

A turbine flow meter is small, it withstands the full system pressure, and it responds rapidly. Its accuracy is typically 1% of the reading within its range. Flow testers use it for these reasons. It has two limits. At a small flow rate the rotor turns too slowly and the reading is not reliable, so the meter is used only within the range that the manufacturer states. And the friction of the oil on the rotor depends on the viscosity, so the meter is calibrated for a range of viscosity, and a test with cold oil reads wrong. The rotor and its bearings also require clean oil.

### The gear flow meter

A **gear flow meter** is a positive displacement meter. It contains two meshed gears in a close housing, as an external gear pump does (Lesson 5.3), but no shaft drives them. The oil turns the gears, and each space between two teeth carries a known volume from the inlet to the outlet. A sensor counts the teeth that pass.

Because it counts volumes, a gear flow meter is exact over a wide range of flow rate and of viscosity, typically 0.5% of the reading or better. It measures very small flow rates, which a turbine flow meter cannot. It is larger, heavier and more expensive, and it produces a larger pressure drop. It is used on test benches, and for leakage and drain flow rates.

### The variable-area flow meter

In a **variable-area flow meter** for hydraulic lines, the oil passes through the opening between a piston and a tapered cone. A spring holds the piston at the thick end of the cone, where the opening is small. The flow pushes the piston along the cone against the spring until the opening is large enough for the flow rate. Each flow rate therefore has one position of the piston. A magnet in the piston moves an indicator on the outside of the housing along a scale.

This meter requires no electrical power, it is robust, and the spring permits any mounting position. Its accuracy is typically 2% to 5% of its range. Its scale is correct for oil of one viscosity and one density, so a reading with cold oil is too high. It is used where an approximate, continuous indication is sufficient.

### A container and a watch

The most direct method needs no flow meter. The oil of a line that is open to the atmosphere, such as a drain line, is collected in a measuring container for a measured time. The flow rate is the volume divided by the time:

\[
Q = \frac{V}{t}
\]

This method is exact for small flow rates at no pressure. It is not possible in a line under pressure.

A flow rate can also be calculated from the motion of an actuator: the speed of a cylinder multiplied by the cross-sectional area of its piston (Lesson 5.1). This method uses only a ruler and a watch, but the result includes the internal leakage of the valve and the cylinder.

<p class="table-caption">Table 7.3-1. Methods for the measurement of a flow rate. The accuracy values are typical.</p>

| Method | Principle | Typical accuracy | Typical use |
| --- | --- | --- | --- |
| Turbine flow meter | A rotor turns in proportion to the velocity of the oil. Pulses are counted | 1% of the reading | Flow testers, tests in pressure lines |
| Gear flow meter | Meshed gears carry known volumes. Teeth are counted | 0.5% of the reading | Test benches, small flow rates, leakage |
| Variable-area flow meter | A piston moves along a cone against a spring to a position for each flow rate | 2% to 5% of the range | Continuous indication on a machine or a power unit |
| Container and watch | A volume is collected in a measured time | Depends on the reading of the volume and the time | Drain lines and other lines that are open to the atmosphere |
| Cylinder speed | \( Q = A \times v \) | Approximate | A first estimate without instruments |

## Where a flow meter is connected

A pressure gauge is connected to a line with a branch, and no flow passes through it. A flow meter is different. All of the oil that it measures must pass through it, so the line is opened and the meter is installed in series. Three consequences follow.

- The meter measures only the oil that passes through it. In step 3 the flow meter of the tester indicated zero, and the pump still delivered its flow rate: the oil returned through the relief valve inside the tractor, before the meter. A flow meter after a branch does not measure what leaves through the branch.
- A meter in a pressure line must be rated for the system pressure. A meter in a return line can be lighter, but it measures the return flow rate, which differs from the pump flow rate when a cylinder with one rod moves (Lesson 6.2).
- The line is opened for the installation, so the rules of clean work in Lesson 6.1 apply. The direction of flow is marked on the meter, and a meter in the wrong direction reads wrong or is damaged.

A turbine flow meter also requires a smooth flow at its inlet. A bend, a valve or a fitting directly before it produces a swirl that changes the speed of the rotor. The supports in Figure 7.3-1 straighten the flow, and the manufacturer states the length of straight line that is required before the meter.

## The drain flow rate as a sign of wear

A pump or a hydraulic motor with a drain line offers a simple measurement. The drain line carries the internal leakage from the housing to the reservoir (Lesson 4.2). A worn component leaks more, so its drain flow rate increases. A technician disconnects the drain line at the reservoir, directs it into a measuring container, and measures the flow rate with the component at its working pressure and with warm oil. The service manual states the permitted value.

The drain line must stay open during this measurement. A plug or a closed valve in a drain line loads the housing with pressure and destroys the shaft seal (Lesson 4.2).

## Worked example: two flow rate measurements

Part 1. The display of a turbine flow meter is defective, and a technician reads the pulse frequency of the pickup with a meter for frequency.

=== "US customary"

    Given: the K-factor of the turbine flow meter is 1,200 pulses for each gallon. The frequency is 240 pulses in each second.

    Find: the flow rate in gpm.

    Step 1: Flow rate.

    \[
    Q = \frac{f}{K} = \frac{240\ \text{pulses/s}}{1{,}200\ \text{pulses/gal}} = 0.20\ \frac{\text{gal}}{\text{s}}
    \]

    Step 2: Unit conversion.

    \[
    0.20\ \frac{\text{gal}}{\text{s}} \times 60\ \frac{\text{s}}{\text{min}} = 12\ \text{gpm}
    \]

=== "SI (metric)"

    Given: the K-factor of the turbine flow meter is 300 pulses for each liter. The frequency is 240 pulses in each second.

    Find: the flow rate in L/min.

    Step 1: Flow rate.

    \[
    Q = \frac{f}{K} = \frac{240\ \text{pulses/s}}{300\ \text{pulses/L}} = 0.80\ \frac{\text{L}}{\text{s}}
    \]

    Step 2: Unit conversion.

    \[
    0.80\ \frac{\text{L}}{\text{s}} \times 60\ \frac{\text{s}}{\text{min}} = 48\ \text{L/min}
    \]

Part 2. A technician measures the drain flow rate of a piston pump at its working pressure, with warm oil.

=== "US customary"

    Given: the drain line fills 0.5 gal of a measuring container in 50 s. The pump delivers 16 gpm. The service manual permits a drain flow rate of 5% of the pump flow rate.

    Find: the drain flow rate, and the comparison with the permitted value.

    Step 1: Drain flow rate.

    \[
    Q = \frac{V}{t} = \frac{0.5\ \text{gal}}{50\ \text{s}} \times 60\ \frac{\text{s}}{\text{min}} = 0.60\ \text{gpm}
    \]

    Step 2: Comparison.

    \[
    \frac{0.60\ \text{gpm}}{16\ \text{gpm}} = 0.038 = 3.8\%
    \]

    The drain flow rate is below the permitted 5%. The pump is acceptable.

=== "SI (metric)"

    Given: the drain line fills 2 L of a measuring container in 50 s. The pump delivers 60 L/min. The service manual permits a drain flow rate of 5% of the pump flow rate.

    Find: the drain flow rate, and the comparison with the permitted value.

    Step 1: Drain flow rate.

    \[
    Q = \frac{V}{t} = \frac{2\ \text{L}}{50\ \text{s}} \times 60\ \frac{\text{s}}{\text{min}} = 2.4\ \text{L/min}
    \]

    Step 2: Comparison.

    \[
    \frac{2.4\ \text{L/min}}{60\ \text{L/min}} = 0.04 = 4\%
    \]

    The drain flow rate is below the permitted 5%. The pump is acceptable.

The permitted value of 5% is an example. Each manufacturer states its own value.

## Back to the display of the tester

The question was how a flow meter measures the flow rate in a closed line under pressure, which type fits which measurement, and where it must be connected.

The tester contains a turbine flow meter. The oil turned its rotor, a pickup counted the blades, and the display divided the pulse frequency by the K-factor. The reading of 11.3 gpm (42.6 L/min) is exact to approximately 1%, provided that the oil was warm, as the procedure requires. The turbine flow meter fits a test in a pressure line. A gear flow meter fits small flow rates and test benches, a variable-area flow meter fits a continuous indication, and a container with a watch fits a drain line.

The meter was in series with the line after the couplers, so it measured the oil that left the tractor. This is the flow rate of the pump only while the relief valve is closed and no other branch takes oil. The technician of Lesson 7.1 therefore read the flow rate at the test pressure, which is below the relief valve setting.

## Check your understanding

??? question "Check your understanding 1: Zero flow rate"
    With the load valve of a flow tester closed completely, the flow meter indicates zero. A student concludes that the pump has stopped delivering oil. Correct this conclusion.

    The pump still delivers its flow rate. The oil returns to the reservoir through the relief valve, which is before the flow meter. A flow meter measures only the oil that passes through it.

??? question "Check your understanding 2: Select a flow meter"
    Select a method for each measurement: (a) the flow rate of a pump at 2,500 psi (17.5 MPa) on a tractor, (b) the drain flow rate of a hydraulic motor, approximately 0.3 gpm (1 L/min), (c) a continuous indication of the flow rate in the return line of a power unit.

    (a) A turbine flow meter in a flow tester. (b) A measuring container and a watch, or a gear flow meter. (c) A variable-area flow meter.

??? question "Check your understanding 3: Cold oil"
    A variable-area flow meter is calibrated for oil of 32 cSt. On a cold morning the oil has 300 cSt. Is the reading too high or too low, and why?

    Too high. Oil of high viscosity exerts a larger force on the piston at the same flow rate, so the piston moves farther along the cone. The meter is read with the oil at the temperature for which it is calibrated.

## What to remember

- A turbine flow meter counts the blades of a rotor that the oil turns. The flow rate is the pulse frequency divided by the K-factor.
- A gear flow meter carries known volumes between its teeth. It is exact for small flow rates and for a wide range of viscosity.
- A variable-area flow meter indicates the flow rate by the position of a piston on a tapered cone. It requires no electrical power, and it is less exact.
- A container and a watch measure the flow rate of a line that is open to the atmosphere: \( Q = V / t \).
- A flow meter is installed in series, in the marked direction. It measures only the oil that passes through it.
- The readings of turbine and variable-area flow meters depend on the viscosity, so the oil must be at its operating temperature.
- The drain flow rate of a pump or a hydraulic motor increases with wear.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. What does the pickup of a turbine flow meter count?**

- The blades of the rotor that pass it
- The particles in the oil
- The strokes of the pump

Each blade gives one electrical pulse, and the pulse frequency is in proportion to the flow rate.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A turbine flow meter has a K-factor of 600 pulses for each gallon (150 pulses for each liter). The frequency is 100 pulses in each second. What is the flow rate?**

- 6 gpm (15 L/min)
- 60 gpm (150 L/min)
- 10 gpm (40 L/min)

100 / 600 = 0.167 gal/s, which is 10 gpm. In SI units, 100 / 150 = 0.667 L/s, which is 40 L/min.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. How is a flow meter connected to a line?**

- With a branch, as a pressure gauge
- In series, so that the oil passes through it
- At the reservoir only

A flow meter measures only the oil that passes through it.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Which method fits a drain flow rate of 0.2 gpm (0.8 L/min) from an open drain line?**

- A turbine flow meter for 5 to 50 gpm (20 to 200 L/min)
- A measuring container and a watch
- A pressure gauge

The flow rate is below the range of the turbine flow meter, and the line is open to the atmosphere.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. The drain flow rate of a piston pump has doubled within one year. What does this show?**

- The relief valve setting is too high
- The oil level is too high
- The internal leakage has increased: the pump is wearing

The drain line carries the internal leakage from the housing to the reservoir.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Pulse frequency"
    === "US customary"

        A turbine flow meter has a K-factor of 900 pulses for each gallon. Calculate (a) the flow rate at 270 pulses in each second and (b) the frequency at 25 gpm.

        (a) \( 270 / 900 = 0.30 \) gal/s, which is 18 gpm. (b) \( 25 / 60 = 0.417 \) gal/s, and \( 0.417 \times 900 = 375 \) pulses in each second.

    === "SI (metric)"

        A turbine flow meter has a K-factor of 240 pulses for each liter. Calculate (a) the flow rate at 288 pulses in each second and (b) the frequency at 90 L/min.

        (a) \( 288 / 240 = 1.2 \) L/s, which is 72 L/min. (b) \( 90 / 60 = 1.5 \) L/s, and \( 1.5 \times 240 = 360 \) pulses in each second.

??? question "Practice 2: Container and watch"
    === "US customary"

        The drain line of a hydraulic motor fills 1 quart in 36 s. Calculate the drain flow rate in gpm. One gallon is 4 quarts.

        \( 0.25\ \text{gal} / 36\ \text{s} \times 60 = 0.42 \) gpm.

    === "SI (metric)"

        The drain line of a hydraulic motor fills 1 L in 36 s. Calculate the drain flow rate in L/min.

        \( 1\ \text{L} / 36\ \text{s} \times 60 = 1.7 \) L/min.

??? question "Practice 3: Flow rate from a cylinder"
    === "US customary"

        A cylinder with a bore of 3 in extends 12 in in 4.0 s. Estimate the flow rate into the cap end, in gpm.

        \( A = 7.07 \) in², and \( v = 12 / 4.0 = 3.0 \) in/s. \( Q = 7.07 \times 3.0 = 21.2 \) in³/s, which is \( 21.2 \times 60 / 231 = 5.5 \) gpm.

    === "SI (metric)"

        A cylinder with a bore of 80 mm extends 300 mm in 4.0 s. Estimate the flow rate into the cap end, in L/min.

        \( A = 5{,}027 \) mm², and \( v = 75 \) mm/s. \( Q = 5{,}027 \times 75 = 377{,}000 \) mm³/s, which is 0.377 L/s or 22.6 L/min.

??? question "Practice 4: The place of the meter"
    A flow meter is installed in the return line of a system, directly before the return filter. A cylinder with a bore of 4 in and a rod diameter of 2 in (100 mm and 50 mm) retracts, and the meter indicates 20 gpm (75 L/min). What is the pump flow rate?

    The meter measures the oil that leaves the cap end. The pump flow rate enters the rod end, where the area is smaller by the factor \( (4^2 - 2^2) / 4^2 = 0.75 \). The pump flow rate is \( 20 \times 0.75 = 15 \) gpm (\( 75 \times 0.75 = 56 \) L/min).

??? question "Practice 5: Accuracy of the reading and of the range"
    Meter A has an accuracy of 1% of the reading. Meter B has an accuracy of 3% of its range of 30 gpm (120 L/min). Compare the possible errors at a flow rate of 6 gpm (24 L/min).

    Meter A: \( 0.01 \times 6 = 0.06 \) gpm (0.24 L/min). Meter B: \( 0.03 \times 30 = 0.9 \) gpm (3.6 L/min), which is 15% of the reading. An accuracy that is stated as a part of the range gives a large error at the low end of the scale, as for a pressure gauge.

## Challenge problem

A sprayer has a hydraulic motor that drives its pump, and the motor has a drain line. The owner reports that the motor is slower than before. A technician has a flow tester with a turbine flow meter for 4 to 40 gpm (15 to 150 L/min), a measuring container and a watch. (a) Describe where the technician connects the flow tester to measure the flow rate that reaches the motor, and state one precaution. (b) Describe the measurement of the drain flow rate, and state one precaution. (c) The flow rate to the motor is normal, and the drain flow rate is three times the permitted value. State the conclusion. (d) Explain why the turbine flow meter is not suitable for the drain flow rate.

??? question "What a good answer includes"
    - (a) In series in the pressure line to the motor, in the marked direction, with the load valve open at the start, or in place of the motor to test the supply. Precaution: a relief valve must be between the pump and the tester, and the open lines are capped at once to keep particles out.
    - (b) The drain line is disconnected at the reservoir and directed into the container, the motor runs at its working pressure with warm oil, and the volume and the time are measured. Precaution: the drain line must stay open, because pressure in the housing destroys the shaft seal.
    - (c) The supply is in good condition, and the internal leakage of the motor is too large. The motor is worn.
    - (d) The drain flow rate is far below the range of the meter, so the rotor does not turn reliably. The meter would also load the housing of the motor with its pressure drop.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[cSt]: centistokes
