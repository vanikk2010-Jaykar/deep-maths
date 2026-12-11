'use strict';
/* ================= SURFACE AREA AND VOLUME – 1 · MODULE 7 · Sphere and hemisphere ================= */
{
const MW=480,MH=320,MVs={},PI7=22/7;
const at=(S0,c,s,o={})=>solidSVG(S0,view({s,c,ctr:o.ctr||[0,0,0],tilt:o.tilt==null?20:o.tilt,yaw:30}),o);
const cylAt=(r,h,c,s,o={})=>at(SOL.cylinder(r,h),c,s,Object.assign({ctr:[0,h/2,0]},o));
const coneAt=(r,h,c,s,o={})=>at(SOL.cone(r,h),c,s,Object.assign({ctr:[0,h/2,0]},o));
const sph=(r,c,s,o={})=>at(SOL.sphere(r),c,s,o);
const hemi=(r,c,s,o={})=>at(SOL.hemi(r),c,s,o);

MVs.m7c1={title:'Sphere and hemisphere',steps:[
 {c:'A <b>sphere</b> is all the points in space at the same distance r from one point, its <b>centre</b>.',d:2},
 {c:'A cricket ball is a <b>solid sphere</b>: the sphere and all the space inside it.',d:1.6},
 {c:'Cut it through the centre: each half is a <b>hemisphere</b>, with a flat circle of radius r.',d:2},
 {c:'A hollow ball (or a bowl) has two radii: outer R and inner r.',d:1.8},
 {c:'Turning a semicircle round its diameter makes a sphere.',d:1.4}],keys:[0,2],
 draw:(k,t,p)=>{let s='';const vw=view({s:30,c:[MW/2,175],tilt:18});if(k<=1){s+=sph(3,[MW/2,175],30,{op:k==1?.35:.12});const c=vw.P([0,0,0]);s+=G.dot(c,SK.ink,5);if(k==0)[0,60,140,220,300].forEach((a,i)=>{const q=[c[0]+90*Math.cos(a*PI/180),c[1]-90*Math.sin(a*PI/180)*.98];s+=G.seg(c,q,clamp(p(0)*5-i,0,1),SK.r,3)});return s}
  if(k==2){s+=hemi(3,[MW/2-90,170],26)+`<g transform="translate(0 320) scale(1 -1)">${hemi(3,[MW/2+90,170],26)}</g>`;s+=G.tag([MW/2,26],'two hemispheres',SK.ink);return s}
  if(k==3){s+=fHemi(3,{r:'R'},{w:MW,h:MH}).raw;const v2=fitView(solPts(SOL.hemi(3)),MW,MH,{pad:44,tilt:22});const I=SOL.ngon(56,2.4,0).map(q=>v2.P([q[0],0,q[1]]));s+=`<polygon points="${I.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="#fff" stroke="${SK.edge}" stroke-width="2"/>`+G.tag([MW/2,26],'a bowl: R outside, r inside',SK.ink);return s}
  s+=sph(3,[MW/2,175],30,{op:.15});s+=G.tag([MW/2,26],'semicircle → sphere',SK.ink);return s}};
MVs.m7c2={title:'Surface area of a sphere',steps:[
 {c:'Put a ball snugly inside a cylinder: same radius r, and height 2r.',d:2},
 {c:'Archimedes found: the sphere’s surface has exactly the same area as the curved surface of this cylinder.',d:2.6},
 {c:'Cylinder CSA = 2πr × 2r = <b>4πr²</b>. So the surface area of a sphere = <b>4πr²</b>.',d:2},
 {c:'Half a sphere: curved surface = <b>2πr²</b>.',d:1.6},
 {c:'A solid hemisphere also has its flat circle: total = 2πr² + πr² = <b>3πr²</b>.',d:1.6}],keys:[2,3,4],
 draw:(k,t,p)=>{let s='';if(k<=2){s+=cylAt(2.5,5,[MW/2,175],30,{op:.06})+sph(2.5,[MW/2,175],30,{op:.3});s+=G.tag([MW/2,26],['ball in a cylinder: r and 2r','same area!','4πr²'][k],SK.ink);return s}
  s+=hemi(3,[MW/2,150],30,{fill:{top:k==4?SK.top:'#fff'}});s+=G.tag([MW/2,26],k==3?'curved: 2πr²':'total: 3πr²',SK.ink);return s}};
MVs.m7c3={title:'Volume of a sphere',steps:[
 {c:'A sphere of radius r, a cone and a cylinder with radius r and height 2r.',d:2},
 {c:'Their volumes are in the ratio <b>cone : sphere : cylinder = 1 : 2 : 3</b> (Archimedes again).',d:2.4},
 {c:'Cylinder = πr² × 2r = 2πr³. So the sphere = ⅔ × 2πr³ = <b>4/3 πr³</b>.',d:2.4},
 {c:'A hemisphere is half: <b>⅔ πr³</b>.',d:1.4},
 {c:'Volume of a sphere of radius 10.5 cm = 4/3 × 22/7 × 10.5³ = <b>4851 cm³</b>.',d:1.6}],keys:[1,2,3],
 draw:(k,t,p)=>{let s='';if(k<=2){s+=coneAt(2,4,[90,170],22)+sph(2,[MW/2,170],22,{op:.3})+cylAt(2,4,[390,170],22);s+=G.t([90,270],'1',SK.ink,18)+G.t([MW/2,270],'2',SK.ink,18)+G.t([390,270],'3',SK.ink,18);s+=G.tag([MW/2,26],['r and 2r','1 : 2 : 3','sphere = ⅔ of 2πr³ = 4/3 πr³'][k],SK.ink);return s}
  if(k==3)s+=hemi(3,[MW/2,140],30)+G.tag([MW/2,26],'hemisphere: ⅔πr³',SK.ink);else s+=fSph(3,{r:'10.5 cm'},{w:MW,h:MH}).raw+G.tag([MW/2,26],'4851 cm³',SK.ink);return s}};
MVs.m7c4={title:'Hollow spheres and bowls',steps:[
 {c:'A hollow ball has outer radius R and inner radius r.',d:1.6},
 {c:'Metal = big ball − small ball = <b>4/3 π(R³ − r³)</b>.',d:1.8},
 {c:'A hemispherical bowl: outer surface 2πR², inner surface 2πr².',d:2},
 {c:'Its rim is a ring: <b>π(R² − r²)</b>.',d:1.6},
 {c:'Total surface of the bowl = 2πR² + 2πr² + π(R² − r²) = <b>π(3R² + r²)</b>.',d:2}],keys:[1,3,4],
 draw:(k,t,p)=>{let s='';if(k<=1){s+=sph(3,[MW/2,170],32,{op:.25})+`<circle cx="${MW/2}" cy="170" r="${2.3*32}" fill="#fff" fill-opacity=".85" stroke="${SK.hid}" stroke-dasharray="6 5" stroke-width="2"/>`+G.t([MW/2,170],'r',SK.b,16)+G.t([MW/2+80,130],'R',SK.r,16);s+=G.tag([MW/2,26],k==0?'R outside, r inside':'4/3 π(R³ − r³)',SK.ink);return s}
  s+=fHemi(3,{r:false},{w:MW,h:MH}).raw;const vw=fitView(solPts(SOL.hemi(3)),MW,MH,{pad:44,tilt:22}),I=SOL.ngon(56,2.4,0).map(q=>vw.P([q[0],0,q[1]]));s+=`<polygon points="${I.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="${k>=3?'#fff':'#E0F2FE'}" stroke="${SK.edge}" stroke-width="2"/>`;
  s+=G.tag([MW/2,26],['','','outer 2πR², inner 2πr²','rim ring π(R² − r²)','π(3R² + r²)'][k],SK.ink);return s}};
MVs.m7c5={title:'Spheres with other solids',steps:[
 {c:'The biggest ball that fits in a cube of edge a has radius <b>a/2</b>.',d:1.8},
 {c:'A ball that just fits in a cylinder: the cylinder has r and h = 2r. Cylinder : sphere = 2πr³ : 4/3πr³ = <b>3 : 2</b>.',d:2.6},
 {c:'Cone, hemisphere and cylinder on the same base with the same height r: ⅓πr³ : ⅔πr³ : πr³ = <b>1 : 2 : 3</b>.',d:2.6},
 {c:'A cylinder and a sphere with the same radius and the same volume: πr²h = 4/3 πr³ → <b>h = 4r/3</b>.',d:2.2},
 {c:'A sphere and a cube with the same surface area: the sphere holds more.',d:1.6}],keys:[1,2],
 draw:(k,t,p)=>{let s='';if(k==0){const B=SOL.box(4,4,4),vw=fitView(B.V,MW,MH,{pad:60});s+=solidSVG(B,vw,{op:.06})+solidSVG(SOL.sphere(2),view({s:vw.s,c:vw.P([2,2,2]),tilt:vw.tilt}),{op:.3});s+=G.tag([MW/2,26],'r = a/2',SK.ink);return s}
  if(k==1){s+=cylAt(2.5,5,[MW/2,175],30,{op:.06})+sph(2.5,[MW/2,175],30,{op:.3});s+=G.tag([MW/2,26],'cylinder : sphere = 3 : 2',SK.ink);return s}
  if(k==2){s+=coneAt(2,2,[100,190],34)+hemi(2,[MW/2,190],34,{fill:{top:SK.top}})+cylAt(2,2,[380,190],34);s+=G.t([100,280],'1',SK.ink,18)+G.t([MW/2,280],'2',SK.ink,18)+G.t([380,280],'3',SK.ink,18);s+=G.tag([MW/2,26],'1 : 2 : 3',SK.ink);return s}
  if(k==3){s+=sph(2,[150,170],30,{op:.3})+cylAt(2,8/3,[340,170],30);s+=G.tag([MW/2,26],'h = 4r/3',SK.ink);return s}
  const B=SOL.box(3,3,3),vw=fitView(B.V,220,220,{pad:30});s+=G.move(solidSVG(B,vw),20,50)+sph(1.7,[350,170],48,{op:.3});s+=G.tag([MW/2,26],'same area: the sphere holds more',SK.ink);return s}};
MVs.m7c6={title:'The torus (ring)',steps:[
 {c:'A bangle or a medu vada is a <b>torus</b>: a circle turned round a line outside it.',d:2},
 {c:'R is the radius of that circle; a is the distance from its centre to the turning line.',d:2},
 {c:'Cut the ring and straighten it: almost a cylinder, radius R.',d:2},
 {c:'Its length is the path of the centre of the circle: 2πa.',d:1.6},
 {c:'So the volume = πR² × 2πa = <b>2π²R²a</b>.',d:1.6}],keys:[1,4],
 draw:(k,t,p)=>{let s='';if(k<=1){s+=fTorus(1,3,k==1?{a:'a'}:false,{w:MW,h:MH}).raw;if(k==1)s+=G.tag([MW/2,26],'R: radius of the circle · a: centre to the axis',SK.ink);return s}
  const Lc=2*PI*3*(k==2?p(2)*.3+.7:1);s+=cylAt(1,Lc,[MW/2,172],11,{tilt:12,fill:{base:SK.top,lat:SK.lat}});s+=G.t([MW/2+24,74],'R',SK.r,15);if(k>=3)s+=G.t([MW/2+70,176],'2πa',SK.h,16);s+=G.tag([MW/2,26],k==2?'straightened: nearly a cylinder':k==3?'length 2πa':'V = πR² × 2πa = 2π²R²a',SK.ink);return s}};

/* ---------- Try-it widgets ---------- */
WG.s7_1=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('r','Radius r',1,7,3.5,.5,' cm')+sel('sh','Show',[['s','Sphere'],['h','Hemisphere'],['b','Hollow ball']],'s')+rng('t','Inner radius (hollow)',.5,6.5,2.5,.5,' cm')});
 live(h,v=>{const s=Math.min(32,110/v.r);if(v.sh=='h')svg.innerHTML=hemi(v.r,[W/2,120],s,{fill:{top:SK.top}});else svg.innerHTML=sph(v.r,[W/2,H/2],s,{op:.3})+(v.sh=='b'?`<circle cx="${W/2}" cy="${H/2}" r="${(Math.min(v.t,v.r-.5)*s).toFixed(1)}" fill="#fff" fill-opacity=".85" stroke="${SK.hid}" stroke-dasharray="6 5" stroke-width="2"/>`:'');
  rd.innerHTML=v.sh=='s'?`A sphere: every point of its surface is <b>${v.r} cm</b> from the centre.<br>Diameter = ${2*v.r} cm.`:v.sh=='h'?`A hemisphere: half a sphere, with a flat circle of radius ${v.r} cm.`:`A hollow ball: outer R = ${v.r} cm, inner r = ${fmtN(Math.min(v.t,v.r-.5))} cm; thickness ${fmtN(v.r-Math.min(v.t,v.r-.5))} cm.`})};
