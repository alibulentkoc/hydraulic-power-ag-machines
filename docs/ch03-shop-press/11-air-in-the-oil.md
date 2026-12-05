# Lesson 3.11 Air in the Oil: Aeration and Cavitation

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.11 of 11</p>

**A practical question.** A pump that was quiet now makes a loud noise. One mechanic says, "It is sucking air. Find the leak." Another says, "It is cavitating. Check the strainer." Both problems put bubbles in the oil and both can destroy a pump, but their causes and their repairs are different. How can you tell them apart?

## What you will be able to do

After this lesson, you will be able to:

- Explain how oil gets into a pump.
- Explain aeration and cavitation and state the difference between them.
- List the common causes of each.
- Use what you see and hear to decide which problem a machine has.

## Before you start

This lesson uses these ideas:

- Gauge pressure and absolute pressure (Lesson 2.1, Deeper look). The air around us pushes with about 14.7 psi (about 101 kPa).
- Air compresses far more than oil (Lessons 2.1 and 3.9).
- Cold oil is thick and flows with difficulty (Lesson 3.10).

Two new terms are needed. The **inlet** of a pump is the port where oil enters. The line from the reservoir to that port is the **inlet line**, also called the suction line. A **vacuum** is a pressure below the pressure of the air outside.

## How oil gets into a pump

A pump does not pull oil in the way a rope pulls a load. A liquid cannot be pulled. When the pump turns, it makes space at its inlet, and the pressure there falls below the air pressure. The air pressure on the oil in the reservoir then **pushes** oil through the strainer and the inlet line into the pump.

So the only force that fills the pump is the air pressure, and that is about 14.7 psi (101 kPa) at most. Everything in the inlet path uses some of it: the strainer, the length and the bends of the inlet line, and the height of the pump above the oil. Thick oil uses more. What remains at the pump inlet must still be enough to fill the pump.

This is why the reservoir has a **breather**: a filtered opening that lets air in and out as the oil level changes. A blocked breather takes away the push that fills the pump.

## Two ways to get bubbles

### Aeration: air from outside

**Aeration** means that air from outside the oil gets mixed into it. The pressure in the inlet line is below the air pressure outside, so any opening on the inlet side lets air **in**. Oil does not leak out there, so the fault is easy to miss.

Common causes:

- A low oil level. The inlet opening is not fully covered, or a whirlpool forms above it and draws air down.
- A loose clamp, a cracked hose or a worn shaft seal on the inlet side of the pump.
- Return oil that falls onto the oil surface and splashes, because the level is low.
- The wrong oil, or old oil that has lost its anti-foam additive.

### Cavitation: bubbles from the oil itself

**Cavitation** means that the pressure at the pump inlet is too low. Hydraulic oil always holds some dissolved air, as a soft drink holds gas. When the pressure falls far enough, this air comes out as bubbles, and part of the oil can turn to vapor. No air enters from outside.

Common causes are all things that use up the push of the air pressure:

- A blocked inlet strainer.
- Oil that is too thick: a cold start, or the wrong grade.
- An inlet line that is too small, too long, kinked or collapsed inside.
- A blocked reservoir breather.
- A pump that turns faster than its rated speed.

### Why bubbles destroy a pump

Inside the pump, the oil goes from the low-pressure inlet side to the high-pressure outlet side. The bubbles collapse there. Each collapse is a very small, very hard blow on the metal. Thousands of blows each second remove metal from the pump and make heat. Bubbles also mean that the pump is partly filled with gas, not oil, so it delivers less flow and the lubrication fails.

<p class="table-caption">Table 3.11-1. Aeration and cavitation compared.</p>

| | Aeration | Cavitation |
| --- | --- | --- |
| Where the bubbles come from | Air from outside | Dissolved air and vapor from the oil |
| Basic cause | An opening for air on the inlet side, or a low oil level | Too little pressure at the pump inlet |
| Typical sound | An uneven rattle, as if gravel went through the pump | A steady, high whine |
| The oil in the reservoir | Foamy, with many small bubbles | Often looks normal |
| The actuators | Spongy and jerky | Slow, because the pump delivers less |
| A vacuum gauge at the pump inlet | Normal or low reading | High reading |
| First checks | Oil level; inlet hose, clamps and fittings | Strainer; oil temperature and grade; inlet line; breather |

The sounds are a guide, not a rule. A vacuum gauge at the pump inlet and a look at the oil in the reservoir give better evidence.

## See it work

The drawing shows a reservoir, an inlet strainer, the inlet line and a pump. Predict first, then try each step.

<iframe class="interactive" src="interactive/pump-inlet.html" title="The pump inlet: buttons for cold or working oil temperature, a slider for a blocked strainer, checkboxes for a low oil level and a loose inlet fitting, a drawing that shows vapor bubbles and air bubbles, and a table that states the inlet vacuum and if cavitation or aeration is present"></iframe>

[Open the animation in a new tab](interactive/pump-inlet.html){target="_blank" rel="noopener"}

