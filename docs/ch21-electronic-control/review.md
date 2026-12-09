# Chapter 21 Review, Problems and Assignment

## Summary

On a modern machine, controllers near the valves and the sensors exchange messages over one shared pair of wires, the CAN bus. The two wires, CAN high and CAN low, are twisted, and a bit is a voltage difference between them. A terminator of 120 ohms at each end prevents reflections. A message has an identifier and at most 8 bytes of data, every controller receives it, and with two messages at the same moment the higher priority continues. A command travels from the terminal as a message to the controller of the implement, which sends current to the coil of a valve, and the valve sends oil to the actuator. With the power off, a complete bus has approximately 60 ohms between its wires. A reading of 120 ohms shows a missing terminator or an interrupted bus, and a reading near zero shows a short circuit. A terminal that does not show the implement indicates an electrical fault, and a single function that fails indicates a fault in that function.

ISOBUS, the standard ISO 11783, defines the connector, the content of the messages and the cooperation of the controllers of tractors and implements of all makes. It is divided into functionalities, such as the universal terminal, the task controller with section control, and tractor implement management. A functionality operates only when both machines have it. Section control switches each section of an implement from the position of the machine and reduces the area with a double application. With tractor implement management, an implement commands certain functions of the tractor, including a tractor DCV (SCV).

A PID controller calculates the command to a valve as the sum of three parts. The proportional part uses the present error. With a valve that has a deadband, it leaves an error of the deadband divided by the proportional gain. The integral part adds the error over time and removes the remaining error, and a gain that is too high causes overshoot. The derivative part uses the rate of change of the error and opposes a fast approach, and it amplifies the noise of the sensor. The gains are adjusted in a fixed order: the proportional gain first, to one half of the value at which the loop hunts, then the integral gain, and the derivative gain only if it is required.

## Key terms

| Term | Meaning |
| --- | --- |
| Controller | A small computer near valves and sensors. Also named an electronic control unit (ECU) |
| Bus | A line that several controllers share for their messages |
| CAN bus | The bus of nearly all tractors, combines and implements: two twisted wires with a terminator at each end |
| CAN high and CAN low | The two wires of a CAN bus. A bit is the voltage difference between them |
| Terminator | A resistor of 120 ohms that connects the two wires at an end of the bus |
| Message | A short unit of information that a controller sends to the whole bus |
| Identifier | The first part of a message, which states its content, its sender and its priority |
| Terminal | The screen in the cab on which the operator observes and operates the machine |
| Implement connector | The plug between a tractor and an implement that carries the supply voltage and the bus |
| ISOBUS | The common name of the standard ISO 11783 for the communication between tractors and implements |
| Functionality | One ability of an ISOBUS product, with a short name. It operates only when both machines have it |
| Universal terminal | The functionality by which one terminal shows and operates any implement |
| Section control | The functionality that switches the sections of an implement automatically from the position in the field |
| Tractor implement management | The functionality by which an implement commands certain functions of the tractor |
| ISOBUS shortcut button | A button that stops the functions of the implement that were started through the terminal. It is not an emergency stop |
| PID controller | A controller whose command is the sum of a proportional, an integral and a derivative part |
| Proportional gain | The factor between the present error and the P part of the command |
| Integral gain | The factor between the error added over time and the I part of the command |
| Derivative gain | The factor between the rate of change of the error and the D part of the command |
| Remaining error | The error at which a loop comes to rest without reaching its target |

## Review questions

1. Why do machines use controllers and a bus in place of one wire from the cab for each coil and each sensor?
2. Describe the two wires of a CAN bus, and explain why they are twisted.
3. State the function of the terminators, and the result of a missing terminator.
4. Name the two parts of a message, and state which controllers receive a message.
5. Two controllers begin to send at the same moment. What decides which message continues?
6. State in order the steps of the command "boom up" from the terminal to the lift cylinder.
7. An ohmmeter between CAN high and CAN low, with the power off, reads 60 ohms, 120 ohms or 0 ohms. State the meaning of each reading.
8. Why does a controller remove the current from a coil when its commands stop?
9. The terminal shows the implement, and no function of the implement moves. Where does the search begin?
10. What does ISOBUS define that a CAN bus alone does not?
11. State the rule that determines whether a functionality operates between a tractor and an implement.
12. Explain how section control reduces the area with a double application at a headland.
13. Describe one example in which an implement commands a hydraulic valve of the tractor, and state two conditions of this functionality.
14. Name the quantity that each part of a PID controller uses.
15. Why does a proportional controller with a valve that has a deadband leave an error?
16. State the order in which the three gains of a loop are adjusted, and one precaution for the persons near the machine.

## Problems

Solve each problem in the unit system that your instructor specifies. Each problem gives both sets of values, and the two sets are separate round numbers, not conversions of each other. Problems 1, 2 and 4 have one set of values.

