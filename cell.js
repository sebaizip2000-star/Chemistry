// Animated electrolysis cell, drawn on a canvas. Anode (+) on the left, cathode (-) on the right.
const ION = {
 Pb:{t:'Pb²⁺',z:2,c:'#5b6470'}, Br:{t:'Br⁻',z:-1,c:'#8a3b12'}, Na:{t:'Na⁺',z:1,c:'#7a4bb5'}, Cl:{t:'Cl⁻',z:-1,c:'#2f7d32'},
 H:{t:'H⁺',z:1,c:'#c8371f'}, OH:{t:'OH⁻',z:-1,c:'#1c56b8'}, SO:{t:'SO₄²⁻',z:-2,c:'#8a6a00'}, Cu:{t:'Cu²⁺',z:2,c:'#0a78c2'},
 W:{t:'H₂O',z:0,c:'#7b8794'}
};
// cat/an: the ion discharged, what each becomes, how many make one product, and where the product goes.
const SALT = {
 solid:{ions:{Pb:8,Br:16},liquid:'#d9d2c0',dark:'#4a463c',solid:true},
 molten:{ions:{Pb:7,Br:14},liquid:'#f1d9b8',dark:'#4d3a22',cat:{k:'Pb',a:'Pb',n:1,p:'Pb',go:'sink'},an:{k:'Br',a:'Br',n:2,p:'Br₂',go:'gas',c:'#9a4a16'}},
 brine:{ions:{Na:7,Cl:7,H:3,OH:3},liquid:'#d8eef5',dark:'#1d3c48',cat:{k:'H',a:'H',n:2,p:'H₂',go:'gas'},an:{k:'Cl',a:'Cl',n:2,p:'Cl₂',go:'gas',c:'#7fae3c'}},
 acid:{ions:{H:12,SO:5,OH:4},liquid:'#dceefa',dark:'#1d3546',cat:{k:'H',a:'H',n:2,p:'H₂',go:'gas'},an:{k:'OH',a:'OH',n:4,p:'O₂',go:'gas',water:2}},
 copper:{ions:{Cu:7,SO:7,H:3,OH:4},liquid:'#86c9f2',dark:'#0f4f7c',cat:{k:'Cu',a:'Cu',n:1,p:'Cu',go:'plate'},an:{k:'OH',a:'OH',n:4,p:'O₂',go:'gas',water:2}},
 water:{ions:{W:13},liquid:'#dceefa',dark:'#1d3546',inert:true}
};
class Cell {
 constructor(cv, salt, opt={}) {
  this.cv=cv; this.g=cv.getContext('2d'); this.opt=opt; this.playing=false; this.seen=false; this.on=opt.on!==false;
  this.salt=salt; this.last=0;
  this.ro=new ResizeObserver(()=>{ if(cv.clientWidth && cv.clientWidth!==this.W) this.reset(); });
  this.ro.observe(cv);
  this.io=new IntersectionObserver(e=>{ this.seen=e[0].isIntersecting; this.loop(); }); this.io.observe(cv);
 }
 stop(){ this.dead=true; this.ro.disconnect(); this.io.disconnect(); }
 load(salt){ this.salt=salt; this.reset(); }
 reset(warp=this.opt.warp||0){
  const W=this.W=this.cv.clientWidth||300, small=this.small=W<330, H=this.H=small?230:Math.min(430,Math.max(360,W*.6)), d=devicePixelRatio||1;
  this.cv.width=W*d; this.cv.height=H*d; this.cv.style.height=H+'px'; this.g.setTransform(d,0,0,d,0,0);
  this.r=small?11:W<560?14:17; this.top=small?84:120; this.bot=H-12; this.lx=small?14:W*.05; this.rx=W-this.lx;
  this.ax=W*(small?.2:.19); this.cx=W-this.ax; this.ebot=this.salt==='solid'?H-14:H-(small?38:56);
  this.s=SALT[this.salt]; this.p=[]; this.fx=[]; this.qa=0; this.qc=0; this.made={c:0,a:0}; this.at={c:[],a:[]}; this.time=0; this.plate=0; this.pool=0; this.flow=0;
  const k=small?.55:W<560?.72:1, list=[];
  for(const i in this.s.ions) for(let n=0;n<Math.max(2,Math.round(this.s.ions[i]*k));n++) list.push(i);
  if(this.s.solid){
   const span=this.cx-this.ax-18, cols=Math.floor(span/(this.r*2.12)), gap=span/cols, rows=small?3:4, x0=this.ax+9+gap/2, y0=this.bot-this.r-6-(rows-1)*gap;
   for(let y=0;y<rows;y++) for(let x=0;x<cols;x++){ const q=this.add((y%2? (x+1)%3===0 : x%3===0)?'Pb':'Br',x0+x*gap,y0+y*gap); q.hx=q.x; q.hy=q.y; }
  } else for(const i of list) this.add(i);
  this.tell(); this.warp(warp); this.draw(); this.loop();
 }
 add(k,x,y){ const q={k,x:x??this.ax+40+Math.random()*(this.cx-this.ax-80),y:y??this.top+this.r+4+Math.random()*(this.bot-this.top-this.r*2-8),vx:0,vy:0,a:x==null?0:1}; this.p.push(q); return q; }
 get live(){ return this.on && !this.s.solid && !this.s.inert; }
 play(v){ this.playing=v; this.loop(); }
 warp(t){ for(let i=0;i<t*60;i++) this.step(1/60); }
 loop(){ if(this.raf||this.dead||!this.playing||!this.seen) return;
  const f=t=>{ this.raf=0; if(this.dead||!this.playing||!this.seen){this.last=0;return;}
   this.step(Math.min(.034,(t-(this.last||t))/1000)); this.last=t; this.draw(); this.raf=requestAnimationFrame(f); };
  this.raf=requestAnimationFrame(f); }
 tell(){ this.opt.onCount && this.opt.onCount(this.made); }
 step(dt){
  this.time+=dt; const {r,p,s}=this; if(this.live) this.flow+=dt*46;
  if(s.solid){ for(const q of p){ q.x=q.hx+Math.sin(this.time*17+q.hy)*1.1; q.y=q.hy+Math.cos(this.time*19+q.hx)*1.1; } return; }
  for(let i=0;i<p.length;i++){ const q=p[i], z=ION[q.k].z; q.a=Math.min(1,q.a+dt*1.5);
   q.vx+=(Math.random()-.5)*420*dt; q.vy+=(Math.random()-.5)*420*dt;
   if(this.live && z){ const side=z>0?'c':'a', rule=side==='c'?s.cat:s.an, ex=z>0?this.cx-9:this.ax+9, dir=z>0?1:-1, gap=(ex-q.x)*dir;
    const hit=rule.k===q.k, stand=hit?0:r*3.1;
    q.vx+=dir*(gap>stand?(hit?200:95):-60)*dt; if(hit&&gap<r+30&&q.y>this.ebot-8) q.vy-=170*dt;
    if(hit && gap<r+7 && q.y<this.ebot-2 && this.take(q,side,rule)){ p.splice(i--,1); continue; } }
   for(let j=i+1;j<p.length;j++){ const o=p[j],dx=q.x-o.x,dy=q.y-o.y,d=Math.hypot(dx,dy)||1; if(d<r*2.15){ const hits=[s.cat?.k,s.an?.k], f=(r*2.15-d)*(hits.includes(q.k)!==hits.includes(o.k)?2:9)*dt; q.vx+=dx/d*f*5;q.vy+=dy/d*f*5;o.vx-=dx/d*f*5;o.vy-=dy/d*f*5; } }
   const m=Math.pow(.22,dt); q.vx*=m; q.vy*=m; q.x+=q.vx*dt; q.y+=q.vy*dt;
   const lo=this.ax+9+r, hi=this.cx-9-r; if(q.x<lo){q.x=lo;q.vx=Math.abs(q.vx)*.3;} if(q.x>hi){q.x=hi;q.vx=-Math.abs(q.vx)*.3;}
   if(q.y<this.top+r+2){q.y=this.top+r+2;q.vy=Math.abs(q.vy)*.4;} if(q.y>this.bot-r-3){q.y=this.bot-r-3;q.vy=-Math.abs(q.vy)*.4;}
  }
  for(const side of ['c','a']) this.react(side,dt);
  for(let i=0;i<this.fx.length;i++){ const f=this.fx[i]; f.t+=dt;
   if(f.go==='gas'){ f.y-=62*dt; f.x+=Math.sin(f.t*5)*10*dt; if(f.y<this.top+r*.4) f.a-=dt*4.5; }
   if(f.go==='sink'){ f.y=Math.min(this.bot-7,f.y+80*dt); if(f.y>=this.bot-8){ f.a=0; this.pool=Math.min(1,this.pool+.08);} }
   if(f.go==='plate'){ f.a-=dt*.9; }
   if(f.go==='fade'){ f.x+=f.vx*dt; f.a-=dt*.55; }
   if(f.a<=0) this.fx.splice(i--,1); }
 }
 // Electrons lost at the anode must match electrons gained at the cathode.
 take(q,side,rule){ const z=Math.abs(ION[q.k].z), me=side==='c'?this.qc:this.qa, other=side==='c'?this.qa:this.qc; if(me+z>other+2) return false;
  const used=this.at[side].map(o=>o.slot); let slot=0; while(used.includes(slot)) slot++; if(slot>=(this.small||this.salt==='molten'?3:5)) return false;
  if(side==='c') this.qc+=z; else this.qa+=z;
  this.at[side].push({k:q.k,slot,x:q.x,y:q.y,t:0,z}); return true; }
 react(side,dt){ const rule=side==='c'?this.s.cat:this.s.an; if(!rule) return; const L=this.at[side], dir=side==='c'?-1:1, ex=(side==='c'?this.cx:this.ax)+dir*(9+this.r+(side==='c'?this.plate:0));
  for(const o of L){ o.t+=dt; const ty=this.top+(this.small?22:34)+o.slot*this.r*2.25, m=Math.min(1,dt*7); o.x+=(ex-o.x)*m; o.y+=(ty-o.y)*m; }
  const done=L.filter(o=>o.t>1.5); if(done.length<rule.n) return;
  const g=done.slice(0,rule.n); this.at[side]=L.filter(o=>!g.includes(o)); const x=g.reduce((a,o)=>a+o.x,0)/rule.n, y=g.reduce((a,o)=>a+o.y,0)/rule.n;
  this.fx.push({go:rule.go,t:rule.p,x,y,a:1,c:rule.c,t0:0,label:rule.p}); this.fx[this.fx.length-1].t=0;
  for(let i=0;i<(rule.water||0);i++) this.fx.push({go:'fade',label:'H₂O',x:x+dir*12,y:y+i*26,vx:dir*32,a:1,t:0});
  if(rule.go==='plate') this.plate=Math.min(9,this.plate+.55);
  this.made[side]++; this.tell();
  const n=k=>this.p.filter(q=>q.k===k).length, cap=k=>Math.max(2,Math.round((this.s.ions[k]||0)*(this.small?.55:this.W<560?.72:1)));
  // Top up from the rest of the liquid; water supplies H+ and OH- in pairs, so the ion left behind builds up.
  for(let i=0;i<rule.n;i++){ if(n(rule.k)<cap(rule.k)) this.add(rule.k); }
  const left={H:'OH',OH:'H'}[rule.k]; if(left && this.s.ions[left] && n(left)<cap(left)+3 && !(side==='a'?this.s.cat.k==='H':this.s.an.k==='OH')) this.add(left);
 }
 draw(){ const {g,W,H,r,s}=this, dark=getComputedStyle(this.cv).colorScheme.trim()==='dark'||matchMedia('(prefers-color-scheme:dark)').matches&&document.documentElement.dataset.theme!=='light'||document.documentElement.dataset.theme==='dark';
  const ink=getComputedStyle(this.cv).color, F='"Atkinson Hyperlegible Next",system-ui,sans-serif', lit=this.live;
  g.clearRect(0,0,W,H); g.lineCap='round'; g.lineJoin='round'; g.textAlign='center'; g.textBaseline='middle';
  // liquid
  const box=(x,y,w,h,R,c)=>{g.beginPath();g.roundRect(x,y,w,h,R);g.fillStyle=c;g.fill();};
  if(s.solid) box(this.ax,this.bot-r*(this.small?7:9.3),this.cx-this.ax,r*(this.small?7:9.3),4,dark?s.dark:s.liquid);
  else box(this.lx,this.top,this.rx-this.lx,this.bot-this.top,[0,0,14,14],dark?s.dark:s.liquid);
  if(this.pool){ g.globalAlpha=this.pool; box(this.cx-46,this.bot-9,74,7,4,'#aab4be'); g.globalAlpha=1; }
  // wires, battery, bulb
  const wy=this.small?20:26, et=this.small?50:74, bx=W/2, lx=this.ax+(W/2-this.ax)*.45; g.strokeStyle=ink; g.lineWidth=2;
  g.beginPath(); g.moveTo(this.ax,et); g.lineTo(this.ax,wy); g.lineTo(bx-7,wy); g.moveTo(bx+7,wy); g.lineTo(this.cx,wy); g.lineTo(this.cx,et); g.stroke();
  g.beginPath(); g.moveTo(bx-7,wy-15); g.lineTo(bx-7,wy+15); g.stroke(); g.lineWidth=5; g.beginPath(); g.moveTo(bx+7,wy-7); g.lineTo(bx+7,wy+7); g.stroke();
  g.fillStyle=ink; g.font='700 15px '+F; g.fillText('+',bx-19,wy+13); g.fillText('−',bx+21,wy+13);
  const br=this.small?11:14; if(lit){ const gr=g.createRadialGradient(lx,wy,2,lx,wy,br*2.3); gr.addColorStop(0,'#ffd84dee'); gr.addColorStop(1,'#ffd84d00'); g.fillStyle=gr; g.beginPath(); g.arc(lx,wy,br*2.3,0,7); g.fill(); }
  g.beginPath(); g.arc(lx,wy,br,0,7); g.fillStyle=lit?'#ffe27a':dark?'#2a3238':'#ffffff'; g.fill(); g.lineWidth=2; g.strokeStyle=ink; g.stroke(); const b7=br*.7; g.strokeStyle=lit?'#3a2d00':ink; g.beginPath(); g.moveTo(lx-b7,wy-b7); g.lineTo(lx+b7,wy+b7); g.moveTo(lx+b7,wy-b7); g.lineTo(lx-b7,wy+b7); g.stroke();
  // electrodes
  for(const x of [this.ax,this.cx]) box(x-9,et,18,this.ebot-et,3,dark?'#59636c':'#3c444c');
  if(this.plate) box(this.cx-9-this.plate,this.top+2,this.plate,this.ebot-this.top-2,3,'#c8703a');
  if(!this.small){ g.fillStyle=ink; g.font='700 15px '+F; const wide=W>=560; g.textAlign='left'; g.fillText(wide?'Positive electrode':'Anode (+)',this.ax+18,86); g.textAlign='right'; g.fillText(wide?'Negative electrode':'Cathode (−)',this.cx-18,86);
   if(wide){ g.font='400 14px '+F; g.textAlign='left'; g.fillText('anode (+)',this.ax+18,104); g.textAlign='right'; g.fillText('cathode (−)',this.cx-18,104);} g.textAlign='center'; }
  // electrons in the wire: anode to battery to cathode
  const e=(x,y,R=5)=>{ g.beginPath(); g.arc(x,y,R,0,7); g.fillStyle='#ffd23f'; g.fill(); g.lineWidth=1.2; g.strokeStyle='#5c4600'; g.stroke(); };
  if(lit){ const up=et-wy, len=up*2+(this.cx-this.ax), step=this.small?30:42; for(let d=this.flow%step;d<len;d+=step){ const x=d<up?this.ax:d<len-up?this.ax+d-up:this.cx, y=d<up?et-d:d<len-up?wy:wy+d-(len-up); if(Math.abs(x-lx)>br+3&&Math.abs(x-bx)>12) e(x,y,this.small?4:5); } }
  // particles
  const disc=(x,y,t,c,a=1,R=r)=>{ g.globalAlpha=a; g.beginPath(); g.arc(x,y,R,0,7); g.fillStyle=c; g.fill(); g.lineWidth=1.3; g.strokeStyle='#ffffffcc'; g.stroke(); g.fillStyle='#fff'; g.font=`700 ${t.length>4?R*.68:R*.84}px ${F}`; g.fillText(t,x,y+.5); g.globalAlpha=1; };
  for(const q of this.p) disc(q.x,q.y,ION[q.k].t,ION[q.k].c,q.a);
  for(const side of ['c','a']){ const rule=side==='c'?s.cat:s.an; if(!rule) continue; for(const o of this.at[side]){ const ch=o.t>1.05; disc(o.x,o.y,ch?rule.a:ION[o.k].t,ch?'#8b949c':ION[o.k].c);
    if(o.t>.35&&o.t<=1.05){ const f=(o.t-.35)/.7, X=side==='c'?this.cx:this.ax; for(let i=0;i<o.z;i++){ const from=side==='c'?X:o.x, to=side==='c'?o.x:X; e(from+(to-from)*f,o.y-r*.5+i*9,this.small?4:5); } } } }
  for(const f of this.fx){ const a=Math.max(0,f.a); if(f.go==='gas'){ g.globalAlpha=a; g.beginPath(); g.arc(f.x,f.y,r*1.15,0,7); g.fillStyle=f.c||(dark?'#24323c':'#ffffff'); g.fill(); g.lineWidth=2; g.strokeStyle=f.c?'#ffffffcc':ink; g.stroke(); g.fillStyle=f.c?'#fff':ink; g.font=`700 ${r*.85}px ${F}`; g.fillText(f.label,f.x,f.y+.5); g.globalAlpha=1; }
   else disc(f.x,f.y,f.label,f.go==='plate'?'#b75f2c':f.go==='sink'?'#87919b':'#7b8794',a,f.go==='fade'?r*.95:r); }
 }
}
