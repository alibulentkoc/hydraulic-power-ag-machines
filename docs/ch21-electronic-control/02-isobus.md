# Lesson 21.2 ISOBUS: One Language for Tractors and Implements

<p class="lesson-path">Chapter 21. Electronic Control on the Tractor and the Combine | Lesson 21.2 of 3</p>

The sprayer of Lesson 21.1 operates with a tractor of another make through one plug. The farm then buys a second, older tractor for the same sprayer. With this tractor, the screen of the sprayer appears, and the operator can raise the boom and switch the sections by hand. The sections no longer switch off automatically at the headland. The dealer states that nothing is defective.

The question for this lesson: what must a tractor and an implement have in common so that a function operates between them?

After this lesson, you will be able to:

- State what ISOBUS adds to a CAN bus.
- Name the main ISOBUS functionalities and the purpose of each.
- Determine from the lists of a tractor and an implement which functions operate between them.
- Explain how section control reduces the area that is sprayed twice, and calculate this area for a headland at an angle.
- Describe how an implement can command a hydraulic valve of the tractor, and state the conditions.
- State the limits of the ISOBUS shortcut button.

The lesson builds on earlier lessons: the tractor DCV (SCV) and its flow rate setting (Lessons 7.1 and 12.1); the application rate of a spreader and the ground speed (Lesson 16.1); the boom height control (Lesson 17.1); and the CAN bus, its messages and its controllers (Lesson 21.1).

## Drive a pass into the headland

The animation shows a field from above and the terminal in the tractor cab. The headland was sprayed before, and its edge is at an angle to the boom. The field and the terminal move together.

<iframe class="interactive" src="interactive/isobus.html" title="ISOBUS functionalities: buttons that give or remove the universal terminal and the section control at the tractor terminal and at the sprayer, and a button that starts one pass. Left: a field from above with a tractor and a sprayer that drive toward a headland whose edge is at an angle. The boom has six sections. The area sprayed once, the area sprayed twice and the area missed are marked. Right: the terminal in the cab, with the screen of the sprayer and its six sections, and a table that states for each functionality whether the tractor has it, whether the sprayer has it and whether it operates. Tiles state the number of sections that spray, the area sprayed twice, the area missed and the state of the section control"></iframe>

[Open the animation in a new tab](interactive/isobus.html){target="_blank" rel="noopener"}

1. Answer the prediction question at the top.
2. With all four functionalities present, select **Start**. Observe the six sections on the terminal and in the field. Record the area sprayed twice and the area missed.
3. Remove **Section control** at the tractor terminal, and drive the pass again. Record the two areas, and state who switches the sections.
4. Give section control back to the tractor, and remove it at the sprayer. Compare the result with step 3.
5. Remove **Universal terminal** at the tractor. State what the terminal shows, and what the operator requires in the cab.
6. State a rule for the table at the right: when does a functionality operate?

## What ISOBUS adds to a CAN bus

A CAN bus carries messages. It does not define their content. For many years, each manufacturer used its own messages, so the terminal of one make could not operate the implement of another. A cab then contained one terminal for each implement.

**ISOBUS** is the common name of the international standard ISO 11783. It defines three things on the basis of the CAN bus.

- The connector between the tractor and the implement: a round plug with nine pins, which carries the supply voltage for the controllers, a separate supply for the valves and motors, and the two wires of the bus.
- The messages: their identifiers, their content and their units.
- The cooperation of the controllers: how an implement announces itself on the bus, and how a terminal shows the controls of an implement that it has never met.

The industry association AEF tests products against the standard and publishes the results in a database. It divides the standard into **functionalities**, each with a short name. A functionality is one ability that a product has or does not have.

## The functionalities

<p class="table-caption">Table 21.2-1. The main ISOBUS functionalities, with the short names of the AEF.</p>

| Short name | Name | Purpose |
| --- | --- | --- |
| UT | Universal terminal | One terminal in the cab shows the screen of any implement and operates it |
| AUX-N | Auxiliary control | The buttons of a joystick or of a control panel are assigned to functions of the implement |
| TECU | Tractor ECU | The tractor reports its data to the implement: ground speed, PTO speed, position of the hitch |
| TC-BAS | Task controller, basic | Records the totals of the work, such as the area and the quantity applied |
| TC-GEO | Task controller, geo-based | Uses the position in the field, for example to follow an application map |
| TC-SC | Task controller, section control | Switches the sections of an implement automatically from the position and the area that is already treated |
| TIM | Tractor implement management | The implement commands certain functions of the tractor, for example the ground speed or a tractor DCV (SCV) |
| ISB | ISOBUS shortcut button | One button in the cab stops the functions of the implement that were started through the terminal |