1. A bus has terminators of 120 ohms. Calculate the resistance between its two wires with two terminators, with one terminator and with three terminators.
2. A message has 130 bits, and the data rate is 250,000 bits in each second. Calculate the duration of one message and the largest number of messages in each second.
3. A boom rises at 6 in/s. The terminal repeats its command every 100 ms, and the controller of the implement removes the current from the coil 400 ms after the last command. Calculate the travel of the boom after the bus fails. SI: 15 cm/s.
4. A bus carries 900 messages of 130 bits in each second at 250,000 bits in each second. Calculate the part of the time during which the bus is in use.
5. A boom of 100 ft has ten sections. It enters a headland at an angle, and one end of the boom crosses the edge 30 ft before the other end. Calculate the area sprayed twice with manual switching and with section control. SI: 30 m and 9 m.
6. A field has 80 entries of the kind of Problem 5. Calculate the area sprayed twice in the whole field for both methods, in acres. SI: in hectares.
7. A proportional valve has a deadband of 12%. The proportional gain of the controller is 30% for each inch. Calculate the remaining error of a P controller. SI: 12% for each centimeter.
8. For the valve of Problem 7, calculate the proportional gain that gives a remaining error of 0.1 in. The loop hunts above 70% for each inch. State whether a P controller satisfies the demand. SI: 0.25 cm, and 28% for each centimeter.
9. A controller has a proportional gain of 35% for each inch, an integral gain of 20% for each inch and second, and a derivative gain of 1.5% for each inch per second. The error has been 0.8 in for 0.5 s, and it now decreases at 3 in/s. Calculate the three parts and the command. SI: 14% for each centimeter, 8% for each centimeter and second, 0.6% for each centimeter per second, an error of 2 cm, and 7.5 cm/s.
10. A header is at rest with an error of 0.2 in. The P part is 6%, and the deadband is 10%. The integral gain is 25% for each inch and second. Calculate the time after which the valve opens. SI: 0.5 cm, and 10% for each centimeter and second.

??? question "Answers to the odd-numbered review questions and problems"
    Question 1: The harness along the machine and the connector to an implement have few wires in place of a hundred or more. Every controller can use every value on the bus without an additional wire.

    Question 3: The terminators prevent the reflection of the signals at the ends of the bus. With a missing terminator, reflected signals distort the bits that follow, messages are damaged and repeated, and functions respond late or fail from time to time.

    Question 5: The identifiers. The message with the higher priority continues without damage. The other controller stops and sends again when the bus is silent.

    Question 7: 60 ohms: both terminators are connected, and the bus is complete. 120 ohms: one terminator is missing, or the bus is interrupted between the two ends. 0 ohms: the two wires are shorted to each other.

    Question 9: At the hydraulic supply. The commands arrive, because the terminal exchanges messages with the implement. All functions share the oil supply: the couplers, the hoses and the tractor DCV (SCV).

    Question 11: A functionality operates only when both machines have it.

    Question 13: For example, a round baler requests the tractor DCV (SCV) to open and close the tailgate. The two products must be tested and approved for each other, and the operator must start the automatic function. An action of the operator on the lever ends it.

    Question 15: Near the target, the error and the command are small. When the command enters the deadband, the valve passes no oil, and the actuator remains where it is. The error at that moment is the deadband divided by the proportional gain.

    Problem 1: with two terminators, 120 / 2 = 60 ohms. With one, 120 ohms. With three, 120 / 3 = 40 ohms.

    Problem 3, US customary: 6 in/s × 0.4 s = 2.4 in.

    Problem 3, SI: 15 cm/s × 0.4 s = 6 cm.

    Problem 5, US customary: manual, 100 × 30 / 2 = 1,500 ft². Section control, 100 × 30 / (8 × 10) = 37.5 ft².

    Problem 5, SI: manual, 30 × 9 / 2 = 135 m². Section control, 30 × 9 / (8 × 10) = 3.4 m².

    Problem 7, US customary: 12 / 30 = 0.4 in.

    Problem 7, SI: 12 / 12 = 1.0 cm.

    Problem 9, US customary: the P part is 35 × 0.8 = 28%. The I part is 20 × 0.8 × 0.5 = 8%. The D part is 1.5 × (-3) = -4.5%. The command is 31.5%.

    Problem 9, SI: the P part is 14 × 2 = 28%. The I part is 8 × 2 × 0.5 = 8%. The D part is 0.6 × (-7.5) = -4.5%. The command is 31.5%.

## Assignment 21: the bus, the functionalities and the height control

Use the bus animation of Lesson 21.1, the ISOBUS animation of Lesson 21.2 and the header height animation of Lesson 21.3.

1. In the bus animation, with no fault, record ten messages from the list. For each, write the sender, the content and the controller that uses it. Draw the bus with its four controllers, its terminators and the implement connector.
2. For each of the three faults, record the reading of the ohmmeter, the messages that are received and lost during 20 seconds, and the response of the boom. Present the results in one table, and add a column with the first action of a technician.
3. Write the path of the command "boom down" as a numbered list, from the touch on the terminal to the motion of the cylinder. Mark each step as electrical or hydraulic.
4. In the ISOBUS animation, drive the pass with each of the four combinations of section control at the tractor and at the sprayer. Record the area sprayed twice and the area missed. Confirm the two different results with the equations of Lesson 21.2.
5. A field has 50 entries of this kind, and the product costs 28 dollars for each acre (70 dollars for each hectare). Calculate the cost of the double application for one treatment with manual switching and with section control.
6. In the header height animation, with I and D at zero, record the remaining error and the overshoot for eight values of P over the whole range. Plot both against P. Mark the value at which hunting begins, and compare the remaining errors with the equation.
7. Set P to one half of the hunting value. Record the overshoot and the time to reach the target for five values of I. Then add D in three steps for the best I. State the set of gains that you recommend, with reasons.
8. Write an explanation of at most one page for a technician. The complaint is: "the header remains above the selected height, and the terminal shows no error." Explain the possible causes in the controller, in the valve and in the sensor, and the order in which you examine them.

Submit the drawing, the tables, the charts, the calculations and the explanation.

*[CAN]: controller area network
*[ECU]: electronic control unit
*[DCV]: directional control valve
*[SCV]: selective control valve
*[PID]: proportional, integral and derivative
