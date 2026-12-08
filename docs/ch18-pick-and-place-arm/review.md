# Chapter 18 Review, Problems and Design Project

## Summary

A design begins with the task and not with a component. The task is described as a cycle of steps, each with an actuator, a travel and a time. The force of a lift cylinder follows from the moments of the weights about the pivot of the boom, divided by the distance of the cylinder axis from the pivot. It changes with the position, so the designer examines every position of the cycle. The pressure of a step is the force divided by the area, and its flow rate is the area multiplied by the stroke, divided by the time. The actuator with the largest pressure and the actuator with the largest flow rate can be different. The corner power is the product of the two largest values, and a machine often uses much less.

The design proceeds from the task to the actuators, the required pressure, the flow rates, the pump, the drive, the lines, the protection and the reservoir, and it is repeated until the results agree. The pressure budget gives the required pressure: the load pressure multiplied by a factor, plus the losses. A larger bore reduces the pressure and increases the flow rate. The actuator that determines the pressure can receive a larger bore, and the actuator that determines the flow rate a smaller one. The flow budget gives the flow rate of the pump, and the pump setting and the flow rate give the power of the drive. A pump with one constant pressure converts a large part of its energy into heat when the steps require very different pressures.

A lift function must hold its load without drift, lower it under control, and remain safe after a failure. A counterbalance valve with a check valve in parallel, mounted on the cylinder, satisfies the three demands. Its setting is approximately 1.3 times the largest load pressure, and the pilot pressure that opens it is the difference between the setting and the load pressure, divided by the pilot ratio. The designer lists the failures of the circuit with their measures, calculates the mean heat of the cycle, and checks the design against a list. Every component is rated at or above the relief valve setting. A design is complete with its documents: the circuit diagram, the list of components, the list of settings and the procedures.

## Key terms

| Term | Meaning |
| --- | --- |
| Task | The description of what a machine must do, in forces, travels and times |
| Cycle | The sequence of steps that a machine repeats |
| Cycle time | The time of one complete cycle |
| Moment | A force multiplied by its perpendicular distance from a pivot |
| Reach | The horizontal distance from the pivot of a boom to its tip |
| Rotator | A hydraulic motor at the tip of a boom that turns a gripper |
| Static force | The force that holds a load at rest or at a constant velocity |
| Factor | A number above 1 by which a static force or pressure is multiplied, to cover acceleration, friction and overload |
| Pressure budget | The list of the parts of the required pressure: the load, the factor and the losses |
| Required pressure | The pressure that the pump must hold |
| Flow budget | The list of the flow rates of the steps of a cycle |
| Corner power | The largest pressure of a cycle multiplied by its largest flow rate |
| Standard bore | A bore that a catalog lists |
| Overrunning load | A load that acts in the direction of the motion |
| Counterbalance valve | A normally closed pressure control valve that holds a load and controls its descent |
| Pilot ratio | The ratio of the area on which the pilot pressure acts to the area on which the load pressure acts, in a counterbalance valve |
| Failure table | A list of the failures of a system with their effects and the measures against them |
| Mean heat | The energy that one cycle loses, divided by the cycle time |
| List of settings | The document that states the setting of every adjustable valve and of the pump |

## Review questions

1. Why does a design begin with the task and not with the pump?
2. Which three items describe each step of a cycle?
3. Write the equation for the force of a lift cylinder, and name each quantity.
4. Why does the largest force of the lift cylinder of the arm not occur at the position with the largest moment?
5. How does the designer find the flow rate that a step requires?
6. Define the corner power. When does a machine use it?
7. State the order of the ten steps of a design.
8. Write the equation of the pressure budget, and state what the factor covers.
9. State the two effects of a larger bore.
10. Which cylinder of the arm received a larger bore in the revised design, which received a smaller one, and why?
11. Why can the return line carry more than the flow rate of the pump?
12. Why do the actuators use only a small part of the energy of a pump with one constant pressure?
13. State the three demands on a lift function.
14. Why is a counterbalance valve mounted on the cylinder?
15. What happens to a boom with a counterbalance valve when the pump stops, and what can the operator not do?
16. Name the four documents that describe a complete design.

## Problems

Solve each problem in the unit system that your instructor specifies. Each problem gives both sets of values, and the two sets are separate round numbers, not conversions of each other.

