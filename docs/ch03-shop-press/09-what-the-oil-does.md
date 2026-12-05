# Lesson 3.9 What the Oil Does

<p class="lesson-path">Chapter 3. The Shop Press: Pumps, Pressure Control Valves and the Oil | Lesson 3.9 of 11</p>

**A practical question.** A tractor manual names one type of oil for the hydraulic system and warns against others. A neighbor says, "Oil is oil. Use what is on the shelf." Who is right, and why does the type of oil matter?

## What you will be able to do

After this lesson, you will be able to:

- List the six functions of hydraulic oil and explain why each one matters.
- Name the common types of hydraulic fluid on agricultural machines.
- Explain why the oil named in the operator's manual must be used.
- Recognize four oil problems from the appearance of a sample.

## Before you start

This lesson uses these ideas:

- The oil carries pressure from the pump to the actuators (Lessons 2.1 and 4.4).
- Power that does not reach the load becomes heat in the oil (Lesson 4.4).
- Oil under pressure and hot oil are dangerous (Lesson 1.2).

## Six functions of the oil

The oil is a working part of the system, like the pump or a valve. It has six functions at the same time.

<figure markdown>
![A center box named hydraulic oil joined to six boxes: carry power, lubricate, seal, carry heat away, carry dirt to the filter, protect from rust.](assets/functions-of-the-oil.svg)
<figcaption>Figure 3.9-1. The six functions of hydraulic oil.</figcaption>
</figure>

<p class="table-caption">Table 3.9-1. The functions of the oil and what happens when the oil cannot do them.</p>

| Function | How the oil does it | What you may notice when it fails |
| --- | --- | --- |
| Carry power | Oil compresses very little, so it passes pressure from the pump to the actuator at once | Spongy, slow or jerky motion when the oil contains air |
| Lubricate | A thin film of oil keeps moving metal surfaces apart | Fast wear of the pump; metal specks in the oil |
| Seal | Oil fills the very small gaps between a spool and its bore, or between pump parts | The machine gets slow and weak when the oil is too thin; loads drift down |
| Carry heat away | Oil takes heat from the pump and the valves to the reservoir and the cooler | Oil that is too hot to touch; a burnt smell |
| Carry dirt | The moving oil takes particles to the filter | A blocked filter; scratched parts |
| Protect from rust | Chemicals in the oil coat the metal and keep water from it | Rust inside the reservoir; sticking valves |

Pumps, valves and motors have no separate lubrication system. The hydraulic oil is their only lubricant. This is the main reason why the type and the condition of the oil decide how long these parts last.

### Additives

A hydraulic oil is a base oil with chemicals mixed in. These chemicals are called **additives**. Each one helps with a function:

- **Anti-wear additives** protect the pump when the oil film gets thin.
- **Rust and oxidation inhibitors** protect the metal and slow the aging of the oil.
- **Anti-foam additives** help air bubbles leave the oil.
- **Viscosity improvers** reduce how much the oil thins when it gets hot. Lesson 3.10 explains viscosity.

Additives are used up with time and heat. Old oil can look acceptable and still protect poorly. This is why the manual gives a time to change the oil.

## Fluids on agricultural machines

Different machines need different fluids. Three types are common.

<p class="table-caption">Table 3.9-2. Common hydraulic fluids on agricultural machines.</p>

| Fluid | Where it is used | Why it is special |
| --- | --- | --- |
| Tractor hydraulic and transmission fluid (often sold as universal tractor fluid) | Tractors with one oil supply for the transmission, the rear axle, the wet brakes and the hydraulics | It must lubricate gears, give the wet brakes and clutches the correct friction, and work as hydraulic oil |
| Anti-wear hydraulic oil | Machines with a separate hydraulic reservoir: many skid steer loaders, combines, sprayers and log splitters | Made for pumps and valves. Sold by ISO viscosity grade, for example ISO VG 46 |
| Biodegradable hydraulic fluid | Machines that work near water or where a spill must do less harm | Breaks down faster in the environment. It may not mix with other oils |

Some machines use engine oil or automatic transmission fluid in the hydraulic system. The operator's manual states which fluid to use.

!!! warning "Use the fluid that the manual names"
    The manufacturer chooses the fluid for the pump, the seals, the brakes and the temperatures of that machine. A wrong fluid can make wet brakes chatter or slip, damage seals, or wear the pump. Do not mix fluid types. Fluids that are safe alone can form sludge or foam when they are mixed.

This answers the practical question. The manual is right. "Oil is oil" ignores five of the six functions.

## How much does oil compress?

Earlier lessons said that oil compresses very little. It does compress a small amount: about 0.5% of its volume for each 1,000 psi (about 0.7% for each 10 MPa). At a working pressure of 2,500 psi (17.5 MPa) the oil is about 1% smaller than at zero pressure.

For most work on machines this is small enough to ignore. It matters in two cases:

- **Long hoses and large cylinders** hold much oil, so a 1% change is a noticeable volume. A long cylinder under a changing load can move a little, like a very stiff spring.
- **Air in the oil** compresses far more than the oil does. A small amount of air makes the whole system spongy. Lesson 3.11 covers this.

