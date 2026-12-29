// Decorative drawings for the page headers. ART.home, and ART[1] to ART[4] for the four spec sections.
const ART=(()=>{
 const P=(d,c='l')=>`<path d="${d}" class="${c}"/>`, C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`, at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
 const atom=[0,60,120].map(a=>`<g transform="rotate(${a})"><ellipse rx="66" ry="24" class="l"/>${C(a===60?-66:66,0,6,'a')}</g>`).join('')+C(-5,-4,8,'b')+C(6,-3,8,'a')+C(0,7,8,'b');
 const tube=(x,c)=>P(`M${x-13} 12V88a13 13 0 0 0 26 0V12z`,c)+P(`M${x-13} -34V88a13 13 0 0 0 26 0V-34M${x-19} -34H${x+19}`);
 // the three hydroxide precipitates: copper(II), iron(II), iron(III)
 const tubes=tube(-44,'cu')+tube(0,'f2')+tube(44,'f3')+P('M-78 56H-62M-26 56H-18M18 56H26M62 56H78');
 const flask=P('M-37 38L-52 66q-6 14 10 14H42q16 0 10 -14L37 38z','a')+P('M-14 -72V-14L-52 62q-8 18 12 18H40q20 0 12 -18L14 -14V-72M-21 -72H21')+[[-18,60,5],[4,66,7],[20,56,4],[-2,46,4]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="bubble" style="animation-delay:${-i*.9}s"/>`).join('');
 const curve=P('M-88 -62V62H92')+P('M-74 14C-40 14 -40 -48 -12 -48S26 42 82 42','t')+P('M-74 14H-14','d')+P('M-12 10V-38M-18 -29L-12 -39L-6 -29','x');
 const pts=[[-72,16],[-36,-8],[0,16],[36,-8],[72,16]];
 const chain=pts.slice(1).map((p,i)=>P(`M${pts[i]}L${p}`,'t')).join('')+pts.map(([x,y],i)=>{const d=i%2?-1:1;return P(`M${x} ${y}L${x-10} ${y+30*d}M${x} ${y}L${x+12} ${y+28*d}`)+C(x-10,y+30*d,7,'b')+C(x+12,y+28*d,7,'b')+C(x,y,12,'a');}).join('');
 const svg=(w,h,b,c)=>`<svg viewBox="0 0 ${w} ${h}" class="art ${c}" aria-hidden="true" focusable="false">${b}</svg>`;
 return {home:svg(560,250,at(84,92,atom)+at(222,152,flask,1.12)+at(350,66,tubes,.86)+at(470,196,chain,.86),'big'),1:svg(200,150,at(100,75,atom),''),2:svg(200,150,at(100,53,tubes),''),3:svg(200,150,at(100,75,curve),''),4:svg(200,110,at(100,51,chain),'')};
})();