**Try this:**

1. Answer the prediction question at the top.
2. Read the inlet vacuum with everything normal.
3. Move the strainer slider in steps. Find the blockage at which cavitation starts. Look where the vapor bubbles form.
4. Select **Reset**, then select **Cold start**. Read the vacuum. Then block the strainer a little.
5. Select **Reset**, then select **Loose inlet fitting**. Look where the air enters and where it goes. Read the vacuum.
6. Select **Reset**, then select **Low oil level**. Find the two ways that air gets into the oil.
7. Compare the pump sound in the table for each case.

The table beside the drawing states the same results as text.

## Worked example: how much pressure fills the pump?

A vacuum gauge is fitted at the pump inlet. Vacuum gauges often read in inches of mercury (inHg) or in kilopascals (kPa).

=== "US customary"

    **Given:** the gauge reads a vacuum of 5 inHg. The air pressure is 14.7 psi. One inch of mercury is 0.491 psi.

    **Find:** the absolute pressure at the pump inlet.

    **Step 1. Change the vacuum to psi.**

    \[
    5\ \text{inHg} \times \frac{0.491\ \text{psi}}{1\ \text{inHg}} = 2.5\ \text{psi}
    \]

    **Step 2. Subtract from the air pressure.**

    \[
    14.7\ \text{psi} - 2.5\ \text{psi} = 12.2\ \text{psi absolute}
    \]

    **What the answer means:** the strainer and the inlet line have used 2.5 psi of the 14.7 psi that the air supplies. The remaining 12.2 psi fills the pump. Compare this with the 2,500 psi at the pump outlet: the inlet side works with very small pressures, so small faults there have large effects.

=== "SI (metric)"

    **Given:** the gauge reads a vacuum of 17 kPa. The air pressure is 101 kPa.

    **Find:** the absolute pressure at the pump inlet.

    **Step 1. Subtract the vacuum from the air pressure.**

    \[
    101\ \text{kPa} - 17\ \text{kPa} = 84\ \text{kPa absolute}
    \]

    **Step 2. Compare in bar.** One bar is 100 kPa, so the inlet pressure is 0.84 bar absolute.

    **What the answer means:** the strainer and the inlet line have used 17 kPa of the 101 kPa that the air supplies. The remaining 84 kPa fills the pump. Compare this with the 17,500 kPa (17.5 MPa) at the pump outlet: the inlet side works with very small pressures, so small faults there have large effects.

**Assumptions:** the air pressure is the value at sea level. It is lower at high altitude, so a pump there has less pressure to fill it. The largest inlet vacuum that a pump allows comes from its manufacturer. The 5 inHg (17 kPa) in this lesson is an example.

## Check your understanding

??? question "Check your understanding 1: A leak that does not drip"
    An inlet hose clamp is loose, but no oil drips from it. Why not, and why is it still a fault?

    **Answer:** with the pump running, the pressure inside the inlet line is below the air pressure outside. Air goes in. Oil does not come out. The air mixes into the oil and causes aeration.

??? question "Check your understanding 2: Normal oil, noisy pump"
    A pump whines loudly on a cold morning. The oil level is correct and the oil is not foamy. After the oil warms, the pump is quiet. Which problem is this?

    **Answer:** cavitation. The cold oil is too thick to reach the pump fast enough, so the inlet pressure falls too low. No air enters from outside, so the oil does not foam.

??? question "Check your understanding 3: Does a pump pull oil?"
    A student says, "A stronger pump would pull the oil through a blocked strainer." What is wrong with this?

    **Answer:** a pump does not pull oil. The air pressure in the reservoir pushes the oil to the pump, and that push is about 14.7 psi (101 kPa) at most. No pump can make it larger. A blocked strainer uses up the push, and the pump cavitates.

## On the farm

**Check the simple things first.** Most inlet problems on farm machines come from a low oil level, a blocked strainer or filter, cold oil, or an old inlet hose. Check these before you suspect the pump.

**Old inlet hoses.** An inlet hose can look good outside and be soft or loose inside. With the pump running, the inner layer can fold in and block the flow. The symptom is cavitation that comes and goes.

**Bleed air after a repair.** After a hose or a cylinder has been replaced, the new part is full of air. Move the cylinder slowly through its full stroke several times at low engine speed, then check the oil level again. Follow the manual: some systems have a bleeding procedure.

**After a pump failure.** A pump that has run with aeration or cavitation puts metal particles into the oil. Replacing the pump without finding the cause, cleaning the reservoir and changing the filters often destroys the new pump too.

!!! warning "Safety: look and listen from a safe place"
    Stop the engine and release the pressure before you put your hands near hoses, clamps or the reservoir. Do not feel for leaks with your hand (Lesson 1.2). Hot oil in a reservoir burns.

## Common mistakes

- **Calling every noisy pump "cavitation".** Aeration and cavitation have different causes and repairs.
- **Replacing the pump before the cause is found.** The new pump fails in the same way.
- **Looking for an air leak on the pressure side.** Air enters where the pressure is below air pressure: on the inlet side.
- **Forgetting the oil level.** A low level lets the pump draw air.
- **Running a cold machine at high speed.** Thick oil cannot fill the pump in time.

