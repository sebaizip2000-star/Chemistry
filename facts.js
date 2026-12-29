// The "Learn by heart" pages: short facts that simply have to be memorised, each with a self-test.
// fact() makes one group of pages, such as Ions. Inside it, every "# Title" starts a page of its own, so each page holds one list.
//   "# + Title" adds a second list to the page above instead. Use it only when both lists are about the same thing.
// "# Title | heading 1 | heading 2 ..." then one fact per line, with columns split by " | ". The first column is the question and the rest is hidden when testing.
//   "# Title | order" makes a numbered list to learn in order. Its lines are "Name", or "- Name | note" for something that marks a place but is not numbered.
//   "> text" is a sentence under the title. "* " in front of a fact marks it as Paper 2 only, as does "*" before a title. {#c33} draws a patch of that colour. "@name" draws apparatus.
// Saved scores use the group id, the page title and the first column. After renaming a page write "# New title ~ Old title", so cards marked as missed are kept.
const FACTS=[], FPAGES=[];
const fact=(id,name,why,lead,src,o={})=>{
 const x={id,name,why,lead,groups:[],pages:[],...o};
 for(const part of src.trim().split(/^# /m).filter(p=>p.trim())){ const L=part.trim().split('\n').map(l=>l.trim()).filter(Boolean); let [t,...heads]=L[0].split(' | '); const add=t.startsWith('+ '); if(add) t=t.slice(2); const p2=t[0]==='*'; if(p2) t=t.slice(1).trim(); const [title,was]=t.split(' ~ '), lines=L.slice(1).filter(l=>l[0]!=='>');
  const g={t:title,was:was||title,p2,heads,say:L.filter(l=>l[0]==='>').map(l=>l.slice(2))};
  if(heads[0]==='order'){ g.order=lines.map(l=>{ const [n,note]=l.replace(/^- /,'').split(' | '); return {n,note,mark:l.startsWith('- ')}; }); g.heads=['What comes just below this?','Answer']; const o=g.order; g.rows=o.slice(1).map((y,i)=>({two:p2,c:[o[i].n,y.n]})); }
  else g.rows=lines.map(l=>{ const two=l.startsWith('* '), c=(two?l.slice(2):l).split(' | '); if(c.length!==heads.length) throw Error(id+': '+l); return {two:two||p2,c}; });
  x.groups.push(g); if(add) x.pages.at(-1).groups.push(g); else { const y={id:id+'-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),name:title,set:x,groups:[g],flip:o.flip}; x.pages.push(y); FPAGES.push(y); } }
 FACTS.push(x); };

fact('lists','Key lists','Reactivity series, solubility, trends','Short lists and rules that other answers depend on.',`
# Reactivity series | order
> Most reactive at the top. A metal pushes any metal below it out of its compounds.
> To remember the order: **P**lease **S**end **L**ions, **C**ats, **M**onkeys **A**nd **C**ute **Z**ebras **I**nto **H**ot **C**ountries **S**igned **G**ordon.
Potassium
Sodium
Lithium
Calcium
Magnesium
Aluminium
- Carbon | Not a metal. Metals below it can be extracted by heating their oxides with carbon.
Zinc
Iron
- Hydrogen | Not a metal. Metals below it do not react with dilute acids.
Copper
Silver
Gold
# Solubility rules ~ Which salts dissolve? | Compounds | Rule
> These tell you which salts dissolve in water, and so which method makes them.
Sodium, potassium and ammonium compounds | All soluble
Nitrates | All soluble
Chlorides | Soluble, except **silver** and **lead(II)**
Sulfates | Soluble, except **barium, calcium** and **lead(II)**
Carbonates | Insoluble, except sodium, potassium and ammonium
Hydroxides | Insoluble, except sodium and potassium. Calcium is slightly soluble
# Group 1 trends | Going down Group 1 | What happens
> Group 1 is the alkali metals: lithium, sodium, potassium and the metals below them.
Reactivity | Increases
Why the reactivity changes | The outer electron is further from the nucleus, so it is attracted less strongly and **lost more easily**
Melting point | Decreases
# Group 7 trends | Going down Group 7 | What happens
> Group 7 is the halogens: fluorine, chlorine, bromine and iodine.
Reactivity | Decreases
Why the reactivity changes | The outer shell is further from the nucleus, so an extra electron is attracted less strongly and **gained less easily**
Boiling point | Increases
Colour | Gets darker
# Inside an atom | Particle | Relative mass | Relative charge
> Relative means compared with a proton.
Proton | 1 | +1
Neutron | 1 | 0
Electron | 1/2000 (or 0.0005) | −1
# Changes of state | Change | Name
> Melting, boiling and evaporation take in energy. Condensing and freezing give it out.
Solid to liquid | Melting
Liquid to gas | Boiling or evaporation
Gas to liquid | Condensing
Liquid to solid | Freezing
Solid to gas | Sublimation
# Gases in dry air ~ Dry air | Gas | Percentage
> These are percentages by volume.
Nitrogen | 78%
Oxygen | 21%
Argon | 0.9%
Carbon dioxide | 0.04%
# Crude oil fractions | Fraction | Use
> In order from the top of the fractionating column to the bottom.
Refinery gases | Bottled gas for heating and cooking
Gasoline | Fuel for cars (petrol)
Kerosene | Fuel for aircraft
Diesel | Fuel for lorries, buses and some cars
Fuel oil | Fuel for ships, and for heating
Bitumen | Surfacing roads and roofs
# + Going down the column | What changes | How
Length of the carbon chains | Gets longer
Boiling point | Increases
Viscosity | Gets thicker (more viscous)
Colour | Gets darker
# *Moving an equilibrium | Change | The equilibrium moves
> The equilibrium always moves to oppose the change you make.
Increase temperature | In the endothermic direction
Decrease temperature | In the exothermic direction
Increase pressure | To the side with fewer moles of gas
Decrease pressure | To the side with more moles of gas
Add a catalyst | It does not move
# *Uses of metals | Metal | Use | Because it
> Link every use to a property. The use alone does not score both marks.
Aluminium | Aircraft | Has a low density and resists corrosion
Copper | Electrical wiring | Is a very good conductor of electricity
Mild steel | Car bodies and bridges | Is strong but still malleable
High-carbon steel | Cutting tools | Is very hard
Stainless steel | Cutlery and sinks | Resists corrosion
`);

fact('ions','Ions','Charges and names','You need these charges to write almost any formula. The exam does not give them to you.',`
# Charges you can work out | Group | Charge | Example
> For these, the group number tells you the charge.
Group 1 | 1+ | Na^+
Group 2 | 2+ | Mg^2+
Group 3 | 3+ | Al^3+
Group 5 | 3− | N^3-
Group 6 | 2− | O^2-
Group 7 | 1− | Cl^-
# Positive ions to learn | Name | Ion
> A Roman numeral in a name is the charge. Iron(III) is Fe^3+.
Hydrogen | H^+
Ammonium | NH_4^+
Silver | Ag^+
Copper(II) | Cu^2+
Iron(II) | Fe^2+
Iron(III) | Fe^3+
Lead(II) | Pb^2+
Zinc | Zn^2+
# Negative ions to learn | Name | Ion
Hydroxide | OH^-
Nitrate | NO_3^-
Carbonate | CO_3^2-
Sulfate | SO_4^2-
* Ethanoate | CH_3COO^-
# Ions that end in -ide ~ Names that end in -ide | Name | Ion
> These are single atoms that have gained electrons.
Fluoride | F^-
Chloride | Cl^-
Bromide | Br^-
Iodide | I^-
Oxide | O^2-
Sulfide | S^2-
Nitride | N^3-
# Formulae of ionic compounds ~ Put them together | Compound | Formula
> The charges must add up to zero. Use brackets for more than one of an ion such as NO_3^- or OH^-.
Silver nitrate | AgNO_3
Zinc chloride | ZnCl_2
Sodium carbonate | Na_2CO_3
Calcium hydroxide | Ca(OH)_2
Magnesium nitrate | Mg(NO_3)_2
Lead(II) nitrate | Pb(NO_3)_2
Iron(II) sulfate | FeSO_4
Iron(III) chloride | FeCl_3
Iron(III) oxide | Fe_2O_3
Ammonium sulfate | (NH_4)_2SO_4
Ammonium carbonate | (NH_4)_2CO_3
Aluminium sulfate | Al_2(SO_4)_3
`,{flip:true});

fact('formulae','Formulae','Elements, acids, gases, organic','Substances that questions name without giving the formula.',`
# Elements that come in pairs | Element | Formula
> All seven of these exist as molecules of two atoms.
Hydrogen | H_2
Nitrogen | N_2
Oxygen | O_2
Fluorine | F_2
Chlorine | Cl_2
Bromine | Br_2
Iodine | I_2
# Acids and alkalis | Name | Formula
Hydrochloric acid | HCl
Sulfuric acid | H_2SO_4
Nitric acid | HNO_3
* Ethanoic acid | CH_3COOH
Sodium hydroxide | NaOH
Potassium hydroxide | KOH
Limewater (calcium hydroxide) | Ca(OH)_2
Ammonia | NH_3
# Gases that are compounds | Name | Formula
Carbon dioxide | CO_2
Carbon monoxide | CO
Sulfur dioxide | SO_2
Nitrogen monoxide | NO
Hydrogen chloride | HCl
Methane | CH_4
# Other compounds | Name | Formula
Water | H_2O
Hydrogen peroxide | H_2O_2
Sodium chloride | NaCl
Ammonium chloride | NH_4Cl
Calcium carbonate (marble) | CaCO_3
Magnesium oxide | MgO
Copper(II) oxide | CuO
Copper(II) carbonate | CuCO_3
Copper(II) sulfate, anhydrous (without water) | CuSO_4
Copper(II) sulfate, hydrated (blue crystals) | CuSO_4·5H_2O
Silver chloride | AgCl
Barium sulfate | BaSO_4
Manganese(IV) oxide | MnO_2
* Glucose | C_6H_{12}O_6
# General formulae | Family | General formula
Alkanes | C_{n}H_{2n+2}
Alkenes | C_{n}H_{2n}
# Functional groups | Family | Functional group
Alkenes | C=C
* Alcohols | –OH
* Carboxylic acids | –COOH
* Esters | –COO–
# Counting carbons | Carbons in the chain | Start of the name
1 carbon | meth-
2 carbons | eth-
3 carbons | prop-
4 carbons | but-
5 carbons | pent-
6 carbons | hex-
`,{flip:true});

fact('equipment','Equipment','Drawings, uses, staying safe','Know each piece by sight, what it is for, and why you would choose it.',`
# Measuring equipment ~ Measuring | Drawing | Name | What it is for
@cylinder | Measuring cylinder | Measuring a volume of liquid when it does not have to be exact
@pipette | Pipette (with a safety filler) | Measuring one fixed volume very accurately, such as 25.0 cm³
@burette | Burette | Adding a liquid a little at a time and measuring exactly how much you added
@syringe | Gas syringe | Collecting a gas and measuring its volume
@balance | Balance | Measuring mass
@thermometer | Thermometer | Measuring temperature
@stopwatch | Stopwatch | Measuring time
# Holding and mixing equipment ~ Holding and mixing | Drawing | Name | What it is for
@tube | Test tube, or boiling tube if it is wider | Small-scale reactions and tests
@beaker | Beaker | Holding and mixing liquids. The marks on the side are only approximate
@flask | Conical flask | Reactions you need to swirl without spilling, such as titrations
@dropper | Dropping pipette | Adding a few drops of a liquid
@delivery | Delivery tube and bung | Carrying a gas from one container to another
# Heating equipment ~ Heating | Drawing | Name | What it is for
@bunsen | Bunsen burner | Heating with a flame
@tripod | Tripod and gauze | Holding a container above a Bunsen burner
@basin | Evaporating basin | Heating a solution to evaporate the water
@crucible | Crucible and lid | Heating a solid very strongly
@bath | Water bath | Heating gently and evenly, with no flame near flammable liquids
# Separating equipment ~ Separating | Drawing | Name | What it is for
@funnel | Filter funnel and filter paper | Separating an insoluble solid from a liquid
@condenser | Condenser | Cooling a vapour so that it turns back into a liquid
@column | Fractionating column | Separating liquids with different boiling points
@chroma | Chromatography paper in a beaker of solvent | Separating dissolved substances, such as dyes
# Heat energy experiments | Drawing | Name | What it is for
@cup | Polystyrene cup with a lid | Holding a reaction while you measure its temperature. It reduces heat loss
@can | Copper can | Holding the water heated by a burning fuel. Copper conducts heat well
@spirit | Spirit burner | Burning a liquid fuel, such as ethanol. You weigh it before and after
# Tests and titrations equipment ~ Tests and titrations | Drawing | Name | What it is for
@splint | Wooden splint | Testing for hydrogen (lit) or oxygen (glowing)
@wire | Platinum or nichrome wire | Holding a sample in a flame test
@tile | White tile | Making the colour change in a titration easy to see
* @electrodes | Graphite electrodes | Passing electricity through a liquid. They conduct and are inert
# Choosing equipment ~ Which would you choose? | The job | Choose | Why
Measure exactly 25.0 cm³ of alkali | Pipette | It is more accurate than a measuring cylinder
Find how much acid neutralises an alkali | Burette | It adds any volume you want and measures it accurately
Measure the volume of gas every 10 seconds | Gas syringe | You can read the volume while the gas is being made
Collect a gas when you have no gas syringe | Upside-down measuring cylinder full of water | The gas pushes the water out, so you can read its volume
Warm a mixture that contains ethanol | Water bath | Ethanol is flammable, so there must be no flame
Heat magnesium in air | Crucible and lid | It stands strong heating, and the lid stops the oxide escaping
Reduce heat loss from a reaction | Polystyrene cup with a lid | Polystyrene is a good insulator
# Staying safe | The hazard | What to do
Any chemical that could splash | Wear eye protection
Corrosive liquids, such as concentrated sulfuric acid | Wear gloves and eye protection
Toxic gases, such as chlorine | Work in a fume cupboard
Flammable liquids, such as ethanol | Keep away from flames and use a water bath
Toxic solids, such as lead compounds | Wear gloves and wash your hands afterwards
`);

fact('tests','Chemical tests','Gases, flames, ions, water','Learn the test as well as the result. A result with no test usually scores nothing.',`
# Tests for gases ~ Gases | Gas | Test | Result
Hydrogen | **Lit** splint | Squeaky pop
Oxygen | **Glowing** splint | Relights
Carbon dioxide | Bubble it through limewater | Turns cloudy (milky)
Ammonia | **Damp red** litmus paper | Turns blue
Chlorine | **Damp blue** litmus paper | Turns red, then is bleached white
# Flame tests | Metal ion | Flame colour
Lithium, Li^+ | {#d8262c} Red
Sodium, Na^+ | {#f4c400} Yellow
Potassium, K^+ | {#b48ad8} Lilac
Calcium, Ca^2+ | {#e2552b} Orange-red
Copper(II), Cu^2+ | {#1ba39a} Blue-green
# Tests for positive ions ~ Positive ions | Ion | Add this | Result
Copper(II), Cu^2+ | Sodium hydroxide solution | {#4a8fd6} Blue precipitate
Iron(II), Fe^2+ | Sodium hydroxide solution | {#5c8f68} Green precipitate
Iron(III), Fe^3+ | Sodium hydroxide solution | {#a5562a} Brown precipitate
Ammonium, NH_4^+ | Sodium hydroxide solution, then **warm** it | The gas turns damp red litmus paper blue
# Tests for negative ions ~ Negative ions | Ion | Add this | Result
Chloride, Cl^- | Dilute **nitric** acid, then **silver nitrate** solution | {#ffffff} White precipitate
Bromide, Br^- | Dilute **nitric** acid, then **silver nitrate** solution | {#f3e7bf} Cream precipitate
Iodide, I^- | Dilute **nitric** acid, then **silver nitrate** solution | {#efd23a} Yellow precipitate
Sulfate, SO_4^2- | Dilute **hydrochloric** acid, then **barium chloride** solution | {#ffffff} White precipitate
Carbonate, CO_3^2- | Dilute hydrochloric acid | Fizzes, and the gas turns limewater cloudy
# Tests for water ~ Other tests | What you are testing for | Test | Result
Water is present | Add anhydrous copper(II) sulfate | White to blue
Water is pure | Heat it and measure the boiling point | Boils at exactly 100 °C
# Telling alkenes from alkanes ~ Other tests | What you are testing for | Test | Result
An alkene (a C=C bond) | Shake with bromine water | Orange to colourless
An alkane | Shake with bromine water | No change: stays orange
`);

fact('colours','Colours','Indicators, halogens, copper','For a colour change, always give both colours: before and after.',`
# Indicator colours ~ Indicators | Indicator | In acid | In alkali
Litmus | {#d8262c} Red | {#3f6fd0} Blue
Phenolphthalein | Colourless | {#e85fa8} Pink
Methyl orange | {#d8262c} Red | {#f4c400} Yellow
# Universal indicator | pH | Colour | Meaning
0 to 3 | {#d8262c} Red | Strongly acidic
4 to 6 | {#f08a24} Orange to yellow | Weakly acidic
7 | {#4a9a4a} Green | Neutral
8 to 10 | {#2f7fb8} Blue-green to blue | Weakly alkaline
11 to 14 | {#6a3fa0} Purple | Strongly alkaline
# Colours of the halogens ~ Halogens | Halogen | At room temperature | In water
Chlorine | {#cfe08a} Pale green gas | Very pale green, almost colourless
Bromine | {#9c3a1c} Red-brown liquid | {#ee8a2a} Orange
Iodine | {#4a4a52} Dark grey solid (purple vapour) | {#8a4b22} Brown
# Colours of copper compounds ~ Copper and its compounds | Substance | Colour
Copper | {#c47a5a} Pink-brown
Copper(II) oxide | {#1c1c1c} Black
Copper(II) carbonate | {#5aa57c} Green
Copper(II) sulfate, hydrated or in solution | {#2f7fd0} Blue
Copper(II) sulfate, anhydrous | {#ffffff} White
# Flames when things burn ~ What burning looks like | Burning in oxygen or air | What you see
Magnesium | {#ffffff} Bright white flame, then a white powder
Sulfur | {#3f6fd0} Blue flame
Hydrogen | Pale blue flame, or a squeaky pop
Potassium reacting with water | {#b48ad8} Lilac flame
# Colour changes | What happens | Before | After
Copper(II) carbonate is heated | {#5aa57c} Green | {#1c1c1c} Black
Copper is heated in air | {#c47a5a} Pink-brown | {#1c1c1c} Black
Hydrogen is passed over hot copper(II) oxide | {#1c1c1c} Black | {#c47a5a} Pink-brown
Hydrated copper(II) sulfate is heated | {#2f7fd0} Blue | {#ffffff} White
Water is added to anhydrous copper(II) sulfate | {#ffffff} White | {#2f7fd0} Blue
Zinc is added to copper(II) sulfate solution | {#2f7fd0} Blue solution | Colourless solution, with a pink-brown solid
Chlorine water is added to potassium bromide solution | Colourless | {#ee8a2a} Orange
Chlorine or bromine water is added to potassium iodide solution | Colourless potassium iodide | {#8a4b22} Brown
Bromine water is shaken with an alkene | {#ee8a2a} Orange | Colourless
* Ethanol is heated with acidified potassium dichromate(VI) | {#ee8a2a} Orange | {#3f8f52} Green
`);

fact('definitions','Definitions','Exact words that score','The words in bold are the ones mark schemes look for.',`
# Atoms and substances | Word | Meaning
Atom | The **smallest part of an element** that can take part in a chemical reaction
Molecule | **Two or more atoms chemically bonded** together
Element | A substance containing **only one type of atom**
Compound | **Two or more different elements chemically bonded** together
Mixture | Two or more substances that are **not chemically bonded** together
Atomic number | The number of **protons** in an atom
Mass number | The number of **protons and neutrons** in an atom
Isotopes | Atoms with the **same number of protons** but **different numbers of neutrons**
Relative atomic mass, A_{r} | The **average mass** of an atom of an element, compared with **1/12 of the mass of a carbon-12 atom**
# Solutions and diffusion ~ Solutions and formulae | Word | Meaning
Solute | The substance that **dissolves**
Solvent | The **liquid** the solute dissolves in
Solution | The **mixture** formed when a solute dissolves in a solvent
Saturated solution | A solution in which **no more solute can dissolve** at that temperature
* Solubility | The mass of solute, in **grams**, that dissolves in **100 g of solvent** at a given temperature
Diffusion | The **random movement** of particles that spreads them from where there are many to where there are few
# Moles and formulae ~ Solutions and formulae | Word | Meaning
Mole | The unit for **amount of substance**
Empirical formula | The **simplest whole number ratio** of the atoms of each element in a compound
Molecular formula | The **actual number** of atoms of each element in a molecule
# Types of bond ~ Bonding | Word | Meaning
Ionic bond | The **electrostatic attraction** between **oppositely charged ions**
Covalent bond | The **electrostatic attraction** between a **shared pair of electrons** and the **nuclei** of the two atoms
* Metallic bond | The **electrostatic attraction** between **positive metal ions** and **delocalised electrons**
# Acids and bases ~ Acids, metals and redox | Word | Meaning
Acid | A **proton donor**
Base | A **proton acceptor**
Alkali | A base that is **soluble in water**
# Oxidation and reduction ~ Acids, metals and redox | Word | Meaning
Oxidation | **Gain of oxygen**, or **loss of electrons**
Reduction | **Loss of oxygen**, or **gain of electrons**
Redox | Oxidation and reduction happening in the **same reaction**
Oxidising agent | A substance that oxidises something else and is itself **reduced**
Reducing agent | A substance that reduces something else and is itself **oxidised**
Rusting | The corrosion of **iron or steel** by **oxygen and water**
# *Metals and electrolysis ~ Acids, metals and redox | Word | Meaning
Ore | A rock containing **enough metal**, usually as a compound, to be **worth extracting**
Alloy | A **mixture** of a metal with one or more other elements
Electrolysis | **Breaking down** an ionic compound, molten or in solution, by passing an **electric current** through it
Anion | A **negative** ion
Cation | A **positive** ion
# Energy changes ~ Energy, rates and equilibrium | Word | Meaning
Exothermic | **Gives out heat energy** to the surroundings, so ΔH is negative
Endothermic | **Takes in heat energy** from the surroundings, so ΔH is positive
# Rates and equilibrium ~ Energy, rates and equilibrium | Word | Meaning
Activation energy | The **minimum energy** particles need to react when they collide
Catalyst | A substance that **increases the rate** of a reaction and is **chemically unchanged** at the end
How a catalyst works | It provides an **alternative pathway** with a **lower activation energy**
* Dynamic equilibrium | The **forward and backward reactions happen at the same rate**, and the **concentrations stay constant**
# Organic families ~ Organic chemistry | Word | Meaning
Hydrocarbon | A compound containing **hydrogen and carbon only**
Homologous series | A family with the same **general formula** and **functional group**, and **similar chemical properties**. Each member differs from the next by **CH_2**
Functional group | The atom or group of atoms that gives a compound its **typical reactions**
Isomers | Compounds with the **same molecular formula** but **different structural formulae**
Saturated | All the carbon-carbon bonds are **single** bonds
Unsaturated | Contains a carbon-carbon **double bond**, C=C
# Fuels and polymers ~ Organic chemistry | Word | Meaning
Fuel | A substance that **releases heat energy when it is burned**
Cracking | Breaking **long-chain alkanes** into **shorter alkanes and alkenes**
Monomer | A **small molecule** that joins with many others to make a polymer
Addition polymer | A **long chain** made when many monomers join and **nothing else** is produced
* Condensation polymer | A long chain made when monomers join and a **small molecule, such as water**, is also produced
Biodegradable | Can be **broken down by microbes**
`,{flip:true});

fact('calculations','Calculations','Moles, energy, rates, units','Learn each one with its units. Most lost marks come from the last column.',`
# Moles and masses ~ Moles | To find | Formula | Watch out for
Moles from mass | moles = mass ÷ M_{r} | Mass in **grams**
Mass from moles | mass = moles × M_{r} | Use the ratio in the equation first
Percentage yield | actual yield ÷ theoretical yield × 100 | The theoretical yield comes from the equation
Percentage by mass of an element | (A_{r} × number of atoms) ÷ M_{r} × 100 | Multiply everything inside brackets
# *Solutions and gas volumes ~ Moles | To find | Formula | Watch out for
Moles in a solution | moles = concentration × volume | Volume in **dm³**
Concentration in mol/dm³ | moles ÷ volume | Volume in **dm³**
Concentration in g/dm³ | concentration in mol/dm³ × M_{r} | Check which unit is asked for
Volume of a gas | moles × 24 dm³, or moles × 24 000 cm³ | Only at room temperature and pressure
# Atoms and isotopes ~ Atoms and mixtures | To find | Formula | Watch out for
Number of neutrons | mass number − atomic number | Isotopes have different answers
Relative atomic mass | total of (mass number × abundance) ÷ total abundance | Round only at the end
# Mixtures and air ~ Atoms and mixtures | To find | Formula | Watch out for
Rf value | distance moved by spot ÷ distance moved by solvent | Measure both from the **baseline**
* Solubility | mass of solute ÷ mass of solvent × 100 | Use the mass of **water**, not of solution
Percentage of oxygen in air | decrease in volume ÷ starting volume × 100 | Let hot gas **cool** before you measure
# Energy calculations ~ Energy and rates | To find | Formula | Watch out for
Heat energy change | Q = m × c × ΔT | m is the mass of **water or solution**, and Q is in joules
Molar enthalpy change, ΔH | Q in kJ ÷ moles | Put in the **sign**: − if the temperature rises
* ΔH from bond energies | bonds broken − bonds made | Count every bond in every molecule
# Rate of reaction ~ Energy and rates | To find | Formula | Watch out for
Rate of reaction | amount of product made ÷ time | Give the unit, such as cm³/s
Rate at one moment, from a graph | gradient of the tangent to the curve | Draw a long tangent, so the readings are easier
# Finding an empirical formula | Step | What you do
First | Write down the mass or percentage of each element
Second | Divide each one by its A_{r}
Third | Divide all the answers by the smallest
Fourth | If needed, multiply up to whole numbers: 1 : 1.5 becomes 2 : 3
# Conversions and constants ~ Numbers and conversions | Question | Answer
cm³ to dm³ | Divide by 1000
Joules to kilojoules | Divide by 1000
Tonnes to grams | Multiply by 1 000 000
Mass of 1 cm³ of water | 1 g
c for water, in Q = mcΔT | 4.2 J/g/°C
* Volume of 1 mole of any gas at room temperature and pressure | 24 dm³ (24 000 cm³)
`);

fact('reactions','Reactions','Patterns, equations, conditions','Learn the patterns first. They let you write equations you have never seen.',`
# Reactions of acids ~ Patterns | Reactants | Products
Acid + metal | salt + hydrogen
Acid + metal oxide | salt + water
Acid + metal hydroxide | salt + water
Acid + metal carbonate | salt + water + carbon dioxide
Acid + ammonia | ammonium salt
# Other reaction patterns ~ Patterns | Reactants | Products
Group 1 metal + water | metal hydroxide + hydrogen
Metal carbonate, heated | metal oxide + carbon dioxide
Hydrocarbon + plenty of oxygen | carbon dioxide + water
Hydrocarbon + not enough oxygen | carbon monoxide or carbon (soot), + water
* Alcohol + carboxylic acid | ester + water
* Dicarboxylic acid + diol | polyester + water
# Which salt? | Acid | Salts it makes
Hydrochloric acid | Chlorides
Sulfuric acid | Sulfates
Nitric acid | Nitrates
* Ethanoic acid | Ethanoates
# Equations for metals and acids ~ Equations worth knowing | Reaction | Equation
Sodium and water | 2Na + 2H_2O → 2NaOH + H_2
Marble chips and hydrochloric acid | CaCO_3 + 2HCl → CaCl_2 + H_2O + CO_2
Copper(II) oxide and sulfuric acid | CuO + H_2SO_4 → CuSO_4 + H_2O
Heating copper(II) carbonate | CuCO_3 → CuO + CO_2
Chlorine and potassium bromide | Cl_2 + 2KBr → 2KCl + Br_2
# Equations for burning and gases ~ Equations worth knowing | Reaction | Equation
Magnesium burning | 2Mg + O_2 → 2MgO
Hydrogen burning | 2H_2 + O_2 → 2H_2O
Sulfur burning | S + O_2 → SO_2
Nitrogen and oxygen in a car engine | N_2 + O_2 → 2NO
Breaking down hydrogen peroxide | 2H_2O_2 → 2H_2O + O_2
# Reversible equations ~ Equations worth knowing | Reaction | Equation
Heating ammonium chloride | NH_4Cl ⇌ NH_3 + HCl
Dehydrating copper(II) sulfate | CuSO_4·5H_2O ⇌ CuSO_4 + 5H_2O
# Organic equations ~ Equations worth knowing | Reaction | Equation
Methane and bromine | CH_4 + Br_2 → CH_3Br + HBr
Ethene and bromine | C_2H_4 + Br_2 → C_2H_4Br_2
* Ethene and steam | C_2H_4 + H_2O → C_2H_5OH
* Fermenting glucose | C_6H_{12}O_6 → 2C_2H_5OH + 2CO_2
* Ethanol and ethanoic acid | CH_3CH_2OH + CH_3COOH ⇌ CH_3COOCH_2CH_3 + H_2O
# Ionic equations | Reaction | Ionic equation
Any acid and alkali | H^+ + OH^- → H_2O
Silver ions and chloride ions | Ag^+ + Cl^- → AgCl
Barium ions and sulfate ions | Ba^2+ + SO_4^2- → BaSO_4
Copper(II) ions and hydroxide ions | Cu^2+ + 2OH^- → Cu(OH)_2
Chlorine and bromide ions | Cl_2 + 2Br^- → 2Cl^- + Br_2
Zinc and copper(II) ions | Zn + Cu^2+ → Zn^2+ + Cu
# *Half-equations | What forms | Half-equation
Copper | Cu^2+ + 2e^- → Cu
Lead | Pb^2+ + 2e^- → Pb
Aluminium | Al^3+ + 3e^- → Al
Hydrogen | 2H^+ + 2e^- → H_2
Chlorine | 2Cl^- → Cl_2 + 2e^-
Bromine | 2Br^- → Br_2 + 2e^-
Oxygen, from hydroxide ions | 4OH^- → O_2 + 2H_2O + 4e^-
Oxygen, from water | 2H_2O → O_2 + 4H^+ + 4e^-
# Conditions and catalysts | Process | Conditions
Cracking | 600–700 °C, with a silica or alumina catalyst
Alkane + halogen | Ultraviolet radiation
Breaking down hydrogen peroxide quickly | Manganese(IV) oxide catalyst
* Ethanol from ethene and steam | About 300 °C, 60–70 atm, phosphoric acid catalyst
* Ethanol by fermentation | About 30 °C, yeast, no air
* Ethanol to ethanoic acid | Heat with potassium dichromate(VI) and dilute sulfuric acid
* Making an ester | Warm with concentrated sulfuric acid as the catalyst
`);

// Apparatus drawings, 120 by 110. liq = liquid, ln = outline, rod = dark solid.
const KIT={
 cylinder:'<path d="M47 52V92H73V52z" class="liq"/><path d="M47 10V94H73V10M36 98H84M47 10l-6 -4M47 26H56M47 38H53M47 50H56M47 62H53M47 74H56" class="ln"/>',
 pipette:'<path d="M58.500 36V44Q48 48 48 60T58.500 76V104H61.500V76Q72 72 72 60T61.500 44V36z" class="liq"/><path d="M57 24V43Q46 48 46 60T57 77V106M63 24V43Q74 48 74 60T63 77V106" class="ln"/><rect x="51" y="6" width="18" height="20" rx="8" class="rod"/>',
 burette:'<path d="M54 26H66V80H54z" class="liq"/><path d="M53 6V80L57 88V104M67 6V80L63 88V104M53 18H59M53 30H59M53 42H59M53 54H59M53 66H59" class="ln"/><rect x="46" y="84" width="28" height="7" rx="3" class="rod"/>',
 syringe:'<path d="M6 55H22M22 40H82V70H22zM60 55H112M112 42V68M34 40V48M46 40V48" class="ln"/><rect x="54" y="42" width="8" height="26" class="rod"/>',
 balance:'<rect x="24" y="42" width="72" height="9" rx="3" class="rod"/><path d="M60 51V60M18 60H102L108 94H12z" class="ln"/><rect x="38" y="68" width="44" height="17" class="liq"/><text x="60" y="82" text-anchor="middle" style="font-size:14px;font-weight:700">5.00 g</text>',
 thermometer:'<path d="M54 12a6 6 0 0 1 12 0V82a12 12 0 1 1 -12 0zM66 24H74M66 36H72M66 48H74M66 60H72" class="ln"/><path d="M60 92V44" stroke="#c8371f" stroke-width="4"/><circle cx="60" cy="92" r="7.500" fill="#c8371f"/>',
 stopwatch:'<circle cx="60" cy="64" r="36" class="ln"/><path d="M60 28V16M50 14H70M88 36l6 -6M60 64V42M60 64L74 72M60 34V38M60 90V94M30 64H34M86 64H90" class="ln"/>',
 tube:'<path d="M50 56H70V88a10 10 0 0 1 -20 0z" class="liq"/><path d="M44 10H76M48 10V88a12 12 0 0 0 24 0V10" class="ln"/>',
 beaker:'<path d="M30 54H90V94H30z" class="liq"/><path d="M22 14L30 22V96H90V14M30 40H42M30 54H38M30 68H42M30 82H38" class="ln"/>',
 flask:'<path d="M40 66H80L95 96H25z" class="liq"/><path d="M48 10H72M50 10V40L22 98H98L70 40V10" class="ln"/>',
 dropper:'<path d="M57 70H63V88L60 94L57 88z" class="liq"/><path d="M55 40V86L60 96L65 86V40" class="ln"/><path d="M50 40Q46 8 60 8T70 40z" class="rod"/><circle cx="60" cy="104" r="3" class="liq"/>',
 delivery:'<path d="M20 78H40V92a10 10 0 0 1 -20 0z" class="liq"/><path d="M18 36V92a12 12 0 0 0 24 0V36M30 44V14H88V82M56 58V100H108V58" class="ln"/><path d="M57.500 72H106.500V98.500H57.500z" class="liq"/><path d="M88 62V84" class="ln"/><path d="M17 36H43L40 48H20z" fill="#7a4a2a"/><circle cx="88" cy="90" r="3" class="ln"/><circle cx="94" cy="80" r="3" class="ln"/>',
 bunsen:'<path d="M60 6c12 14 9 26 0 32c-9 -6 -12 -18 0 -32z" class="fl"/><path d="M54 40V88H66V40zM40 98H80L74 88H46zM66 82H100" class="ln"/><rect x="50" y="74" width="20" height="8" class="rod"/>',
 tripod:'<path d="M26 40H94M34 40L22 102M86 40L98 102M60 40V96" class="ln"/><path d="M20 34H100" stroke="currentColor" stroke-width="5" stroke-dasharray="4 3"/><path d="M46 31H74" stroke="#a9a08c" stroke-width="7"/>',
 basin:'<path d="M27 54Q60 98 93 54z" class="liq"/><path d="M12 42H108M18 42Q60 116 102 42" class="ln"/><path d="M44 34q-5 -7 0 -13t0 -13M60 34q-5 -7 0 -13t0 -13M76 34q-5 -7 0 -13t0 -13" class="ln" style="stroke-width:1.500"/>',
 crucible:'<path d="M32 46H88L76 96H44zM26 40Q60 22 94 40zM56 28Q60 18 64 28" class="ln"/>',
 bath:'<path d="M14 46H106V98H14z" class="liq"/><path d="M12 34V100H108V34" class="ln"/><path d="M48 8H72V78a12 12 0 0 1 -24 0z" style="fill:var(--bg)"/><path d="M49 54H71V78a11 11 0 0 1 -22 0z" fill="#e9c46a"/><path d="M48 8V78a12 12 0 0 0 24 0V8" class="ln"/>',
 funnel:'<path d="M20 12L54 60V88L66 82V60L100 12" class="ln"/><path d="M34 14L60 54L86 14z" class="pap"/><path d="M44 30L60 54L76 30z" fill="#7a8791"/><circle cx="60" cy="98" r="3.500" class="liq"/>',
 condenser:'<path d="M20 26L96 66L89 80L13 40z" class="liq"/><path d="M20 26L96 66L89 80L13 40zM4 26L14 31M95 74L116 85M2 31L12 36M93 78L114 89M36 34V20M74 74V90" class="ln"/><path d="M14 32L94 75" class="ln" style="stroke-width:1.500"/>',
 column:'<path d="M48 14V84Q30 90 30 104H90Q90 90 72 84V14M72 28L104 38M72 20L106 30M60 4V26" class="ln"/><g class="ln" style="stroke-width:1.500"><circle cx="55" cy="40" r="4"/><circle cx="65" cy="44" r="4"/><circle cx="55" cy="52" r="4"/><circle cx="65" cy="57" r="4"/><circle cx="55" cy="65" r="4"/><circle cx="65" cy="70" r="4"/></g><path d="M34 96H86Q90 100 90 104H30Q30 100 34 96z" class="liq"/>',
 chroma:'<path d="M26 88H94V98H26z" class="liq"/><path d="M42 12H78V94H42z" class="pap"/><path d="M24 20V100H96V20M30 12H90M42 82H78" class="ln"/><circle cx="52" cy="82" r="3.500" fill="#7a3fa0"/><circle cx="68" cy="82" r="3.500" fill="#c8371f"/><circle cx="52" cy="54" r="4" fill="#c8371f"/><circle cx="52" cy="34" r="4" fill="#3f6fd0"/><circle cx="68" cy="54" r="4" fill="#c8371f"/>',
 cup:'<path d="M37 56L42 98H78L83 56z" class="liq"/><path d="M32 26L40 100H80L88 26M54 12V80" class="ln"/><path d="M26 25H94" class="bold"/><circle cx="54" cy="82" r="4" fill="#c8371f"/>',
 can:'<path d="M32 44H88V80H32z" class="liq"/><path d="M30 20V82H90V20" fill="none" stroke="#b8683c" stroke-width="5"/><path d="M60 86c9 9 7 18 0 22c-7 -4 -9 -13 0 -22z" class="fl"/><path d="M66 8V62" class="ln"/><circle cx="66" cy="64" r="4" fill="#c8371f"/>',
 spirit:'<path d="M36 76H84L90 100H30z" class="liq"/><path d="M46 56H74L90 100H30zM60 52V88" class="ln"/><rect x="50" y="46" width="20" height="10" class="rod"/><path d="M60 8c12 14 10 28 0 36c-10 -8 -12 -22 0 -36z" class="fl"/>',
 splint:'<path d="M14 96L86 38" stroke="#c39a62" stroke-width="7" stroke-linecap="round"/><path d="M88 36c14 -4 18 -16 12 -30c-12 6 -20 18 -12 30z" class="fl"/>',
 wire:'<path d="M12 98L52 66" stroke="#a9a08c" stroke-width="9" stroke-linecap="round"/><path d="M52 66L88 38" class="ln"/><circle cx="93" cy="34" r="6" class="ln"/>',
 tile:'<path d="M28 62H92L108 96H12z" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M52 14V28L38 72H82L68 28V14M49 14H71" class="ln"/><path d="M45 52H75L81 71H39z" fill="#f0a83a"/>',
 electrodes:'<path d="M24 52H96V96H24z" class="liq"/><path d="M22 34V98H98V34M42 24V8H52M78 24V8H68" class="ln"/><rect x="38" y="24" width="8" height="58" class="rod"/><rect x="74" y="24" width="8" height="58" class="rod"/><path d="M27 16H35M31 12V20M85 16H93" class="ln"/>'
};