1. A boom carries 350 lb at a horizontal distance of 100 in from its pivot. The boom weighs 150 lb and acts at 50 in. The axis of the lift cylinder is 14 in from the pivot. Calculate the moment of the weights and the force of the cylinder. SI: 1,600 N at 2.5 m, 650 N at 1.25 m, and 0.35 m.
2. The cylinder of Problem 1 has a bore of 2.5 in. Calculate the pressure. SI: 63 mm.
3. The cylinder of Problem 2 travels 14 in in 5 s. Calculate the flow rate. SI: 0.35 m in 5 s.
4. A cycle has a largest pressure of 2,200 psi and a largest flow rate of 7 gpm, in different steps. The largest power of a step is 2.0 hp. Calculate the corner power, and compare. SI: 15 MPa, 28 L/min and 1.5 kW.
5. The largest static pressure of a load is 1,150 psi. The factor is 1.3, and the losses are 180 psi. Calculate the required pressure. A pump setting of 1,700 psi is selected. Calculate the relief valve setting 15% above it. SI: 8 MPa, 1.2 MPa, and a pump setting of 12 MPa.
6. A cylinder must supply 4,500 lb. The pump setting is 1,800 psi, the factor is 1.3, and the losses are 150 psi. Calculate the smallest bore, and select from 2 in, 2.5 in and 3 in. SI: 20,000 N, 12.5 MPa, 1.0 MPa, and bores of 50 mm, 63 mm and 80 mm.
7. A cycle has three steps: a cylinder of 4.91 in² that travels 14 in in 5 s, a cylinder of 0.785 in² that travels 40 in in 3 s, and a motor of 6 in³/rev at 30 rpm. Calculate the three flow rates, the flow rate of the pump with 10%, and its displacement at 1,800 rpm. SI: 31.2 cm² and 35 cm in 5 s, 4.91 cm² and 100 cm in 3 s, and 100 cm³/rev at 30 rpm.
8. A pump delivers 4 gpm at a setting of 1,700 psi, with an overall efficiency of 85%. Calculate the power of the drive. SI: 15 L/min at 12 MPa.
9. The load pressure at a lift cylinder is between 400 psi and 1,300 psi. The counterbalance valve has a pilot ratio of 3 to 1. Calculate the setting from the guide, and the pilot pressure for the largest and for the smallest load. SI: 3 MPa to 9 MPa.
10. In a cycle of 30 s, a pump delivers 250,000 in lb, and the actuators use 60,000 in lb. Calculate the mean power of the heat. The pump delivers 4 gpm. Calculate the volume of oil in the reservoir from the guide for a stationary system. SI: 28,000 J, 6,500 J and 15 L/min.

??? question "Answers to the odd-numbered review questions and problems"
    Question 1: Every component follows from the forces, the travels and the times of the task. A pump that is selected first determines a pressure and a flow rate that may not suit the loads.

    Question 3: F = (sum of W × x) / r. W is each weight on the boom, x is its horizontal distance from the pivot, and r is the perpendicular distance from the pivot to the axis of the cylinder.

    Question 5: The flow rate is the piston area multiplied by the stroke of the step, divided by its time. For a motor, it is the displacement multiplied by the speed.

    Question 7: The task, the pressure, the actuators, the required pressure, the flow rates, the pump, the drive, the lines, the protection, and the reservoir with the heat.

    Question 9: The pressure of the load decreases in proportion to the area. The flow rate for the same stroke and time increases in proportion to the area.

    Question 11: When a cylinder retracts, the pump supplies its rod end, and the cap end displaces a larger volume. The return flow rate is the pump flow rate multiplied by the ratio of the piston area to the rod-end area.

    Question 13: It must hold the load without drift, lower it under control, and remain safe after a failure such as a burst hose or a stopped pump.

    Question 15: The boom remains, because the valve encloses the oil without pressure from the pump. The operator cannot lower it with the lever, because no pilot pressure opens the valve.

    Problem 1, US customary: the moment is 350 × 100 + 150 × 50 = 42,500 in lb. F = 42,500 / 14 = 3,040 lb.

    Problem 1, SI: the moment is 1,600 × 2.5 + 650 × 1.25 = 4,813 N m. F = 4,813 / 0.35 = 13,750 N.

    Problem 3, US customary: A = 4.91 in². Q = 4.91 × 14 / 5 = 13.7 in³/s, which is 3.6 gpm.

    Problem 3, SI: A = 0.003117 m². Q = 0.003117 × 0.35 / 5 = 0.000218 m³/s, which is 13.1 L/min.

    Problem 5, US customary: the required pressure is 1.3 × 1,150 + 180 = 1,675 psi. The relief valve setting is 1.15 × 1,700 = 1,955 psi.

    Problem 5, SI: the required pressure is 1.3 × 8 + 1.2 = 11.6 MPa. The relief valve setting is 1.15 × 12 = 13.8 MPa.

    Problem 7, US customary: the flow rates are 4.91 × 14 / 5 = 13.7 in³/s, 0.785 × 40 / 3 = 10.5 in³/s, and 6 × 30 / 60 = 3.0 in³/s. The pump delivers 1.1 × 13.7 = 15.1 in³/s, which is 3.9 gpm. Its displacement is 15.1 × 60 / 1,800 = 0.50 in³/rev.

    Problem 7, SI: the flow rates are 31.2 × 35 / 5 = 218 cm³/s, 4.91 × 100 / 3 = 164 cm³/s, and 100 × 30 / 60 = 50 cm³/s. The pump delivers 1.1 × 218 = 240 cm³/s, which is 14.4 L/min. Its displacement is 240 × 60 / 1,800 = 8.0 cm³/rev.

    Problem 9, US customary: the setting is 1.3 × 1,300 = 1,690 psi. The pilot pressure is (1,690 - 1,300) / 3 = 130 psi for the largest load and (1,690 - 400) / 3 = 430 psi for the smallest load.

    Problem 9, SI: the setting is 1.3 × 9 = 11.7 MPa. The pilot pressure is (11.7 - 9) / 3 = 0.9 MPa for the largest load and (11.7 - 3) / 3 = 2.9 MPa for the smallest load.

