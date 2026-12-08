# Chapter 17 Review, Problems and Assignment

## Summary

The height of a sprayer boom determines the overlap of the spray fans and the drift. A closed loop holds this height: a sensor measures it, a controller compares it with the target and calculates a command from the error, a valve converts the command into a flow rate, and a cylinder moves the boom. A solenoid DCV that is only open or closed moves the boom at full velocity or not at all, in steps and with overshoot. A proportional valve gives a flow rate for each error, so the boom approaches the target at a decreasing velocity. The gain of the controller must be high enough for a small error and low enough to prevent hunting, which results from the delay of the loop.

In a proportional valve, the force of a solenoid follows its current, and a spring opposes it, so the travel of the spool follows the current. The lands overlap the ports in the center position, and the valve passes no oil in the deadband. Above the deadband, the opening follows the command, and the flow rate also depends on the square root of the pressure difference across the valve. The controller produces the current by pulse width modulation. A sensor sends a signal that changes in a straight line with the measured quantity. A signal below its range indicates a fault. The resolution is the range divided by the number of steps of the converter.

Cylinders in parallel move in the order of their loads. A sequence valve in the line to the second cylinder fixes the order: it opens when the pressure at its inlet reaches its setting, and a check valve in parallel passes the return flow. A flow divider and combiner gives two equal cylinders equal velocities. Two cylinders in series have equal travel if the piston area of the second is equal to the rod-end area of the first. The first cylinder then carries both loads, and rephasing passages correct the positions at the end of the stroke. Sequence valves and flow dividers do not measure a position.

## Key terms

| Term | Meaning |
| --- | --- |
| Open-loop control | Control in which nothing in the circuit reports the result |
| Closed-loop control | Control in which a sensor measures the result and a controller corrects the error |
| Target | The value that the controlled quantity must have. Also named the setpoint |
| Error | The target minus the measured value |
| Command | The signal from the controller to the valve, in percent of the full opening |
| Proportional control | A command that is proportional to the error |
| Gain | The factor between the error and the command |
| Hunting | A repeated motion around the target, which results from a gain that is too high for the delay of the loop |
| Proportional valve | A valve whose opening follows the current in its solenoid |
| Proportional solenoid | A solenoid whose force follows its current and is nearly independent of the position of its armature |
| Overlap | The additional width of a land of the spool over its port in the center position |
| Deadband | The range of the command in which a valve passes no oil |
| Rated flow rate | The flow rate of a valve at its full opening and at its rated pressure difference |
| Pulse width modulation | The control of a mean current by switching a voltage on and off with a variable duty cycle |
| Duty cycle | The part of each period in which the voltage is on |
| Dither | A small, continuous motion of the spool that prevents sticking |
| Analog signal | A voltage or a current that changes in a straight line with the measured quantity |
| Resolution | The smallest change of a value that a controller can distinguish |
| Sequence valve | A normally closed pressure control valve that opens at a set pressure at its inlet and then supplies a second actuator |
| Rephasing cylinders | Cylinders for a connection in series, with a passage that connects the two sides of the piston at the end of the stroke |

## Review questions

1. Explain why a boom that is too low and a boom that is too high both reduce the quality of an application.
2. State the difference between open-loop control and closed-loop control.
3. Name the four elements of the closed loop of a boom height control, and state the function of each.
4. Define the error, and state the meaning of its sign for the boom.
5. Why does a boom with an on/off valve move in steps and pass the target?
6. Write the rule of a proportional controller, and explain why the cylinder slows down as it approaches the target.
7. Describe the motion of a boom with a gain that is too low and with a gain that is too high.
8. Explain why a delay in the loop causes hunting at a high gain.
9. What determines the position of the spool of a proportional valve?
10. Define the overlap and the deadband, and state one advantage and one disadvantage of a deadband.
11. On which two quantities does the flow rate of a proportional DCV depend, in addition to its rated flow rate?
12. How does a controller produce a variable current from a fixed supply voltage?
13. Why does the signal range of a sensor not begin at zero?
14. State the difference between resolution and accuracy.
15. Explain how a sequence valve fixes the order of two cylinders, and state the two limits of its setting.
16. State the condition for equal travel of two cylinders in series, and explain the function of a rephasing passage.