## See it work

An oil sample in a clear jar gives a first view of the condition of the oil. Take the sample from the reservoir as the manual describes, with the machine stopped and the pressure released. Hot oil burns: let the oil cool until it is safe to handle.

<iframe class="interactive" src="interactive/oil-samples.html" title="Read an oil sample: five jars of oil that are clear, milky, foamy, dark and with particles. Select a sample to read what you see, the likely cause, the effect on the machine and what to do"></iframe>

[Open the animation in a new tab](interactive/oil-samples.html){target="_blank" rel="noopener"}

**Try this:**

1. Before you select a sample, look at the five jars. Decide which one shows water in the oil.
2. Select each sample and read the four parts of the panel.
3. Find the two samples that point to a problem at the pump inlet or to a low oil level.
4. Find the sample that points to a part that is wearing.

## Worked example: oil in a long cylinder

A long cylinder holds a load. The pressure in the cylinder changes when the load changes. How far does the piston move because the oil compresses?

**Equation.** The change in volume, as a fraction of the volume, is the change in pressure divided by a property of the oil called the **bulk modulus**, \( \beta \):

\[
\frac{\Delta V}{V} = \frac{\Delta p}{\beta}
\]

A large bulk modulus means a stiff fluid. For hydraulic oil, \( \beta \) is about 250,000 psi (about 1,700 MPa). The column of oil in a cylinder has a constant area, so its length changes by the same fraction as its volume.

=== "US customary"

    **Given:** the column of oil under the piston is 20 in long. The pressure rises from 0 to 2,500 psi. \( \beta \) = 250,000 psi.

    **Find:** how much shorter the oil column becomes.

    **Step 1. Fraction of the volume.**

    \[
    \frac{\Delta V}{V} = \frac{2{,}500\ \text{psi}}{250{,}000\ \text{psi}} = 0.01 = 1\%
    \]

    **Step 2. Change in length.**

    \[
    0.01 \times 20\ \text{in} = 0.2\ \text{in}
    \]

    **What the answer means:** the piston moves about 0.2 in when the full load comes onto the cylinder. That is small, but an operator who places a load exactly can see it.

=== "SI (metric)"

    **Given:** the column of oil under the piston is 500 mm long. The pressure rises from 0 to 17.5 MPa. \( \beta \) = 1,700 MPa.

    **Find:** how much shorter the oil column becomes.

    **Step 1. Fraction of the volume.**

    \[
    \frac{\Delta V}{V} = \frac{17.5\ \text{MPa}}{1{,}700\ \text{MPa}} = 0.0103 = 1.03\%
    \]

    **Step 2. Change in length.**

    \[
    0.0103 \times 500\ \text{mm} = 5.1\ \text{mm}
    \]

    **What the answer means:** the piston moves about 5 mm when the full load comes onto the cylinder. That is small, but an operator who places a load exactly can see it.

**Assumptions:** the oil contains no air, and the cylinder and the hoses do not stretch. Real hoses stretch under pressure, so the real motion is larger. The bulk modulus is a typical value. It changes with the oil, the temperature and the pressure.

## Check your understanding

??? question "Check your understanding 1: The only lubricant"
    A pump has no grease fittings and no separate oil supply. What lubricates it?

    **Answer:** the hydraulic oil that it pumps.

    **Why it matters:** oil that is too thin, dirty or worn out lubricates the pump poorly, and the pump wears fast.

??? question "Check your understanding 2: Universal tractor fluid"
    Why can a plain anti-wear hydraulic oil be a poor choice for a tractor that has one oil supply for the transmission, the brakes and the hydraulics?

    **Answer:** on that tractor the oil must also lubricate the gears and give the wet brakes and clutches the correct friction. A plain hydraulic oil is not made for those functions. The brakes can chatter or slip, and the gears can wear.

??? question "Check your understanding 3: Milky oil"
    The oil in the sight glass looks milky. What does this show, and what are two possible sources?

    **Answer:** water in the oil. Possible sources are condensation in the reservoir, a damaged breather or seal, pressure washing, or a leaking oil cooler.

## On the farm

**One oil, many functions.** On many tractors the transmission housing is the hydraulic reservoir. The same oil goes through the gears, the wet brakes, the steering and the remote valves. Oil from the tractor also fills the cylinders and hoses of every implement that is connected to it. An implement that was last used on a tractor with a different or dirty fluid brings that fluid with it. Keep couplers clean and capped.

**Check the level the way the manual states.** The manual gives the position of the cylinders and the engine state for the level check, for example "all cylinders retracted, engine off." Extended cylinders hold oil that is missing from the reservoir, so the level reads low.

**Handle oil with care.** Used oil must be collected and recycled, not poured on the ground. Wear gloves: long contact with oil harms the skin.

## Common mistakes

- **Saying "oil is oil".** Fluid types differ in viscosity and additives. Use the one that the manual names.
- **Mixing fluid types.** Additives of different fluids can work against each other.
- **Ignoring how the oil looks.** Milky, foamy or dark oil is a sign of a problem.
- **Topping up with any oil on the shelf.** The wrong oil can damage wet brakes, clutches and pumps.
- **Thinking that oil cannot be compressed at all.** It compresses about 1% at working pressure, and air in it compresses far more.

