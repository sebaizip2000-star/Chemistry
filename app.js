{
const app=document.getElementById('app'), $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const f=chem; // ^{..} superscript, _{..} subscript
const subs=SPEC.flatMap(s=>s.subs.map(x=>({...x,sec:s})));
const total=subs.reduce((a,s)=>a+s.pts.length,0), ready=subs.filter(s=>TOPICS[s.id]);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};

// ---- Saved progress lives in store.js
const {data,save,local}=Store, note=t=>$('#saved').textContent=t;
Store.start(['confidence','prefs',...subs.map(s=>s.id)],note,()=>{ if(!busy()) route(); });
const busy=()=>/-(test|learn)$/.test(location.hash)&&scrollY>200||document.activeElement?.matches('textarea,input');

// ---- Pages
let cells=[];
const status=s=>{ const d=data[s.id]||{}; if(d.quiz!=null) return `Quiz best: ${d.quiz}%`; if(d.recap||d.learn) return 'Read, not tested'; return 'Ready to start'; };
const tag=p=>[p[0].endsWith('C')?'Paper 2 only':'',p[2]?'Practical':''].filter(Boolean).join(' · ');

const flow=COURSE.flatMap(c=>c[2]).map(id=>subs.find(s=>s.id===id)), after=s=>flow.slice(flow.indexOf(s)+1).find(x=>TOPICS[x.id]);
const started=s=>{const d=data[s.id]||{};return d.quiz!=null||d.recap||d.learn;};
const tile=(x,no)=>{const on=TOPICS[x.id];return `<${on?`a href="#${x.id}-learn"`:'div'} class="tile" data-sec="${x.sec.n}"><span class="no">${no}</span><span class="sy">${x.sym}</span><span class="nm">${x.name}</span><span class="st">${on?status(x):'Not written yet'}</span></${on?'a':'div'}>`;};
const range=x=>x.pts[0][0].replace('C','')+'–'+x.pts.at(-1)[0].replace('C','');

function map(){
 const bySpec=data.prefs.order==='spec', list=bySpec?subs:flow, up=list.filter(s=>TOPICS[s.id]), go=up.find(s=>!started(s))||up.find(s=>data[s.id].quiz==null)||up[0], any=up.some(started);
 let n=0; const secs=bySpec?SPEC.map(s=>[`${s.n}. ${s.name}`,'',s.subs.map(x=>tile(subs.find(y=>y.id===x.id),range(x))),s.n]):COURSE.map(([name,why,ids],i)=>[`Stage ${i+1}: ${name}`,why,ids.map(id=>tile(subs.find(x=>x.id===id),++n))]);
 app.innerHTML=`<div class="band"><div><h1>Chemistry revision</h1><p>Learn it, recap it, then test yourself.${ready.length<subs.length?` ${ready.length} of ${subs.length} topics are ready.`:''}</p><p class="next"><a href="#${go.id}-learn">${any?'Next up':'Start with'}: ${go.name}</a></p>${ART.home}</div></div>
 <div class="wrap"><div class="mode order" id="order"><div class="pick" role="group" aria-label="Order of topics"><button data-o="" aria-pressed="${!bySpec}">Learning order</button><button data-o="spec" aria-pressed="${bySpec}">Spec order</button></div><p>${bySpec?'Grouped and numbered as in the specification.':'Arranged as a course, so each topic builds on the ones before it.'}</p></div>${bySpec?'':`<p class="key2">${SPEC.map(S=>`<span data-sec="${S.n}"><i></i>${S.name}</span>`).join('')}</p>`}${secs.map(([h,w,t,n])=>`<section class="sec"${n?` data-sec="${n}"`:''}><h2>${h}</h2>${w?`<p>${w}</p>`:''}<div class="tiles">${t.join('')}</div></section>`).join('')}</div>`;
 $('#order').onclick=e=>{const b=e.target.closest('button');if(!b)return;save('prefs',{order:b.dataset.o});map();$(`#order [data-o="${b.dataset.o}"]`).focus({preventScroll:true});};
}