WG.s7_2=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('r','Radius r',1,14,7,.5,' cm')+sel('sh','Solid',[['s','Sphere'],['h','Hemisphere (solid)'],['b','Hemispherical bowl (curved only)']],'s')});
 live(h,v=>{const s=Math.min(30,110/v.r);svg.innerHTML=v.sh=='s'?cylAt(v.r,2*v.r,[W/2,H/2],s*.9,{op:.05})+sph(v.r,[W/2,H/2],s*.9,{op:.3}):hemi(v.r,[W/2,110],s,{fill:{top:v.sh=='h'?SK.top:'#fff'}});const A=PI7*v.r*v.r;
  rd.innerHTML=v.sh=='s'?`4πr² = 4 × 22/7 × ${v.r}² = ${chip(fmtN(4*A)+' cm²',true)}<br><small>= the curved surface of the cylinder round it: 2πr × 2r.</small>`:v.sh=='h'?`Curved 2πr² = ${fmtN(2*A)} + flat πr² = ${fmtN(A)} → ${chip('3πr² = '+fmtN(3*A)+' cm²',true)}`:`Curved surface only: ${chip('2πr² = '+fmtN(2*A)+' cm²',true)}`})};
WG.s7_3=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('r','Radius r',1,21,10.5,.5,' cm')});
 live(h,v=>{const s=Math.min(28,95/v.r)*.8;svg.innerHTML=coneAt(v.r,2*v.r,[80,150],s)+sph(v.r,[W/2,150],s,{op:.3})+cylAt(v.r,2*v.r,[380,150],s)+G.t([80,280],'cone',SK.ink,13)+G.t([W/2,280],'sphere',SK.ink,13)+G.t([380,280],'cylinder',SK.ink,13);const c=PI7*v.r*v.r*v.r;
  rd.innerHTML=`Cylinder (r, 2r) = 2πr³ = ${fmtN(2*c)} cm³<br>Cone (r, 2r) = ⅔πr³ = ${fmtN(2*c/3)} cm³<br>${chip('Sphere = 4/3 πr³ = '+fmtN(4*c/3)+' cm³',true)} · hemisphere ${fmtN(2*c/3)} cm³<br><small>1 : 2 : 3</small>`})};