## Problems

Solve each problem in the unit system that your instructor specifies. Each problem gives both sets of values, and the two sets are separate round numbers, not conversions of each other.

1. A nozzle has an angle of 110 degrees. Calculate the width of its fan at a height of 18 in. SI: 45 cm.
2. Nozzles with an angle of 80 degrees have a spacing of 20 in. Each fan must have a width of twice the spacing. Calculate the height of the boom. SI: a spacing of 50 cm.
3. The target height is 20 in, the sensor measures 21.2 in, and the gain is 50% for each inch. Calculate the error and the command, and state the direction. SI: 50 cm, 53 cm and 20% for each centimeter.
4. For the command of Problem 3, calculate the velocity of the lift cylinder and the flow rate. The largest velocity is 8 in/s, and the piston area is 3.14 in². SI: 20 cm/s and 20 cm².
5. A proportional valve has a rated flow rate of 10 gpm at a pressure difference of 150 psi and a deadband of 20%. Calculate the flow rate at a command of 70% with 150 psi, and with 100 psi across the valve. SI: 40 L/min at 1.0 MPa, and 0.6 MPa.
6. For the valve of Problem 5 at its rated pressure difference, calculate the command for a flow rate of 3 gpm. SI: 12 L/min.
7. A height sensor has a signal of 4 mA to 20 mA for 0 in to 40 in, converted with 12 bits. Calculate the height for a signal of 13.6 mA, and the resolution. SI: 0 cm to 100 cm.
8. The first motion of a sequence circuit requires at most 800 psi. Calculate the lowest suitable setting with a margin of 30%. The valve is then set to 1,200 psi, and the second cylinder requires 700 psi at 5 gpm. Calculate the power that becomes heat in the valve. SI: 5.5 MPa, a setting of 8 MPa, and 5 MPa at 20 L/min.
9. Four fold cylinders each have a piston area of 4.91 in² and a stroke of 18 in. The pump delivers 9 gpm. Calculate the time of the fold without flow restrictions. SI: 31.2 cm², 45 cm and 36 L/min.
10. Two cylinders in series must have equal travel. Cylinder 1 has a bore of 3.5 in and a rod of 1.75 in. Calculate the piston area and the bore of cylinder 2. Each cylinder carries 5,000 lb. Calculate the pressure in the enclosed volume and the pressure at the cap end of cylinder 1. SI: 90 mm, 45 mm and 22,000 N.

