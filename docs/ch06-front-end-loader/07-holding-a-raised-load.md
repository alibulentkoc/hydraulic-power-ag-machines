# Lesson 6.7 Holding a Raised Load: Pilot-Operated Check Valves

<p class="lesson-path">Chapter 6. The Front-End Loader: Control, Holding and Lines | Lesson 6.7 of 7</p>

**A practical question.** A loader is parked with the bucket raised and the lever in the center. An hour later the bucket is on the ground. There is no oil on the ground and no hose has failed. Where did the oil go? And how do machines such as telehandlers and man lifts hold a load for hours?

## What you will be able to do

After this lesson, you will be able to:

- Explain why a spool valve cannot hold a load without drift.
- Calculate how fast a load drifts down from the leakage and the piston area.
- Describe how a check valve and a pilot-operated check valve work.
- Calculate the pilot pressure that opens a pilot-operated check valve.
- Explain why a load-holding valve is mounted on the cylinder.

## Before you start

This lesson uses these ideas:

- A spool has no seals. It fits its bore with a very small clearance (Lesson 4.1).
- A center with A and B blocked holds the cylinder (Lesson 6.1).
- The speed of a cylinder rod is the flow rate into the cylinder divided by the cross-sectional area of the piston, \( v = Q / A \) (Lesson 4.4).
- A check valve seals with a ball or a poppet on a seat and permits flow in one direction only (Lesson 2.3).

## A block is not a seal

In the center position, the lands of the spool cover the ports. But a land only fits closely in the bore. It does not press against a seat. The pressure of the load pushes a little oil through the clearance, past the land and into the reservoir groove.

Each drop of oil that leaves the cylinder lets the piston drift a little. The drift speed is the leakage divided by the piston area:

\[
v_\text{drift} = \frac{Q_\text{leak}}{A}
\]

The leakage is small, so the drift is slow. It grows with the pressure of the load, with hot and thin oil, and with wear of the spool. This answers the first part of the practical question: the oil went past the spool to the reservoir, inside the valve.

This slow movement of a loaded cylinder is called **drift**, or cylinder drift. A small drift is normal for a spool valve, and manufacturers give a limit for it. Drift can also come from a leak past the piston seal of the cylinder (Lesson 4.2).

## The check valve

A **check valve** lets oil pass in one direction only. A ball or a cone, called a **poppet**, is pressed against a **seat** by a light spring.

- Oil from the inlet side lifts the poppet off the seat and passes. This is the **free flow** direction.
- Oil from the other side pushes the poppet onto the seat. The higher the pressure, the harder the poppet is pressed, and the tighter it seals.

A seated poppet is a real seal. It leaks almost nothing.

<figure markdown>
![Left: a check valve in section, with a ball pressed on a seat by a spring, and its ISO symbol, a ball on a V-shaped seat. Right: a pilot-operated check valve in section, with a small pilot piston that can push the ball off the seat, and its ISO symbol with a dashed pilot line.](assets/check-valves.svg)
<figcaption>Figure 6.7-1. A check valve and a pilot-operated check valve, with their ISO symbols. In the symbol, the ball sits inside the V of the seat. Oil that comes from the point of the V pushes the ball away and passes. Oil from the other side presses the ball into the V and is blocked. Simplified drawing.</figcaption>
</figure>

A plain check valve in the line to a cylinder would hold the load, but the load could never come down: the oil cannot return.

## The pilot-operated check valve

A **pilot-operated check valve** is a check valve with a small piston under the poppet. A **pilot line** brings pressure from another part of the circuit to this piston.

- **Raise:** oil flows to the cylinder in the free flow direction.
- **Hold:** the pressure of the load presses the poppet on its seat. The load does not drift down.
- **Lower:** the control valve sends pressure to the other side of the cylinder. The pilot line takes this pressure to the pilot piston, which pushes the poppet off its seat. The oil under the cylinder piston can now leave.

The pilot piston is larger than the poppet seat. The **pilot ratio** is the area of the pilot piston divided by the area of the seat. With a ratio of 3 to 1, the pilot pressure must be at least one third of the pressure that the load holds on the poppet:

\[
p_\text{pilot} = \frac{p_\text{load}}{\text{pilot ratio}}
\]

Two details matter in a real circuit:

- The control valve must connect its work ports to the reservoir in the center position, so that the pilot pressure can fall to zero and the check valve can close. A float-type center does this.
- A pilot-operated check valve is either open or closed. With a load that pulls the cylinder down, it can open and close in quick steps, and the load comes down in jerks. A **counterbalance valve** lowers such a load smoothly. Lesson 3.6 covers it.

## Where the valve is mounted