WG.s7_4=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('R','Outer radius R',2,14,7,.5,' cm')+rng('r','Inner radius r',1,13,5,.5,' cm')});
 live(h,v=>{const r=Math.min(v.r,v.R-.5),s=Math.min(28,120/v.R),sp=fHemi(v.R,{r:false},{w:W,h:H}),vw=fitView(solPts(SOL.hemi(v.R)),W,H,{pad:44,tilt:22}),I=SOL.ngon(56,r,0).map(q=>vw.P([q[0],0,q[1]]));
  svg.innerHTML=sp.raw+`<polygon points="${I.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="#fff" stroke="${SK.edge}" stroke-width="2"/>`;
  const ring=PI7*(v.R*v.R-r*r);rd.innerHTML=`Outer 2πR² = ${fmtN(2*PI7*v.R*v.R)} · inner 2πr² = ${fmtN(2*PI7*r*r)} · rim ring = ${fmtN(ring)} cm²<br>${chip('bowl total π(3R² + r²) = '+fmtN(PI7*(3*v.R*v.R+r*r))+' cm²',true)}<br>Metal in a hollow <b>ball</b>: 4/3 π(R³ − r³) = ${fmtN(4/3*PI7*(Math.pow(v.R,3)-Math.pow(r,3)))} cm³ (a bowl: half of it)`})};