A functionality consists of two parts that cooperate: one in the tractor or its terminal, and one in the implement. The rule that follows is the most important one of this lesson:

A functionality operates only when both machines have it.

A terminal with section control can calculate a command for each section. A sprayer without this functionality does not accept such commands. A sprayer with section control waits for these commands. A terminal without it never sends them. In both cases the operator switches the sections by hand.

Before a purchase, the buyer compares the functionalities of the tractor and of the implement. The database of the AEF and the documents of the manufacturers state them for each product.

## Section control

A boom is divided into sections, each with its own valve for the spray liquid. At the headland and in a field of irregular form, a part of the boom enters an area that is already sprayed while the remainder is still over an area that is not.

With section control, the terminal knows the position of the machine from a position receiver, the width and the position of each section, and the area that is already treated. Each time a section enters a treated area, the terminal sends a command, and the controller of the sprayer closes the valve of this section.

Without section control, the operator switches the whole boom, or groups of sections, by hand. To leave no strip without treatment, the operator switches off when the last part of the boom has entered the treated area. The remainder of the boom has then sprayed a triangle for the second time.

For a boom of the width \( w \) that enters a headland at an angle, let \( d \) be the distance along the direction of travel between the points at which the two ends of the boom cross the edge. The area that is sprayed twice by manual switching is

\[
A_\text{manual} = \frac{w \times d}{2}
\]

With \( n \) sections that each switch when their center crosses the edge, each section sprays a small triangle twice and misses a small triangle of the same size. The sum of the areas that are sprayed twice is

\[
A_\text{sections} = \frac{w \times d}{8 \times n}
\]

Six sections reduce the area that is sprayed twice to one twenty-fourth. An area that receives a double application wastes product, can damage the crop and can exceed the legal limit of the product.

## The implement commands the tractor

In Lesson 21.1, all commands went from the cab to the implement. With tractor implement management, TIM, the direction is reversed for certain functions: the implement sends a request, and the tractor carries it out.

This functionality concerns the hydraulic system directly, because one of the functions that an implement can command is a tractor DCV (SCV). Two examples:

- A round baler detects that the bale is complete. It requests the tractor to stop, wraps the bale, requests the tractor DCV (SCV) to open the tailgate, waits until the bale has left, and requests the valve to close the tailgate.
- A forage wagon or a potato harvester requests a ground speed that keeps its own load constant.

The valve of the tractor is the same valve that the operator moves with a lever. With TIM, the command for its solenoids comes from the controller of the tractor at the request of the implement. The flow rate and the pressure that reach the implement are still those of the tractor, with the limits of Lesson 7.1.

A machine that moves hydraulic cylinders without an action of the operator is a risk. TIM therefore operates only between products that have been tested together and that identify each other with a certificate. The operator must start each automatic function, and any action of the operator on the lever or the pedal ends it.

!!! warning "The ISOBUS shortcut button is not an emergency stop"
    The shortcut button stops the functions of the implement that were started through the terminal. It does not stop the engine or the PTO, and it does not hold a load that moves by its weight. Know the location of the stop controls of the tractor and of the implement before the work begins.

## Worked example: the area that is sprayed twice

=== "US customary"

    Given: a boom has a width of 90 ft and six sections. It enters a headland at an angle. One end of the boom crosses the edge 28.8 ft before the other end. A field has 60 such entries.

    Find: (a) the area sprayed twice at one entry with manual switching, (b) the same with section control, and (c) the two areas for the whole field.

    Step 1: Manual switching.

    \[
    A_\text{manual} = \frac{90\ \text{ft} \times 28.8\ \text{ft}}{2} = 1{,}296\ \text{ft}^2
    \]

    Step 2: Section control with six sections.

    \[
    A_\text{sections} = \frac{90\ \text{ft} \times 28.8\ \text{ft}}{8 \times 6} = 54\ \text{ft}^2
    \]

    Step 3: The whole field.

    \[
    60 \times 1{,}296\ \text{ft}^2 = 77{,}760\ \text{ft}^2 \times \frac{1\ \text{acre}}{43{,}560\ \text{ft}^2} = 1.8\ \text{acres} \qquad 60 \times 54\ \text{ft}^2 = 3{,}240\ \text{ft}^2 = 0.07\ \text{acre}
    \]

    With manual switching, 1.8 acres of the field receive a double application. With section control, the area is 0.07 acre, and an equal area is missed.