!!! warning "A load-holding valve belongs on the cylinder"
    A load-holding valve is mounted directly on the cylinder port, or inside the cylinder, with steel between the valve and the cylinder. If a hose bursts, the valve still holds the load. A check valve at the far end of a hose does not protect against a hose failure. Never remove or bypass a load-holding valve, and never loosen a fitting between the valve and a loaded cylinder: the oil there is under the full pressure of the load.

Machines that lift people or carry loads over people, such as man lifts, telehandlers and the stabilizer legs of cranes, have these valves. This answers the second part of the practical question.

## See it work

A cylinder holds a raised load. In Hold, the clock runs fast: one second on the screen is one minute. Predict first, then try each step.

<iframe class="interactive" src="interactive/load-holding.html" title="Holding a load: buttons to hold the load with the spool only or with a pilot-operated check valve, a lever with raise, hold and lower, a slider for the leakage past the spool, a drawing of an upright cylinder with a load, the holding valve and the control valve, and tiles that state the drift speed and the time to drift down"></iframe>

[Open the animation in a new tab](interactive/load-holding.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. With **The spool only**, watch the load in **Hold** for ten minutes of clock time. Read how far it has drifted down.
3. Select **Raise** to bring the load back up, then **Hold**. Double the leakage and watch again.
4. Choose **A pilot-operated check valve**. Watch the load in **Hold**.
5. Change the leakage past the spool. Find out if it still matters.
6. Select **Lower**. Find what opens the check valve.

The table and the tiles state the same results as text.

!!! example "Full simulation"
    The [pressure control valves site](https://alibulentkoc.github.io/hydraulic-pressure-valves/){target="_blank" rel="noopener"} has a moving cross section of a check valve and a pilot-operated check valve, with a pressure slider, gauges, the farm applications of Table 6.7-1, a calculator and a quiz.

## Worked example: drift speed and pilot pressure

A cylinder holds a load with the lever in the center.

=== "US customary"

    **Given:** the bore is 3 in. The load on the cylinder is 5,000 lb. The spool leaks 1.5 in³/min at this load. A pilot-operated check valve with a pilot ratio of 3 to 1 can be fitted.

    **Find:** (a) the drift speed with the spool only, (b) the drift in 10 minutes, and (c) the pilot pressure that opens the check valve.

    **Step 1. Piston area.**

    \[
    A = \frac{\pi \times (3\ \text{in})^2}{4} = 7.07\ \text{in}^2
    \]

    **Step 2. Drift speed.**

    \[
    v_\text{drift} = \frac{Q_\text{leak}}{A} = \frac{1.5\ \text{in}^3/\text{min}}{7.07\ \text{in}^2} = 0.21\ \frac{\text{in}}{\text{min}}
    \]

    **Step 3. Drift in 10 minutes.**

    \[
    0.21\ \frac{\text{in}}{\text{min}} \times 10\ \text{min} = 2.1\ \text{in}
    \]

    **Step 4. Pressure of the load.**

    \[
    p_\text{load} = \frac{F}{A} = \frac{5{,}000\ \text{lb}}{7.07\ \text{in}^2} = 707\ \text{psi}
    \]

    **Step 5. Pilot pressure.**

    \[
    p_\text{pilot} = \frac{707\ \text{psi}}{3} = 236\ \text{psi}
    \]

    **What the answer means:** with the spool only, the load drifts down about 2 in every 10 minutes. With the check valve it does not drift down, and a pilot pressure of about 240 psi is enough to lower it. On a loader, a drift of 2 in at the cylinder is much more at the bucket, because of the linkage.

=== "SI (metric)"

    **Given:** the bore is 80 mm. The load on the cylinder is 22 kN. The spool leaks 25 cm³/min at this load. A pilot-operated check valve with a pilot ratio of 3 to 1 can be fitted.

    **Find:** (a) the drift speed with the spool only, (b) the drift in 10 minutes, and (c) the pilot pressure that opens the check valve.

    **Step 1. Piston area.**

    \[
    A = \frac{\pi \times (80\ \text{mm})^2}{4} = 5{,}027\ \text{mm}^2 = 50.27\ \text{cm}^2
    \]

    **Step 2. Drift speed.**

    \[
    v_\text{drift} = \frac{Q_\text{leak}}{A} = \frac{25\ \text{cm}^3/\text{min}}{50.27\ \text{cm}^2} = 0.50\ \frac{\text{cm}}{\text{min}} = 5.0\ \frac{\text{mm}}{\text{min}}
    \]

    **Step 3. Drift in 10 minutes.**

    \[
    5.0\ \frac{\text{mm}}{\text{min}} \times 10\ \text{min} = 50\ \text{mm}
    \]

    **Step 4. Pressure of the load.**

    \[
    p_\text{load} = \frac{F}{A} = \frac{22{,}000\ \text{N}}{5{,}027\ \text{mm}^2} = 4.38\ \text{MPa}
    \]

    **Step 5. Pilot pressure.**

    \[
    p_\text{pilot} = \frac{4.38\ \text{MPa}}{3} = 1.46\ \text{MPa}
    \]

    **What the answer means:** with the spool only, the load drifts down 50 mm every 10 minutes. With the check valve it does not drift down, and a pilot pressure of about 1.5 MPa is enough to lower it. On a loader, a drift of 50 mm at the cylinder is much more at the bucket, because of the linkage.

**Assumptions:** the leakage is steady, and the rod side of the cylinder is at zero pressure. Pressure on the rod side adds to the pressure under the piston, so the real pilot pressure is somewhat higher. The leakage values are examples.

## Check your understanding

??? question "Check your understanding 1: Oil that disappears"
    A raised load drifts down slowly with the lever in the center. No oil appears outside. Name two places where the oil can pass.

    **Answer:** past the spool of the control valve to the reservoir, and past the piston seal inside the cylinder.

    **Why:** both are internal leaks, so nothing shows outside.

??? question "Check your understanding 2: A plain check valve"
    Why can a plain check valve not be used alone to hold a loader cylinder?

    **Answer:** it would hold the load, but it would never let the oil return, so the load could not be lowered.

    **Why:** a check valve passes oil in one direction only. A pilot-operated check valve can be opened when the operator selects Lower.

??? question "Check your understanding 3: Valve at the wrong end"
    A pilot-operated check valve is mounted at the control valve, with 10 ft (3 m) of hose between it and the cylinder. The hose bursts. Does the valve hold the load?

    **Answer:** no.

    **Why:** the oil leaves through the burst hose, between the valve and the cylinder. The valve must be on the cylinder port to protect against a hose failure.

## On the farm

**The answer to the practical question.** The oil leaked past the spool of the loader valve, inside the valve, and returned to the reservoir. A little may also have passed the piston seals. Machines that must hold a load for hours have a load-holding valve on each cylinder.

**Park with the load down.** A loader, a header or a three-point implement that is parked raised will drift down. Lower it to the ground before you leave the machine, and use the mechanical locks for service work.

**Top links and stabilizers.** A hydraulic top link on a three-point hitch usually has a pilot-operated check valve on the cylinder, often two of them in one block, so that it keeps its length under push and pull. The same block is common on stabilizer legs.

**How much drift is too much?** Service manuals give a test: raise a rated load, stop the engine, and measure the drift in a set time. More than the limit points to a worn valve or worn cylinder seals.

### Check valves on farm machines

These are real uses of check valves on agricultural machines.

<p class="table-caption">Table 6.7-1. Check valves on farm machines. Typical values. Use the service manual for a real machine.</p>

| Machine | Where the valve is | What it does | Typical value |
| --- | --- | --- | --- |
| Sprayers and folding tillage tools | Pilot-operated check valves on the wing-fold cylinders | Trap the oil in the cylinders. The folded wings stay in place on the road, also when the tractor valve leaks or a coupler is disconnected. | Opens at about 30 to 50 psi (0.2 to 0.35 MPa). Pilot ratio about 3:1 to 4:1 |
| Boom sprayers | Diaphragm check valve in each nozzle body | Closes when the boom pressure falls. The nozzles stop dripping at once when a section is shut off. | Opens at about 5 to 10 psi (35 to 70 kPa) |
| Tractor remote valves and loaders | Load check valve in each valve section | Stops a raised load from dropping for a moment when the lever is first moved, before the pump pressure is above the load pressure. | Opens at a few psi |

## Common mistakes

- **Expecting a spool valve to hold a load for hours.** It blocks but does not seal. The load drifts down slowly.
- **Using a plain check valve to hold a cylinder.** The load can then never be lowered. Use a pilot-operated check valve.
- **Mounting the holding valve away from the cylinder.** A hose failure between the valve and the cylinder drops the load.
- **Loosening a fitting between a holding valve and a loaded cylinder.** That oil is under the full pressure of the load.
- **Blaming the valve before testing the cylinder.** A worn piston seal also lets a load drift.

## Key points

- A spool blocks a port with a close fit, not with a seal. A little oil leaks past it, so a held load drifts down slowly.
- Drift speed: \( v_\text{drift} = Q_\text{leak} / A \).
- A check valve seals with a poppet on a seat and passes oil in one direction only.
- A pilot-operated check valve holds the load until pilot pressure pushes the poppet open.
- Pilot pressure: \( p_\text{pilot} = p_\text{load} / \text{pilot ratio} \).
- A load-holding valve is mounted on the cylinder, so that it still holds if a hose fails.
- Park machines with the load down.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="1" markdown>
**1. Why does a load drift slowly when a spool valve holds it?**

- Oil leaks past the spool
- The pump turns backward
- The relief valve opens

The lands of the spool fit closely but do not seal.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**2. The leakage doubles and the cylinder is the same. What happens to the drift speed?**

- It is one half
- It is the same
- It doubles

Drift speed is leakage divided by piston area.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. How does a check valve seal?**

- A land slides over a groove
- A poppet is pressed onto a seat
- A spring blocks the oil

The pressure presses the poppet harder onto its seat, so the seal is tight.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. What opens a pilot-operated check valve so that the load can come down?**

- The weight of the load
- Pilot pressure from the other line
- The centering spring

The pilot piston pushes the poppet off its seat.
{: .why }
</div>

<div class="kq" data-ok="3" markdown>
**5. Where should a load-holding valve be mounted?**

- At the pump
- At the control valve
- On the cylinder port

On the cylinder, it holds the load even if a hose fails.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Drift speed"
    === "US customary"

        A cylinder with a bore of 4 in holds a load. The spool leaks 2 in³/min. How fast does the rod drift?

        **Answer:** \( A = \pi \times 4^2 / 4 = 12.57 \) in². \( v = 2 / 12.57 = 0.16 \) in/min.

    === "SI (metric)"

        A cylinder with a bore of 100 mm holds a load. The spool leaks 30 cm³/min. How fast does the rod drift?

        **Answer:** \( A = \pi \times 10^2 / 4 = 78.5 \) cm². \( v = 30 / 78.5 = 0.38 \) cm/min = 3.8 mm/min.

??? question "Practice 2: Pilot pressure"
    === "US customary"

        A load holds 1,800 psi on a pilot-operated check valve with a pilot ratio of 4 to 1. What pilot pressure opens it?

        **Answer:** \( 1{,}800 / 4 = 450 \) psi.

    === "SI (metric)"

        A load holds 12 MPa on a pilot-operated check valve with a pilot ratio of 4 to 1. What pilot pressure opens it?

        **Answer:** \( 12 / 4 = 3 \) MPa.

??? question "Practice 3: What makes it worse?"
    Name three things that make a load drift faster with a spool valve.

    **Answer:** a heavier load (higher pressure), hot and thin oil, and wear of the spool or its bore. A worn piston seal adds to the drift.

??? question "Practice 4: Free flow"
    In which direction does oil pass freely through the check valve of a lift cylinder: toward the cylinder or away from it?

    **Answer:** toward the cylinder, so that the load can be raised. The valve closes against flow away from the cylinder.

??? question "Practice 5: Leakage limit"
    === "US customary"

        A cylinder with a bore of 3 in must not drift down more than 0.5 in in 10 minutes. What is the largest leakage allowed?

        **Answer:** the drift speed limit is 0.05 in/min. \( Q = v \times A = 0.05 \times 7.07 = 0.35 \) in³/min.

    === "SI (metric)"

        A cylinder with a bore of 80 mm must not drift down more than 10 mm in 10 minutes. What is the largest leakage allowed?

        **Answer:** the drift speed limit is 1 mm/min = 0.1 cm/min. \( Q = v \times A = 0.1 \times 50.27 = 5.0 \) cm³/min.

??? question "Practice 6: Explain"
    Explain the answer to the practical question at the start of this lesson in two or three sentences.

    **Answer:** the spool of the loader valve blocks the ports with a close fit, not a seal. Under the pressure of the load, oil leaked slowly past the spool to the reservoir, and the bucket drifted down. Machines that must hold a load have a pilot-operated check valve or a similar valve on the cylinder, which seals on a seat.

## Challenge problem

A telehandler boom cylinder has a bore of 5 in (125 mm) and holds 20,000 lb (90 kN). The spool of its control valve leaks 3 in³/min (50 cm³/min) at this load. Find the drift speed with the spool only and the drift in 30 minutes. Then find the pilot pressure for a pilot-operated check valve with a ratio of 3 to 1. Explain in two sentences why this machine needs the valve on the cylinder.

??? question "What a good answer includes"
    - US customary: A = 19.63 in². Drift speed: 3 / 19.63 = 0.15 in/min, or 4.6 in in 30 minutes. Load pressure: 20,000 / 19.63 = 1,019 psi. Pilot pressure: 340 psi.
    - SI: A = 122.7 cm². Drift speed: 50 / 122.7 = 0.41 cm/min, or 122 mm in 30 minutes. Load pressure: 90,000 / 12,272 = 7.33 MPa. Pilot pressure: 2.44 MPa.
    - The boom carries loads over people and far from the machine, and a small drift at the cylinder is a large movement at the end of the boom.
    - With the valve on the cylinder, the boom stays up even if a hose fails.


*[psi]: pounds per square inch
*[MPa]: megapascals
*[kN]: kilonewtons
*[kPa]: kilopascals