WG.s7_5=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:sel('c','Case',[['cube','Biggest ball in a cube'],['cyl','Ball in a cylinder'],['chc','Cone, hemisphere, cylinder'],['eqv','Cylinder with the ball’s volume']],'cyl')+rng('r','Radius r',1,7,3.5,.5,' cm')});
 live(h,v=>{const r=v.r,c=PI7*r*r*r,s=Math.min(28,90/r);let txt='';
  if(v.c=='cube'){const B=SOL.box(2*r,2*r,2*r),vw=fitView(B.V,W,H,{pad:50});svg.innerHTML=solidSVG(B,vw,{op:.06})+solidSVG(SOL.sphere(r),view({s:vw.s,c:vw.P([r,r,r]),tilt:vw.tilt}),{op:.3});txt=`Cube edge ${2*r} cm: ${fmtN(8*r*r*r)} cm³. Ball: 4/3πr³ = ${fmtN(4*c/3)} cm³. Gap = ${chip(fmtN(8*r*r*r-4*c/3)+' cm³',true)}`}
  else if(v.c=='cyl'){svg.innerHTML=cylAt(r,2*r,[W/2,H/2],s*.85,{op:.06})+sph(r,[W/2,H/2],s*.85,{op:.3});txt=`Cylinder 2πr³ = ${fmtN(2*c)} : ball 4/3πr³ = ${fmtN(4*c/3)} → ${chip('3 : 2',true)}<br>Their curved surfaces are equal: 4πr² = ${fmtN(4*PI7*r*r)} cm².`}
  else if(v.c=='chc'){svg.innerHTML=coneAt(r,r,[80,170],s)+hemi(r,[W/2,150],s,{fill:{top:SK.top}})+cylAt(r,r,[380,170],s);txt=`Cone ⅓πr³ = ${fmtN(c/3)} · hemisphere ⅔πr³ = ${fmtN(2*c/3)} · cylinder πr³ = ${fmtN(c)} → ${chip('1 : 2 : 3',true)}`}
  else{svg.innerHTML=sph(r,[130,150],s*.8,{op:.3})+cylAt(r,4*r/3,[340,150],s*.8);txt=`πr²h = 4/3 πr³ → ${chip('h = 4r/3 = '+fmtN(4*r/3)+' cm',true)}<br>The diameter (${2*r}) is 50% more than the height (${fmtN(4*r/3)}).`}
  rd.innerHTML=txt})};