=== "SI (metric)"

    Given: a boom has a width of 27 m and six sections. It enters a headland at an angle. One end of the boom crosses the edge 8.6 m before the other end. A field has 60 such entries.

    Find: (a) the area sprayed twice at one entry with manual switching, (b) the same with section control, and (c) the two areas for the whole field.

    Step 1: Manual switching.

    \[
    A_\text{manual} = \frac{27\ \text{m} \times 8.6\ \text{m}}{2} = 116\ \text{m}^2
    \]

    Step 2: Section control with six sections.

    \[
    A_\text{sections} = \frac{27\ \text{m} \times 8.6\ \text{m}}{8 \times 6} = 4.8\ \text{m}^2
    \]

    Step 3: The whole field.

    \[
    60 \times 116\ \text{m}^2 = 6{,}960\ \text{m}^2 \times \frac{1\ \text{ha}}{10{,}000\ \text{m}^2} = 0.70\ \text{ha} \qquad 60 \times 4.8\ \text{m}^2 = 288\ \text{m}^2 = 0.03\ \text{ha}
    \]

    With manual switching, 0.70 ha of the field receive a double application. With section control, the area is 0.03 ha, and an equal area is missed.

The example does not include the time that a section valve requires to open and to close. A terminal compensates this time with a setting, so that the command is sent a short distance before the edge. The animation gives slightly different values, because it calculates the areas in small steps.

## Back to the two tractors

The question was what a tractor and an implement must have in common so that a function operates between them.

Each function belongs to an ISOBUS functionality, and a functionality operates only when both machines have it. The sprayer has the universal terminal and section control. The first tractor has both also, so its terminal shows the sprayer and switches the sections. The terminal of the older tractor has the universal terminal and no section control. It shows the screen of the sprayer, and the operator switches the sections by hand. Nothing is defective. The remedy is a terminal with section control, or an additional licence for the present terminal if its manufacturer offers one.

For the hydraulic system, the lesson has one more result. A valve of the tractor can receive its command from an implement. A technician who examines a tractor DCV (SCV) that moves without the lever considers this functionality before the valve is replaced.

## Check your understanding

Check your understanding 1: ISOBUS and CAN
{ .q-title }

A student states that two machines with a CAN bus can always operate together. Correct the statement.

??? question answer "Answer"
    A CAN bus only carries messages. The two machines must also use the same messages with the same meaning, which ISOBUS defines. And for each function, both machines must have the functionality that belongs to it.

Check your understanding 2: Three combinations
{ .q-title }

A tractor terminal has UT and TC-BAS. Implement A has UT, TC-BAS and TC-SC. Implement B has TC-SC only. State what operates with each implement.

??? question answer "Answer"
    With implement A: the screen of the implement on the tractor terminal (UT) and the record of the totals (TC-BAS). Section control does not operate, because the terminal does not have it. With implement B: nothing of these three. The implement has no UT, so the terminal cannot show it, and TC-SC is absent at the terminal.

Check your understanding 3: More sections
{ .q-title }

A boom of the same width has twelve sections in place of six. State the change of the area that is sprayed twice at a headland at an angle, with section control.

??? question answer "Answer"
    It decreases to one half. The area is the product of the width and the distance, divided by eight times the number of sections.

Check your understanding 4: The valve moves by itself
{ .q-title }

During baling, a tractor DCV (SCV) shifts although the operator does not touch its lever. State a cause that is not a fault.

??? question answer "Answer"
    The baler commands the valve through tractor implement management, for example to open the tailgate. The operator has started this automatic function, and an action on the lever ends it.

## What to remember

- ISOBUS is the standard ISO 11783. It defines the connector, the messages and the cooperation of the controllers of tractors and implements of all makes.
- The standard is divided into functionalities, each with a short name: UT, AUX-N, TECU, TC-BAS, TC-GEO, TC-SC, TIM and ISB.
- A functionality operates only when both machines have it.
- With the universal terminal, one terminal in the cab shows and operates any implement.
- Section control switches each section from the position of the machine and the area that is already treated. It reduces the area with a double application.
- With tractor implement management, the implement commands certain functions of the tractor, including a tractor DCV (SCV).
- The ISOBUS shortcut button is not an emergency stop.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. What does ISOBUS define, in addition to the CAN bus?**

- The size of the hydraulic couplers
- The connector, the content of the messages and the cooperation of the controllers
- The pressure of the tractor pump
- The color of the terminal

A CAN bus carries messages. ISOBUS defines what they contain.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. A terminal has TC-SC, and the implement does not. What is the result?**