// ---- The specification, with a red, amber or green rating for every point
const RAG=[[1,'Red','Not confident'],[2,'Amber','Nearly there'],[3,'Green','Confident']];
let cq='',cf='all';
const rag=n=>`<div class="rag" data-n="${n}" role="group" aria-label="How confident you are with ${n}">${RAG.map(([v,c,t])=>`<button data-v="${v}" aria-label="${c}: ${t.toLowerCase()}" title="${c}: ${t.toLowerCase()}" aria-pressed="${data.confidence[n]===v}"><i></i></button>`).join('')}</div>`;
const rate=e=>{const b=e.target.closest('.rag button');if(!b)return false;const n=b.parentNode.dataset.n,v=+b.dataset.v,now=data.confidence[n]===v?0:v;save('confidence',{[n]:now});$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.v===now));return true;};
const row=(s,p,link)=>{const T=TOPICS[s.id],at=link&&T&&T.sections.find(x=>x.spec.includes(p[0])&&x.id!=='summary'&&(p[0]!=='1.58C'||x.id==='cell')),t=tag(p),
 body=`<span class="n">${p[0]}</span><span class="tx">${p[1]}${t?` <small>${t}</small>`:''}</span>`;return `<div class="pt">${at?`<a class="go" href="#${s.id}-learn" data-to="${at.id}">${body}</a>`:`<div class="go">${body}</div>`}${rag(p[0])}</div>`;};
const tally=ps=>{const c=[0,0,0,0];ps.forEach(p=>c[data.confidence[p[0]]||0]++);return c;};
const meter=ps=>{const c=tally(ps);return `<span class="meter" role="img" aria-label="${c[3]} green, ${c[2]} amber, ${c[1]} red, ${c[0]} not rated">${[3,2,1].map(v=>`<i data-v="${v}" style="width:${c[v]/ps.length*100}%"></i>`).join('')}</span>`;};
const everyPt=subs.flatMap(s=>s.pts);
function checklist(){
 app.innerHTML=`<div class="band"><div><h1>Specification</h1><p>All ${total} points you can be examined on. Choose a point to open its notes. Use the circles to rate how confident you are.</p></div></div>
 <div class="wrap cl"><div id="sum"></div><div class="filters"><input id="find" type="search" placeholder="Search, e.g. catalyst or 3.11" aria-label="Search the specification"><div class="pick" id="cf">${[['all','All'],['1','Red'],['2','Amber'],['3','Green'],['0','Not rated'],['prac','Practicals'],['p2','Paper 2 only']].map(([v,t])=>`<button data-v="${v}" aria-pressed="${v===cf}">${t}</button>`).join('')}</div></div><p id="count" role="status"></p><div class="spec"><nav class="toc" aria-label="Sections">${SPEC.map(S=>`<button data-s="${S.n}" data-sec="${S.n}">${S.n}. ${S.name}</button>`).join('')}</nav><div id="list"></div></div></div>`;
 $('#find').value=cq; $('#find').oninput=e=>{cq=e.target.value;list();};
 $('#cf').onclick=e=>{const b=e.target.closest('button');if(!b)return;cf=b.dataset.v;$$('#cf button').forEach(x=>x.setAttribute('aria-pressed',x===b));list();};
 $('.spec .toc').onclick=e=>{const b=e.target.closest('button');if(b)$('#sec-'+b.dataset.s)?.scrollIntoView({behavior:calm?'auto':'smooth'});};
 $('#list').onclick=e=>{if(rate(e)){sum();$$('#list .group').forEach(g=>$('.meter',g).outerHTML=meter(subs.find(s=>s.id===g.dataset.id).pts));}};
 sum(); list();
}
const sum=()=>{const c=tally(everyPt);$('#sum').innerHTML=`${meter(everyPt)}<p class="key">${[3,2,1].map(v=>`<span><i class="dot" data-v="${v}"></i>${c[v]} ${RAG[v-1][2].toLowerCase()}</span>`).join('')}<span>${c[0]} not rated</span></p>`;};
function list(){
 const q=cq.trim().toLowerCase(), ok=(s,p)=>(!q||(p[0]+' '+p[1]+' '+s.name).toLowerCase().includes(q))&&(cf==='all'||cf==='prac'&&p[2]||cf==='p2'&&p[0].endsWith('C')||/^\d$/.test(cf)&&(data.confidence[p[0]]||0)===+cf);
 let n=0; const h=SPEC.map(S=>{const b=S.subs.map(s=>{const ps=s.pts.filter(p=>ok(s,p));n+=ps.length;return ps.length?`<section class="group" data-id="${s.id}" data-sec="${S.n}"><h3>${TOPICS[s.id]?`<a href="#${s.id}-learn">${s.name}</a>`:`${s.name} <small>Notes not written yet</small>`}${meter(s.pts)}</h3>${ps.map(p=>row(s,p,true)).join('')}</section>`:'';}).join('');return b?`<h2 id="sec-${S.n}" class="sech" data-sec="${S.n}">${S.n}. ${S.name}</h2>${b}`:'';}).join('');
 $('#list').innerHTML=h||'<p>No spec points match that.</p>'; $('#count').textContent=`${n} ${n===1?'point':'points'} shown`;
}