??? question "Answers to the odd-numbered review questions and problems"
    Question 1: The width of a spray fan is proportional to the height. With a boom that is too low, the fans do not overlap, and the field receives stripes. With a boom that is too high, the overlap is larger than planned, and the fine drops drift in the wind.

    Question 3: The sensor measures the height. The controller compares it with the target and calculates a command. The valve converts the command into a flow rate. The lift cylinder moves the boom.

    Question 5: The valve gives the full flow rate or none, so the cylinder moves at its full velocity until the valve closes. The signal of the sensor is late, so the valve closes after the boom has reached the target.

    Question 7: With a gain that is too low, the boom corrects slowly, and a large error remains on a slope. With a gain that is too high, the boom passes the target and returns, again and again.

    Question 9: The balance between the force of the solenoid, which follows the current, and the force of the spring, which follows the travel of the spool.

    Question 11: On the command, which determines the opening above the deadband, and on the pressure difference across the valve. The flow rate is proportional to the square root of the pressure difference.

    Question 13: A signal of zero then cannot be a measured value. It indicates a broken wire or a failed sensor, and the controller can switch the function to a safe state.

    Question 15: The valve is in the line to the second cylinder and is normally closed. It opens when the pressure at its inlet reaches its setting, which occurs when the first cylinder has reached its end. The setting must be above the largest pressure of the first motion, with a margin, and below the pressure setting of the pump or the relief valve setting.

    Problem 1, US customary: w = 2 × 18 × tan 55° = 51.4 in.

    Problem 1, SI: w = 2 × 45 × tan 55° = 128.5 cm.

    Problem 3, US customary: e = 20 - 21.2 = -1.2 in. u = 50 × 1.2 = 60% in the direction "lower".

    Problem 3, SI: e = 50 - 53 = -3 cm. u = 20 × 3 = 60% in the direction "lower".

    Problem 5, US customary: the opening is (70 - 20) / (100 - 20) = 0.625. At 150 psi, Q = 10 × 0.625 = 6.25 gpm. At 100 psi, Q = 6.25 × √(100 / 150) = 5.1 gpm.

    Problem 5, SI: the opening is 0.625. At 1.0 MPa, Q = 40 × 0.625 = 25 L/min. At 0.6 MPa, Q = 25 × √0.6 = 19.4 L/min.

    Problem 7, US customary: (13.6 - 4) / (20 - 4) = 0.6, so the height is 0.6 × 40 = 24 in. The resolution is 40 / 4,096 = 0.01 in.

    Problem 7, SI: the height is 0.6 × 100 = 60 cm. The resolution is 100 / 4,096 = 0.024 cm.

    Problem 9, US customary: V = 4 × 4.91 × 18 = 353.5 in³. Q = 9 × 231 / 60 = 34.65 in³/s. t = 353.5 / 34.65 = 10.2 s.

    Problem 9, SI: V = 4 × 31.2 × 45 = 5,616 cm³. Q = 36,000 / 60 = 600 cm³/s. t = 5,616 / 600 = 9.4 s.

## Assignment 17: the height control and the fold of a sprayer boom

Use the height control animation of Lesson 17.1, the proportional valve animation of Lesson 17.2 and the fold animation of Lesson 17.3.

1. In the height control animation with the proportional valve, record the largest error in 10 seconds for eight gains over the whole range, at the starting travel speed. Plot the largest error against the gain. Mark the range of gains in which the boom is steady and inside the tolerance, and the gain at which it begins to hunt.
2. With the best gain of step 1, record the largest error for every travel speed. Plot it against the travel speed, and state the largest speed at which the boom remains inside the tolerance.
3. Repeat step 2 with the on/off valve. Plot both results in one chart, and compare them in three sentences.
4. In the proportional valve animation, record the mean current, the opening and the flow rate for commands from 0% to 100% in steps of 10%, at the rated pressure difference. Plot the flow rate against the command. Mark the deadband, and confirm two points with the equation.
5. At a command of 60%, record the flow rate for every pressure difference of the slider. Plot the flow rate against the square root of the pressure difference, and state what the result shows.
6. Draw the complete circuit of the boom lift of Lesson 17.1 with the symbol of the proportional DCV: the pump, the valve with its two solenoids, the lift cylinder, the height sensor and the controller. Draw the electrical signals as dashed lines, and mark the path of the oil for "raise" and for "lower" in two colors.
7. In the fold animation, complete a table for these four circuits, each with a wind load on the right wing: flow divider with sequence valves, flow divider without sequence valves, tee with sequence valves, tee without sequence valves. For each, record the order of the four sections, the largest pressure at the pump, the time of the fold and the message. Repeat the table with a load of the outer sections above the load of the inner sections.
8. Write an explanation of at most one page for a technician who services this sprayer. Explain the setting "sensitivity" of the height control, the deadband of the valve, the meaning of a sensor signal of 0 V, and the checks to make when the boom folds in the wrong order.

Submit the tables, the charts, the drawing, the calculations and the explanation.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[DCV]: directional control valve
