// The emergency course: a short route through the points most often lost in the examiner reports, in an order that builds up.
// Each stop: id (saved progress uses it, so keep it), name, why it goes wrong, need = what it relies on, lose = notes text,
// from = [topic id, [section ids]] to show from the full notes. Its quick check uses that topic's quiz questions on the same spec points.
const EMERGENCY=[
{id:'bonding',name:'Explaining melting points',why:'The same explanation comes up again and again, and one wrong force costs most of the marks.',
 need:`- Metals **lose** outer electrons to form positive ions. Non-metals **gain** them to form negative ions.
- In a covalent bond, atoms **share** a pair of electrons.
- Full version: [Ionic bonding](#ionic-learn), [Covalent bonding](#covalent-learn).`,
 lose:`- Build every answer in three steps: **structure**, **bonding**, **energy**.
- Simple molecules have low boiling points because of weak forces **between molecules**. Covalent bonds do **not** break.
- Ionic compounds conduct because **ions** move, not electrons.`,
 from:[['ionic',['bond','lattice','conduct']],['covalent',['simple','giant']]]},
{id:'moles',name:'Mole calculations',why:'Everything with numbers in it depends on this: titrations, energetics and gas volumes.',
 need:`- **M_{r}** is the total of the relative atomic masses. For H_2O: 2 × 1 + 16 = 18.
- The big numbers in a **balanced equation** give the ratio of moles.
- Full version: [Formulae, equations and calculations](#moles-learn).`,
 lose:`- Write the **moles step** down, even if you are unsure. It earns marks when the final answer is wrong.
- Use the **ratio in the equation** before you turn moles back into a mass.
- Change cm³ to dm³ by dividing by **1000**.`,
 from:[['moles',['moles','reacting','solutions','gases']]]},
{id:'redox',name:'Redox and rusting',why:'Candidates know the idea but name the wrong substance.',
 need:`- Reactivity order: potassium, sodium, lithium, calcium, magnesium, aluminium, zinc, iron, copper, silver, gold.
- A **more reactive** metal displaces a **less reactive** one from its compounds.
- Full version: [Reactivity series](#reactivity-learn).`,
 lose:`- When aluminium reacts with iron(III) oxide, it is the **iron(III) oxide** that is reduced. “Iron loses oxygen” is rejected.
- Only **iron and steel** rust. “Zinc rusts” is always wrong.
- For sacrificial protection, say zinc is **more reactive**, so it is **oxidised in place of** iron.
@src m1c24 r1cr23 r2c24 m1cr25`,
 from:[['reactivity',['redox','rusting','prevention']]]},
{id:'electrolysis',name:'Electrolysis',why:'Solutions contain four kinds of ion, so it is easy to choose the wrong product.',
 need:`- **OIL RIG:** oxidation is loss of electrons, reduction is gain.
- Positive ions go to the **negative** electrode. Negative ions go to the **positive** electrode.
- Full version: [Electrolysis](#electrolysis-learn).`,
 lose:`- In a **solution**, H^+ and OH^- from the water compete with the ions of the salt.
- In half-equations, balance the **atoms first**, then add **electrons** to balance the charge.
- Gas elements are diatomic: Cl_2, H_2 and O_2.`,
 from:[['electrolysis',['conducting','molten','solutions','half-equations']]]},
{id:'salts',name:'Titrations and making salts',why:'Long method questions, where each missing step is a missing mark.',
 need:`- Acid + base → salt + water. Acid + carbonate → salt + water + carbon dioxide.
- All **nitrates** and all **sodium, potassium and ammonium** compounds are soluble.
- Full version: [Acids, alkalis and titrations](#titrations-learn), [Acids, bases and salts](#salts-learn).`,
 lose:`- Use a **pipette** to measure the 25.0 cm³ and a **burette** for the solution you add. Average only the **concordant** results.
- To make a soluble salt, heat the solution until it is saturated, then **cool** it. **Do not heat it until it is dry.**
- To make an insoluble salt, mix the solutions, filter, **wash with distilled water** and dry. **Do not crystallise it.**
@src r2c23 r2cr24 m2c24 r2cr23 m1cr25`,
 from:[['titrations',['titration']],['salts',['soluble','insoluble']]]},
{id:'tests',name:'Chemical tests',why:'Pure memory, and a result with no method usually scores nothing.',
 need:`- Metal hydroxides are mostly **insoluble**, so adding sodium hydroxide gives a **precipitate**.
- Silver halides and barium sulfate are **insoluble** too.
- Full version: [Chemical tests](#tests-learn).`,
 lose:`- **Lit** splint for hydrogen, **glowing** splint for oxygen.
- Say “white **precipitate**”, not “goes cloudy”.
- Never use hydrochloric acid in the halide test, or sulfuric acid in the sulfate test.
@src r1c23 m1c23 m1c24 r1cr23`,
 from:[['tests',['gas','cations','anions','water']]]},
{id:'energetics',name:'Energetics',why:'A long calculation with two traps, and a bonds explanation that is often written backwards.',
 need:`- **Exothermic** gives out heat and the temperature rises. **Endothermic** takes it in.
- Moles = mass ÷ M_{r}.
- Full version: [Energetics](#energetics-learn).`,
 lose:`- In Q = mcΔT, **m is the mass of water or solution**, not the fuel.
- Divide by **1000** for kJ, and give ΔH a **sign**.
- **Breaking** bonds takes in energy. **Making** bonds gives it out. “Energy is needed to make bonds” scores zero.
@src r1c23 m1c24 r1cr24 r2cr24 r2cr25`,
 from:[['energetics',['calculate','molar','levels','bonds']]]},
{id:'rates',name:'Rates of reaction',why:'Most people know what happens. Marks go on how it is explained.',
 need:`- Particles react only if they **collide** with at least the **activation energy**.
- Full version: [Rates of reaction](#rates-learn).`,
 lose:`- Say “more **frequent** collisions”, not just “more collisions”.
- Only **temperature** gives particles more energy.
- For a catalyst, give both halves: **alternative pathway** and **lower activation energy**.
@src m1c24 r1c23 r2c25 r1cr24`,
 from:[['rates',['factors','catalysts','profiles','measuring']]]},
{id:'equilibria',name:'Equilibria',why:'Rate, yield and position get mixed up.',
 need:`- **Exothermic** in one direction means **endothermic** in the other.
- A catalyst changes the **rate** of a reaction, not the amount of product it can make.
- Full version: [Reversible reactions and equilibria](#equilibria-learn).`,
 lose:`- At equilibrium the **rates** are equal. The concentrations are **constant**, not equal.
- For temperature, say **which direction is exothermic**.
- For pressure, compare the **moles of gas** on each side.
@src r2cr23 r2c23 r2cr24 r2c25`,
 from:[['equilibria',['dynamic','catalyst','conditions']]]},
{id:'organic',name:'Organic basics and alkenes',why:'Esters and polymers make no sense without the naming and the C=C bond.',
 need:`- Carbon always makes **four** bonds, oxygen two and hydrogen one.
- **Hydrocarbons** contain hydrogen and carbon **only**.
- Full version: [Introduction to organic](#organic-intro-learn), [Alkenes](#alkenes-learn).`,
 lose:`- Homologous series: **similar** chemical properties, not “the same”.
- Isomers: same **molecular** formula, different structures.
- Bromine water goes from orange to **colourless**, not “clear”.
@src m1c23 r2c24 m1c24 r1c23 r2cr23`,
 from:[['organic-intro',['series','isomers','naming']],['alkenes',['bromine','test']]]},
{id:'esters',name:'Alcohols, acids and esters',why:'Three families that turn into each other, with conditions and names to keep straight.',
 need:`- The start of a name counts the carbons: **meth** 1, **eth** 2, **prop** 3, **but** 4.
- Alcohols end in **-ol** and contain –OH. Carboxylic acids end in **-oic acid** and contain –COOH.
- Full version: [Alcohols](#alcohols-learn), [Carboxylic acids](#carboxylic-acids-learn), [Esters](#esters-learn).`,
 lose:`- An ester's **first** word comes from the **alcohol**, and its second from the acid.
- Fermentation is done without air so that ethanol is not **oxidised to ethanoic acid**. If it gets too hot, the enzymes are **denatured**.
- Show the **O–H bond** in displayed formulae.
@src r2c23 r2cr23 r2cr25 r2c24`,
 from:[['alcohols',['oxidise','make','ferment']],['carboxylic-acids',['reactions']],['esters',['ethyl','name','practical']]]},
{id:'polymers',name:'Polymers',why:'Drawing questions, where one missing bond loses the mark.',
 need:`- Alkenes have a **C=C** bond that can open up and join to other molecules.
- An acid and an alcohol join by losing **water** and forming **–COO–**.
- Full version: [Synthetic polymers](#polymers-learn).`,
 lose:`- **No double bond** in the repeat unit of an addition polymer.
- Draw the **extension bonds** through the brackets.
- Condensation polymerisation also makes a **small molecule**, such as water.
@src r1c25 r1cr23 m1c23 r2c25n`,
 from:[['polymers',['repeat','disposal','condensation']]]}
];
