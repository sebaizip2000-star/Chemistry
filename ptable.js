// The periodic table window, opened from the button that is always in the top right corner.
// Relative atomic masses are the ones printed on the periodic table that Pearson gives in the exam.
{
// symbol, name, relative atomic mass. The position in the list is the atomic number. A null skips the elements the exam table leaves out.
const E=`H hydrogen 1|He helium 4|Li lithium 7|Be beryllium 9|B boron 11|C carbon 12|N nitrogen 14|O oxygen 16|F fluorine 19|Ne neon 20|Na sodium 23|Mg magnesium 24|Al aluminium 27|Si silicon 28|P phosphorus 31|S sulfur 32|Cl chlorine 35.5|Ar argon 40|K potassium 39|Ca calcium 40|Sc scandium 45|Ti titanium 48|V vanadium 51|Cr chromium 52|Mn manganese 55|Fe iron 56|Co cobalt 59|Ni nickel 59|Cu copper 63.5|Zn zinc 65|Ga gallium 70|Ge germanium 73|As arsenic 75|Se selenium 79|Br bromine 80|Kr krypton 84|Rb rubidium 85|Sr strontium 88|Y yttrium 89|Zr zirconium 91|Nb niobium 93|Mo molybdenum 96|Tc technetium [98]|Ru ruthenium 101|Rh rhodium 103|Pd palladium 106|Ag silver 108|Cd cadmium 112|In indium 115|Sn tin 119|Sb antimony 122|Te tellurium 128|I iodine 127|Xe xenon 131|Cs caesium 133|Ba barium 137|La lanthanum 139`
 .split('|').map((x,i)=>[i+1,...x.split(' ')]);
`Hf hafnium 178|Ta tantalum 181|W tungsten 184|Re rhenium 186|Os osmium 190|Ir iridium 192|Pt platinum 195|Au gold 197|Hg mercury 201|Tl thallium 204|Pb lead 207|Bi bismuth 209|Po polonium [209]|At astatine [210]|Rn radon [222]|Fr francium [223]|Ra radium [226]|Ac actinium [227]`.split('|').forEach((x,i)=>E.push([72+i,...x.split(' ')]));
`Rf rutherfordium [261]|Db dubnium [262]|Sg seaborgium [266]|Bh bohrium [264]|Hs hassium [277]|Mt meitnerium [268]|Ds darmstadtium [271]|Rg roentgenium [272]`.split('|').forEach((x,i)=>E.push([104+i,...x.split(' ')]));
// Where each element goes: period (row) and column 1 to 18. Hydrogen stands on its own, as in the exam.
const NOBLE=[0,2,10,18,36,54,86];
const place=z=>{ if(z===1) return [1,8]; const p=NOBLE.findIndex((n,i)=>z>n&&z<=(NOBLE[i+1]??118))+1, first=NOBLE[p-1]+1, last=NOBLE[p]??118; let c=z-first+1; if(p<=3&&c>2||p===1) c=18-(last-z); if(p>=6&&c>3) c-=14; return [p,c]; };
const group=c=>c<3?c:c>12?(c===18?0:c-10):null;
const NONMETAL=new Set('H He B C N O F Ne Si P S Cl Ar As Se Br Kr Te I Xe At Rn'.split(' '));
const shells=n=>{ if(n>20) return ''; const r=[]; for(const m of [2,8,8,2]){ if(!n) break; const k=Math.min(m,n); r.push(k); n-=k; } return r.join(','); };
const MINUS='−', sup=(q)=>`<sup>${Math.abs(q)>1?Math.abs(q):''}${q>0?'+':MINUS}</sup>`, said=q=>`${Math.abs(q)}${q>0?'+':MINUS}`;
const cap=t=>t[0].toUpperCase()+t.slice(1);
// Charges the course uses. Groups 1 and 2 follow the group number.
const ION={H:[1],Al:[3],N:[-3],P:[-3],O:[-2],S:[-2],F:[-1],Cl:[-1],Br:[-1],I:[-1],At:[-1],Ag:[1],Cu:[2],Zn:[2],Pb:[2],Fe:[2,3]};
const IDE={N:'nitride',P:'phosphide',O:'oxide',S:'sulfide',F:'fluoride',Cl:'chloride',Br:'bromide',I:'iodide',At:'astatide'};
const L=E.map(([z,s,n,m])=>{ const [p,c]=place(z), g=z===1?null:group(c), q=ION[s]||(g===1||g===2?[g]:[]); return {z,s,n,m,p,c,g,q}; });
const POLY=[['hydroxide','OH',-1,17,'1 oxygen and 1 hydrogen'],['nitrate','NO<sub>3</sub>',-1,62,'1 nitrogen and 3 oxygen'],['carbonate','CO<sub>3</sub>',-2,60,'1 carbon and 3 oxygen'],['sulfate','SO<sub>4</sub>',-2,96,'1 sulfur and 4 oxygen'],['ammonium','NH<sub>4</sub>',1,18,'1 nitrogen and 4 hydrogen']];

const row=(k,v)=>`<div><dt>${k}</dt><dd>${v}</dd></div>`;
const ionName=(x,q)=>q<0?`${IDE[x.s]} ion`:x.q.length>1||['Cu','Pb'].includes(x.s)?`${x.n}(${['','I','II','III'][q]}) ion`:`${x.n} ion`;
const about=x=>{
 const where=x.g===null?(x.z===1?'None (stands alone)':'None (middle block)'):x.g, cfg=shells(x.z);
 const ions=x.q.length?x.q.map(q=>`<div class="pt-ion"><b>${x.s}${sup(q)}</b><span>${cap(ionName(x,q))}: ${x.z} proton${x.z>1?'s':''}, ${x.z-q||'no'} electrons${shells(x.z-q)?` (${shells(x.z-q)})`:''}</span></div>`).join('')
  :`<p>${x.g===0?'Does not form ions. Its outer shell is already full.':['C','Si','B'].includes(x.s)?'Shares electrons in covalent bonds, so it does not usually form a simple ion.':'You do not need to know an ion of this element.'}</p>`;
 return `<div class="pt-top"><b>${x.s}</b><h3>${cap(x.n)}<small>${NONMETAL.has(x.s)?'Non-metal':'Metal'}</small></h3></div><dl>${row('Group',where)}${row('Period',x.p)}${row('Relative atomic mass',x.m)}${row('Atomic number',x.z)}${row('In an atom',`${x.z} proton${x.z>1?'s':''} and ${x.z} electron${x.z>1?'s':''}`)}${cfg?row('Electrons in shells',cfg):''}</dl><h4>${x.q.length>1?'Ions':'Ion'}</h4>${ions}<p class="pt-note">Neutrons = mass number − ${x.z}. Use the mass number given in the question, because the mass here is an average of the isotopes.</p>`;
};
const aboutPoly=([n,f,q,m,made])=>`<div class="pt-top"><b>${f}${sup(q)}</b><h3>${cap(n)} ion<small>A group of atoms with one overall charge</small></h3></div><dl>${row('Charge',said(q))}${row('Made of',made)}${row('Relative formula mass',m)}</dl>`;

const d=document.createElement('dialog'); d.id='pt'; d.setAttribute('aria-labelledby','pt-h');
d.innerHTML=`<header><h2 id="pt-h">Periodic table</h2><input id="pt-q" type="search" placeholder="Find, e.g. Na or iron" aria-label="Find an element or ion" autocomplete="off" spellcheck="false"><button id="pt-x" aria-label="Close the periodic table" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
<div class="pt-in"><section class="pt-say" id="pt-say" aria-live="polite"></section><div class="pt-main"><div class="pt-scroll"><div class="pt-grid" id="pt-g">
${[1,2,3,4,5,6,7,0].map(g=>`<span class="pt-gl" data-g="${g}" style="grid-area:1/${(g===0?18:g<3?g:g+10)+1}">${g}</span>`).join('')}<span class="pt-gt">Group</span>
${[1,2,3,4,5,6,7].map(p=>`<span class="pt-pl" data-p="${p}" style="grid-area:${p+1}/1">${p}</span>`).join('')}
${L.map((x,i)=>`<button data-i="${i}" tabindex="-1" class="${NONMETAL.has(x.s)?'nm':'mt'}" style="grid-area:${x.p+1}/${x.c+1}" aria-label="${cap(x.n)}, ${x.s}, atomic number ${x.z}, relative atomic mass ${x.m}" title="${cap(x.n)}"><i>${x.m}</i><b>${x.s}</b><i>${x.z}</i></button>`).join('')}
</div></div><p class="pt-key"><span><i class="mt"></i>Metals</span><span><i class="nm"></i>Non-metals</span><span>In each box: relative atomic mass, symbol, atomic number</span></p>
<div class="pt-poly"><b>Ions made of several atoms</b>${POLY.map(([n,f,q],i)=>`<button data-y="${i}" title="${cap(n)}">${f}${sup(q)}</button>`).join('')}</div>
<p class="pt-note">Same masses as the table you get in the exam. Elements 58–71 and 90–103 are left out there too. The mass is in square brackets when the element has no stable isotope.</p></div></div>`;
const bar=document.createElement('div'); bar.id='ptbar'; bar.innerHTML='<div><button id="pt-open" aria-haspopup="dialog" aria-label="Periodic table" title="Periodic table"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4H6V20H2zM18 4H22V20H18zM6 12H18V20H6zM2 12H6M18 12H22M10 12V20M14 12V20M2 16H22M2 8H6M18 8H22"/></svg><span>Periodic table</span></button></div>';
document.body.append(bar,d);
const $=s=>d.querySelector(s), cells=[...d.querySelectorAll('#pt-g button')], polys=[...d.querySelectorAll('[data-y]')], open=bar.querySelector('button');
let from=null;
const mark=(b,html,x)=>{ [...cells,...polys].forEach(c=>c.setAttribute('aria-pressed',c===b)); d.querySelectorAll('.pt-gl').forEach(e=>e.classList.toggle('on',!!x&&x.g!==null&&+e.dataset.g===x.g)); d.querySelectorAll('.pt-pl').forEach(e=>e.classList.toggle('on',!!x&&+e.dataset.p===x.p)); $('#pt-say').innerHTML=html; $('#pt-say').scrollTop=0; };
const pick=(i,see)=>{ const b=cells[i]; cells.forEach(c=>c.tabIndex=c===b?0:-1); mark(b,about(L[i]),L[i]); const v=$('.pt-main'), r=b.getBoundingClientRect(), q=v.getBoundingClientRect(); if(r.bottom>q.bottom) v.scrollTop+=r.bottom-q.bottom+8; else if(r.top<q.top) v.scrollTop-=q.top-r.top+8; if(see){ const s=$('.pt-scroll'); if(s.scrollWidth>s.clientWidth) s.scrollTo({left:b.offsetLeft-s.clientWidth/2+b.offsetWidth/2}); } };
const hint=()=>{ mark(null,'<p class="pt-hint"><b>Choose an element</b>See its group, period, mass, electrons and the ion it forms.</p>'); cells[0].tabIndex=0; }; hint();
$('#pt-g').onclick=e=>{ const b=e.target.closest('button'); if(b) pick(+b.dataset.i); };
$('.pt-poly').onclick=e=>{ const b=e.target.closest('button'); if(b) mark(b,aboutPoly(POLY[b.dataset.y])); };
// Arrow keys move to the nearest element in that direction.
$('#pt-g').onkeydown=e=>{ const v={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e.key], b=e.target.closest('button'); if(!v||!b) return; e.preventDefault(); const a=L[b.dataset.i]; let best=null,score=1e9;
 L.forEach((x,i)=>{ const dp=x.p-a.p,dc=x.c-a.c,along=v[0]?dp*v[0]:dc*v[1],off=Math.abs(v[0]?dc:dp); if(along>0&&(v[0]||!off)){ const s=along+off*9; if(s<score){ score=s; best=i; } } }); if(best!==null){ pick(best,true); cells[best].focus({preventScroll:true}); } };
const find=t=>{ const raw=t.trim(), q=raw.toLowerCase().replace(/\((i|ii|iii)\)/g,'').replace(/ ions?$/,'').replace(/[\d⁰¹²³]*[+\-−⁺⁻]$/,'').trim(); if(!q) return;
 const poly=POLY.findIndex(([n,f])=>f.replace(/<.+?>/g,'').toLowerCase()===q||q.length>3&&n.startsWith(q));
 let i=L.findIndex(x=>x.s===raw); if(i<0) i=L.findIndex(x=>x.s.toLowerCase()===q||String(x.z)===q); if(i<0&&poly>=0) return mark(polys[poly],aboutPoly(POLY[poly]));
 if(i<0) i=L.findIndex(x=>x.n.startsWith(q)); if(i<0) i=L.findIndex(x=>(IDE[x.s]||'').startsWith(q));
 if(i>=0) pick(i,true); else mark(null,'<p class="pt-hint"><b>Nothing matches that</b>Try a symbol, a name or an atomic number.</p>'); };
$('#pt-q').oninput=e=>find(e.target.value);
// Opening and closing never moves the page underneath, and hands the keyboard back to whatever had it.
open.addEventListener('pointerdown',()=>{ from=document.activeElement; });
open.onclick=()=>{ const f=document.activeElement; if(f!==open) from=f; d.showModal(); if(matchMedia('(pointer:coarse)').matches) $('#pt-x').focus(); else { $('#pt-q').focus(); $('#pt-q').select(); } };
$('#pt-x').onclick=()=>d.close(); d.addEventListener('mousedown',e=>{ if(e.target===d) d.close(); });
d.addEventListener('close',()=>{ (from&&from!==document.body&&from.isConnected?from:open).focus({preventScroll:true}); from=null; });
addEventListener('hashchange',()=>{ if(d.open) d.close(); });
}
