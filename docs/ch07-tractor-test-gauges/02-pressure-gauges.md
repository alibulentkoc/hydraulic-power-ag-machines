# Lesson 7.2 Pressure Gauges, Digital Pressure Gauges and Indicators

<p class="lesson-path">Chapter 7. Testing a Tractor: Gauges and Flow Meters | Lesson 7.2 of 3</p>

In the flow test of Lesson 7.1, the technician read 2,480 psi (17.4 MPa) on the gauge of the tester and concluded that the relief valve opens at its specified setting of 2,500 psi (17.5 MPa). The whole conclusion rests on one pointer. A second technician with another gauge reads 2,400 psi (16.8 MPa) on the same tractor and wants to adjust the relief valve.

The question for this lesson: how does a gauge convert pressure into the movement of a pointer, how exact is its reading, and which gauge is correct for a given measurement?

After this lesson, you will be able to:

- Explain how a Bourdon tube gauge works.
- Select the range of a gauge for a working pressure.
- Calculate the possible error of a reading from the accuracy and the range of a gauge.
- State the functions of a liquid filling, a snubber and a gauge shutoff valve.
- Describe a digital pressure gauge and a pressure transducer, and state what they add.
- Distinguish a gauge from an indicator and from a pressure switch.
- Identify the symbols of these instruments.

The lesson builds on earlier lessons: gauge pressure and absolute pressure, and the units psi, MPa and bar (Lesson 3.1); the flow rate of a pump pulsates (Lesson 5.2); the sight gauge and the temperature gauge of the reservoir (Lesson 4.2); and the clogging indicator of a filter (Lesson 6.2).

## Load a gauge

The animation shows the mechanism of a gauge from the back, its dial, and a digital pressure gauge on the same line. The ISO symbol is at the right.

<iframe class="interactive" src="interactive/pressure-gauge.html" title="Inside a pressure gauge: a slider for the pressure of the system, buttons for three gauge ranges, for the pulsation of the pump and for a snubber, a drawing of the Bourdon tube with its link, sector gear and pinion, the dial with its pointer, a digital pressure gauge with its reading and peak value, the ISO symbol of a pressure gauge, and a table that states the position on the scale and the possible error"></iframe>

