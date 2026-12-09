'use strict';
/* ================= MODULE 3 · Circumference and area ================= */
{
const SC=18;
/* c1 · circumference and π: the wheel rolls and unrolls */
MV.m3c1={title:'Unroll a wheel: meet π',steps:[
 {c:'A wheel of diameter <b>d</b> stands on a ruler. A red dot marks the bottom of its rim.',d:1.4},
 {c:'Roll it exactly <b>one full turn</b>. The rim lays itself flat on the ruler.',d:4.4},
 {c:'How long is the unrolled rim (the <b>circumference</b> C)? Lay copies of the diameter along it…',d:3},
 {c:'Three diameters fit, plus a little bit more: C is about <b>3.14 × d</b>. This works for <b>every</b> circle!',d:1.6},
 {c:'The number C ÷ d is called <b>π</b> (pi) ≈ 3.14 or 22/7. So <b>C = πd = 2πr</b>.',d:1}],keys:[3,4],
 draw:(k,t,p)=>{const r=40,y0=250,x0=50,d=2*r,C=2*PI*r;const u=k==0?0:k==1?ease(t):1,cx=x0+C*u,ang=-u*360;let s='';
  s+=G.seg([20,y0],[460,y0],1,'#94A3B8',3);for(let i=0;i<=26;i++)s+=G.seg([20+i*17,y0],[20+i*17,y0+(i%5?7:13)],1,'#94A3B8',1.5);
  s+=G.seg([x0,y0-1.5],[x0+C*u,y0-1.5],1,'#DC2626',6);
  const c=[cx,y0-r];s+=`<g transform="rotate(${ang.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})">${K.circle(c,r,1,CK.circ,5)}${[0,60,120].map(a=>G.seg(on(c,r,a),on(c,r,a+180),1,'#C4B5FD',2)).join('')}${G.dot(on(c,r,270),'#DC2626',6)}</g>${G.dot(c,CK.ink,4)}`;
  if(k==0)s+=G.seg(on(c,r,180),on(c,r,0),1,CK.chord,4)+G.t([c[0],c[1]-14],'d',CK.chord,16);
  if(k>=2){for(let i=0;i<3;i++){const a=clamp(p(2)*3-i,0,1);s+=G.seg([x0+i*d,y0-22-i%2*8],[x0+i*d+d*a,y0-22-i%2*8],1,CK.chord,6)+G.fade(G.t([x0+i*d+d/2,y0-40-i%2*8],'d',CK.chord,15),a)}
   if(k>=3)s+=G.seg([x0+3*d,y0-22],[x0+C,y0-22],p(3),CK.ang,6)+G.fade(G.t([x0+3*d+12,y0-46],'0.14d',CK.ang,14),p(3))}
  if(k>=3)s+=G.pop(G.tag([240,40],'C ÷ d = 3.14159… = π',CK.ang),k==3?p(3):1,[240,40]);if(k==4)s+=G.pop(G.tag([240,84],'C = πd = 2πr',CK.circ),p(4),[240,84]);return s}};
MV.m3c2={title:'Using C = 2πr',steps:[
 {c:'Since d = 2r, we can write the circumference two ways: <b>C = πd</b> or <b>C = 2πr</b>.',d:1.4},
 {c:'Example: r = 7 cm. Use π = 22/7 (it cancels nicely with 7!).',d:1.6},
 {c:'C = 2 × 22/7 × 7 = 2 × 22 = <b>44 cm</b>.',d:1.6},
 {c:'With π = 3.14 you get 43.96 cm — almost the same. Use whichever value the question tells you.',d:1.2}],keys:[0,2],
 draw:(k,t,p)=>{const c=[130,165],r=80;let s=K.circle(c,r,1)+K.cen(c)+G.seg(c,on(c,r,30),1,CK.rad,4)+K.len(c,on(c,r,30),k>=1?'7 cm':'r',CK.rad,16);
  s+=G.fade(G.t([350,70],'C = π × d',CK.ink,24)+G.t([350,110],'C = 2 × π × r',CK.ink,24),p(0));if(k>=1)s+=G.fade(G.t([350,165],'= 2 × <tspan fill="#F4634E">22/7</tspan> × 7',CK.ink,22),p(1));
  if(k>=2)s+=G.pop(G.tag([350,215],'= 44 cm',CK.circ,'#fff',22),p(2),[350,215]);if(k>=3)s+=G.fade(G.t([350,265],'(π = 3.14 → 43.96 cm)',CK.mute,17),p(3));return s}};
MV.m3c3={title:'Perimeter of a semicircle and a quadrant',steps:[
 {c:'Cut a circle in half. The curved edge is half the circumference: <b>πr</b>.',d:2},
 {c:'But the semicircle also has a <b>straight edge</b> — the diameter, 2r. Don’t forget it!',d:2},
 {c:'Perimeter of a semicircle = <b>πr + 2r</b>.',d:1.2},
 {c:'A quadrant (quarter circle): curved part <b>½πr</b>, plus <b>two radii</b> = ½πr + 2r.',d:2.4}],keys:[1,2,3],
 draw:(k,t,p)=>{let s='';const c=[140,200],r=95;s+=K.arc(c,r,0,180*p(0),CK.arc,7);if(k>=1)s+=G.seg(on(c,r,180),on(c,r,0),p(1),CK.ang,7);
  s+=G.fade(G.t([140,60],'πr',CK.arc,20),p(0));if(k>=1)s+=G.fade(G.t([140,226],'2r  ← easy to forget!',CK.ang,16),p(1));if(k>=2)s+=G.pop(G.tag([140,280],'πr + 2r',CK.ink),p(2),[140,280]);
  if(k>=3){const q=[340,230];s+=K.arc(q,105,0,90*p(3),CK.arc,7)+G.seg(q,on(q,105,0),p(3),CK.ang,6)+G.seg(q,on(q,105,90),p(3),CK.ang,6)+G.fade(G.t([418,140],'½πr',CK.arc,18)+G.tag([400,280],'½πr + 2r',CK.ink),p(3))}return s}};
MV.m3c4={title:'How far does a wheel go?',steps:[
 {c:'In <b>one</b> turn, a wheel moves forward exactly one circumference.',d:2.6},
 {c:'In 3 turns it moves 3 circumferences.',d:5},
 {c:'If the wheel rolls without slipping: distance = number of turns × circumference. And: number of turns = distance ÷ circumference.',d:1.2}],keys:[2],
 draw:(k,t,p)=>{const r=20,y0=230,x0=40,C=2*PI*r;const n=k==0?ease(t):k==1?1+2*ease(t):3,cx=x0+C*n;let s=G.seg([20,y0],[470,y0],1,'#94A3B8',3);
  for(let i=1;i<=Math.floor(n+1e-6);i++)s+=G.seg([x0+C*i,y0-8],[x0+C*i,y0+14],1,CK.ang,3)+G.t([x0+C*(i-.5),y0+26],'C',CK.ang,15);
  const c=[cx,y0-r];s+=`<g transform="rotate(${(-n*360).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})">${K.circle(c,r,1,CK.circ,5)}${G.seg(c,on(c,r,270),1,CK.rad,3)}</g>`;
  s+=G.tag([240,60],'turns: '+n.toFixed(1)+' → distance = '+n.toFixed(1)+' × C',CK.ink);return s}};
MV.m3c5={title:'Area of a circle: πr²',steps:[
 {c:'Cut a circle into 8 equal sectors.',d:1.6},
 {c:'Arrange them tip-up, tip-down. It looks like a bumpy parallelogram.',d:3},
 {c:'Cut into <b>more</b> sectors (32): the shape becomes almost a perfect <b>rectangle</b>.',d:3},
 {c:'Its length is half the circumference = <b>πr</b>, its width is the radius <b>r</b>.',d:1.6},
 {c:'Area = length × width = πr × r = <b>πr²</b>.',d:1}],keys:[3,4],
 draw:(k,t,p)=>{const r=70,n=k>=2?32:8,c=[110,140];let s='';const u=k==0?0:k==1?p(1):k==2?(p(2)):1;const L=PI*r,w=L/(n/2),x0=240-L/2+60,y0=200;
  for(let i=0;i<n;i++){const a0=i*360/n,am=a0+180/n,up=i%2==0;const tx=x0+Math.floor(i/2)*w+(up?w/2:w),ty=up?y0:y0-r;
   const rot=up?(90-am):(270-am);const P0=k==0?c:L2(c,[tx,ty],u),R0=k==0?0:rot*u;const col=up?'#7C3AED':'#F59E0B';
   s+=`<g transform="translate(${P0[0].toFixed(1)} ${P0[1].toFixed(1)}) rotate(${(-R0).toFixed(1)})"><path d="M0,0 L${arcD([0,0],r,a0,360/n).slice(1)} Z" fill="${col}" fill-opacity=".5" stroke="#fff" stroke-width="${n>16?.5:1.2}"/></g>`}
  if(k>=3){s+=G.fade(G.seg([x0+w/2,y0+12],[x0+w/2+L,y0+12],1,CK.arc,4)+G.t([x0+w/2+L/2,y0+30],'πr  (half of 2πr)',CK.arc,16)+G.seg([x0+w/2+L+14,y0],[x0+w/2+L+14,y0-r],1,CK.rad,4)+G.t([x0+w/2+L+28,y0-r/2],'r',CK.rad,18),p(3))}
  if(k>=4)s+=G.pop(G.tag([240,40],'Area = πr × r = πr²',CK.circ,'#fff',20),p(4),[240,40]);return s}};
MV.m3c6={title:'Rings and shaded regions',steps:[
 {c:'A circular park of radius R has a path round it (outer radius R, inner radius r).',d:1.8},
 {c:'The path is a <b>ring</b>. Its area = big circle − small circle.',d:2},
 {c:'Ring area = πR² − πr² = <b>π(R² − r²)</b>.',d:1.4},
 {c:'Any shaded region: <b>add</b> the pieces you need, <b>subtract</b> the holes.',d:1}],keys:[2,3],
 draw:(k,t,p)=>{const c=[180,165],R=120,r=78;let s=K.disc(c,R,'#F59E0B',.45*p(0))+K.disc(c,r,'#22C55E',.6*p(0))+K.circle(c,R,1,CK.circ,4)+K.circle(c,r,1,CK.circ,4)+K.cen(c);
  s+=G.seg(c,on(c,R,30),1,CK.rad,3)+K.len(c,on(c,R,30),'R',CK.rad,14)+G.seg(c,on(c,r,150),1,CK.ang,3)+K.len(c,on(c,r,150),'r',CK.ang,14);
  if(k>=1)s+=G.fade(`<path d="M${c[0]-R},${c[1]} a${R},${R} 0 1,0 ${2*R},0 a${R},${R} 0 1,0 ${-2*R},0 M${c[0]-r},${c[1]} a${r},${r} 0 1,0 ${2*r},0 a${r},${r} 0 1,0 ${-2*r},0" fill="#F59E0B" fill-rule="evenodd" opacity=".55"/>`+G.tag([390,90],'ring = big − small',CK.arc),p(1));
  if(k>=2)s+=G.pop(G.tag([390,150],'π(R² − r²)',CK.circ,'#fff',19),p(2),[390,150]);return s}};
/* ---------- Try-it widgets ---------- */
WG.v3_1=h=>{const {svg,rd}=mk(h,{w:460,h:240,controls:rng('d','Diameter (cm)',2,6,4,0.5,' cm')+`<button class="btn sm" data-roll>▶ Roll one turn</button>`});let u=0,raf=0,V={d:4};
 const draw=()=>{const r=V.d*9,y0=200,x0=30,C=2*PI*r,cx=x0+C*u;let s=G.seg([10,y0],[450,y0],1,'#94A3B8',3)+G.seg([x0,y0-1.5],[x0+C*u,y0-1.5],1,'#DC2626',6);const c=[cx,y0-r];
  s+=`<g transform="rotate(${(-u*360).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})">${K.circle(c,r,1,CK.circ,4)}${G.dot(on(c,r,270),'#DC2626',5)}</g>`;svg.innerHTML=s;
  const Cv=PI*V.d;rd.innerHTML=`d = <b>${V.d} cm</b><br>Rolled: <b>${(Cv*u).toFixed(2)} cm</b>${u>=1?`<br>C ÷ d = ${(Cv).toFixed(2)} ÷ ${V.d} = <b>3.14</b> ${chip('same for every size!',true)}`:''}`};
 live(h,v=>{V=v;u=0;draw()});$('[data-roll]',h).onclick=()=>{cancelAnimationFrame(raf);const t0=performance.now();const f=now=>{u=Math.min(1,(now-t0)/2600);u=ease(u);draw();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}};
WG.v3_2=h=>{const {svg,rd}=mk(h,{w:420,h:260,controls:rng('r','Radius r (cm)',1,21,7,0.5,' cm')+sel('pi','Use π =',[['227','22/7'],['314','3.14']],'227')});
 live(h,v=>{const pi=v.pi==227?22/7:3.14,c=[150,130],R=Math.min(110,20+v.r*4.5);svg.innerHTML=K.circle(c,R,1)+K.cen(c)+G.seg(c,on(c,R,20),1,CK.rad,4)+K.len(c,on(c,R,20),v.r+' cm',CK.rad,14);
  rd.innerHTML=`C = 2πr = 2 × ${v.pi==227?'22/7':'3.14'} × ${v.r} = <b>${r2(2*pi*v.r)} cm</b><br>d = ${2*v.r} cm, and πd gives the same: ${r2(pi*2*v.r)} cm.`})};
WG.v3_3=h=>{const {svg,rd}=mk(h,{w:420,h:260,controls:sel('sh','Shape',[['s','Semicircle'],['q','Quadrant']],'s')+rng('r','Radius r (cm)',3.5,14,7,3.5,' cm')});
 live(h,v=>{const r=v.r,cur=v.sh=='s'?22/7*r:11/7*r,str=2*r,c=[200,200],R=110;let s='';if(v.sh=='s')s+=K.arc(c,R,0,180,CK.arc,7)+G.seg(on(c,R,180),on(c,R,0),1,CK.ang,7);else s+=K.arc([120,215],170,0,90,CK.arc,7)+G.seg([120,215],[290,215],1,CK.ang,6)+G.seg([120,215],[120,45],1,CK.ang,6);svg.innerHTML=s;
  rd.innerHTML=`curved part = ${v.sh=='s'?'πr':'½πr'} = <b>${r2(cur)} cm</b><br>straight part = 2r = <b>${str} cm</b><br>perimeter = <b>${r2(cur+str)} cm</b> (π = 22/7)`})};
WG.v3_4=h=>{const {svg,rd}=mk(h,{w:420,h:160,controls:rng('r','Wheel radius (cm)',7,42,35,7,' cm')+rng('n','Number of turns',1,500,100,1,'')});
 live(h,v=>{const C=2*22/7*v.r,c=[60,90];svg.innerHTML=K.circle(c,40,1)+G.seg(c,on(c,40,40),1,CK.rad,3)+G.seg([10,130],[410,130],1,'#94A3B8',3)+G.t([250,70],v.n+' × '+r2(C)+' cm',CK.ink,20);
  rd.innerHTML=`C = 2 × 22/7 × ${v.r} = <b>${r2(C)} cm</b><br>distance = ${v.n} × ${r2(C)} = <b>${r2(v.n*C)} cm</b> = ${r2(v.n*C/100)} m`})};
WG.v3_5=h=>{const {svg,rd}=mk(h,{w:460,h:250,controls:rng('n','Number of sectors',4,48,8,2,'')+rng('r','Radius (cm)',3.5,14,7,3.5,' cm')});
 live(h,v=>{const n=v.n,r=60,L=PI*r,w=L/(n/2),x0=230-L/2,y0=180;let s='';for(let i=0;i<n;i++){const a0=i*360/n,am=a0+180/n,up=i%2==0,tx=x0+Math.floor(i/2)*w+(up?w/2:w),ty=up?y0:y0-r,rot=up?(90-am):(270-am);
  s+=`<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${(-rot).toFixed(1)})"><path d="M0,0 L${arcD([0,0],r,a0,360/n).slice(1)} Z" fill="${up?'#7C3AED':'#F59E0B'}" fill-opacity=".55" stroke="#fff" stroke-width=".8"/></g>`}
  s+=G.t([230,215],'length ≈ πr',CK.arc,16)+G.t([x0+L+w+22,y0-r/2],'r',CK.rad,18);svg.innerHTML=s;rd.innerHTML=`${n} sectors → ${n>=24?chip('almost a rectangle!',true):chip('still bumpy — add more sectors',undefined)}<br>area = πr² = 22/7 × ${v.r} × ${v.r} = <b>${r2(22/7*v.r*v.r)} cm²</b>`})};
WG.v3_6=h=>{const {svg,rd}=mk(h,{w:400,h:280,controls:rng('R','Outer radius R (cm)',7,21,14,0.5,' cm')+rng('r','Inner radius r (cm)',1,20,7,0.5,' cm')});
 live(h,v=>{const R=v.R,r=Math.min(v.r,v.R-0.5),c=[200,140],k=120/21;svg.innerHTML=`<path d="M${c[0]-R*k},${c[1]} a${R*k},${R*k} 0 1,0 ${2*R*k},0 a${R*k},${R*k} 0 1,0 ${-2*R*k},0 M${c[0]-r*k},${c[1]} a${r*k},${r*k} 0 1,0 ${2*r*k},0 a${r*k},${r*k} 0 1,0 ${-2*r*k},0" fill="#F59E0B" fill-opacity=".55" fill-rule="evenodd"/>`+K.circle(c,R*k,1,CK.circ,3)+K.circle(c,r*k,1,CK.circ,3)+K.cen(c);
  rd.innerHTML=`ring area = π(R² − r²) = 22/7 × (${R}² − ${r}²) = 22/7 × ${r2(R*R-r*r)} = <b>${r2(22/7*(R*R-r*r))} cm²</b><br>path width = R − r = ${r2(R-r)} cm`})};
CM[3]=[['Circumference and π','How far round is a circle? One special number, π, answers it for every circle.'],
 ['Using C = 2πr','Fencing a round garden or a running track — you will use this formula again and again.'],
 ['Perimeter of a semicircle and a quadrant','The most common mistake: forgetting the straight edges. Learn the full perimeter once.'],
 ['How far does a wheel go?','Bicycle and car-wheel questions: one turn = one circumference.'],
 ['Area of a circle = πr²','How much space a circle covers — pizzas, gardens, round tables.'],
 ['Rings and shaded regions','Paths round parks and shaded figures (like the one in your book) are “big minus small”.']];
VIZ[3]=['v3_1','v3_2','v3_3','v3_4','v3_5','v3_6'];CHKAT[3]={1:'m3a',4:'m3b'};
KEY[3]=[['What is π?','The circumference ÷ diameter of ANY circle ≈ 3.14 or 22/7.','π = “3 and a bit” diameters go round.'],
 ['Formula for circumference?','C = πd = 2πr.','Two-pie-r goes round.'],
 ['Perimeter of a semicircle? of a quadrant?','Semicircle: πr + 2r. Quadrant: ½πr + 2r.','Don’t forget the straight sides!'],
 ['Distance travelled by a wheel?','Number of turns × circumference (if it rolls without slipping).','One turn = one C.'],
 ['Area of a circle?','πr².','Pie are squared: πr².'],
 ['Area of a ring (path)?','π(R² − r²) = big circle − small circle.','Big minus small.']];
CMX[3]={0:'π is not exactly 22/7 or 3.14 — they are close approximations. Use the one the question tells you.',2:'The perimeter of a semicircle is NOT just πr — add the diameter 2r.',4:'Area uses r², not d². If you are given the diameter, halve it first!'};
Object.assign(CHK,{
 m3a:{q:'The radius of a circle is 14 cm. Its circumference is (π = 22/7)',o:['44 cm','88 cm','616 cm','28 cm'],a:1,w:'C = 2 × 22/7 × 14 = 88 cm.'},
 m3b:{q:'The diameter of a circular plate is 14 cm. Its area is (π = 22/7)',o:['616 cm²','154 cm²','44 cm²','88 cm²'],a:1,w:'r = 7 cm. Area = 22/7 × 7 × 7 = 154 cm². (616 is what you get if you wrongly use 14 as the radius.)'}});
Object.assign(EX,{
 e3a:{q:'The circumference of a circle is 88 cm. Find its radius (π = 22/7).',s:[['Recall','C = 2πr.'],['Set up','88 = 2 × 22/7 × r = 44r/7.'],['Solve','r = 88 × 7 ÷ 44 = 14 cm.']]},
 e3b:{q:'Find the perimeter of a semicircular protractor of radius 7 cm.',s:[['Pieces','Curved edge πr + straight edge 2r.'],['Work','22/7 × 7 + 14 = 22 + 14 = 36 cm.'],['Check','Don’t forget the 14 cm straight edge ✓.']]},
 e3c:{q:'A wheel of radius 35 cm makes 500 turns. How far does it go?',s:[['One turn','C = 2 × 22/7 × 35 = 220 cm.'],['500 turns','500 × 220 = 110 000 cm.'],['Units','= 1100 m = 1.1 km.']]},
 e3d:{q:'A circular park of radius 21 m has a 7 m wide path all round it, outside. Find the area of the path.',s:[['Radii','Inner r = 21 m, outer R = 21 + 7 = 28 m.'],['Ring','Area = π(R² − r²) = 22/7 × (784 − 441).'],['Work','= 22/7 × 343 = 1078 m².']]},
 e3e:{q:'(Book, Level III) A big circle of radius 12 cm holds two medium circles side by side and two small circles; small : medium radius = 2 : 3. Find the white area.',s:[['Medium','Two medium circles fill a diameter: 2 × (2 × medium r) = 24 → medium r = 6.'],['Small','small r = ⅔ × 6 = 4.'],['White','2π × 6² + 2π × 4² = 72π + 32π = 104π cm².'],['Shaded','144π − 104π = 40π → fraction 40/144 = 5/18.']]}});
MODS.push({n:3,title:'Circumference & Area',short:'Measure circles',
 cov:['π = C ÷ d (≈ 3.14, 22/7)','C = πd = 2πr','Perimeter of semicircle and quadrant','Distance moved by a wheel','Area = πr² (sector rearrangement)','Rings, paths and shaded regions'],
 wid:['Rolling wheel (π)','C calculator','Semicircle/quadrant perimeter','Wheel distance','Sector rearrangement','Ring area','🎥 Video: unroll a wheel','🎥 Video: area by sectors','Game · π Race'],
 hook:`<h3>How far round? How much inside?</h3><p>A measuring wheel counts how far you walk by counting its turns. A dartboard’s scoring rings are just big circles minus small ones. Two numbers — the distance round and the space inside — and one magic number, π, connects them all.</p><div class="spark"><div><span>🛞</span>A measuring wheel: one turn = one circumference.</div><div><span>🎯</span>A dartboard ring: big circle − small circle.</div><div><span>🌳</span>A path round a park: the area of a ring.</div></div>`,
 unpack:[pf('Roll a wheel once: the distance is its <b>circumference</b>. It is always about 3.14 times the diameter. That number is <b>π</b>.','C ÷ d = π for every circle, where π ≈ 3.14 ≈ 22/7 (π is not exactly either).'),
  pf('So the distance round = π × diameter = 2 × π × radius.','C = πd = 2πr.'),
  pf('Half a circle has a curved part (half the circumference) <b>and</b> a straight part (the diameter).','Perimeter of semicircle = πr + 2r = r(π + 2). Quadrant = ½πr + 2r.'),
  pf('Each turn of a wheel moves it forward by one circumference.','Distance = n × 2πr; n = distance ÷ (2πr).'),
  pf('Cut a circle into thin slices and line them up: you get almost a rectangle, πr long and r wide. The thinner the slices, the closer it gets to a true rectangle.','Area of a circle = πr².'),
  pf('A ring (like a path) is the big circle with the small circle taken out.','Area of ring = πR² − πr² = π(R² − r²) = π(R + r)(R − r).')],
 sandbox:sb('Roll the wheel','Change the diameter, then roll. Is C ÷ d always the same?','v3_1')+sb('Area by slices','Use more and more sectors.','v3_5')+sb('Ring calculator','Make a path round a park.','v3_6'),
 anim:vid('videos/m3c1.mp4','Unrolling a wheel: where π comes from','Watch the rim of a wheel unroll along a ruler — three diameters and a bit.')+vid('videos/m3c5.mp4','Area of a circle = πr²','Cut a circle into more and more slices and turn it into a rectangle.')+mvc('m3c5','Area of a circle (replay)',''),
 checks:['m3a','m3b'],ex:['e3a','e3b','e3c','e3d','e3e'],game:'<div data-w="gPi"></div>',
 t:['Using d instead of r in πr².','Forgetting the straight edge(s) of a semicircle or quadrant.','Mixing up circumference (length, cm) and area (cm²).','Believing π = 22/7 exactly.']});
}