## Design project 18: a pick-and-place arm for a new task

This project replaces the assignment of the other chapters. You design the hydraulic system of the arm of this chapter for a task that your instructor assigns from the table. A reader who studies alone selects one variant.

<p class="table-caption">Table 18-1. The variants of the task.</p>

| Variant | Weight of the crate | Distance of the platform from the column | Height of the platform | Cycle time |
| --- | --- | --- | --- | --- |
| A | 150 lb (700 N) | 100 in (2.5 m) | 36 in (0.9 m) | 30 s |
| B | 250 lb (1,100 N) | 116 in (2.9 m) | 40 in (1.0 m) | 26 s |
| C | 300 lb (1,400 N) | 130 in (3.3 m) | 48 in (1.2 m) | 36 s |

The following values are the same for all variants. The column is 48 in (1.2 m) high. The boom is 72 in (1.8 m) long when it is retracted. The lift cylinder is attached to the column 24 in (0.6 m) below the pivot, and to the boom 28 in (0.7 m) from the pivot. The gripper holds the top of the crate 20 in (0.5 m) below the tip of the boom, and the crate is 16 in (0.4 m) high. The crate is taken from the ground with the boom retracted. The boom weighs 120 lb (540 N), the gripper with the rotator weighs 40 lb (180 N), and the inner tube of the boom weighs 60 lb (270 N). The raised position of the boom is 30 degrees above the horizontal. The rotator requires a torque of 300 in lb (35 N m) and turns a quarter of a revolution. The catalog lists cylinder bores of 1 in, 1.5 in, 2 in, 2.5 in and 3 in (25 mm, 40 mm, 50 mm, 63 mm and 80 mm), and the rod of each cylinder has one half of the bore. The pump turns at 1,800 rpm.

Before you begin, check your method: with the values of Lesson 18.1, your calculation of the lift cylinder at the raised, extended position must give 2,400 lb (10,800 N).

1. The task. Draw the arm to scale in three positions: at the crate on the ground, raised and extended, and at the platform. Determine the angle of the boom and the extension at each position, and the length of the lift cylinder. Prepare the table of the cycle with ten steps, each with its actuator, its travel and its time. Divide the cycle time among the steps in the proportions of Table 18.1-1.
2. The loads. Calculate the force of the lift cylinder at five positions or more, with and without the crate. Identify the largest force and its position. Calculate the largest force of the extension cylinder, with a friction of 10% of the weight that it moves.
3. The pressure and the actuators. Select a pump setting and the two bores. Prepare the pressure budget with a factor of 1.3 and losses of 150 psi (1.0 MPa). Select the displacement of the rotator motor. Check the rod of the extension cylinder against buckling with the method of Lesson 10.3.
4. The flow rates and the pump. Prepare the flow budget of the ten steps. Select the flow rate of the pump with 10%, its displacement, and the power of the drive with an overall efficiency of 85%. Calculate the corner power and the largest power that an actuator uses.
5. The lines and the reservoir. Calculate the inside diameters of the pressure line, the return line and the inlet line with the guidelines of Lesson 12.3, and select standard sizes. State the relief valve setting and the working pressure that the hoses require. Select the volume of oil in the reservoir.
6. The circuit. Draw the complete circuit diagram with symbols in the style of ISO 1219: the pump, the relief valve, the three DCVs, the two cylinders, the motor, the counterbalance valve at the lift cylinder, a holding valve at the extension cylinder, a filter, a pressure gauge and the reservoir. Mark the test points.
7. The failures, the settings and the heat. Prepare a table of eight failures or more with their effects and measures. Prepare the list of settings, with the setting and the pilot pressures of the counterbalance valve. Estimate the mean heat of the cycle: assume that the pump holds its setting in every step, and calculate the energy of each step from its flow rate, its time and the pressure at its actuator.
8. The report. Write a report of at most six pages for the customer. State the task, the selected components with the reasons, the two budgets, the circuit diagram, the list of settings and the table of failures. State two limits of your design and one improvement that you would examine with more time.

<p class="table-caption">Table 18-2. The assessment of the project.</p>

| Part | Points |
| --- | --- |
| The task: drawing, positions and cycle table | 10 |
| The loads: forces at all positions, largest force identified | 15 |
| The pressure budget and the selection of the actuators, with the buckling check | 15 |
| The flow budget, the pump and the drive | 15 |
| The lines, the relief valve setting and the reservoir | 10 |
| The circuit diagram: correct symbols, complete, readable | 15 |
| The failures, the list of settings and the heat | 10 |
| The report: clear, with units in every result and reasons for every selection | 10 |
| Total | 100 |

Submit the drawing, the calculations, the circuit diagram and the report.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[gpm]: gallons per minute
*[rpm]: revolutions per minute
*[hp]: horsepower
*[kW]: kilowatts
*[DCV]: directional control valve