let jump='';
document.addEventListener('click',e=>{const a=e.target.closest('[data-to]');if(a)jump=a.dataset.to;});
function topic(s,tab){
 const T=TOPICS[s.id];
 app.innerHTML=`<div class="band topic"><div>${ART[s.sec.n]}<p class="crumb">${s.sec.n}. ${s.sec.name} · spec ${s.pts[0][0]} to ${s.pts.at(-1)[0]}${T.paper?' · '+T.paper:''}</p><h1>${s.name}</h1><p>${T.lead}</p><nav class="tabs" aria-label="${s.name}">${['learn','recap','test'].map(t=>`<a href="#${s.id}-${t}" ${t===tab?'aria-current="page"':''}>${t[0].toUpperCase()+t.slice(1)}</a>`).join('')}</nav></div></div><div class="wrap" id="tab"></div>`;
 ({learn,recap,test})[tab](s,T,$('#tab'));
}
const mark=(s,tab,el,text,next)=>{ const d=()=>data[s.id]?.[tab]; el.innerHTML=`<button id="mark-${tab}" aria-pressed="${!!d()}">${d()?'Marked as read':text}</button><a href="#${s.id}-${next}">Go to ${next[0].toUpperCase()+next.slice(1)}</a>`; $('button',el).onclick=()=>{save(s.id,{[tab]:!d()});mark(s,tab,el,text,next);}; };

function learn(s,T,el){
 el.innerHTML=`<div class="learn"><nav class="toc" aria-label="On this page">${T.sections.map(x=>`<button data-s="${x.id}">${x.nav}</button>`).join('')}</nav><div class="body"><div class="mode" id="mode"><div class="pick" role="group" aria-label="How much to show"><button data-e="">Full notes</button><button data-e="1">Essentials only</button></div><p id="modesay"></p></div>${T.sections.map(x=>`<section id="s-${x.id}"><p class="pts">Spec ${x.spec.join(', ')}</p>${f(x.html)}</section>`).join('')}<div class="bar" id="end"></div></div></div>`;
 const body=$('.body',el), mode=()=>{const e=!!data.prefs.essentials;body.classList.toggle('ess',e);$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',!!b.dataset.e===e));$('#modesay').textContent=e?'Showing only what the specification or a mark scheme needs.':'Anything marked “Extra” goes beyond the specification.';};
 $('#mode').onclick=e=>{const b=e.target.closest('button');if(b){save('prefs',{essentials:!!b.dataset.e});mode();}}; mode();
 const to=id=>$('#s-'+id)?.scrollIntoView({behavior:calm?'auto':'smooth'});
 $('.toc').onclick=e=>{const b=e.target.closest('button');if(b)to(b.dataset.s);};
 $$('.stack').forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);$$('tbody tr',t).forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]));});
 mark(s,'learn',$('#end'),'Mark as read','recap');
 $$('canvas[data-cell]').forEach(c=>{c.setAttribute('role','img');c.setAttribute('aria-label',c.parentNode.textContent);const k=new Cell(c,c.dataset.cell,{warp:3});k.play(!calm);cells.push(k);});
 $$('[data-anim]',el).forEach(d=>{const k=ANIM[d.dataset.anim](d,calm,d.dataset.arg||'');if(k)cells.push(k);});
 if($('#sim')) sim($('#sim')); if($('#builder')) builder($('#builder'));
 if(jump){const j=jump;jump='';setTimeout(()=>$('#s-'+j)?.scrollIntoView(),60);}
}