## Key points

- Air pressure pushes the oil into the pump. The push is about 14.7 psi (101 kPa) at most.
- Aeration is air from outside that mixes into the oil. Look for a low oil level or an opening on the inlet side.
- Cavitation is bubbles that form from the oil when the inlet pressure is too low. Look for a blocked strainer, thick oil or a bad inlet line.
- In both cases the bubbles collapse in the pump, remove metal and make heat.
- Foamy oil and spongy actuators point to aeration. A high inlet vacuum with normal-looking oil points to cavitation.
- Find and correct the cause before you replace a damaged pump.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="2" markdown>
**1. Air from outside mixes into the oil. What is this called?**

- Cavitation
- Aeration
- Compression

Aeration is air that enters from outside.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. Bubbles form in the oil because the pressure at the pump inlet is too low. What is this called?**

- Cavitation
- Aeration
- Foaming

In cavitation the bubbles come from the oil itself.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The oil in the reservoir is foamy and the cylinders feel spongy. Which is more likely?**

- Cavitation
- Aeration
- A worn relief valve

Foam and spongy motion show air that is mixed into the oil.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**4. Which of these can cause cavitation?**

- A blocked inlet strainer
- A loose fitting on the pressure line
- A high oil level

A blocked strainer lowers the pressure at the pump inlet.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. Where can air enter a hydraulic system?**

- Anywhere on the pressure side
- On the inlet side of the pump, where the pressure is below air pressure
- Only through the relief valve

On the pressure side, oil leaks out. On the inlet side, air leaks in.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Aeration or cavitation?"
    For each cause, state if it leads to aeration or to cavitation: (a) the oil level is below the mark, (b) the inlet strainer is covered with sludge, (c) the breather cap is packed with dust, (d) the pump shaft seal is worn.

    **Answer:** (a) aeration, (b) cavitation, (c) cavitation, (d) aeration.

??? question "Practice 2: Read the gauge"
    === "US customary"

        A vacuum gauge at a pump inlet reads 8 inHg. (a) What is the absolute pressure at the inlet? (b) The pump allows 5 inHg. Is the reading acceptable?

        **Answer:** (a) \( 8 \times 0.491 = 3.9 \) psi. \( 14.7 - 3.9 = 10.8 \) psi absolute. (b) No. The vacuum is higher than the pump allows, so the pump can cavitate.

    === "SI (metric)"

        A vacuum gauge at a pump inlet reads 27 kPa. (a) What is the absolute pressure at the inlet? (b) The pump allows 17 kPa. Is the reading acceptable?

        **Answer:** (a) \( 101 - 27 = 74 \) kPa absolute. (b) No. The vacuum is higher than the pump allows, so the pump can cavitate.

??? question "Practice 3: Diagnose"
    The hydraulic pump of a sprayer is noisy. The oil in the reservoir is foamy, and the boom cylinders move in jerks. Which problem is more likely, and what do you check first?

    **Answer:** aeration. Check the oil level first, then the inlet hose, its clamps and its fittings.

??? question "Practice 4: Diagnose again"
    A log splitter is quiet in summer. In winter its pump whines for the first ten minutes, and the oil looks normal. Which problem is this? Give two possible corrections.

    **Answer:** cavitation from oil that is too thick when cold. Use the oil grade that the manual names for winter, or warm up at low speed with no load. Also check that the strainer is clean.

??? question "Practice 5: The new pump"
    A pump failed, and the owner fitted a new one. The new pump failed after two weeks. Name two things that should have been done.

    **Answer:** find and correct the cause of the first failure (for example a blocked strainer or an inlet leak), and clean the system: flush or clean the reservoir and change the oil and the filters, so that metal from the first pump does not go through the new one.

??? question "Practice 6: Explain"
    Explain the difference between aeration and cavitation in two sentences.

    **Answer (example):** in aeration, air from outside gets into the oil through a low oil level or an opening on the inlet side. In cavitation, no outside air enters: the pressure at the pump inlet is so low that bubbles form from the oil itself.

## Challenge problem

A pump is noisy for the first ten minutes on cold mornings and quiet for the rest of the day. The oil in the reservoir looks clear, with no foam. A vacuum gauge at the pump inlet reads high when the oil is cold and normal when it is warm. State the problem, explain the evidence, and give three actions.

??? question "What a good answer includes"
    - The problem is cavitation, not aeration.
    - Evidence: clear oil with no foam, a high inlet vacuum, and noise only when the oil is cold and thick.
    - Actions: warm up at a low engine speed before working; check and clean the inlet strainer and the inlet line; check that the oil grade suits the temperature.
    - If the noise continues with warm oil, look for other inlet restrictions before the pump is damaged.


*[psi]: pounds per square inch
*[kPa]: kilopascals
*[inHg]: inches of mercury