WG.s7_6=h=>{const W=460,H=300;const {svg,rd}=mk(h,{w:W,h:H,controls:rng('R','Radius of the tube R',.5,3,1,.25,' cm')+rng('a','Centre to axis a',2,6,3.5,.5,' cm')});
 live(h,v=>{const R=Math.min(v.R,v.a-.25);svg.innerHTML=fTorus(R,v.a,{a:'a'},{w:W,h:H}).raw;rd.innerHTML=`Straightened: a cylinder of radius ${fmtN(R)} and length 2πa<br>${chip('V = 2π²R²a = '+fmtN(2*PI*PI*R*R*v.a)+' cm³',true)}<br><small>Surface area = 4π²Ra = ${fmtN(4*PI*PI*R*v.a)} cm² (π = 3.1416).</small>`})};

const CMv=[
 ['Sphere and hemisphere','Balls, bowls and domes: what a sphere is, and its halves.'],
 ['Surface area','4πr², 2πr² and 3πr² — covering balls and painting domes.'],
 ['Volume','4/3 πr³ — melting balls, filling bowls, IIT ratio questions.'],
 ['Hollow spheres and bowls','Metal in a hollow ball, the surface of a bowl with a thick rim.'],
 ['Spheres with other solids','Balls in cubes and cylinders, and the famous 1 : 2 : 3.'],
 ['The torus (ring)','Bangles and rings: a circle turned round a line, V = 2π²R²a.']];