const SIM={
 molten:{n:'Molten lead(II) bromide',c:['Lead forms','Pb^{2+} + 2e^{−} → Pb'],a:['Bromine forms','2Br^{−} → Br_{2} + 2e^{−}'],t:'There are only two kinds of ion, so there is only one possible product at each electrode.'},
 solid:{n:'Solid lead(II) bromide',c:['Nothing forms',''],a:['Nothing forms',''],t:'The ions are in fixed positions in the lattice. They cannot move, so no current flows and the bulb stays off.'},
 brine:{n:'Sodium chloride solution',c:['Hydrogen forms','2H^{+} + 2e^{−} → H_{2}'],a:['Chlorine forms','2Cl^{−} → Cl_{2} + 2e^{−}'],t:'Na⁺ is attracted too, but it stays as an ion. Na⁺ and OH⁻ are left behind: sodium hydroxide.'},
 acid:{n:'Dilute sulfuric acid',c:['Hydrogen forms','2H^{+} + 2e^{−} → H_{2}'],a:['Oxygen forms','4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}'],t:'Let it run. About two H₂ form for every O₂, because each O₂ releases four electrons and each H₂ needs two.'},
 copper:{n:'Copper(II) sulfate solution',c:['Copper forms','Cu^{2+} + 2e^{−} → Cu'],a:['Oxygen forms','4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}'],t:'Copper builds up as a solid coating. Sulfate ions are attracted to the positive electrode, but they are not discharged.'}
};
function sim(el){
 el.innerHTML=`<div class="pick" id="salt">${Object.entries(SIM).map(([k,v])=>`<button data-k="${k}" aria-pressed="false">${v.n}</button>`).join('')}</div><canvas id="cell" role="img"></canvas><div class="two"><div id="an"></div><div id="ca"></div></div><div class="ctl"><button id="go"></button><button id="again">Start again</button><p id="say" aria-live="polite"></p></div>`;
 let made={a:0,c:0},key='molten'; const box=(id,h,v,n)=>{$(id).innerHTML=`<b>${h}</b>${v[0]}<br><span class="eqn">${f(v[1])||'&nbsp;'}</span>${v[1]?`<br>Formed so far: ${n}`:''}`;};
 const show=()=>{const v=SIM[key];box('#an','Positive electrode',v.a,made.a);box('#ca','Negative electrode',v.c,made.c);};
 const cell=new Cell($('#cell'),key,{warp:4,onCount:m=>{made=m;show();}}); cells.push(cell);
 const btn=()=>$('#go').textContent=cell.playing?'Pause':'Play';
 const pick=k=>{key=k;$$('#salt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$('#say').textContent=SIM[k].t;$('#cell').setAttribute('aria-label','Animation: '+SIM[k].n+'. '+SIM[k].t);show();cell.load(k);};
 $('#salt').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.k);};
 $('#go').onclick=()=>{cell.play(!cell.playing);btn();}; $('#again').onclick=()=>cell.reset(0);
 cell.play(!calm); btn(); pick(key);
}