- Section control does not operate
- Section control operates at half speed
- The terminal switches the sections without the implement
- The implement is damaged

A functionality operates only when both machines have it.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**3. Which functionality lets one terminal show the screen of any implement?**

- TECU
- TIM
- UT
- ISB

UT is the universal terminal.
{: .why }
</div>

<div class="kq" data-ok="4" markdown>
**4. Which functionality lets an implement command a tractor DCV (SCV)?**

- UT
- TC-BAS
- AUX-N
- TIM

With tractor implement management, the implement sends a request, and the tractor carries it out.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What does the ISOBUS shortcut button do?**

- It stops the engine
- It stops the functions of the implement that were started through the terminal
- It holds every load that can fall
- It switches off the PTO

It is not an emergency stop.
{: .why }
</div>

## Practice questions

Practice 1: The area at one entry
{ .q-title }

A boom of 120 ft (36 m) enters a headland at an angle. One end crosses the edge 40 ft (12 m) before the other. Calculate the area sprayed twice with manual switching, and with section control and eight sections.

??? question answer "Answer"
    US customary: manual, 120 × 40 / 2 = 2,400 ft². With eight sections, 120 × 40 / 64 = 75 ft².

    SI: manual, 36 × 12 / 2 = 216 m². With eight sections, 36 × 12 / 64 = 6.8 m².

Practice 2: The cost of the double application
{ .q-title }

In the worked example, the product costs 30 dollars for each acre (75 dollars for each hectare). Calculate the cost of the product that manual switching applies twice in this field.

??? question answer "Answer"
    US customary: 1.8 acres × 30 = 54 dollars for each application in this field.

    SI: 0.70 ha × 75 = 52 dollars for each application in this field.

Practice 3: A purchase
{ .q-title }

A farm has a tractor whose terminal has UT, TC-BAS and TC-SC. It considers a fertilizer spreader with UT and TC-BAS, and a second one with UT, TC-BAS, TC-GEO and TC-SC. State for each spreader what operates.

??? question answer "Answer"
    First spreader: the screen on the tractor terminal and the record of the totals. Second spreader: the same and section control. TC-GEO does not operate, because the terminal does not have it, so an application map cannot be followed.

Practice 4: The data of the tractor
{ .q-title }

A sprayer holds its application rate constant when the ground speed changes. Name the functionality that supplies the ground speed, and state what the sprayer does without it.

??? question answer "Answer"
    TECU: the tractor reports its ground speed on the bus. Without it, the sprayer requires its own speed sensor, for example at a wheel or from a position receiver.

Practice 5: A complaint
{ .q-title }

An operator reports that a tractor DCV (SCV) does not respond to a request of the baler, although the lever in the cab operates the valve normally. Name three causes to examine.

??? question answer "Answer"
    The automatic function was not started or was ended by an action of the operator. One of the two machines does not have TIM for this function, or the two products are not approved for each other. The valve in the cab is set to a mode or a flow rate that does not permit the command, for example a time limit or a lock.

## Challenge problem

A farm with two tractors and four implements wants to know which functions operate in each combination. Prepare a table for these products. Tractor 1: UT, TECU, TC-BAS, TC-GEO, TC-SC, TIM. Tractor 2: UT, TECU, TC-BAS. Sprayer: UT, TC-BAS, TC-GEO, TC-SC. Spreader: UT, TC-BAS, TC-SC. Round baler: UT, TIM. Planter with hydraulic drives: UT, TC-BAS, TC-GEO, TC-SC, AUX-N. State for each of the eight combinations which functionalities operate, and recommend one purchase that gives the farm the largest benefit.

??? question "What a good answer includes"
    - A table with eight rows, one for each combination, and the functionalities that both machines have.
    - With tractor 1, the sprayer and the planter operate with UT, TC-BAS, TC-GEO and TC-SC, the spreader with UT, TC-BAS and TC-SC, and the baler with UT and TIM.
    - With tractor 2, all four implements show their screens, the totals are recorded where the implement has TC-BAS, and no section control, no application map and no TIM operate.
    - AUX-N of the planter operates with neither tractor, because neither has it.
    - A recommendation with a reason, for example section control for the terminal of tractor 2, because three implements can use it, or an AUX-N joystick if the planter is operated often.

*[CAN]: controller area network
*[AEF]: Agricultural Industry Electronics Foundation
*[ECU]: electronic control unit
*[DCV]: directional control valve
*[SCV]: selective control valve
*[PTO]: power take-off
*[UT]: universal terminal
*[TIM]: tractor implement management