topicPack('sav7',()=>{
 Object.assign(MV,MVs);
 CM[7]=CMv;VIZ[7]=['s7_1','s7_2','s7_3','s7_4','s7_5','s7_6'];CHKAT[7]={0:'sa7a',1:'sa7b',2:'sa7c',3:'sa7d',4:'sa7e',5:'sa7f'};
 KEY[7]=[['What is a sphere? A hemisphere?','All points in space at one distance r from the centre. A solid sphere includes the inside. Half a sphere (cut through the centre) is a hemisphere.','A ball and half a coconut shell.'],
  ['Surface area of a sphere and hemisphere?','Sphere 4πr². Hemisphere: curved 2πr², total (solid) 3πr².','Four circles cover a ball.'],
  ['Volume of a sphere and hemisphere?','Sphere 4/3 πr³. Hemisphere ⅔ πr³.','Cone : sphere : cylinder = 1 : 2 : 3.'],
  ['Hollow sphere and bowl?','Hollow sphere: 4/3 π(R³ − r³). Bowl: outer 2πR², inner 2πr², rim π(R² − r²), total π(3R² + r²).','Big minus small.'],
  ['Spheres with other solids?','Largest ball in a cube: r = a/2. Ball in a cylinder: 3 : 2. Cone : hemisphere : cylinder (h = r) = 1 : 2 : 3. Same r, same V as a cylinder: h = 4r/3.','Draw them together.'],
  ['Volume of a torus?','V = 2π²R²a, R = radius of the circle, a = distance from its centre to the axis.','A bent cylinder: πR² × 2πa.']];
 CMX[7]={1:'A hemispherical bowl (no lid) has curved surface 2πr² only; a solid hemisphere has 3πr².',2:'Radius ratio k → area ratio k², volume ratio k³.'};
 Object.assign(CHK,{
  sa7a:{q:'A hemisphere is',o:['half of a sphere, cut through its centre','a quarter of a sphere','a circle','a cone with a round top'],a:0,w:'Cut through the centre: two equal halves.'},
  sa7b:{q:'The surface area of a sphere of radius 7 cm is',o:['616 cm²','154 cm²','1437⅓ cm²','308 cm²'],a:0,w:'4 × 22/7 × 49 = 616 cm².'},
  sa7c:{q:'The volume of a sphere of radius 21 cm is',o:['38 808 cm³','5544 cm³','9702 cm³','19 404 cm³'],a:0,w:'4/3 × 22/7 × 9261 = 38 808 cm³.'},
  sa7d:{q:'Total surface of a hemispherical bowl, R = 7, r = 5 (cm):',o:['540.57 cm²','462 cm²','616 cm²','400 cm²'],a:0,w:'22/7 × (147 + 25) = 22/7 × 172 ≈ 540.57 cm².'},
  sa7e:{q:'A ball just fits inside a cylinder. Volume of cylinder : ball =',o:['3 : 2','2 : 3','4 : 3','1 : 1'],a:0,w:'2πr³ : 4/3 πr³ = 3 : 2.'},
  sa7f:{q:'A torus has R = 1 cm and a = 5 cm. Its volume is',o:['10π² cm³','5π² cm³','10π cm³','20π² cm³'],a:0,w:'2π² × 1 × 5 = 10π² cm³.'}});
 Object.assign(EX,{
  es7a:{q:'The volume of a sphere is 4851 cm³. Find its curved surface area. (Book, solved example 17)',s:[['r³','4/3 × 22/7 × r³ = 4851 → r³ = 4851 × 21 ÷ 88 = 1157.625 = (21/2)³.'],['r','10.5 cm.'],['Area','4 × 22/7 × 10.5² = 1386 cm².']]},
  es7b:{q:'A sphere and a cube have the same surface area. Find the ratio of their volumes. (Book, solved example 19 — the book prints √6 : π; the correct answer is √6 : √π.)',s:[['Equal areas','4πr² = 6a² → r/a = √(3/(2π)).'],['Ratio','(4/3)πr³ ÷ a³ = (4π/3) × (3/(2π))^(3/2) = √6/√π.'],['Answer','√6 : √π ≈ 1.38 : 1 — the sphere holds more.']]},
  es7c:{q:'A cube of side 4 cm holds a sphere touching its sides. Find the volume of the gap. (Book, solved example 20)',s:[['Sphere','r = 2: 4/3 × 22/7 × 8 = 704/21 cm³.'],['Gap','64 − 704/21 = 640/21 ≈ 30.48 cm³.']]}});
 MODS.push({n:7,title:'Sphere and hemisphere',short:'Sphere and hemisphere',
  cov:['Sphere, solid sphere, hemisphere; hollow spheres','Surface area 4πr²; hemisphere 2πr², 3πr²','Volume 4/3πr³; hemisphere ⅔πr³','Hollow sphere 4/3π(R³ − r³); bowl π(3R² + r²); rim ring','Spheres with cubes, cylinders and cones; 1 : 2 : 3','Torus V = 2π²R²a'],
  wid:['Sphere explorer','Sphere surface','Cone–sphere–cylinder','Bowl maker','Sphere fits','Torus','Game · Ball quiz'],
  hook:`<h3>Balls, bowls and bangles</h3><p>A cricket ball, a katori and a bangle. Archimedes was so proud of finding that a ball has exactly ⅔ the volume of the cylinder round it that he asked for it on his tomb.</p><div class="spark"><div><span>🏏</span>A cricket ball.</div><div><span>🥣</span>A steel katori.</div><div><span>💍</span>A bangle (a torus).</div></div>`,
  unpack:[pf('A ball: every point on its outside is the same distance from the middle. Cut it in half: two hemispheres.','A sphere is the set of points in space equidistant from a fixed point (the centre). A solid sphere is the region it bounds. A plane through the centre divides it into two hemispheres.'),
   pf('The ball’s skin has the same area as the label of the tin that fits round it.','Surface area of a sphere = 4πr²; curved surface of a hemisphere = 2πr²; total surface of a solid hemisphere = 3πr².'),
   pf('Cone, ball and tin with the same width and height hold 1, 2 and 3 cups.','Volume of a sphere = 4/3 πr³; of a hemisphere = ⅔ πr³.'),
   pf('Hollow: big ball minus small ball. A bowl has an outside, an inside and a rim.','Volume of a hollow sphere = 4/3 π(R³ − r³). Hemispherical bowl: TSA = 2πR² + 2πr² + π(R² − r²) = π(3R² + r²).'),
   pf('Picture the ball inside the other solid; its size fixes the other measurements.','Sphere inscribed in a cube: r = a/2. In a cylinder: h = 2r, volumes 3 : 2. Cone : hemisphere : cylinder (same base, h = r) = 1 : 2 : 3.'),
   pf('Straighten a ring: a bent cylinder whose length is the path round the middle.','Volume of a torus = πR² × 2πa = 2π²R²a.')],
  sandbox:sb('Cone–sphere–cylinder','See 1 : 2 : 3 with any radius.','s7_3')+sb('Bowl maker','Outer and inner radius of a bowl.','s7_4')+sb('Sphere fits','Balls in cubes and cylinders.','s7_5'),
  anim:mvc('m7c2','Surface area (replay)','')+mvc('m7c3','Volume (replay)',''),
  checks:['sa7b','sa7c','sa7e'],ex:['es7a','es7b','es7c'],game:'<div data-w="gs7"></div>',
  t:['Using the diameter in 4πr² or 4/3πr³.','Using 3πr² for a hemispherical bowl that has no lid (2πr²).','Writing (R − r)³ instead of R³ − r³.','Forgetting that a radius ratio k gives volume ratio k³.']});
});
WG.gs7=h=>quick(h,'🏏 Ball quiz',()=>{const r=pick([7,14,21,3.5]),w=pick(['A','V']);return{q:`Sphere r = ${r} cm. ${w=='A'?'Surface area (cm²)':'Volume (cm³)'} = ? (π = 22/7)`,a:w=='A'?4*22/7*r*r:4/3*22/7*r*r*r,w:w=='A'?'4πr².':'4/3 πr³.'}});
}