const HALF=[
 ['Copper',[['Cu^{2+} → Cu','Write the ion on the left and the product on the right.','2+','0'],['Cu^{2+} → Cu','Balance the atoms. One copper on each side, so nothing changes.','2+','0'],['Cu^{2+} + 2e^{−} → Cu','Add electrons to balance the charge. The left is 2+, so it needs 2 electrons.','0','0']],'Electrons are gained, so this is <b>reduction</b>. It happens at the negative electrode.'],
 ['Hydrogen',[['H^{+} → H_{2}','Write the ion and the product. Hydrogen gas is H_{2}, not H.','1+','0'],['2H^{+} → H_{2}','Balance the atoms. Two hydrogens are needed on the left.','2+','0'],['2H^{+} + 2e^{−} → H_{2}','Add 2 electrons to the left to cancel the 2+.','0','0']],'Electrons are gained, so this is <b>reduction</b>. It happens at the negative electrode.'],
 ['Chlorine',[['Cl^{−} → Cl_{2}','Write the ion and the product. Chlorine gas is Cl_{2}.','1−','0'],['2Cl^{−} → Cl_{2}','Balance the atoms. Two chloride ions are needed.','2−','0'],['2Cl^{−} → Cl_{2} + 2e^{−}','The left is 2−, so add 2 electrons to the right to match.','2−','2−']],'Electrons are lost, so this is <b>oxidation</b>. It happens at the positive electrode.'],
 ['Oxygen, from OH⁻',[['OH^{−} → O_{2} + H_{2}O','Write the ion and both products: oxygen and water.','1−','0'],['4OH^{−} → O_{2} + 2H_{2}O','Balance the atoms. 4 O and 4 H on each side.','4−','0'],['4OH^{−} → O_{2} + 2H_{2}O + 4e^{−}','The left is 4−, so add 4 electrons to the right.','4−','4−']],'Electrons are lost, so this is <b>oxidation</b>. It happens at the positive electrode.'],
 ['Oxygen, from water',[['H_{2}O → O_{2} + H^{+}','Write water and both products: oxygen and hydrogen ions.','0','1+'],['2H_{2}O → O_{2} + 4H^{+}','Balance the atoms. 2 O and 4 H on each side.','0','4+'],['2H_{2}O → O_{2} + 4H^{+} + 4e^{−}','The right is 4+, so add 4 electrons there to bring it to 0.','0','0']],'Electrons are lost, so this is <b>oxidation</b>. It happens at the positive electrode.']];
function builder(el){
 let i=0,n=0; el.innerHTML=`<div class="pick" id="half">${HALF.map((h,j)=>`<button data-j="${j}">${h[0]}</button>`).join('')}</div><p id="hs"></p><p class="big" id="he"></p><div class="bal" id="hb"></div><p id="hd"></p><div class="ctl"><button id="hp">Back</button><button id="hn" class="main"></button></div>`;
 const draw=()=>{const h=HALF[i],[e,t,l,r]=h[1][n],last=n===2;$$('#half button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#hs').innerHTML=`<b>Step ${n+1} of 3.</b> ${f(t)}`;$('#he').innerHTML=f(e);
  $('#hb').innerHTML=`<span>Charge on the left: <b>${l}</b></span><span>Charge on the right: <b>${r}</b></span><span class="${l===r?'good':'miss'}">${l===r?'Balanced':'Not balanced yet'}</span>`;$('#hd').innerHTML=last?h[2]:'';$('#hp').disabled=!n;$('#hn').textContent=last?(i<HALF.length-1?'Next equation':'Start again'):n?'Balance the charge':'Balance the atoms';};
 $('#half').onclick=e=>{const b=e.target.closest('button');if(b){i=+b.dataset.j;n=0;draw();}}; $('#hp').onclick=()=>{n--;draw();}; $('#hn').onclick=()=>{if(n<2)n++;else{i=(i+1)%HALF.length;n=0;}draw();}; draw();
}

function recap(s,T,el){
 el.innerHTML=`<div class="bar"><button id="hide" class="main">Hide the key words</button><span id="hint">Read it through, then hide the key words and see what you remember.</span></div><div class="recap" id="rc">${T.recap.map(([h,sp,L])=>`<section><h2>${h}</h2><ul>${L.map(t=>`<li>${f(t.replace(/\[\[(.+?)\]\]/g,'<button class="k" tabindex="-1">$1</button>'))}</li>`).join('')}</ul></section>`).join('')}</div><div class="bar" id="end"></div>`;
 const rc=$('#rc'),ks=$$('.k',rc); let on=false;
 $('#hide').onclick=()=>{on=!on;rc.classList.toggle('hide',on);ks.forEach(k=>{k.classList.remove('show');k.tabIndex=on?0:-1;on?k.setAttribute('aria-label','Hidden, press to reveal'):k.removeAttribute('aria-label');});$('#hide').textContent=on?'Show everything':'Hide the key words';$('#hint').textContent=on?'Say the missing words, then tap each gap to check.':'Read it through, then hide the key words and see what you remember.';};
 rc.onclick=e=>{const k=e.target.closest('.k');if(k&&on){k.classList.toggle('show');k.classList.contains('show')?k.removeAttribute('aria-label'):k.setAttribute('aria-label','Hidden, press to reveal');}};
 mark(s,'recap',$('#end'),'Mark as read','test');
}