[Open the animation in a new tab](interactive/pressure-gauge.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. Increase the pressure slowly from zero. Observe the tube, its free end, the sector gear and the pointer.
3. Set a pressure of 1,000 psi (7 MPa). Select each of the three ranges, and read the possible error and the error as a part of the reading.
4. Select the smallest range and increase the pressure beyond it. Read the message.
5. Select **On** for the pulsation of the pump. Observe the pointer and the peak value of the digital pressure gauge. Then select **Installed** for the snubber.

## The Bourdon tube gauge

Most pressure gauges on hydraulic systems contain a **Bourdon tube**. It is a metal tube with a flat, oval cross section, bent into the form of the letter C. One end is fixed in the socket of the gauge and is open to the system. The other end is closed and free to move.

The pressure of the oil acts on the inside of the tube. It tends to make the flat cross section more round, and this makes the curved tube straighten slightly. The free end moves by a few millimeters at the full pressure of the range. A link transmits this movement to a sector gear. The sector gear turns a small pinion on the shaft of the pointer, and the gears multiply the small movement of the free end into approximately three quarters of a revolution of the pointer. A fine spiral spring on the pointer shaft removes the play between the gear teeth.

The outside of the tube is at atmospheric pressure, so the gauge indicates gauge pressure (Lesson 3.1). With no pressure in the line, the pointer is at zero.

The tube is a spring. If the pressure exceeds the range of the gauge, the tube is stretched beyond its elastic limit and does not return to its original form. The gauge then indicates wrong values, and it often no longer returns to zero. A gauge whose pointer does not rest at zero without pressure is not used.

## The range and the accuracy of a gauge

The **range** of a gauge is the pressure at the end of its scale. The **accuracy** of a gauge is stated as a percentage of its range, not of the reading. A common accuracy for a gauge on a machine is approximately 1.5% to 2.5% of the range. A test gauge has 0.25% to 1%.

The possible error is therefore the same number of psi (or MPa) at every point of the scale:

\[
\text{possible error} = \text{accuracy} \times \text{range}
\]

You saw the consequence in step 3. A gauge with a range of 6,000 psi (40 MPa) and an accuracy of 1.6% has a possible error of 96 psi (0.64 MPa). At a reading of 1,000 psi (7 MPa) this is almost 10% of the reading. A gauge with a range of 1,500 psi (10 MPa) has a possible error of 24 psi (0.16 MPa) at the same pressure.

Two rules for the selection follow.

- The working pressure should be in the middle of the scale. A common guide is a range of approximately twice the working pressure, so that the pointer works between one quarter and three quarters of the scale.
- The range must exceed the largest pressure that can occur, which includes the relief valve setting and pressure peaks.

The two technicians of the opening each used a gauge with a range of 5,000 psi (35 MPa) and an accuracy of 1.6%. The possible error of each reading is 80 psi (0.56 MPa). The readings of 2,480 psi and 2,400 psi (17.4 MPa and 16.8 MPa) are 80 psi (0.6 MPa) apart, and each one can be in error by this amount, so the two gauges do not contradict each other. Neither reading justifies an adjustment of the relief valve.

## Protection of a gauge

A gauge is a fine mechanism on a machine that vibrates, and the pressure in the line pulsates with the pump. Three measures protect it.

A **liquid-filled gauge** has a sealed case that is filled with glycerin or silicone oil. The liquid damps the movement of the pointer, and it lubricates the link and the gears. Most gauges on mobile machines are of this kind.

A **snubber** is a very small orifice, or a porous metal plug, in the connection of the gauge. Oil passes through it only slowly, so the rapid pulsation of the pump does not reach the tube, and the pointer is steady. You saw this in step 5. A snubber can become blocked by particles, and the gauge then indicates an old pressure.

A **gauge shutoff valve** is between the line and the gauge. The gauge is under pressure only while the operator opens the valve or presses its button for a reading. For the rest of the time the gauge is relieved, so its life is much longer.

Many machines have no gauge that is installed permanently. They have **test points**: small couplings on the pressure lines that seal themselves. A technician connects a gauge with a thin test hose, also while the system is under pressure, and removes it after the measurement.

!!! warning "Safety: gauges and test hoses"
    Use only gauges, hoses and couplings that are rated for the pressure of the system. Do not stand in front of a gauge while the pressure increases. A gauge that has been over its range, or whose pointer does not return to zero, is replaced. The injection hazard of Lesson 1.2 applies to a test hose as to every other hose.

## Digital pressure gauges and pressure transducers

A **pressure transducer** converts a pressure into an electrical signal. In the most common type, the oil acts on a thin metal diaphragm. The diaphragm bends by a very small amount, and strain gauges on its dry side change their electrical resistance with this bending. An electronic circuit converts the change into a voltage or a current that is in proportion to the pressure.

A **digital pressure gauge** is a pressure transducer with a display and a battery in one housing. It has no gears and no pointer. Compared with a Bourdon tube gauge, it offers the following.

- A higher accuracy, typically 0.1% to 0.5% of the range, so one instrument with a large range can be used for many measurements.
- A **peak value**. The transducer responds within milliseconds, and the instrument stores the largest value. It shows pressure peaks that a pointer cannot follow. You saw the peak value in step 5.
- A selection of units, such as psi, bar and MPa.
- On many instruments, a second transducer for a pressure difference, and a memory that records the pressure against time.

It has limits as well. It requires a battery, its accuracy depends on the temperature, and a pressure above its limit destroys the diaphragm as it destroys a Bourdon tube.

On a machine with electronic control, pressure transducers without a display are installed permanently. Their signals go to the controller of the machine, which shows the pressure on the monitor of the operator and uses it for control. Chapter 21 treats electronic control.

## Indicators and pressure switches

A gauge states a value. An **indicator** states a condition. It answers one question with yes or no, or with a colored range, and it has no scale that can be read exactly. This book has already presented three indicators.

- The sight gauge of the reservoir indicates the oil level between two marks (Lesson 4.2).
- The temperature gauge in the sight gauge, or a warning light, indicates that the oil is too hot (Lesson 4.2).
- The clogging indicator of a filter indicates that the pressure drop of the element has reached its limit (Lesson 6.2).

A **pressure switch** opens or closes an electrical contact when the pressure passes a set value. It switches a warning light, stops a motor or starts the next step of a machine. A pressure switch reports only that the set pressure is reached. It does not state the pressure.

An indicator or a warning light is a reason for a measurement. It does not replace one.

## Instruments in a circuit diagram

<figure markdown>
![Four symbols. A pressure gauge: a circle with an oblique arrow, on a short line to the system. A thermometer: a circle with a vertical line that ends in a dot. A flow meter: a circle in the flow line with two opposed arcs inside. A gauge with a snubber: two curved lines that narrow the line to the gauge.](assets/instrument-symbols.svg)
<figcaption>Figure 7.2-1. Symbols of measuring instruments. Simplified.</figcaption>
</figure>

A measuring instrument is drawn as a circle. An oblique arrow in the circle represents a pressure gauge, and a line with a dot represents a thermometer. Both are connected to the line with a short branch, because no flow passes through them. A flow meter is drawn in the line, because the flow passes through it. Its circle contains two opposed arcs, the sign of a restriction, because many flow meters measure the flow rate at a narrow passage. The symbol states the place of the measurement. This is the most useful information in the diagram for a technician: a gauge indicates the pressure only at the point where it is connected.

## Worked example: a gauge for the test of a relief valve

=== "US customary"

    Given: a system works at 2,000 psi, and its relief valve setting is 2,500 psi. Gauges with ranges of 3,000 psi and 5,000 psi are available, both with an accuracy of 1.6% of the range. A digital pressure gauge with a range of 6,000 psi and an accuracy of 0.25% is also available.

    Find: (a) the range from the guide, (b) the possible error of each instrument, and (c) the possible error as a part of a reading of 2,500 psi.

    Step 1: Range from the guide. Twice the working pressure is \( 2 \times 2{,}000 = 4{,}000 \) psi. The gauge of 5,000 psi is the next larger range. On the gauge of 3,000 psi, the relief valve setting is at 83% of the scale, and a pressure peak can exceed the range.

    Step 2: Possible error of the two dial gauges.

    \[
    0.016 \times 3{,}000\ \text{psi} = 48\ \text{psi} \qquad 0.016 \times 5{,}000\ \text{psi} = 80\ \text{psi}
    \]

    Step 3: Possible error of the digital pressure gauge.

    \[
    0.0025 \times 6{,}000\ \text{psi} = 15\ \text{psi}
    \]

    Step 4: Error as a part of a reading of 2,500 psi.

    \[
    \frac{80}{2{,}500} = 3.2\% \qquad \frac{15}{2{,}500} = 0.6\%
    \]

    The dial gauge of 5,000 psi is the correct selection for the machine. For the adjustment of a relief valve to a specification, the digital pressure gauge gives a reading that is five times as exact.

=== "SI (metric)"

    Given: a system works at 14 MPa, and its relief valve setting is 17.5 MPa. Gauges with ranges of 20 MPa and 40 MPa are available, both with an accuracy of 1.6% of the range. A digital pressure gauge with a range of 40 MPa and an accuracy of 0.25% is also available.

    Find: (a) the range from the guide, (b) the possible error of each instrument, and (c) the possible error as a part of a reading of 17.5 MPa.

    Step 1: Range from the guide. Twice the working pressure is \( 2 \times 14 = 28 \) MPa. The gauge of 40 MPa is the next larger range. On the gauge of 20 MPa, the relief valve setting is at 88% of the scale, and a pressure peak can exceed the range.

    Step 2: Possible error of the two dial gauges.

    \[
    0.016 \times 20\ \text{MPa} = 0.32\ \text{MPa} \qquad 0.016 \times 40\ \text{MPa} = 0.64\ \text{MPa}
    \]

    Step 3: Possible error of the digital pressure gauge.

    \[
    0.0025 \times 40\ \text{MPa} = 0.10\ \text{MPa}
    \]

    Step 4: Error as a part of a reading of 17.5 MPa.

    \[
    \frac{0.64}{17.5} = 3.7\% \qquad \frac{0.10}{17.5} = 0.6\%
    \]

    The dial gauge of 40 MPa is the correct selection for the machine. For the adjustment of a relief valve to a specification, the digital pressure gauge gives a reading that is six times as exact.

## Back to the two technicians

The question was how a gauge converts pressure into the movement of a pointer, how exact its reading is, and which gauge is correct.

The pressure straightens a curved, flat tube by a small amount, and a link and two gears multiply this movement. The possible error of the reading is the accuracy multiplied by the range, at every point of the scale. The two readings of the relief valve differed by 80 psi (0.6 MPa), and the possible error of each gauge was 80 psi (0.56 MPa). Both technicians read their gauges correctly. The gauges were not exact enough for the decision. The measurement is repeated with one test gauge or one digital pressure gauge of a higher accuracy, and the relief valve is adjusted only if this reading is outside the tolerance of the manufacturer.

## Check your understanding

Check your understanding 1: A pointer that does not return
{ .q-title }

The pointer of a gauge rests at 150 psi (1 MPa) when the machine is stopped and the pressure is released. What has happened, and can the gauge be used if the technician subtracts this value?

??? question answer "Answer"
    The gauge has been over its range, or it has been damaged by pulsation or a blow. The Bourdon tube or the mechanism is deformed. The error is not necessarily the same at every point of the scale, so the gauge cannot be corrected by subtraction. It is replaced.

Check your understanding 2: A small pressure on a large gauge
{ .q-title }

A technician measures the pressure in a return line, which is approximately 40 psi (0.3 MPa), with a gauge of 5,000 psi (35 MPa) and an accuracy of 1.6%. Evaluate this measurement.

??? question answer "Answer"
    The possible error is 80 psi (0.56 MPa), which is larger than the pressure itself. The reading has no value. A gauge with a range of approximately 100 psi (0.6 MPa) is required, and it must be protected from the system pressure.

Check your understanding 3: Gauge or switch
{ .q-title }

A warning light for the oil pressure of a transmission goes on. What does the operator know about the pressure, and what does the operator not know?

??? question answer "Answer"
    The pressure is below the set value of the pressure switch. The operator does not know the pressure. A gauge must be connected to find its value.

## What to remember

- In a Bourdon tube gauge, the pressure straightens a curved, flat tube slightly, and a link, a sector gear and a pinion move the pointer.
- A gauge indicates gauge pressure at the point where it is connected.
- The accuracy of a gauge is a percentage of its range. The possible error is the same at every point of the scale.
- The range is approximately twice the working pressure, and it exceeds the largest pressure that can occur.
- A pressure above the range damages the gauge permanently.
- A liquid filling, a snubber and a gauge shutoff valve protect a gauge from vibration, pulsation and continuous load.
- A digital pressure gauge contains a pressure transducer. It is more exact, and it stores the peak value.
- An indicator and a pressure switch report a condition. They do not state a value.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What does the pressure do to a Bourdon tube?**

- It bends the tube into a smaller circle
- It straightens the tube slightly
- It makes the tube longer

The pressure makes the flat cross section more round, and the curved tube straightens slightly.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. A gauge has a range of 3,000 psi (20 MPa) and an accuracy of 2% of the range. What is the possible error at a reading of 500 psi (3.5 MPa)?**

- 10 psi (0.07 MPa)
- 30 psi (0.2 MPa)
- 60 psi (0.4 MPa)

The possible error is 2% of the range at every point of the scale.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**3. A system works at 1,500 psi (10 MPa). Which range does the guide give?**

- Approximately 3,000 psi (20 MPa)
- Approximately 1,500 psi (10 MPa)
- Approximately 10,000 psi (70 MPa)

The guide is a range of approximately twice the working pressure.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What is the function of a snubber?**

- It increases the accuracy of the gauge
- It keeps the rapid pulsation of the pump away from the gauge
- It protects the gauge from a pressure above its range

A snubber is a very small orifice. It lets the pressure pass only slowly, so the pointer is steady.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. Which instrument shows a pressure peak of a few milliseconds?**

- A liquid-filled Bourdon tube gauge
- A pressure switch
- A digital pressure gauge with a peak value

A pressure transducer responds within milliseconds, and the instrument stores the largest value.
{: .why }
</div>

## Practice questions

Practice 1: Possible error
{ .q-title }

=== "US customary"

    A gauge has a range of 2,000 psi and an accuracy of 1.6% of the range. Calculate (a) the possible error and (b) the error as a part of a reading of 800 psi.

    ??? question answer "Answer"
        (a) \( 0.016 \times 2{,}000 = 32 \) psi. (b) \( 32 / 800 = 0.04 \), which is 4%.

=== "SI (metric)"

    A gauge has a range of 16 MPa and an accuracy of 1.6% of the range. Calculate (a) the possible error and (b) the error as a part of a reading of 6 MPa.

    ??? question answer "Answer"
        (a) \( 0.016 \times 16 = 0.26 \) MPa. (b) \( 0.26 / 6 = 0.043 \), which is 4.3%.

Practice 2: Select a range
{ .q-title }

=== "US customary"

    A log splitter works at up to 2,750 psi, which is its relief valve setting. Gauges of 3,000 psi, 5,000 psi and 10,000 psi are available. Select one, with a reason.

    ??? question answer "Answer"
        The gauge of 5,000 psi. The relief valve setting is at 55% of its scale. On the gauge of 3,000 psi a pressure peak exceeds the range, and on the gauge of 10,000 psi the possible error is twice as large.

=== "SI (metric)"

    A log splitter works at up to 19 MPa, which is its relief valve setting. Gauges of 20 MPa, 40 MPa and 60 MPa are available. Select one, with a reason.

    ??? question answer "Answer"
        The gauge of 40 MPa. The relief valve setting is at 48% of its scale. On the gauge of 20 MPa a pressure peak exceeds the range, and on the gauge of 60 MPa the possible error is larger.

Practice 3: A pressure drop from two gauges
{ .q-title }

A technician measures the pressure drop of a filter with two gauges of 600 psi (4 MPa) and an accuracy of 1.6%, one before the filter and one after it. The readings are 60 psi and 40 psi (0.40 MPa and 0.27 MPa). Evaluate the result of 20 psi (0.13 MPa).

??? question answer "Answer"
    The possible error of each gauge is \( 0.016 \times 600 = 9.6 \) psi (0.064 MPa). The difference of two readings can be in error by up to 19 psi (0.13 MPa), which is as large as the result. The measurement requires one gauge that measures the pressure difference directly, or a digital instrument with two transducers.

Practice 4: Units on a dial
{ .q-title }

A gauge has two scales, in bar and in psi. The pointer is at 160 bar. State the pressure in MPa and, approximately, in psi. One bar is 0.1 MPa and 14.5 psi.

??? question answer "Answer"
    \( 160 \times 0.1 = 16 \) MPa. \( 160 \times 14.5 = 2{,}320 \) psi.

Practice 5: A steady pointer, a wrong value
{ .q-title }

After several months, a gauge with a snubber indicates 1,800 psi (12.5 MPa) also when the machine is stopped and the pressure is released. Explain.

??? question answer "Answer"
    The snubber is blocked by particles. The oil in the tube cannot leave, so the gauge indicates an old pressure. The snubber is cleaned or replaced, and the cleanliness of the oil is checked (Lesson 6.1).

## Challenge problem

A service shop buys instruments for the hydraulic tests of tractors that work at up to 3,000 psi (20 MPa). The choice is between (1) three liquid-filled Bourdon tube gauges with ranges of 600 psi, 3,000 psi and 6,000 psi (4 MPa, 20 MPa and 40 MPa), each with an accuracy of 1.6%, and (2) one digital pressure gauge with a range of 6,000 psi (40 MPa), an accuracy of 0.25% and a peak value. (a) Calculate the possible error of each instrument. (b) For a measurement of 300 psi (2 MPa) in a supply line, compare the best dial gauge with the digital pressure gauge. (c) State one measurement that only the digital pressure gauge can make, and one hazard that is specific to the gauge of 600 psi (4 MPa). (d) Make a recommendation.

??? question "What a good answer includes"
    - (a) US customary: 9.6 psi, 48 psi and 96 psi for the three dial gauges, and 15 psi for the digital pressure gauge. SI: 0.064 MPa, 0.32 MPa and 0.64 MPa, and 0.10 MPa.
    - (b) The dial gauge of 600 psi (4 MPa) has a possible error of 9.6 psi (0.064 MPa), which is 3.2% of the reading. The digital pressure gauge has 15 psi (0.10 MPa), which is 5%. At this low pressure the small dial gauge is the more exact instrument.
    - (c) Only the digital pressure gauge shows a pressure peak. The gauge of 600 psi (4 MPa) is destroyed if it is connected to a line at system pressure by mistake.
    - (d) A reasoned recommendation, for example: the digital pressure gauge for all measurements at system pressure and for peaks, and the small dial gauge, with a clear mark, for low-pressure lines.


*[psi]: pounds per square inch
*[MPa]: megapascals
