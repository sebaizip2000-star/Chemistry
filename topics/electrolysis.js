// Electrolysis, 1.55C to 1.60C. In text, ^{..} is superscript and _{..} is subscript.
{
const P='https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Chemistry/2017/Exam-materials/4ch1-';
const src={
 r2606:[P+'2c-pef-20260122.pdf','examiner report, November 2025'], r2506:[P+'2c-pef-20250821.pdf','examiner report, June 2025'],
 r2406:[P+'2c-pef-20240822.pdf','examiner report, June 2024'], r2406R:[P+'2cr-pef-20240822.pdf','examiner report, June 2024 (2CR)'],
 r2306:[P+'2c-pef-20230824.pdf','examiner report, June 2023'], m2306:[P+'2c-rms-20230824.pdf','mark scheme, June 2023'],
 m2606:[P+'2c-rms-20260122.pdf','mark scheme, November 2025'], m2406:[P+'2c-rms-20240822.pdf','mark scheme, June 2024'],
 m2406R:[P+'2cr-rms-20240822.pdf','mark scheme, June 2024 (2CR)'], m2506:[P+'2c-rms-20250821.pdf','mark scheme, June 2025']};
const from=(...k)=>`<p class="src">Based on: ${k.map(i=>`<a href="${src[i][0]}">${src[i][1]}</a>`).join(', ')}</p>`;
const exam=(title,body)=>`<aside class="exam"><h4>${title}</h4>${body}</aside>`;

TOPICS.electrolysis={
 paper:'Paper 2 only',
 lead:'Using electricity to split an ionic compound into simpler substances.',
 sections:[
 {id:'big-idea',nav:'The big idea',spec:['1.57C'],html:`
  <h2>The big idea</h2>
  <p><b>Electrolysis</b> is breaking down an ionic compound by passing a direct current through it. The compound has to be <b>molten</b> or <b>dissolved in water</b>, so that its ions can move.</p>
  <p>Two rods called electrodes dip into the liquid. Positive ions are pulled to the negative electrode and negative ions are pulled to the positive electrode. When they arrive, they gain or lose electrons and turn into atoms or molecules. That is how the compound gets split up.</p>
  <dl class="terms">
   <div><dt>Electrolyte</dt><dd>The molten or dissolved ionic compound that conducts and is broken down.</dd></div>
   <div><dt>Cation</dt><dd>A <b>positive</b> ion. It goes to the <b>cathode</b>, the negative electrode.</dd></div>
   <div><dt>Anion</dt><dd>A <b>negative</b> ion. It goes to the <b>anode</b>, the positive electrode.</dd></div>
   <div><dt>Inert electrode</dt><dd>One that conducts but does not react, such as graphite or platinum.</dd></div>
  </dl>
  <p>To remember which is which, use <b>PANIC</b>: Positive Anode, Negative Is Cathode. If you are unsure in the exam, write “positive electrode” and “negative electrode”. They are always clear.</p>`},

 {id:'conducting',nav:'What conducts, and why',spec:['1.55C','1.56C'],html:`
  <h2>What conducts, and why</h2>
  <p>A substance conducts electricity only if it has <b>charged particles that are free to move</b>. For every conductivity question, ask two things: are there charged particles, and can they move?</p>
  <div class="trio">
   <figure><canvas data-cell="solid" data-mini></canvas><figcaption><b>Solid ionic: does not conduct.</b> It has ions, but they are held in fixed positions in the lattice. They only vibrate.</figcaption></figure>
   <figure><canvas data-cell="molten" data-mini></canvas><figcaption><b>Molten or dissolved ionic: conducts.</b> The lattice has broken up, so the ions are free to move to the electrodes.</figcaption></figure>
   <figure><canvas data-cell="water" data-mini></canvas><figcaption><b>Covalent: does not conduct.</b> The molecules can move, but they have no overall charge. There are no ions or delocalised electrons.</figcaption></figure>
  </div>
  <p>In the liquid, the current is carried by <b>ions</b>. Electrons only travel through the wires and electrodes. Mixing these up is one of the most common ways to lose marks in this topic.</p>
  ${exam('How to answer: “Explain why it conducts when molten but not when solid” (3 marks)',`
   <ol class="ms"><li>In the solid, the ions are in <b>fixed positions in a lattice</b></li><li>so they <b>cannot move</b>.</li><li>When molten, the ions are <b>free to move</b>, so they <b>carry a current</b>.</li></ol>
   <p><b>What loses marks:</b> saying that electrons move, leaving out the fixed positions, or saying the ions can move without adding that the substance then conducts.</p>
   <p>If you are asked to <b>compare</b> a covalent substance with an ionic one, name the type of each first (“water is covalent, magnesium chloride is ionic”). In June 2025, leaving that out limited many answers to one mark out of five.</p>
   ${from('m2406','r2406','m2506','r2506')}`)}`},

 {id:'cell',nav:'Inside the cell',spec:['1.58C'],html:`
  <h2>Inside the cell</h2>
  <p>Pick an electrolyte and watch both electrodes. Yellow dots are electrons. Follow one ion until it is discharged, then see what is left behind.</p>
  <div id="sim"></div>
  <p class="extra">The power supply pulls electrons away from the positive electrode and pushes them to the negative electrode. The same number of electrons is lost by negative ions as is gained by positive ions, so the current keeps flowing.</p>`},

 {id:'molten',nav:'Molten compounds',spec:['1.58C'],html:`
  <h2>Molten compounds: you get the two elements</h2>
  <p>A molten salt contains only two kinds of ion, so there is only one possible product at each electrode. The <b>metal</b> forms at the <b>negative</b> electrode and the <b>non-metal</b> forms at the <b>positive</b> electrode.</p>
  <h3>The example to know: molten lead(II) bromide</h3>
  <div class="scroll"><table class="stack"><thead><tr><th>Electrode</th><th>What happens</th><th>Half-equation</th><th>What you see</th></tr></thead><tbody>
   <tr><td>Negative (cathode)</td><td>Lead ions gain electrons: reduction</td><td class="eqn">Pb^{2+} + 2e^{−} → Pb</td><td>Silvery-grey molten lead, sinking to the bottom</td></tr>
   <tr><td>Positive (anode)</td><td>Bromide ions lose electrons: oxidation</td><td class="eqn">2Br^{−} → Br_{2} + 2e^{−}</td><td>Brown gas (vapour)</td></tr></tbody></table></div>
  <p class="extra">Do this in a fume cupboard, because bromine vapour is toxic.</p><p>The electrodes are graphite because it conducts, has a very high melting point and is inert.</p>
  ${exam('Wording that matters',`<ul><li>At this temperature bromine is a <b>brown gas</b> or <b>brown vapour</b>. “Brown liquid” and “orange” did not score.</li><li>If asked for the electrode material, write <b>graphite</b>, not just “carbon”. Then give the reason: it conducts, has a high melting point or is inert. Copper is wrong because it can react at the anode.</li></ul>${from('m2406','r2406')}`)}`},

 {id:'solutions',nav:'Solutions',spec:['1.58C'],html:`
  <h2>Solutions: water joins in</h2>
  <p>A few water molecules split into ions: H_{2}O ⇌ H^{+} + OH^{−}. So a solution of a salt contains <b>four</b> kinds of ion, two from the salt and two from water. Both positive ions are attracted to the negative electrode, but only one kind is <b>discharged</b>, which means turned into atoms or molecules. The same happens with the negative ions at the positive electrode. These rules tell you which ion is discharged.</p>
  <div class="rules">
   <div class="neg"><h3>At the negative electrode</h3><p class="q">Is the metal more reactive than hydrogen?</p><p><b>Yes</b> (potassium, sodium, calcium, magnesium, aluminium, zinc, iron): you get <b>hydrogen</b>.</p><p><b>No</b> (copper, silver): you get the <b>metal</b>.</p></div>
   <div class="pos"><h3>At the positive electrode</h3><p class="q">Is there a chloride, bromide or iodide ion?</p><p><b>Yes:</b> you get the <b>halogen</b>.</p><p><b>No</b> (sulfate or nitrate): you get <b>oxygen</b>, and water is formed too.</p></div>
  </div>
  <p class="note extra">This is the exam rule. In real life a very dilute chloride solution gives some oxygen as well, and some metals such as zinc can be deposited. Follow the rule unless the question gives you other information.</p>

  <h3>Sodium chloride solution</h3>
  <p>Ions present: Na^{+}, Cl^{−}, H^{+}, OH^{−}.</p>
  <ul><li><b>Negative electrode:</b> hydrogen, because hydrogen is less reactive than sodium. <span class="eqn">2H^{+} + 2e^{−} → H_{2}</span></li>
  <li><b>Positive electrode:</b> chlorine. <span class="eqn">2Cl^{−} → Cl_{2} + 2e^{−}</span></li>
  <li><b>Left behind:</b> Na^{+} and OH^{−}, which is sodium hydroxide solution. The solution becomes <b>alkaline</b>, so universal indicator turns blue or purple.</li></ul>

  <h3>Dilute sulfuric acid</h3>
  <p>Ions present: H^{+}, SO_{4}^{2−}, OH^{−}.</p>
  <ul><li><b>Negative electrode:</b> hydrogen. <span class="eqn">2H^{+} + 2e^{−} → H_{2}</span></li>
  <li><b>Positive electrode:</b> oxygen. <span class="eqn">4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}</span></li></ul>
  <p>The volume of hydrogen is <b>twice</b> the volume of oxygen. Making one O_{2} releases four electrons, and four electrons make two H_{2}.</p><p class="extra">Overall, water is being split up.</p>

  <h3>Copper(II) sulfate solution</h3>
  <p>Ions present: Cu^{2+}, SO_{4}^{2−}, H^{+}, OH^{−}.</p>
  <ul><li><b>Negative electrode:</b> copper, because copper is less reactive than hydrogen. <span class="eqn">Cu^{2+} + 2e^{−} → Cu</span></li>
  <li><b>Positive electrode:</b> oxygen. <span class="eqn">4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}</span></li>
  <li><b>What you see:</b> a pink-brown solid coats the negative electrode, bubbles form at the positive electrode, and the blue colour fades as Cu^{2+} ions are removed.</li>
  <li><b>Left behind:</b> H^{+} and SO_{4}^{2−}, which is sulfuric acid. The solution becomes acidic.</li></ul>
  ${exam('How to answer three regulars',`
   <h5>“Explain how copper forms at the negative electrode” (3 marks)</h5>
   <ol class="ms"><li>Copper ions are <b>positive</b></li><li>so they are <b>attracted to the negative electrode</b>,</li><li>where they <b>gain electrons</b> and become <b>copper atoms</b>.</li></ol>
   <h5>“Why is hydrogen formed and not sodium?” (1 mark)</h5>
   <p>Write “<b>hydrogen is less reactive than sodium</b>”. Do not write “because H^{+} is attracted to the negative electrode”: Na^{+} is attracted too.</p>
   <h5>“What colour is the indicator, and why?” (2 marks)</h5>
   <p>Give the colour, then name the ion. In sodium chloride solution H^{+} is used up, so OH^{−} is left and the indicator goes <b>blue or purple</b>. In a sulfate solution, OH^{−} is used up at the positive electrode, so H^{+} is left and the indicator goes <b>red</b> there. Writing only “it is acidic” was too vague.</p>
   ${from('m2306','r2306','m2406R','r2406R','m2606','r2606')}`)}`},

 {id:'half-equations',nav:'Half-equations',spec:['1.59C'],html:`
  <h2>Half-equations, step by step</h2>
  <p>A half-equation shows what happens at one electrode. It must balance twice: the <b>atoms</b> and the <b>charge</b>. Work through each one below, predicting the next step before you press the button.</p>
  <div id="builder"></div>
  <h3>Oxidation or reduction?</h3>
  <p>Use <b>OIL RIG</b>: Oxidation Is Loss of electrons, Reduction Is Gain of electrons.</p>
  <ul><li>At the <b>negative</b> electrode, positive ions <b>gain</b> electrons. This is always <b>reduction</b>, and electrons go on the <b>left</b>.</li><li>At the <b>positive</b> electrode, negative ions <b>lose</b> electrons. This is always <b>oxidation</b>, and electrons go on the <b>right</b>.</li></ul>
  ${exam('The mark most people drop: name the ion',`<p>“Explain why this is oxidation” is one mark for “<b>bromide ions lose electrons</b>”. “Bromine loses electrons” scores nothing, because bromine is the product. In the same way write “zinc <b>ions</b> gain electrons”, not “zinc gains electrons”. “Electrons are lost” is the shortest safe answer.</p>${from('m2406','r2406','m2506','m2606')}`)}
  ${exam('Oxygen can be written two ways',`<p class="eqn block">4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}</p><p class="eqn block">2H_{2}O → O_{2} + 4H^{+} + 4e^{−}</p><p>Both are correct chemistry, but mark schemes have wanted different ones. June 2023 gave full marks only for the <b>water</b> version. November 2025 wanted the <b>hydroxide</b> version. Learn both, and use the one that starts with the particle named in the question. If no particle is named, use the hydroxide one.</p>${from('m2306','m2606')}`)}`},

 {id:'practical',nav:'The practical',spec:['1.60C'],html:`
  <h2>Required practical: electrolysis of aqueous solutions</h2>
  <p><b>Aim:</b> pass a current through different solutions, then collect and identify what forms at each electrode.</p>
  <figure class="wide"><svg viewBox="0 0 720 400" role="img" aria-label="Electrolysis cell with graphite electrodes entering from below, a test tube full of solution over each electrode, and a low-voltage d.c. supply">
   <path d="M210 118V300a16 16 0 0 0 16 16H494a16 16 0 0 0 16-16V118" class="liq"/><path d="M210 92V300a16 16 0 0 0 16 16H494a16 16 0 0 0 16-16V92" class="ln"/>
   <g><path d="M274 238V66a18 18 0 0 1 36 0V238" class="tube"/><path d="M276 100V66a16 16 0 0 1 32 0V100z" class="gas"/><path d="M410 238V66a18 18 0 0 1 36 0V238" class="tube"/><path d="M412 134V66a16 16 0 0 1 32 0V134z" class="gas"/></g>
   <rect x="285" y="190" width="14" height="142" class="rod"/><rect x="421" y="190" width="14" height="142" class="rod"/>
   <path d="M292 332V372H344M428 332V372H376" class="ln"/><rect x="344" y="352" width="32" height="40" rx="4" class="psu"/>
   <g class="bub"><circle cx="283" cy="176" r="4"/><circle cx="299" cy="150" r="5"/><circle cx="288" cy="122" r="4"/><circle cx="420" cy="180" r="5"/><circle cx="436" cy="164" r="4"/><circle cx="426" cy="148" r="4"/></g>
   <g class="lead"><path d="M190 66H290"/><path d="M530 66H430"/><path d="M190 214H292"/><path d="M530 150H500"/><path d="M530 372H380"/></g>
   <g class="lab" text-anchor="end"><text x="184" y="60">Oxygen or a</text><text x="184" y="79">halogen</text><text x="184" y="209">Graphite electrode</text><text x="184" y="228">(positive)</text></g>
   <g class="lab"><text x="536" y="60">Hydrogen, if the metal</text><text x="536" y="79">is more reactive</text><text x="536" y="145">Solution being</text><text x="536" y="164">tested</text><text x="536" y="367">Low-voltage</text><text x="536" y="386">d.c. supply</text></g>
   <text x="318" y="350" class="sign">+</text><text x="396" y="350" class="sign">−</text></svg>
   <figcaption>Each test tube starts full of the solution, upside down over its electrode, so the gas collects at the top. Here the volumes are 1&nbsp;:&nbsp;2, as with dilute sulfuric acid.</figcaption></figure>
  <h3>Method</h3>
  <ol><li>Pour the solution into the cell so that both graphite electrodes are covered.</li><li>Fill two small test tubes with the same solution and place one upside down over each electrode.</li><li>Connect the electrodes to a low-voltage <b>d.c.</b> supply and switch on.</li><li>Record what you see at each electrode: bubbles, a coating, or a colour change.</li><li>Switch off when you have enough gas, and test it.</li><li>Rinse the cell and electrodes, or use clean ones, then repeat with the next solution.</li></ol>
  <h3>Testing the products</h3>
  <div class="scroll"><table class="stack"><thead><tr><th>Product</th><th>Test</th><th>Positive result</th></tr></thead><tbody>
   <tr><td>Hydrogen</td><td>Lit splint</td><td>Burns with a squeaky pop</td></tr><tr><td>Oxygen</td><td><b>Glowing</b> splint</td><td>Relights</td></tr><tr><td>Chlorine</td><td>Damp litmus paper</td><td>Bleached white (blue litmus turns red first)</td></tr><tr><td>Copper</td><td>Look at the electrode</td><td>Pink-brown <b>solid</b> coating</td></tr></tbody></table></div>
  <h3>Why it is done this way</h3>
  <ul><li><b>Why d.c.?</b> Each electrode has to keep the same charge, so the same product forms there all the time.</li><li><b>Why inert electrodes?</b> So the electrodes do not react with the solution or the products.</li><li class="extra"><b>Why might the oxygen volume be lower than expected?</b> Some oxygen dissolves in the water, and some can react with the graphite.</li><li><b>Safety:</b> chlorine is toxic, so work in a well-ventilated room and make only a little. Switch off as soon as you notice it. Hydrogen is flammable, so keep flames away until you test it. Wear eye protection, and do not let the electrodes touch, because that makes a short circuit.</li></ul>
  ${exam('Wording that matters',`<ul><li>For oxygen write “<b>relights a glowing splint</b>”. A “lit splint” is the hydrogen test, and candidates lost the mark for it.</li><li>For copper, a colour alone is not enough. Say it is a <b>solid</b>, <b>coating</b> or <b>deposit</b>. “Precipitate” was rejected.</li></ul>${from('m2306','r2306')}`)}`},

 {id:'summary',nav:'All four side by side',spec:['1.58C'],html:`
  <h2>All four side by side</h2>
  <div class="scroll"><table class="stack"><thead><tr><th>Electrolyte</th><th>Negative electrode</th><th>Positive electrode</th><th>Left behind</th></tr></thead><tbody>
   <tr><td><b>Molten lead(II) bromide</b></td><td>Lead</td><td>Bromine</td><td>Nothing new</td></tr>
   <tr><td><b>Sodium chloride solution</b></td><td>Hydrogen</td><td>Chlorine</td><td>Sodium hydroxide (alkaline)</td></tr>
   <tr><td><b>Dilute sulfuric acid</b></td><td>Hydrogen, 2 volumes</td><td>Oxygen, 1 volume</td><td>Sulfuric acid, more concentrated</td></tr>
   <tr><td><b>Copper(II) sulfate solution</b></td><td>Copper</td><td>Oxygen</td><td>Sulfuric acid (acidic)</td></tr></tbody></table></div>
  <p>For any other compound, ask first: <b>molten or solution?</b> Molten sodium chloride gives sodium, but sodium chloride solution gives hydrogen. In one exam, an answer about extracting sodium lost its mark because it added “in an aqueous solution”.</p>
  ${from('r2406R')}`}
 ],

 // Words in [[ ]] can be hidden for self-testing.
 recap:[
  ['Conducting',['1.55C','1.56C'],['To conduct you need [[charged particles]] that are [[free to move]].','Solid ionic: ions in [[fixed positions]] in a lattice, so they [[cannot move]].','Molten or dissolved: ions are [[free to move]] and carry the current.','Covalent: molecules with [[no overall charge]], so no ions or delocalised electrons.','In the liquid it is [[ions]] that move, never electrons.']],
  ['Key words',['1.57C'],['Cation = [[positive]] ion, goes to the [[negative]] electrode (cathode).','Anion = [[negative]] ion, goes to the [[positive]] electrode (anode).','PANIC: Positive [[Anode]], Negative Is [[Cathode]].','Inert electrodes: [[graphite]] or platinum. Conducts, high melting point, does not react.']],
  ['Predicting products',['1.58C'],['Molten: [[metal]] at negative, [[non-metal]] at positive.','Solution, negative: metal above hydrogen gives [[hydrogen]]; copper or silver gives the [[metal]].','Solution, positive: halide gives the [[halogen]]; sulfate or nitrate gives [[oxygen]].']],
  ['The four examples',['1.58C'],['Molten PbBr_{2}: [[lead]] and [[bromine (brown gas)]].','NaCl(aq): [[hydrogen]] and [[chlorine]]. Leaves [[sodium hydroxide]], so indicator goes [[blue or purple]].','Dilute H_{2}SO_{4}: [[hydrogen]] and [[oxygen]], volumes [[2 : 1]].','CuSO_{4}(aq): [[copper (pink-brown solid)]] and [[oxygen]]. Blue colour [[fades]].']],
  ['Half-equations',['1.59C'],['OIL RIG: oxidation is [[loss]] of electrons, reduction is [[gain]].','Negative electrode: [[reduction]], electrons on the [[left]].','Positive electrode: [[oxidation]], electrons on the [[right]].','Lead: [[Pb^{2+} + 2e^{−} → Pb]]','Copper: [[Cu^{2+} + 2e^{−} → Cu]]','Hydrogen: [[2H^{+} + 2e^{−} → H_{2}]]','Chlorine: [[2Cl^{−} → Cl_{2} + 2e^{−}]]','Bromine: [[2Br^{−} → Br_{2} + 2e^{−}]]','Oxygen: [[4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}]]','Oxygen from water: [[2H_{2}O → O_{2} + 4H^{+} + 4e^{−}]]']],
  ['Practical',['1.60C'],['[[Low-voltage d.c.]] supply, graphite electrodes, upturned tubes full of solution.','Hydrogen: [[lit]] splint, [[squeaky pop]].','Oxygen: [[glowing]] splint [[relights]].','Chlorine: [[bleaches]] damp litmus paper.','Safety: chlorine is [[toxic]], so ventilate and switch off early.']],
  ['Phrases that get the marks',['1.56C','1.59C'],['“[[Bromide ions]] lose electrons”, not “bromine loses electrons”.','“Hydrogen is [[less reactive]] than sodium”, not “H^{+} is attracted”.','“Attracted to the negative electrode, [[gain electrons]], become [[atoms]].”','Conductivity comparison: say [[ionic]] or [[covalent]] first.']]
 ],

 // [question, [right answer, wrong, wrong, wrong], why, spec point]
 quiz:[
  ['Why does solid sodium chloride not conduct electricity?',['Its ions are in fixed positions and cannot move','It has no charged particles','Its electrons are held in fixed positions','Its molecules have no charge'],'It does contain ions, but the lattice holds them in place. Never explain an ionic compound with electrons or molecules.','1.56C'],
  ['What carries the current through molten lead(II) bromide?',['Ions','Delocalised electrons','Lead atoms','Molecules of lead(II) bromide'],'Ions carry the current in the liquid. Electrons only move in the wires and electrodes.','1.56C'],
  ['Why does pure ethanol not conduct?',['It has no ions or delocalised electrons','Its ions cannot move','Its molecules cannot move','Its covalent bonds are weak'],'Ethanol is covalent. Its molecules move freely in the liquid, but they carry no overall charge.','1.55C'],
  ['What is an anion?',['A negative ion','A positive ion','The positive electrode','The negative electrode'],'Anions are negative, so they are attracted to the anode, which is positive.','1.57C'],
  ['Molten zinc chloride is electrolysed. What forms at the negative electrode?',['Zinc','Hydrogen','Chlorine','Oxygen'],'It is molten, so there is no water and no hydrogen. Zn²⁺ is the only positive ion.','1.58C'],
  ['What do you see at the positive electrode with molten lead(II) bromide?',['A brown gas','A brown liquid','A silvery solid','A pale green gas'],'The mixture is far hotter than bromine’s boiling point, so bromine forms as a gas.','1.58C'],
  ['Potassium iodide solution is electrolysed. What forms at the negative electrode?',['Hydrogen','Potassium','Iodine','Oxygen'],'Potassium is more reactive than hydrogen, so hydrogen is formed.','1.58C'],
  ['Which solution gives oxygen at the positive electrode?',['Sodium sulfate','Sodium chloride','Potassium bromide','Copper(II) chloride'],'With no halide ion present, hydroxide ions are discharged and form oxygen.','1.58C'],
  ['Silver nitrate solution is electrolysed with inert electrodes. What are the products?',['Silver and oxygen','Hydrogen and oxygen','Silver and nitrogen','Hydrogen and nitrogen dioxide'],'Silver is below hydrogen, so the metal forms. Nitrate is not a halide, so oxygen forms.','1.58C'],
  ['Universal indicator is added to sodium chloride solution after electrolysis. What colour is it?',['Blue or purple, because OH⁻ ions are left','Red, because H⁺ ions are left','Green, because the solution is neutral','Blue or purple, because Na⁺ ions are left'],'H⁺ is discharged as hydrogen, leaving Na⁺ and OH⁻. It is the hydroxide ions that make it alkaline.','1.58C'],
  ['Dilute sulfuric acid gives 30 cm³ of hydrogen. What volume of oxygen would you expect?',['15 cm³','30 cm³','60 cm³','7.5 cm³'],'The volumes are 2 : 1, hydrogen to oxygen.','1.58C'],
  ['Which half-equation is correct for chlorine forming?',['2Cl⁻ → Cl₂ + 2e⁻','Cl₂ + 2e⁻ → 2Cl⁻','2Cl⁻ + 2e⁻ → Cl₂','Cl⁻ → Cl + e⁻'],'Chlorine is Cl₂, and electrons are lost, so they go on the right.','1.59C'],
  ['What number goes in front of e⁻?  4OH⁻ → O₂ + 2H₂O + __e⁻',['4','2','1','8'],'The left has a charge of 4−, so the right needs 4 electrons.','1.59C'],
  ['Why is the reaction at the anode in molten lead(II) bromide oxidation?',['Bromide ions lose electrons','Bromine loses electrons','Bromide ions gain electrons','Oxygen is added to bromine'],'Name the ion. Bromine is the product, and it does not lose electrons.','1.59C'],
  ['How do you test the gas from the positive electrode in copper(II) sulfate solution?',['A glowing splint relights','A lit splint gives a squeaky pop','Damp litmus paper is bleached','Limewater turns cloudy'],'The gas is oxygen. A lit splint is the test for hydrogen.','1.60C'],
  ['Why is a d.c. supply used, not a.c.?',['So each electrode keeps the same charge','So the solution heats up faster','So electrons flow through the solution','So the electrodes do not dissolve'],'With a.c. the electrodes would keep swapping charge, and so would the products.','1.60C']
 ],

 // Each part: [question, model answer, [marking points], tip]
 exam:[
  {title:'Potassium iodide',spec:'1.56C',parts:[
   ['Solid potassium iodide does not conduct electricity. Molten potassium iodide does. Explain this difference.','In solid potassium iodide the ions are held in fixed positions in a lattice, so they cannot move. When it is molten the ions are free to move, so they carry a current.',['In the solid, ions are in fixed positions / in a lattice','so the ions cannot move','When molten, ions are free to move and so carry a current'],'Any mention of electrons moving loses the last mark.']]},
  {title:'Molten zinc chloride',spec:'1.58C, 1.59C',intro:'Zinc chloride is heated until it melts, then electrolysed.',parts:[
   ['Suggest a suitable material for the electrodes. Give a reason for your choice.','Graphite, because it conducts electricity and has a high melting point.',['Graphite (or platinum)','It conducts electricity / has a high melting point / is inert'],'Write “graphite”, not just “carbon”.'],
   ['Write the half-equation for the reaction at the negative electrode.','Zn^{2+} + 2e^{−} → Zn',['Zn^{2+} + 2e^{−} → Zn'],''],
   ['State what is seen at the positive electrode.','Bubbles of a pale green gas.',['Pale green (or green) gas / bubbles of green gas'],'“Observation” needs a colour and a state, not just the name chlorine.'],
   ['Write the half-equation for the reaction at the positive electrode.','2Cl^{−} → Cl_{2} + 2e^{−}',['2Cl^{−} → Cl_{2} + 2e^{−}'],''],
   ['Explain why the reaction at the positive electrode is oxidation.','Chloride ions lose electrons.',['Chloride ions lose electrons / electrons are lost'],'“Chlorine loses electrons” does not score.']]},
  {title:'Copper(II) sulfate solution',spec:'1.58C, 1.59C, 1.60C',intro:'A student electrolyses copper(II) sulfate solution using graphite electrodes.',parts:[
   ['Explain how copper forms at the negative electrode.','Copper ions are positive, so they are attracted to the negative electrode. There they gain electrons and become copper atoms.',['Copper ions are positive / Cu^{2+}','They are attracted to the negative electrode','They gain electrons and become copper atoms'],'Leave out hydrogen ions and reactivity. The question asks how, not why copper forms rather than hydrogen.'],
   ['State what is seen on the negative electrode.','A pink-brown solid coating.',['Pink-brown / brown / orange-brown solid, coating or deposit'],'You need the colour and the fact that it is a solid.'],
   ['Give a test to show that the gas formed at the positive electrode is oxygen.','It relights a glowing splint.',['Glowing splint relights'],''],
   ['The oxygen forms from hydroxide ions. Water is also formed. Write the half-equation.','4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}',['O_{2} and electrons on the right-hand side','Fully correct: 4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}'],'Check the charge: 4− on the left, 4− on the right.'],
   ['The blue colour of the solution fades. Explain why.','Copper(II) ions, which make the solution blue, are removed as they turn into copper.',['The concentration of copper(II) ions decreases / copper(II) ions are removed from the solution'],'']]},
  {title:'Potassium bromide solution',spec:'1.58C, 1.59C',intro:'A concentrated solution of potassium bromide is electrolysed using inert electrodes.',parts:[
   ['Give the formulae of all the ions in the solution.','K^{+}, Br^{−}, H^{+} and OH^{−}',['Any two correct','All four correct'],'Do not forget the two ions from water.'],
   ['Explain why hydrogen forms at the negative electrode, and not potassium.','Hydrogen is less reactive than potassium.',['Hydrogen is less reactive than potassium / H^{+} ions gain electrons more easily than K^{+} ions'],''],
   ['The solution around the positive electrode turns orange. Name the substance that causes this colour.','Bromine',['Bromine'],'Here bromine dissolves in the water, so you see an orange solution, not a brown gas.'],
   ['Write the half-equation for the formation of this substance.','2Br^{−} → Br_{2} + 2e^{−}',['2Br^{−} → Br_{2} + 2e^{−}'],''],
   ['Universal indicator is added to the solution near the negative electrode. Give its colour, and explain your answer.','It turns purple. Hydrogen ions have been discharged, so hydroxide ions are left in excess.',['Blue or purple','OH^{−} ions are left / solution contains potassium hydroxide / solution is alkaline'],'']]},
  {title:'Volumes of gas',spec:'1.58C, 1.59C, with 1.35C',intro:'Dilute sulfuric acid is electrolysed. The gases are collected at room temperature and pressure (rtp), where one mole of gas has a volume of 24 000 cm³.',parts:[
   ['48 cm³ of hydrogen is collected. Give the volume of oxygen expected.','24 cm³',['24 cm³'],''],
   ['Explain, using half-equations, why the volumes of the two gases are different.','2H^{+} + 2e^{−} → H_{2} and 4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}. The same number of electrons passes at each electrode. Four electrons make two molecules of hydrogen but only one molecule of oxygen.',['H_{2} needs 2 electrons and O_{2} releases 4 electrons (shown by correct half-equations or in words)','The same number of electrons is transferred at each electrode, so twice as many H_{2} molecules form'],''],
   ['Calculate the mass of the 48 cm³ of hydrogen. [Mr of H_{2} = 2]','48 ÷ 24 000 = 0.0020 mol. Mass = 0.0020 × 2 = 0.0040 g',['Amount = 48 ÷ 24 000','= 0.0020 mol','Mass = 0.0020 × 2 = 0.0040 g'],'Always show working. You can still earn method marks if the final answer is wrong.'],
   ['The volume of oxygen collected is slightly less than expected. Suggest a reason.','Some of the oxygen dissolves in the water.',['Some oxygen dissolves in the solution / reacts with the graphite electrode'],'']]},
  {title:'Comparing three substances',spec:'1.55C, 1.56C',parts:[
   ['Pure ethanol and solid lithium chloride do not conduct electricity, but lithium chloride solution does. Explain these observations in terms of structure and bonding.','Ethanol is covalent and made of molecules. It has no ions or delocalised electrons, so it cannot conduct. Lithium chloride is ionic. In the solid the ions are in fixed positions in a lattice and cannot move. In solution the ions are free to move, so it conducts.',['Ethanol is covalent / made of molecules','Ethanol has no ions or delocalised electrons (no charged particles that can move)','Lithium chloride is ionic / contains ions','In the solid, the ions are in fixed positions and cannot move','In solution, the ions are free to move'],'Start each half by naming the bonding. Do not mention intermolecular forces in lithium chloride.']]},
  {title:'Planning: which salt is it?',spec:'1.60C',parts:[
   ['A colourless solution is either sodium chloride or sodium sulfate. Describe how you could use electrolysis to find out which it is.','Put the solution in a cell with graphite electrodes and connect a low-voltage d.c. supply. Collect the gas at the positive electrode in a test tube that starts full of the solution. Test it with damp litmus paper and with a glowing splint. If the paper is bleached, the gas is chlorine and the solution is sodium chloride. If the splint relights, the gas is oxygen and the solution is sodium sulfate. The gas at the negative electrode is hydrogen for both, so it does not help.',['Inert / graphite electrodes with a d.c. supply','Collect the gas from the positive electrode, with a suitable method','Test it with damp litmus (or indicator) paper and with a glowing splint','Paper bleached shows chlorine, so sodium chloride','Glowing splint relights shows oxygen, so sodium sulfate','Hydrogen forms at the negative electrode in both, so testing it does not help'],'In a planning question, link each result to a conclusion.']]}
 ]
};
}