function test(s,T,el){
 const marks=T.exam.reduce((a,q)=>a+q.parts.reduce((b,p)=>b+p[2].length,0),0);
 el.className='wrap test'; el.innerHTML=`<section class="noprint"><h2>Quick quiz</h2><div class="qz" id="qz"></div></section><section><h2>Exam-style questions</h2><p class="noprint">Write your answer first, here or on paper. Then open the mark scheme and tick each point you got. <b id="tot" role="status"></b></p><div id="ex">${T.exam.map((q,i)=>`<div class="eq"><h3>${i+1}. ${q.title}</h3><p class="pts">Spec ${q.spec}</p>${q.intro?`<p>${f(q.intro)}</p>`:''}${q.parts.map((p,j)=>{const id=`${i}-${j}`;return `<div class="part" data-id="${id}"><p><span class="mk">${p[2].length} ${p[2].length>1?'marks':'mark'}</span>${q.parts.length>1?`<b>(${'abcdef'[j]})</b> `:''}${f(p[0])}</p><textarea id="a-${s.id}-${id}" aria-label="Your answer to question ${i+1}${q.parts.length>1?' part '+'abcdef'[j]:''}" placeholder="Your answer"></textarea><button data-open aria-expanded="false">Show mark scheme</button><div class="sch" hidden><p><b>Model answer.</b> ${f(p[1])}</p>${p[2].map((m,k)=>`<label><input type="checkbox" id="m-${s.id}-${id}-${k}"><span>${f(m)}</span></label>`).join('')}${p[3]?`<p><b>Watch out:</b> ${f(p[3])}</p>`:''}</div></div>`;}).join('')}</div>`).join('')}</div></section><section class="noprint"><h2>How confident do you feel?</h2><p>Red: not confident. Amber: nearly there. Green: confident. These also show on the Specification page.</p><div id="rate">${s.pts.map(p=>row(s,p)).join('')}</div>${after(s)?`<div class="bar"><a href="#${after(s).id}-learn">Next topic: ${after(s).name}</a></div>`:''}</section>`;
 $('#rate').onclick=rate;
 const ticks={...(data[s.id]?.ticks||{})}, drafts=local.get('draft-'+s.id), tot=()=>$('#tot').textContent=`Your score: ${Object.values(ticks).filter(Boolean).length} out of ${marks}.`;
 $$('#ex textarea').forEach(t=>{t.value=drafts[t.id]||'';t.oninput=()=>{drafts[t.id]=t.value;local.set('draft-'+s.id,drafts);};});
 $$('#ex input').forEach(c=>{const k=c.id.slice(3+s.id.length);c.checked=!!ticks[k];c.onchange=()=>{ticks[k]=c.checked;save(s.id,{ticks:{...ticks}});tot();};});
 $('#ex').onclick=e=>{const b=e.target.closest('[data-open]');if(!b)return;const d=b.nextElementSibling;d.hidden=!d.hidden;b.textContent=d.hidden?'Show mark scheme':'Hide mark scheme';b.setAttribute('aria-expanded',!d.hidden);};
 tot(); quiz(s,T,$('#qz'));
}
function quiz(s,T,el){
 let run=null, all=T.quiz.map((q,i)=>i);
 const best=()=>data[s.id]?.quiz;
 const start=ids=>{run={ids:shuffle(ids),at:0,wrong:[],full:ids.length===all.length};ask();};
 const intro=()=>{const last=(data[s.id]?.wrong||[]).filter(i=>i<all.length);el.innerHTML=`<p>${all.length} questions, marked as you go.${best()!=null?` Your best score is <b>${best()}%</b>.`:''}</p><div class="ctl"><button class="main" id="qs">Start the quiz</button>${last.length?`<button id="qw">Practise the ${last.length} you missed</button>`:''}</div>`;$('#qs').onclick=()=>start(all);if(last.length)$('#qw').onclick=()=>start(last);};
 const ask=()=>{const i=run.ids[run.at],[q,o,why]=T.quiz[i],ord=shuffle(o.map((_,j)=>j));
  el.innerHTML=`<div class="track"><i style="width:${run.at/run.ids.length*100}%"></i></div><p class="pts">Question ${run.at+1} of ${run.ids.length}</p><p class="stem">${q}</p><div class="opts">${ord.map(j=>`<button data-j="${j}">${o[j]}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  $('.opts',el).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.j==='0';$$('.opts button',el).forEach(x=>{x.disabled=true;if(x.dataset.j==='0')x.classList.add('right');});if(!ok){b.classList.add('wrong');run.wrong.push(i);}
   $('#fb').innerHTML=`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span> ${why}</p><button class="main" id="nx">${run.at+1<run.ids.length?'Next question':'See your score'}</button>`;$('#nx').onclick=()=>{run.at++;run.at<run.ids.length?ask():end();};$('#nx').focus({preventScroll:true});};};
 const end=()=>{const n=run.ids.length,r=n-run.wrong.length,pc=Math.round(r/n*100),was=data[s.id]?.wrong||[],wrong=run.full?run.wrong:was.filter(i=>!run.ids.includes(i)||run.wrong.includes(i));
  save(s.id,{wrong,...(run.full?{quiz:Math.max(best()??0,pc),quizLast:pc}:{})});
  el.innerHTML=`<p class="stem">You got ${r} out of ${n}.</p>${run.wrong.length?`<p>Look at these again:</p><ul>${run.wrong.map(i=>`<li>${T.quiz[i][0]} <b>${T.quiz[i][1][0]}</b> (spec ${T.quiz[i][3]})</li>`).join('')}</ul>`:'<p>Every one right. Try the exam-style questions next.</p>'}<div class="ctl"><button class="main" id="qs">${run.wrong.length?'Practise the ones you missed':'Take it again'}</button>${run.wrong.length?'<button id="qa">Take the whole quiz again</button>':''}</div>`;
  const w=run.wrong;$('#qs').onclick=()=>start(w.length?w:all);if(w.length)$('#qa').onclick=()=>start(all);};
 intro();
}

