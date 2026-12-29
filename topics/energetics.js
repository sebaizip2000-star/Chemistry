topic('energetics',{lead:'Why some reactions heat up and others cool down, how to measure it, and how to calculate it.',learn:`
## exo-endo | Exothermic and endothermic | 3.1
# Giving out and taking in heat
| | Exothermic | Endothermic |
| Heat energy | **Given out** to the surroundings | **Taken in** from the surroundings |
| Temperature | Goes **up** | Goes **down** |
| Sign of ΔH | **Negative** | **Positive** |
| Examples | Combustion, neutralisation, most displacement | Thermal decomposition, dissolving some salts |
**ΔH** is the **enthalpy change**: the heat energy given out or taken in. Say **heat** energy, not just “energy”.
Memory hook: **ex**othermic, heat **ex**its.

## calorimetry | Measuring heat changes | 3.2, 3.8
# Calorimetry
In calorimetry, you let a reaction heat (or cool) a known mass of water or solution, and measure the temperature change.
### Reactions in solution: dissolving, neutralisation, displacement
@fig calor
1. Measure a known volume of solution into a **polystyrene cup** standing in a beaker.
2. Record the starting temperature once it is **steady**.
3. Add the other reactant (solid or solution), put on the **lid** and **stir**.
4. Record the **highest** temperature reached (or lowest, if endothermic).
### Combustion
@fig burner
1. Measure a known volume of water into a **copper can** and record its temperature.
2. **Weigh** the spirit burner containing the alcohol.
3. Light it, heat the water while stirring, then put out the flame.
4. Record the highest temperature. **Weigh the burner again** straight away.
### Required practical
You need to be able to investigate the temperature change in all four types: **dissolving, neutralisation, displacement** and **combustion**.
!!! The reasons they ask for
- **Polystyrene cup:** a good insulator, so it **reduces** heat loss. It does not “prevent” it.
- **Lid:** reduces heat loss, mainly by convection.
- **Stir:** so the temperature is the same all through.
- **Copper can:** a good conductor of heat.
- **Weigh the burner straight away:** alcohol evaporates, which would make the mass burnt seem too large.
- **Why is the result too small?** **Heat is lost to the surroundings** (and to the can), and combustion is **incomplete**. “Human error” never scores.
@src r1c23 r1c25 r1cr23 r1cr24 m1c23
!!!
### Finding the maximum from a graph
In a neutralisation, you can add acid to alkali in small portions and record the temperature each time. Draw **two straight lines of best fit** and extend them until they cross.
@plot Temperature as acid is added to 25 cm³ of alkali <<
{"xl":"Volume of acid added in cm³","yl":"Temperature in °C","x":[0,50],"y":[16,36],"xt":[0,10,20,30,40,50],"yt":[16,20,24,28,32,36],"lines":[{"p":[[0,20],[27,33.5]],"straight":1},{"p":[[22,33.04],[50,28]],"straight":1}],"pts":[[0,20],[5,22.5],[10,25],[15,27.5],[20,30],[30,31.6],[35,30.7],[40,29.8],[45,28.9]],"notes":[[29,34.3,"lines cross: neutralised"]]}
>>
The point where the lines cross tells you two things: the **maximum temperature**, and the **volume of acid that exactly neutralises** the alkali. After that point, the extra acid is cool and lowers the temperature.
@src m1cr25

## calculate | Calculating Q | 3.3
# Heat energy change: Q = mcΔT
**Q = m × c × ΔT**
- **Q** is the heat energy change in **joules (J)**.
- **m** is the mass of **water or solution** in grams. 1 cm³ has a mass of 1 g.
- **c** is the specific heat capacity: **4.2 J/g/°C** for water.
- **ΔT** is the temperature **change** in °C.
**Example:** burning ethanol heats 150 cm³ of water from 20.0 °C to 42.0 °C.
Q = 150 × 4.2 × 22.0 = **13 860 J** = 13.86 kJ
!!! The most common mistake
**m is the mass of what gets hotter**, which is the water. It is not the mass of fuel burnt or solid added. When two solutions are mixed, **add their volumes**: 25 cm³ + 25 cm³ gives 50 g.
@src m1c24 m1cr25
!!!

## molar | Calculating ΔH | 3.4
# Molar enthalpy change, ΔH
This is the heat energy change **per mole**, in **kJ/mol**.
**ΔH = Q (in kJ) ÷ moles**
**Continuing the example:** 0.92 g of ethanol (M_{r} = 46) was burnt.
1. Q in kJ: 13 860 ÷ **1000** = 13.86 kJ
2. Moles of ethanol: 0.92 ÷ 46 = 0.020 mol
3. 13.86 ÷ 0.020 = 693
4. The temperature rose, so it is exothermic: **ΔH = −693 kJ/mol**
!!! Two marks that are easy to lose
- **Divide by 1000** to turn J into kJ.
- **Put in the sign.** If the temperature rises, ΔH is **negative**. If it falls, ΔH is **positive**.
@src r1c23 m1c24 r1cr24
!!!
**With solutions:** 25.0 cm³ of 1.00 mol/dm³ HCl is mixed with 25.0 cm³ of 1.00 mol/dm³ NaOH. The temperature rises by 6.6 °C.
1. Q = 50 × 4.2 × 6.6 = 1386 J = 1.386 kJ
2. Moles of HCl = 1.00 × 25.0 ÷ 1000 = 0.0250
3. ΔH = −1.386 ÷ 0.0250 = **−55.4 kJ/mol**

## levels | Energy level diagrams | 3.5C
# Energy level diagrams
@profile level-exo
**Exothermic:** the products have **less** energy than the reactants. The arrow points **down** and ΔH is negative.
@profile level-endo
**Endothermic:** the products have **more** energy than the reactants. The arrow points **up** and ΔH is positive.
!!! Drawing marks
M. Products line at the correct level: **below** for exothermic, **above** for endothermic, with the products written on it
M. A **single-headed** arrow **from the reactants line to the products line**, labelled ΔH.
Use a ruler, and make the arrow touch both levels. Arrows with two heads, or arrows that stop short, lose the mark.
@src r2c24 r2c25 r2cr24 r2c25n
!!!

## bonds | Bond energies | 3.6C, 3.7C
# Breaking and making bonds
- **Breaking** bonds takes **in** energy: **endothermic**.
- **Making** bonds gives **out** energy: **exothermic**.
!!! How to answer: “Explain, in terms of bonds, why this reaction is exothermic”
M. Energy is **taken in** to **break** bonds and **given out** when bonds are **made**
M. **More** energy is given out making bonds than is taken in breaking them.
**Zero marks** for “energy is needed to make bonds”.
For an **endothermic** reaction, say the opposite: more energy is taken in breaking bonds than is given out making them.
@src r2c23 r2cr23 r2cr24 r2cr25
!!!
### Calculating ΔH
**ΔH = total energy to break bonds − total energy given out making bonds**
**Example:** H_2 + Cl_2 → 2HCl
| Bond | H–H | Cl–Cl | H–Cl |
| Energy in kJ/mol | 436 | 242 | 431 |
1. **Broken:** 436 + 242 = 678
2. **Made:** 2 × 431 = 862
3. **ΔH** = 678 − 862 = **−184 kJ/mol**
Draw every molecule in **displayed form** first, so that you count all the bonds. For 2H_2O there are **four** O–H bonds.
If you are given ΔH and asked for a **missing bond energy**, put the numbers into the same formula and rearrange it.
`,recap:`
# Basics
- Exothermic: heat [[given out]], temperature [[rises]], ΔH [[negative]].
- Endothermic: heat [[taken in]], temperature [[falls]], ΔH [[positive]].
# Calorimetry
- Polystyrene cup and lid [[reduce heat loss]].
- Low result because [[heat is lost to the surroundings]] and combustion is [[incomplete]].
- Weigh the burner straight away because [[alcohol evaporates]].
# Calculations
- [[Q = mcΔT]], where m is the mass of [[water or solution]].
- J to kJ: [[÷ 1000]].
- ΔH = [[Q in kJ ÷ moles]]. Remember the [[sign]].
# Bonds
- Breaking bonds [[takes in]] energy. Making bonds [[gives out]] energy.
- Exothermic: [[more energy given out making bonds than taken in breaking them]].
- ΔH = [[bonds broken − bonds made]].
# Level diagrams
- Exothermic: products [[below]] reactants, arrow [[down]].
`,quiz:`
? What happens in an endothermic reaction? @3.1
= Heat energy is taken in and the temperature falls
- Heat energy is given out and the temperature rises
- Heat energy is taken in and the temperature rises
- No heat energy is transferred
> The surroundings lose heat, so they get colder.
? Why is a polystyrene cup used in calorimetry? @3.2
= It reduces heat loss to the surroundings
- It prevents all heat loss
- It conducts heat well
- It speeds up the reaction
> It is a good insulator, but some heat still escapes.
? 50 cm³ of solution warms by 10 °C. What is Q? (c = 4.2 J/g/°C) @3.3
= 2100 J
- 210 J
- 500 J
- 2.1 J
> 50 × 4.2 × 10 = 2100 J.
? What is m in Q = mcΔT when a fuel heats water? @3.3
= The mass of the water
- The mass of the fuel burnt
- The mass of the fuel and water
- The Mr of the fuel
> It is the mass of the substance being heated.
? A reaction of 0.10 mol gives out 5.0 kJ. What is ΔH? @3.4
= −50 kJ/mol
- +50 kJ/mol
- −0.50 kJ/mol
- −5.0 kJ/mol
> 5.0 ÷ 0.10 = 50, and exothermic is negative.
? Where are the products on an energy level diagram for an exothermic reaction? @3.5C
= Below the reactants
- Above the reactants
- Level with the reactants
- At the top of a hump
> The products have less energy.
? Which statement is correct? @3.6C
= Making bonds gives out energy
- Breaking bonds gives out energy
- Making bonds takes in energy
- Neither involves energy
> Bond breaking is endothermic and bond making is exothermic.
? 900 kJ is needed to break bonds and 1050 kJ is given out making bonds. What is ΔH? @3.7C
= −150 kJ/mol
- +150 kJ/mol
- −1950 kJ/mol
- +1950 kJ/mol
> 900 − 1050 = −150.
? Two solutions are mixed in a cup. Which reading gives ΔT for an exothermic reaction? @3.8
= Highest temperature minus starting temperature
- Final temperature after one hour
- Starting temperature only
- Room temperature minus boiling point
> Stir and record the maximum.
`,exam:`
# Displacement @3.1, 3.2, 3.3, 3.4, 3.8
A student adds excess zinc powder to 50.0 cm³ of 0.200 mol/dm³ copper(II) sulfate solution in a polystyrene cup. The temperature rises from 19.5 °C to 29.3 °C. For the solution, c = 4.2 J/g/°C and 1 cm³ has a mass of 1 g.
(q) Calculate the heat energy released, in joules.
(a) ΔT = 9.8 °C. Q = 50.0 × 4.2 × 9.8 = 2058 J
- ΔT = 9.8
- 50.0 × 4.2 × 9.8
- 2058 (J)
(q) Calculate the molar enthalpy change, ΔH, in kJ/mol. Include a sign.
(a) Moles of CuSO_4 = 0.200 × 50.0 ÷ 1000 = 0.0100. 2.058 ÷ 0.0100 = 205.8, so ΔH = −206 kJ/mol.
- Moles = 0.0100
- 2058 ÷ 1000 = 2.058 kJ
- 206 (or 205.8)
- Negative sign
(q) The true value is more negative than this. Give a reason.
(a) Heat energy was lost to the surroundings.
- Heat lost to the surroundings (or to the cup or thermometer)
> Never write “human error”.
(q) State two improvements to the method.
(a) Put a lid on the cup and stand it in a beaker for extra insulation.
- Use a lid
- Extra insulation / stand the cup in a beaker
# Dissolving @3.1, 3.4, 3.5C
8.0 g of ammonium nitrate (M_{r} = 80) is dissolved in 100 g of water. The temperature falls from 20.0 °C to 14.2 °C.
(q) Calculate ΔH for dissolving ammonium nitrate. Use m = 100 g.
(a) Q = 100 × 4.2 × 5.8 = 2436 J = 2.436 kJ. Moles = 8.0 ÷ 80 = 0.10. ΔH = +24.4 kJ/mol.
- Q = 2436 J
- 2.436 kJ
- Moles = 0.10
- +24.4 with the positive sign
(q) Describe the energy level diagram for this change.
(a) The products are above the reactants. An arrow labelled ΔH points up from the reactants level to the products level.
- Products level above reactants level
- Upward arrow from reactants to products labelled ΔH
# Bond energies @3.6C, 3.7C
Methane burns: CH_4 + 2O_2 → CO_2 + 2H_2O. Bond energies in kJ/mol: C–H 412, O=O 496, C=O 743, O–H 463.
(q) Calculate the enthalpy change for the reaction.
(a) Broken: 4 × 412 + 2 × 496 = 2640. Made: 2 × 743 + 4 × 463 = 3338. ΔH = 2640 − 3338 = −698 kJ/mol.
- Bonds broken = 2640
- Bonds made = 3338
- −698
(q) Explain, in terms of bonds, why the reaction is exothermic.
(a) Energy is taken in to break bonds and given out when bonds are made. More energy is given out making the new bonds than is taken in breaking the old ones.
- Breaking bonds takes in energy and making bonds gives out energy
- More energy given out than taken in
`});