## Key points

- Hydraulic oil carries power, lubricates, seals, carries heat away, carries dirt to the filter and protects from rust.
- The oil is the only lubricant of the pumps, valves and motors.
- Additives do much of the protection, and they are used up with time and heat.
- Many tractors use one fluid for the transmission, the wet brakes and the hydraulics. Machines with a separate reservoir often use anti-wear hydraulic oil.
- Use the fluid that the operator's manual names, and do not mix types.
- Oil compresses about 1% at working pressure. Air in the oil compresses far more.
- Milky oil shows water. Foamy oil shows air. Dark oil with a burnt smell shows heat or age. Particles show dirt or wear.

## Quick quiz

Select an answer. You can try again as often as you like. Nothing is recorded.

<div class="kq" data-ok="3" markdown>
**1. Which of these is not a function of the oil?**

- To carry power
- To lubricate
- To make the flow

The pump makes the flow. The oil carries power, lubricates, seals, cools, carries dirt to the filter and protects from rust.
{: .why }
</div>

<div class="kq" data-ok="1" markdown>
**2. The oil on the dipstick looks milky. What does this show?**

- Water in the oil
- Air in the oil
- Normal oil

Water mixed into oil makes it milky.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**3. The oil in the reservoir is foamy. What does this show?**

- Water in the oil
- Air in the oil
- Worn additives

Foam is air that is mixed into the oil.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**4. Which fluid do you put into a hydraulic system?**

- The cheapest hydraulic oil
- The fluid that the operator's manual names
- Engine oil of the same thickness

The manufacturer chose the fluid for the pumps, the seals and, on many tractors, the wet brakes and the transmission.
{: .why }
</div>

<div class="kq" data-ok="2" markdown>
**5. What lubricates a hydraulic pump?**

- A separate grease supply
- The hydraulic oil itself
- Nothing. It runs dry

The oil is the only lubricant of the pumps, valves and motors.
{: .why }
</div>

## Practice questions

??? question "Practice 1: Match the function"
    Which function of the oil fails first in each case? (a) The oil is so hot and thin that the loader drifts down. (b) The filter was removed and not replaced. (c) Water stands in the reservoir all winter.

    **Answer:** (a) seal. (b) carry dirt: the particles stay in the oil. (c) protect from rust.

??? question "Practice 2: Which fluid?"
    A skid steer loader has a separate hydraulic reservoir. Its manual names an anti-wear hydraulic oil of ISO VG 46. The shop has a drum of universal tractor fluid. Should you fill the loader with it?

    **Answer:** no, unless the manual lists that fluid as approved. Use the fluid that the manual names.

??? question "Practice 3: Read the sample"
    An oil sample is dark and smells burnt. The operator says that the loader has been used all week to push into a pile with the lever held. Explain the link.

    **Answer:** holding the lever with the cylinder stopped keeps the relief valve open. All the pump power then becomes heat in the oil (Lesson 4.4). The heat has aged the oil. Change the oil and the filters, and change the way the loader is used.

??? question "Practice 4: Compression"
    === "US customary"

        A column of oil 30 in long goes from 0 to 2,000 psi. Use \( \beta \) = 250,000 psi. How much shorter does it become?

        **Answer:** \( 2{,}000 / 250{,}000 = 0.008 \). \( 0.008 \times 30 = 0.24 \) in.

    === "SI (metric)"

        A column of oil 800 mm long goes from 0 to 14 MPa. Use \( \beta \) = 1,700 MPa. How much shorter does it become?

        **Answer:** \( 14 / 1{,}700 = 0.0082 \). \( 0.0082 \times 800 = 6.6 \) mm.

??? question "Practice 5: The level check"
    A front loader is raised and the oil level in the sight glass is below the mark. Should you add oil at once?

    **Answer:** no. Lower the loader and put the machine in the state that the manual gives for the level check. The raised cylinders hold oil. If you fill to the mark with the loader raised, the reservoir can overflow when the loader comes down.

??? question "Practice 6: Explain"
    Explain to the neighbor in the practical question why "oil is oil" is wrong. Use two functions of the oil in your answer.

    **Answer (example):** the oil is the only lubricant of the pump, so it needs the correct anti-wear additives and thickness. On a tractor the same oil runs the wet brakes, so it must give the correct friction. An oil that is good at one function can be poor at another.

## Challenge problem

After a winter of storage outside, the oil on the dipstick of a tractor looks milky. Explain the most likely cause, name two functions of the oil that are harmed, and state what the owner should do before the tractor works again.

??? question "What a good answer includes"
    - Water entered the oil: condensation in a reservoir that warms and cools, or rain through a bad cap, breather or seal.
    - Functions harmed: lubrication and protection from rust. The additives are also damaged.
    - Do not work the machine with this oil. Find and repair the place where the water entered.
    - Drain and replace the oil and the filters as the manual states. A badly contaminated system may need a second change.


*[psi]: pounds per square inch
*[MPa]: megapascals