function route(){
 cells.forEach(c=>c.stop()); cells=[];
 const h=location.hash.slice(1), m=h.match(/^(.+)-(learn|recap|test)$/), s=m&&ready.find(x=>x.id===m[1]);
 $$('#top nav a').forEach(a=>a.removeAttribute('aria-current'));
 if(s) app.dataset.sec=s.sec.n; else delete app.dataset.sec;
 if(s) topic(s,m[2]); else if(h==='checklist'){ $('#nav-checklist').setAttribute('aria-current','page'); checklist(); } else { $('#nav-map').setAttribute('aria-current','page'); map(); }
}
// Light or dark: follows the device until the button is used, then remembers the choice.
const th=$('#theme'), root=document.documentElement, night=matchMedia('(prefers-color-scheme:dark)'), isDark=()=>root.dataset.theme?root.dataset.theme==='dark':night.matches;
const theme=()=>{ if(data.prefs.theme) root.dataset.theme=data.prefs.theme; th.textContent=isDark()?'Light mode':'Dark mode'; cells.forEach(c=>c.draw?.()); };
th.hidden=false; th.onclick=()=>{ save('prefs',{theme:isDark()?'light':'dark'}); theme(); }; night.addEventListener('change',theme); theme();
const fs=$('#full');
if(document.fullscreenEnabled){ fs.hidden=false; fs.onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>{fs.hidden=true;});}; document.addEventListener('fullscreenchange',()=>fs.textContent=document.fullscreenElement?'Exit full screen':'Full screen'); }
addEventListener('hashchange',()=>{route();if(!jump)scrollTo(0,0);});
route();
}
